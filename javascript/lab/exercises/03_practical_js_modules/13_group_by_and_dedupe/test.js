const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { groupBy, dedupeById } = require(target);

test('JS-13: groupBy and dedupeById shape API collections safely', () => {
  const users = [
    { id: 1, role: 'admin', name: 'A' },
    { id: 2, role: 'user', name: 'B' },
    { id: 1, role: 'admin', name: 'Duplicate-A' },
    { id: 3, role: 'constructor', name: 'Edge' },
  ];

  const groupedByRole = groupBy(users, 'role');
  assert.strictEqual(groupedByRole.admin.length, 2);
  assert.strictEqual(groupedByRole.user.length, 1);
  assert.strictEqual(groupedByRole.constructor.length, 1);

  const groupedByFn = groupBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'));
  assert.deepStrictEqual(groupedByFn, { odd: [1, 3], even: [2, 4] });

  const deduped = dedupeById(users);
  assert.deepStrictEqual(deduped.map((u) => u.name), ['A', 'B', 'Edge']);
});
