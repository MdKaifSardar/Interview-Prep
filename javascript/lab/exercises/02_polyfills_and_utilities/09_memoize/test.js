const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { memoize } = require(target);

test('JS-09: memoize caches results across args, handles falsy outputs, and preserves this', () => {
  let runs = 0;
  const add = memoize((a, b) => {
    runs++;
    return a + b;
  });

  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(2, 3), 5);
  assert.strictEqual(add(0, 0), 0);
  assert.strictEqual(add(0, 0), 0);
  assert.strictEqual(runs, 2);

  let methodRuns = 0;
  const obj = {
    factor: 10,
    calc: memoize(function (x) {
      methodRuns++;
      return this.factor * x;
    }),
  };
  assert.strictEqual(obj.calc(3), 30);
  assert.strictEqual(obj.calc(3), 30);
  assert.strictEqual(methodRuns, 1);

  let customRuns = 0;
  const byId = memoize(
    (u) => {
      customRuns++;
      return u.name.toUpperCase();
    },
    (u) => u.id
  );
  assert.strictEqual(byId({ id: 1, name: 'alice' }), 'ALICE');
  assert.strictEqual(byId({ id: 1, name: 'ignored' }), 'ALICE');
  assert.strictEqual(customRuns, 1);
});
