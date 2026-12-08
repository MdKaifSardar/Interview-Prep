const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { buildTree } = require(target);

test('JS-14: buildTree constructs nested hierarchy in O(n) without mutating inputs', () => {
  const items = [
    { id: 3, parentId: 1, name: 'Grandchild-ish' },
    { id: 1, parentId: null, name: 'Root' },
    { id: 2, parentId: 1, name: 'Child-2' },
    { id: 4, parentId: 3, name: 'Leaf' },
  ];

  const tree = buildTree(items);
  assert.strictEqual(items[0].children, undefined);
  assert.strictEqual(tree.length, 1);
  assert.strictEqual(tree[0].id, 1);
  assert.deepStrictEqual(tree[0].children.map((c) => c.id), [3, 2]);
  assert.deepStrictEqual(tree[0].children[0].children.map((c) => c.id), [4]);
});
