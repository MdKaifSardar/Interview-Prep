// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import request from 'supertest';

type Target = typeof import('./starter');
const { asyncHandler }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-22: asyncHandler forwards asynchronous errors to error middleware', async () => {
  const app = express();

  app.get(
    '/async-fail',
    asyncHandler(async () => {
      await new Promise((r) => setTimeout(r, 10));
      throw new Error('Async explosion!');
    }),
  );

  // Error middleware is recognised by its 4 parameters
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    res.status(500).json({ caught: true, message: err.message });
  });

  const res = await request(app).get('/async-fail');
  assert.strictEqual(res.status, 500);
  assert.strictEqual(res.body.caught, true);
  assert.strictEqual(res.body.message, 'Async explosion!');
});
