// test.ts
import { test } from 'node:test';
import assert from 'node:assert';

type Target = typeof import('./starter');
const { countPrimes, runInWorker }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-31: Offloads CPU work to worker_threads without blocking event loop', async (t) => {
  await t.test('1. Computes prime counts off main thread while timers remain responsive', async () => {
    let ticks = 0;
    const ticker = setInterval(() => {
      ticks++;
    }, 5);

    try {
      const [c1, c2] = await Promise.all([runInWorker(150000), runInWorker(100000)]);
      assert.strictEqual(c1, countPrimes(150000));
      assert.strictEqual(c1, 13848);
      assert.strictEqual(c2, 9592);
      assert.ok(ticks >= 1);
    } finally {
      clearInterval(ticker);
    }
  });

  await t.test('2. Propagates worker exceptions cleanly', async () => {
    await assert.rejects(() => runInWorker(-5), /limit must be a non-negative integer/);
  });
});
