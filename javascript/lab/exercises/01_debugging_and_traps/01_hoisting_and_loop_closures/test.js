const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { createMultipliers, collectDelayedIndices } = require(target);

test('JS-01: Loop closures and hoisting fixes preserve per-iteration bindings', async () => {
  const fns = createMultipliers(4);
  assert.deepStrictEqual(fns.map((fn) => fn()), [0, 2, 4, 6]);

  const indices = await collectDelayedIndices(4);
  assert.deepStrictEqual(indices, [0, 1, 2, 3]);
  assert.deepStrictEqual(await collectDelayedIndices(0), []);
});
