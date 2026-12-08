const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { deepEqual, get } = require(target);

test('JS-15: deepEqual and get handle nested structures, arrays, falsy values, and NaN', () => {
  assert.strictEqual(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), true);
  assert.strictEqual(deepEqual({ a: [1, 2] }, { a: [1, 3] }), false);
  assert.strictEqual(deepEqual([], {}), false);
  assert.strictEqual(deepEqual(NaN, NaN), true);
  assert.strictEqual(deepEqual({ a: 1 }, { a: 1, b: undefined }), false);

  const data = { user: { scores: [{ val: 0 }, { val: 42 }], active: false } };
  assert.strictEqual(get(data, 'user.scores[1].val'), 42);
  assert.strictEqual(get(data, ['user', 'scores', '0', 'val'], 99), 0);
  assert.strictEqual(get(data, 'user.active', true), false);
  assert.strictEqual(get(data, 'user.missing.deep', 'fallback'), 'fallback');
});
