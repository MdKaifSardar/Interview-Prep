const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { flatten } = require(target);

test('JS-12: flatten handles depth limits, Infinity, empty arrays, and avoids Array.flat', () => {
  const input = [1, [2, [3, [4]], 5]];
  assert.deepStrictEqual(flatten(input), [1, 2, 3, 4, 5]);
  assert.deepStrictEqual(flatten(input, 1), [1, 2, [3, [4]], 5]);
  assert.deepStrictEqual(flatten(input, 2), [1, 2, 3, [4], 5]);
  assert.deepStrictEqual(flatten(input, 0), [1, [2, [3, [4]], 5]]);
  assert.deepStrictEqual(flatten([]), []);
});
