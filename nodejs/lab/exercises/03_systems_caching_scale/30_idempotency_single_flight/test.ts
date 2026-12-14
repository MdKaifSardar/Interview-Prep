// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import request from 'supertest';
import type { Response as TestResponse } from 'supertest';

type Target = typeof import('./starter');
const { createSingleFlight, createIdempotencyMiddleware }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-30: Single-flight deduplication and Idempotency-Key middleware', async (t) => {
  await t.test('1. Single-flight shares concurrent promise and resets after completion', async () => {
    const sf = createSingleFlight();
    let executions = 0;

    const work = async () => {
      executions++;
      await new Promise((r) => setTimeout(r, 20));
      return `run-${executions}`;
    };

    const [a, b, c] = await Promise.all([sf.run('user:1', work), sf.run('user:1', work), sf.run('user:1', work)]);
    assert.strictEqual(executions, 1);
    assert.deepStrictEqual([a, b, c], ['run-1', 'run-1', 'run-1']);

    const nextRun = await sf.run('user:1', work);
    assert.strictEqual(executions, 2);
    assert.strictEqual(nextRun, 'run-2');
  });

  await t.test('2. Idempotency middleware blocks concurrent overlap (409) and replays cached response', async () => {
    const app = express();
    app.use(express.json());
    app.use(createIdempotencyMiddleware());

    let chargeCount = 0;
    app.post('/pay', async (req, res) => {
      chargeCount++;
      const current = chargeCount;
      await new Promise((r) => setTimeout(r, 35));
      res.status(201).json({ orderId: current, amount: req.body.amount });
    });

    // Two overlapping requests with the same key: 1 succeeds, 1 gets 409
    const [first, overlap] = await Promise.all([
      request(app).post('/pay').set('Idempotency-Key', 'key-123').send({ amount: 500 }),
      new Promise<TestResponse>((resolve) =>
        setTimeout(() => {
          resolve(request(app).post('/pay').set('Idempotency-Key', 'key-123').send({ amount: 500 }));
        }, 10),
      ),
    ]);

    assert.strictEqual(first.status, 201);
    assert.strictEqual(first.body.orderId, 1);
    assert.strictEqual(overlap.status, 409);

    // Later retry replays cached 201 without re-running handler
    const replay = await request(app).post('/pay').set('Idempotency-Key', 'key-123').send({ amount: 500 });
    assert.strictEqual(replay.status, 201);
    assert.deepStrictEqual(replay.body, { orderId: 1, amount: 500 });
    assert.strictEqual(chargeCount, 1);
  });
});
