// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import type { Callback } from './starter';

type Target = typeof import('./starter');
const { myPromisify }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-05: Promisify converts callback to resolving and rejecting promise', async () => {
  function fakeAsyncSuccess(a: number, b: number, cb: Callback<number>): void {
    setTimeout(() => cb(null, a + b), 10);
  }

  function fakeAsyncFail(msg: string, cb: Callback<never>): void {
    setTimeout(() => cb(new Error(msg)), 10);
  }

  const addPromise = myPromisify(fakeAsyncSuccess); // (a: number, b: number) => Promise<number>
  const failPromise = myPromisify(fakeAsyncFail);

  const sum = await addPromise(10, 20);
  assert.strictEqual(sum, 30);

  await assert.rejects(async () => {
    await failPromise('boom');
  }, /boom/);
});
