const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
const targetFile = process.env.TEST_SOLUTION ? 'solution.sql' : 'starter.sql';
const ddlSql = fs.readFileSync(path.join(__dirname, targetFile), 'utf8').replace(/--.*$/gm, '').trim();

const ACTIVE_QUERY = `SELECT id, payload FROM jobs WHERE status = 'pending' AND deleted_at IS NULL`;
const EMAIL_QUERY = `SELECT id, email FROM jobs WHERE LOWER(email) = 'alice@example.com'`;

test('SQL-04: Partial and expression indexes avoid full table scans (PG Q9)', () => {
  assert.ok(ddlSql.length > 0, `${targetFile} is empty — add CREATE INDEX statements`);

  const db = new DatabaseSync(':memory:');
  db.exec(schemaSql);
  db.exec(ddlSql);

  const indexDefs = db
    .prepare(`SELECT sql FROM sqlite_master WHERE type = 'index' AND tbl_name = 'jobs' AND sql IS NOT NULL`)
    .all()
    .map((r) => r.sql.toLowerCase());

  assert.ok(
    indexDefs.some((sql) => sql.includes('where') && sql.includes('deleted_at is null')),
    'Must include a partial index with WHERE deleted_at IS NULL'
  );
  assert.ok(
    indexDefs.some((sql) => sql.includes('lower(email)')),
    'Must include an expression index on LOWER(email)'
  );

  const activePlan = db.prepare(`EXPLAIN QUERY PLAN ${ACTIVE_QUERY}`).all().map((r) => r.detail).join(' | ');
  assert.match(activePlan, /SEARCH jobs USING INDEX/i, `Active job query should use index: ${activePlan}`);
  assert.doesNotMatch(activePlan, /\bSCAN jobs\b/i, `Active job query must not SCAN: ${activePlan}`);

  const emailPlan = db.prepare(`EXPLAIN QUERY PLAN ${EMAIL_QUERY}`).all().map((r) => r.detail).join(' | ');
  assert.match(emailPlan, /SEARCH jobs USING INDEX/i, `Email lookup should use index: ${emailPlan}`);
  assert.doesNotMatch(emailPlan, /\bSCAN jobs\b/i, `Email lookup must not SCAN: ${emailPlan}`);

  const activeRows = db.prepare(ACTIVE_QUERY).all();
  assert.strictEqual(activeRows.length, 10);

  const alice = db.prepare(EMAIL_QUERY).all();
  assert.strictEqual(alice.length, 1);
  assert.strictEqual(alice[0].id, 42);
});
