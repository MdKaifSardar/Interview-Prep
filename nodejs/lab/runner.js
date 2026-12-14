const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const EXERCISES_DIR = path.join(__dirname, 'exercises');
const TEMPLATES_DIR = path.join(__dirname, 'templates');

function getSections() {
  if (!fs.existsSync(EXERCISES_DIR)) return [];
  const entries = fs.readdirSync(EXERCISES_DIR)
    .filter(name => fs.statSync(path.join(EXERCISES_DIR, name)).isDirectory())
    .sort();

  const sections = [];
  for (const entry of entries) {
    const entryPath = path.join(EXERCISES_DIR, entry);
    // Support legacy flat drill folder if present
    if (fs.existsSync(path.join(entryPath, 'test.ts'))) {
      let defaultSec = sections.find(s => s.name === 'general');
      if (!defaultSec) {
        defaultSec = { name: 'general', num: null, drills: [] };
        sections.push(defaultSec);
      }
      defaultSec.drills.push(makeDrill(null, entry));
      continue;
    }

    const drills = fs.readdirSync(entryPath)
      .filter(name => {
        const fullPath = path.join(entryPath, name);
        return fs.statSync(fullPath).isDirectory() && fs.existsSync(path.join(fullPath, 'test.ts'));
      })
      .sort()
      .map(name => makeDrill(entry, name));

    if (drills.length > 0) {
      const match = entry.match(/^(\d+)_/);
      sections.push({
        name: entry,
        num: match ? parseInt(match[1], 10) : null,
        drills,
      });
    }
  }
  return sections;
}

function makeDrill(sectionName, drillName) {
  const match = drillName.match(/^(\d+)_/);
  const relTestPath = sectionName
    ? path.join('exercises', sectionName, drillName, 'test.ts')
    : path.join('exercises', drillName, 'test.ts');
  return {
    name: drillName,
    num: match ? parseInt(match[1], 10) : null,
    section: sectionName,
    relPath: sectionName ? `${sectionName}/${drillName}` : drillName,
    testPath: relTestPath,
  };
}

function printHelp(sections) {
  console.log('\n======================================================');
  console.log('       NODE.JS TECHNICAL INTERVIEW DRILLS RUNNER       ');
  console.log('======================================================');
  console.log('Usage:');
  console.log('  node runner.js <drill-number-or-name>              Run tests for starter.ts');
  console.log('  node runner.js <drill-number-or-name> --solution   Run tests for solution.ts');
  console.log('  node runner.js section <1|2|3|name> [--solution]   Run all drills in a section');
  console.log('  node runner.js all [--solution]                    Run tests for all drills');
  console.log('  node runner.js reset <drill|section <n>|all>       Reset starter.ts from templates/');
  console.log('  node runner.js list                                List all sections & drills\n');
  console.log('Flags:');
  console.log('  --solution, -s    Validate solution.ts instead of starter.ts\n');
  console.log('Available Sections & Drills:');
  for (const sec of sections) {
    console.log(`\n  [${sec.name}] (${sec.drills.length} drills)`);
    for (const d of sec.drills) {
      const tag = d.num !== null ? String(d.num).padStart(2, '0') : '--';
      console.log(`    [${tag}] ${d.name}`);
    }
  }
  console.log('\n======================================================\n');
}

function runTestFiles(testPaths, testEnv) {
  const res = spawnSync('node', ['--import', 'tsx', '--test', '--test-reporter=spec', ...testPaths], {
    stdio: 'inherit',
    cwd: __dirname,
    env: testEnv,
  });
  return res.status ?? 1;
}

function findSection(sections, query) {
  const q = query.toLowerCase().replace(/^s(\d+)$/, '$1');
  const numeric = /^\d+$/.test(q) ? parseInt(q, 10) : null;
  if (numeric !== null) {
    return sections.find(s => s.num === numeric) || sections[numeric - 1] || null;
  }
  return sections.find(s => s.name.toLowerCase().includes(q)) || null;
}

function findDrill(allDrills, query) {
  const q = query.toLowerCase();
  if (/^\d+$/.test(q)) {
    const num = parseInt(q, 10);
    return allDrills.find(d => d.num === num) || allDrills[num - 1] || null;
  }
  return allDrills.find(d => d.name.toLowerCase().includes(q) || d.relPath.toLowerCase().includes(q)) || null;
}

function resetDrills(drills) {
  let resetCount = 0;
  for (const d of drills) {
    const tplPath = d.section
      ? path.join(TEMPLATES_DIR, d.section, d.name, 'starter.ts')
      : path.join(TEMPLATES_DIR, d.name, 'starter.ts');
    const destPath = d.section
      ? path.join(EXERCISES_DIR, d.section, d.name, 'starter.ts')
      : path.join(EXERCISES_DIR, d.name, 'starter.ts');
    if (!fs.existsSync(tplPath)) {
      console.error(`  ❌ Missing template for ${d.relPath}`);
      continue;
    }
    fs.copyFileSync(tplPath, destPath);
    console.log(`  ↺ Reset ${d.relPath}/starter.ts`);
    resetCount++;
  }
  console.log(`\n✅ Reset ${resetCount}/${drills.length} starter file(s) from templates/.\n`);
  return resetCount === drills.length ? 0 : 1;
}

