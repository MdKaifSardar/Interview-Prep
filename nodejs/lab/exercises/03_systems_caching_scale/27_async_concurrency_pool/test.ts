// test.ts
import { test } from 'node:test';
import assert from 'node:assert';

type Target = typeof import('./starter');
const { runWithConcurrency }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

test('NODE-27: Bounded concurrency pool respects limit and preserves order', async (t) => {
  await t.test('1. Caps concurrent execution and preserves task output order', async () => {
    let active = 0;
    let peak = 0;

    const delays = [40, 10, 30, 5, 25, 15];
    const tasks = delays.map((ms, idx) => async () => {
      active++;
      peak = Math.max(peak, active);
      await sleep(ms);
      active--;
      return `job-${idx}`;
    });

    const out = await runWithConcurrency(tasks, 2); // T inferred as string
    assert.strictEqual(peak, 2);
    assert.deepStrictEqual(out, ['job-0', 'job-1', 'job-2', 'job-3', 'job-4', 'job-5']);
  });

  await t.test('2. Handles empty input, validation, and failure propagation', async () => {
    assert.deepStrictEqual(await runWithConcurrency([], 3), []);
    await assert.rejects(() => runWithConcurrency([], 0), /concurrency/i);
    await assert.rejects(
      () =>
        runWithConcurrency(
          [
            async () => 1,
            async () => {
              throw new Error('boom');
            },
          ],
          2,
        ),
      /boom/,
    );
  });
});
