const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
const querySql = fs.readFileSync(path.join(__dirname, 'query.sql'), 'utf8');
const targetFile = process.env.TEST_SOLUTION ? 'solution.sql' : 'starter.sql';
const ddlSql = fs.readFileSync(path.join(__dirname, targetFile), 'utf8').replace(/--.*$/gm, '').trim();

test('SQL-01: Composite index eliminates table scan and TEMP B-TREE sort (Q39)', () => {
  assert.ok(ddlSql.length > 0, `${targetFile} is empty — add CREATE INDEX statement`);

  const baseDb = new DatabaseSync(':memory:');
  baseDb.exec(schemaSql);
  const expectedRows = baseDb.prepare(querySql).all();
  assert.ok(expectedRows.length > 0);

  const db = new DatabaseSync(':memory:');
  db.exec(schemaSql);
  db.exec(ddlSql);

  const plan = db.prepare(`EXPLAIN QUERY PLAN ${querySql}`).all();
  const details = plan.map((r) => r.detail).join(' | ');

  assert.match(details, /SEARCH orders USING (COVERING )?INDEX/i, `Expected index seek, got: ${details}`);
  assert.doesNotMatch(details, /\bSCAN orders\b/i, `Full table scan must be eliminated: ${details}`);
  assert.doesNotMatch(details, /TEMP B-TREE FOR ORDER BY/i, `Temp sort must be eliminated: ${details}`);

  const actualRows = db.prepare(querySql).all();
  assert.deepStrictEqual(actualRows, expectedRows);
});
