const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { withTimeout, retryWithBackoff } = require(target);

test('NODE-29: Retry with exponential backoff and AbortController timeout', async (t) => {
  await t.test('1. withTimeout aborts signal and rejects with TimeoutError when too slow', async () => {
    let aborted = false;
    await assert.rejects(
      () =>
        withTimeout(
          (signal) =>
            new Promise((resolve) => {
              signal.addEventListener('abort', () => {
                aborted = true;
              });
              const timer = setTimeout(() => resolve('late'), 200);
              timer.unref();
            }),
          20
        ),
      (err) => err.name === 'TimeoutError'
    );
    assert.strictEqual(aborted, true);
  });

  await t.test('2. retryWithBackoff retries transient errors with backoff and stops on non-retryable', async () => {
    let attempts = 0;
    const timestamps = [];
    const result = await retryWithBackoff(
      async () => {
        timestamps.push(Date.now());
        attempts++;
        if (attempts < 3) {
          const e = new Error('transient');
          e.retryable = true;
          throw e;
        }
        return 'ok';
      },
      { retries: 3, baseDelayMs: 15, factor: 2 }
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
            const err = new Error('bad request');
            err.status = 400;
            throw err;
          },
          { retries: 3, baseDelayMs: 10, shouldRetry: (err) => err.status !== 400 }
        ),
      /bad request/
    );
    assert.strictEqual(fatalAttempts, 1);
  });
});
