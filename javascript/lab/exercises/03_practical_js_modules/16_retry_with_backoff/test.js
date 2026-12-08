const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { sleep, retryWithBackoff } = require(target);

test('JS-16: sleep and retryWithBackoff retry failures with exponential delay', async () => {
  const start = Date.now();
  await sleep(15);
  assert.ok(Date.now() - start >= 10);

  let count = 0;
  const stamps = [];
  const val = await retryWithBackoff(async () => {
    stamps.push(Date.now());
    count++;
    if (count < 3) throw new Error('flaky');
    return 'success';
  }, 3, 15);

  assert.strictEqual(val, 'success');
  assert.strictEqual(count, 3);
  assert.ok(stamps[2] - stamps[0] >= 35);

  let failCount = 0;
  await assert.rejects(
    () =>
      retryWithBackoff(async () => {
        failCount++;
        throw new Error('always-fails');
      }, 2, 5),
    /always-fails/
  );
  assert.strictEqual(failCount, 3);
});
