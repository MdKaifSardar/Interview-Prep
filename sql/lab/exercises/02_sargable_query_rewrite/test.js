const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
const targetFile = process.env.TEST_SOLUTION ? 'solution.sql' : 'starter.sql';
const querySql = fs.readFileSync(path.join(__dirname, targetFile), 'utf8').replace(/--.*$/gm, '').trim();

const BASELINE_SLOW_SQL = `
  SELECT id, user_id, event_date, amount_cents
  FROM events
  WHERE strftime('%Y-%m', event_date) = '2026-05'
    AND amount_cents * 2 >= 2000
  ORDER BY event_date ASC, id ASC
`;

test('SQL-02: SARGable rewrite replaces table scan with index seek (Q38)', () => {
  assert.ok(querySql.length > 0 && !/WHERE\s+ORDER/i.test(querySql), `${targetFile} WHERE clause is incomplete`);

  const db = new DatabaseSync(':memory:');
  db.exec(schemaSql);

  const expectedRows = db.prepare(BASELINE_SLOW_SQL).all();
  assert.ok(expectedRows.length > 0);

  const plan = db.prepare(`EXPLAIN QUERY PLAN ${querySql}`).all();
  const details = plan.map((r) => r.detail).join(' | ');

  assert.match(details, /SEARCH events USING (COVERING )?INDEX/i, `Expected index seek, got: ${details}`);
  assert.doesNotMatch(details, /\bSCAN events\b/i, `Full table scan must be eliminated: ${details}`);

  const actualRows = db.prepare(querySql).all();
  assert.deepStrictEqual(actualRows, expectedRows);
});
