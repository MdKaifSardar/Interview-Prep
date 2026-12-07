const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { processSequentially, collectSafeResults, createLatestOnly } = require(target);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test('JS-04: Fixes await-in-forEach, partial rejection handling, and async race conditions', async (t) => {
  await t.test('1. processSequentially awaits every item in strict order', async () => {
    const log = [];
    const out = await processSequentially([30, 5, 10], async (ms) => {
      await sleep(ms);
      log.push(ms);
      return ms * 2;
    });
    assert.deepStrictEqual(log, [30, 5, 10]);
    assert.deepStrictEqual(out, [60, 10, 20]);
  });

  await t.test('2. collectSafeResults separates fulfilled values and rejection errors cleanly', async () => {
    const res = await collectSafeResults([
      async () => 'a',
      async () => { throw new Error('fail-1'); },
      async () => 'b',
    ]);
    assert.deepStrictEqual(res.fulfilled, ['a', 'b']);
    assert.strictEqual(res.rejected.length, 1);
    assert.strictEqual(res.rejected[0].message, 'fail-1');
  });

  await t.test('3. createLatestOnly discards slower superseded responses', async () => {
    const latestFetch = createLatestOnly(async ({ value, delay }) => {
      await sleep(delay);
      return value;
    });

    const pSlow = latestFetch({ value: 'stale', delay: 40 });
    const pFast = latestFetch({ value: 'fresh', delay: 10 });

    const [slowRes, fastRes] = await Promise.all([pSlow, pFast]);
    assert.strictEqual(slowRes, undefined);
    assert.strictEqual(fastRes, 'fresh');
  });
});
