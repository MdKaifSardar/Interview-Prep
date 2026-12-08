const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
require(target);

test('JS-05: Array.prototype.myReduce handles initialValue, sparse holes, and empty arrays', () => {
  assert.strictEqual([1, 2, 3, 4].myReduce((acc, v) => acc + v), 10);
  assert.strictEqual([1, 2, 3].myReduce((acc, v) => acc + v, 100), 106);
  // Explicit undefined as initialValue must be honored
  assert.strictEqual([1, 2].myReduce((acc, v, idx) => (idx === 0 ? acc : v), undefined), 2);
  // Sparse arrays skip holes
  // eslint-disable-next-line no-sparse-arrays
  assert.strictEqual([, , 5, , 10].myReduce((a, b) => a + b), 15);
  assert.strictEqual([].myReduce((a, b) => a + b, 42), 42);

  assert.throws(() => [].myReduce((a, b) => a + b), TypeError);
  assert.throws(() => [1, 2].myReduce('not-fn', 0), TypeError);
});
