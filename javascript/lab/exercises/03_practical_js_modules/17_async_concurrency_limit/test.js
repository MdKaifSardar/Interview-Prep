const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { runWithConcurrencyLimit } = require(target);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('JS-17: runWithConcurrencyLimit enforces parallel cap and preserves order', async () => {
  let active = 0;
  let maxActive = 0;

  const tasks = [30, 10, 25, 5, 15].map((ms, idx) => async () => {
    active++;
    maxActive = Math.max(maxActive, active);
    await sleep(ms);
    active--;
    return idx * 10;
  });

  const res = await runWithConcurrencyLimit(tasks, 2);
  assert.strictEqual(maxActive, 2);
  assert.deepStrictEqual(res, [0, 10, 20, 30, 40]);
  assert.deepStrictEqual(await runWithConcurrencyLimit([], 3), []);
  await assert.rejects(() => runWithConcurrencyLimit([], 0), RangeError);
});
