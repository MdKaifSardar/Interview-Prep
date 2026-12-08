const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { deepClone } = require(target);

test('JS-11: deepClone clones nested objects, Date, RegExp, Map, Set, and circular refs', () => {
  const original = {
    num: 1,
    undef: undefined,
    nested: { arr: [1, { a: 2 }] },
    date: new Date('2026-01-01T00:00:00Z'),
    regex: /abc/gi,
    map: new Map([['k', { v: 10 }]]),
    set: new Set([{ id: 1 }]),
  };
  original.self = original;

  const cloned = deepClone(original);

  assert.notStrictEqual(cloned, original);
  assert.notStrictEqual(cloned.nested, original.nested);
  assert.notStrictEqual(cloned.nested.arr, original.nested.arr);
  assert.notStrictEqual(cloned.date, original.date);
  assert.strictEqual(cloned.date.getTime(), original.date.getTime());
  assert.notStrictEqual(cloned.regex, original.regex);
  assert.strictEqual(cloned.regex.source, 'abc');
  assert.strictEqual(cloned.regex.flags, 'gi');
  assert.strictEqual(cloned.self, cloned);

  cloned.nested.arr[1].a = 99;
  cloned.map.get('k').v = 999;
  assert.strictEqual(original.nested.arr[1].a, 2);
  assert.strictEqual(original.map.get('k').v, 10);
});
