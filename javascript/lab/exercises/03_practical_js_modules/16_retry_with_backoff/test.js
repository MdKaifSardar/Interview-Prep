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

  // Edge case 1: retries = 0 runs once and rejects immediately without sleeping
  let zeroRetryCalls = 0;
  const zeroStart = Date.now();
  await assert.rejects(
    () =>
      retryWithBackoff(async () => {
        zeroRetryCalls++;
        throw new Error('no-retries');
      }, 0, 50),
    /no-retries/
  );
  assert.strictEqual(zeroRetryCalls, 1);
  assert.ok(Date.now() - zeroStart < 40);

  // Edge case 2: immediate success on first try without backoff delay
  let fastCalls = 0;
  const fastStart = Date.now();
  const fastVal = await retryWithBackoff(async () => {
    fastCalls++;
    return 'instant';
  }, 3, 50);
  assert.strictEqual(fastVal, 'instant');
  assert.strictEqual(fastCalls, 1);
  assert.ok(Date.now() - fastStart < 40);

  // Edge case 3: re-throws the LAST error when attempts throw different errors
  let errIndex = 0;
  await assert.rejects(
    () =>
      retryWithBackoff(async () => {
        errIndex++;
        throw new Error(`err-${errIndex}`);
      }, 2, 5),
    /err-3/
  );
  assert.strictEqual(errIndex, 3);
});
