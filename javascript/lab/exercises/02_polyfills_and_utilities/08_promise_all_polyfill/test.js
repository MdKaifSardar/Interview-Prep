const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { myPromiseAll } = require(target);

const delayed = (val, ms) => new Promise((r) => setTimeout(() => r(val), ms));

test('JS-08: myPromiseAll preserves order, supports primitives/Set, and fast-rejects', async () => {
  assert.deepStrictEqual(await myPromiseAll([]), []);

  const ordered = await myPromiseAll([delayed('slow', 35), 42, delayed('fast', 5)]);
  assert.deepStrictEqual(ordered, ['slow', 42, 'fast']);

  const fromSet = await myPromiseAll(new Set([Promise.resolve(1), 2]));
  assert.deepStrictEqual(fromSet, [1, 2]);

  await assert.rejects(
    () => myPromiseAll([delayed('ok', 40), Promise.reject(new Error('first-fail'))]),
    /first-fail/
  );
});