const args = process.argv.slice(2);
const sections = getSections();
const allDrills = sections.flatMap(s => s.drills);

const isSolution = args.includes('--solution') || args.includes('-s');
const cleanArgs = args.filter(a => a !== '--solution' && a !== '-s');

if (cleanArgs.length === 0 || cleanArgs[0] === 'list' || cleanArgs[0] === '--help' || cleanArgs[0] === '-h') {
  printHelp(sections);
  process.exit(0);
}

const target = cleanArgs[0].toLowerCase();
const targetMode = isSolution ? 'solution.ts' : 'starter.ts';
const testEnv = { ...process.env };
if (isSolution) {
  testEnv.TEST_SOLUTION = '1';
}

if (target === 'reset') {
  const sub = (cleanArgs[1] || '').toLowerCase();
  if (!sub) {
    console.error('\n❌ Specify a drill, section, or "all" (e.g. "node runner.js reset 02", "node runner.js reset section 1", "node runner.js reset all").\n');
    process.exit(1);
  }
  if (sub === 'all') {
    console.log(`\n↺ Resetting ALL ${allDrills.length} Node.js drills...\n`);
    process.exit(resetDrills(allDrills));
  }
  if (sub === 'section' || sub === 'sec') {
    const secQuery = cleanArgs[2];
    if (!secQuery) {
      console.error('\n❌ Specify a section number or name (e.g. "node runner.js reset section 1").\n');
      process.exit(1);
    }
    const sec = findSection(sections, secQuery);
    if (!sec) {
      console.error(`\n❌ No section matched "${secQuery}". Run "node runner.js list" to see options.\n`);
      process.exit(1);
    }
    console.log(`\n↺ Resetting Section: ${sec.name} (${sec.drills.length} drills)...\n`);
    process.exit(resetDrills(sec.drills));
  }
  const drill = findDrill(allDrills, sub);
  if (drill) {
    console.log(`\n↺ Resetting Drill: ${drill.relPath}...\n`);
    process.exit(resetDrills([drill]));
  }
  if (!/^\d+$/.test(sub)) {
    const sec = findSection(sections, sub);
    if (sec) {
      console.log(`\n↺ Resetting Section: ${sec.name} (${sec.drills.length} drills)...\n`);
      process.exit(resetDrills(sec.drills));
    }
  }
  console.error(`\n❌ No drill or section matched "${cleanArgs[1]}". Run "node runner.js list" to see options.\n`);
  process.exit(1);
}

if (target === 'all') {
  console.log(`\n🚀 Running validation across ALL ${allDrills.length} drills [Target: ${targetMode}]...\n`);
  process.exit(runTestFiles(allDrills.map(d => d.testPath), testEnv));
}

if (target === 'section' || target === 'sec') {
  const secQuery = cleanArgs[1];
  if (!secQuery) {
    console.error('\n❌ Specify a section number or name (e.g. "node runner.js section 1" or "node runner.js section systems").\n');
    process.exit(1);
  }
  const sec = findSection(sections, secQuery);
  if (!sec) {
    console.error(`\n❌ No section matched "${secQuery}". Run "node runner.js list" to see options.\n`);
    process.exit(1);
  }
  console.log(`\n📂 Running Section: ${sec.name} (${sec.drills.length} drills) [Target: ${targetMode}]...\n`);
  process.exit(runTestFiles(sec.drills.map(d => d.testPath), testEnv));
}

// Match single drill by drill number or partial name/path
let matched = null;
const isNumeric = /^\d+$/.test(target);
if (isNumeric) {
  const num = parseInt(target, 10);
  matched = allDrills.find(d => d.num === num) || allDrills[num - 1] || null;
} else {
  matched = allDrills.find(d => d.name.toLowerCase().includes(target) || d.relPath.toLowerCase().includes(target));
}

// Also allow shorthand section query like "node runner.js core" or "node runner.js s3"
if (!matched && !isNumeric) {
  const sec = findSection(sections, target);
  if (sec) {
    console.log(`\n📂 Running Section: ${sec.name} (${sec.drills.length} drills) [Target: ${targetMode}]...\n`);
    process.exit(runTestFiles(sec.drills.map(d => d.testPath), testEnv));
  }
}

if (!matched) {
  console.error(`\n❌ No drill or section matched "${target}". Run "node runner.js list" to see options.\n`);
  process.exit(1);
}

console.log(`\n🧪 Testing Drill: ${matched.relPath} [Target: ${targetMode}]...\n`);
process.exit(runTestFiles([matched.testPath], testEnv));
