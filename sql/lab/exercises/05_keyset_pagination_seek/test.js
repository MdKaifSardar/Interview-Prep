const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
const targetFile = process.env.TEST_SOLUTION ? 'solution.sql' : 'starter.sql';
const querySql = fs.readFileSync(path.join(__dirname, targetFile), 'utf8').replace(/--.*$/gm, '').trim();

test('SQL-05: Keyset seek pagination handles tie-breakers with index seek (Q40)', () => {
  assert.ok(querySql.length > 0 && !/WHERE\s+ORDER/i.test(querySql), `${targetFile} WHERE clause is incomplete`);

  const db = new DatabaseSync(':memory:');
  db.exec(schemaSql);

  const plan = db.prepare(`EXPLAIN QUERY PLAN ${querySql}`).all();
  const details = plan.map((r) => r.detail).join(' | ');

  assert.match(details, /SEARCH posts USING (COVERING )?INDEX/i, `Expected index seek, got: ${details}`);
  assert.doesNotMatch(details, /\bSCAN posts\b/i, `Must not full-scan posts: ${details}`);
  assert.doesNotMatch(details, /TEMP B-TREE FOR ORDER BY/i, `Must not temp-sort: ${details}`);

  const rows = db.prepare(querySql).all();
  // Must NOT drop id=49 and id=48 that share '2026-06-10 12:00:00' with cursor id=50!
  assert.deepStrictEqual(rows.map((r) => r.id), [49, 48, 47]);
});
