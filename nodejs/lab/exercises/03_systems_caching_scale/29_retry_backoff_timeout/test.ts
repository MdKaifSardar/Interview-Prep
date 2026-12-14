// test.ts
import { test } from 'node:test';
import assert from 'node:assert';

type Target = typeof import('./starter');
const { withTimeout, retryWithBackoff }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-29: Retry with exponential backoff and AbortController timeout', async (t) => {
  await t.test('1. withTimeout aborts signal and rejects with TimeoutError when too slow', async () => {
    let aborted = false;
    await assert.rejects(
      () =>
        withTimeout(
          (signal) =>
            new Promise<string>((resolve) => {
              signal.addEventListener('abort', () => {
                aborted = true;
              });
              const timer = setTimeout(() => resolve('late'), 200);
              timer.unref();
            }),
          20,
        ),
      (err) => (err as Error).name === 'TimeoutError',
    );
    assert.strictEqual(aborted, true);
  });

  await t.test('2. retryWithBackoff retries transient errors with backoff and stops on non-retryable', async () => {
    let attempts = 0;
    const timestamps: number[] = [];
    const result = await retryWithBackoff(
      async () => {
        timestamps.push(Date.now());
        attempts++;
        if (attempts < 3) {
          throw Object.assign(new Error('transient'), { retryable: true });
        }
        return 'ok';
      },
      { retries: 3, baseDelayMs: 15, factor: 2 },
    );
    assert.strictEqual(result, 'ok');
    assert.strictEqual(attempts, 3);
    assert.ok(timestamps[2] - timestamps[0] >= 35);

    let fatalAttempts = 0;
    await assert.rejects(
      () =>
        retryWithBackoff(
          async () => {
            fatalAttempts++;
            throw Object.assign(new Error('bad request'), { status: 400 });
          },
          // err is `unknown` — narrow before reading .status
          { retries: 3, baseDelayMs: 10, shouldRetry: (err) => (err as { status?: number }).status !== 400 },
        ),
      /bad request/,
    );
    assert.strictEqual(fatalAttempts, 1);
  });
});
