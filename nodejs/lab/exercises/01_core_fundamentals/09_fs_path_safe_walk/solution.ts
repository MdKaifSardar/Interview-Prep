// solution.ts
import fs from 'node:fs/promises';
import path from 'node:path';

export function resolveSafePath(rootDir: string, userPath: string): string {
  const base = path.resolve(rootDir);
  const target = path.resolve(base, userPath);
  if (target !== base && !target.startsWith(base + path.sep)) {
    throw new Error('Path traversal outside root directory is forbidden');
  }
  return target;
}

export async function walkFiles(rootDir: string, extFilter?: string): Promise<string[]> {
  const base = path.resolve(rootDir);
  const results: string[] = [];

  async function scan(currentDir: string): Promise<void> {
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
