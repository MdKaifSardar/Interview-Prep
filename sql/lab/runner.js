const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { DatabaseSync } = require('node:sqlite');

const EXERCISES_DIR = path.join(__dirname, 'exercises');

function getDrills() {
  if (!fs.existsSync(EXERCISES_DIR)) return [];
  return fs.readdirSync(EXERCISES_DIR)
    .filter(file => {
      const fullPath = path.join(EXERCISES_DIR, file);
      return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, 'test.js'));
    })
    .sort();
}

function printHelp(drills) {
  console.log('\n======================================================');
  console.log('    SQL OPTIMIZATION & ENGINE INTERNALS LAB RUNNER    ');
  console.log('======================================================');
  console.log('Usage:');
  console.log('  node runner.js <drill-number-or-name>             Grade starter.sql');
  console.log('  node runner.js <drill-number-or-name> --run       Execute & show EXPLAIN QUERY PLAN');
  console.log('  node runner.js <drill-number-or-name> --solution  Run reference solution & show plan');
  console.log('  node runner.js all                                Grade all starter.sql drills');
  console.log('  node runner.js test-solutions                     Verify all reference solutions');
  console.log('  node runner.js list                               List all available drills\n');
  console.log('Available Drills:');
  drills.forEach((drill, idx) => {
    console.log(`  [${String(idx + 1).padStart(2, '0')}] ${drill}`);
  });
  console.log('======================================================\n');
}

function splitSqlStatements(sql) {
  return sql
    .split(';')
    .map(s => s.trim())
    .filter(Boolean);
}

const args = process.argv.slice(2);
const drills = getDrills();

if (args.length === 0 || args[0] === 'list' || args[0] === '--help') {
  printHelp(drills);
  process.exit(0);
}

const target = args[0].toLowerCase();
const isRunOnly = args.includes('--run');
const isSolution = args.includes('--solution');

if (target === 'all' || target === 'test-solutions') {
  const solMode = target === 'test-solutions';
  console.log(`\n🚀 Running validation across ALL ${drills.length} SQL drills [${solMode ? 'Reference Solutions' : 'starter.sql'}]...\n`);
  const testFiles = drills.map(d => path.join('exercises', d, 'test.js'));
  const env = solMode ? { ...process.env, TEST_SOLUTION: '1' } : process.env;
  const res = spawnSync('node', ['--test', '--test-reporter=spec', ...testFiles], {
    stdio: 'inherit',
    cwd: __dirname,
    env
  });
  process.exit(res.status ?? 1);
}

let matched = null;
const numeric = parseInt(target, 10);
if (!isNaN(numeric) && numeric >= 1 && numeric <= drills.length) {
  matched = drills[numeric - 1];
} else {
  matched = drills.find(d => d.toLowerCase().includes(target));
}

if (!matched) {
  console.error(`\n❌ No drill matched "${target}". Run "node runner.js list" to see options.\n`);
  process.exit(1);
}

const drillDir = path.join(EXERCISES_DIR, matched);

if (isRunOnly || isSolution) {
  const sqlFileName = isSolution ? 'solution.sql' : 'starter.sql';
  console.log(`\n📊 Inspecting SQL from: exercises/${matched}/${sqlFileName}\n`);

  const schemaPath = path.join(drillDir, 'schema.sql');
  const userSqlPath = path.join(drillDir, sqlFileName);
  const queryPath = path.join(drillDir, 'query.sql');

  if (!fs.existsSync(userSqlPath)) {
    console.error(`❌ File not found: ${userSqlPath}`);
    process.exit(1);
  }

  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  const rawUserSql = fs.readFileSync(userSqlPath, 'utf8').replace(/--.*$/gm, '').trim();

  if (!rawUserSql) {
    console.log(`⚠️  ${sqlFileName} is empty! Write your SQL in that file first.\n`);
    process.exit(0);
  }

  try {
    const db = new DatabaseSync(':memory:');
    db.exec(schemaSql);

    if (fs.existsSync(queryPath)) {
      db.exec(rawUserSql);
      const queries = splitSqlStatements(fs.readFileSync(queryPath, 'utf8').replace(/--.*$/gm, ''));
      queries.forEach((q, idx) => {
        console.log(`🔎 EXPLAIN QUERY PLAN (Query ${idx + 1}):`);
        console.table(db.prepare(`EXPLAIN QUERY PLAN ${q}`).all().map(r => ({ detail: r.detail })));
        const rows = db.prepare(q).all();
        console.log(`✅ Returned ${rows.length} row(s):\n`);
        if (rows.length > 0) console.table(rows.slice(0, 10));
      });
    } else if (/^\s*select\b/i.test(rawUserSql)) {
      console.log('🔎 EXPLAIN QUERY PLAN:');
      console.table(db.prepare(`EXPLAIN QUERY PLAN ${rawUserSql}`).all().map(r => ({ detail: r.detail })));
      const rows = db.prepare(rawUserSql).all();
      console.log(`✅ Query returned ${rows.length} row(s):\n`);
      if (rows.length > 0) console.table(rows.slice(0, 10));
    } else {
      db.exec(rawUserSql);
      console.log('✅ DDL / DML statements executed cleanly.\n');
    }
  } catch (err) {
    console.error(`❌ SQL Execution Error: ${err.message}\n`);
    process.exit(1);
  }
  process.exit(0);
}

console.log(`\n🧪 Testing SQL Drill: ${matched}...\n`);
const testPath = path.join('exercises', matched, 'test.js');
const res = spawnSync('node', ['--test', '--test-reporter=spec', testPath], {
  stdio: 'inherit',
  cwd: __dirname,
  env: process.env
});
process.exit(res.status ?? 1);
