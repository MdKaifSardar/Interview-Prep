const fs = require('fs/promises');
const path = require('path');

function resolveSafePath(rootDir, userPath) {
  const base = path.resolve(rootDir);
  const target = path.resolve(base, userPath);
  if (target !== base && !target.startsWith(base + path.sep)) {
    throw new Error('Path traversal outside root directory is forbidden');
  }
  return target;
}

async function walkFiles(rootDir, extFilter) {
  const base = path.resolve(rootDir);
  const results = [];

  async function scan(currentDir) {
    const entries = await fs.readdir(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        await scan(fullPath);
      } else if (entry.isFile()) {
        if (!extFilter || path.extname(entry.name) === extFilter) {
          const rel = path.relative(base, fullPath).split(path.sep).join('/');
          results.push(rel);
        }
      }
    }
  }

  await scan(base);
  return results.sort();
}

module.exports = { resolveSafePath, walkFiles };
