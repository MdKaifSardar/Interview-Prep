const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
const targetFile = process.env.TEST_SOLUTION ? 'solution.sql' : 'starter.sql';
const userSql = fs.readFileSync(path.join(__dirname, targetFile), 'utf8').replace(/--.*$/gm, '').trim();

test('SQL-06: Constraints, atomic ON CONFLICT upsert, and audit triggers (PG Q13, DBMS Q53)', () => {
  assert.ok(userSql.length > 0, `${targetFile} is empty — add trigger and upsert statements`);

  const db = new DatabaseSync(':memory:');
  db.exec(schemaSql);
  db.exec(userSql);

  const skuA = { ...db.prepare('SELECT sku, stock, updated_count FROM inventory WHERE sku = ?').get('SKU-A') };
  const skuC = { ...db.prepare('SELECT sku, stock, updated_count FROM inventory WHERE sku = ?').get('SKU-C') };

  assert.deepStrictEqual(skuA, { sku: 'SKU-A', stock: 15, updated_count: 1 });
  assert.deepStrictEqual(skuC, { sku: 'SKU-C', stock: 20, updated_count: 0 });

  const audits = db
    .prepare('SELECT sku, old_stock, new_stock FROM inventory_audit ORDER BY id ASC')
    .all()
    .map((r) => ({ ...r }));
  assert.deepStrictEqual(audits, [{ sku: 'SKU-A', old_stock: 10, new_stock: 15 }]);

  // CHECK (stock >= 0) rejects negative update atomically
  assert.throws(() => {
    db.exec(`UPDATE inventory SET stock = -1 WHERE sku = 'SKU-B'`);
  }, /CHECK constraint failed/i);
  const skuB = db.prepare('SELECT stock FROM inventory WHERE sku = ?').get('SKU-B');
  assert.strictEqual(skuB.stock, 5);
});
