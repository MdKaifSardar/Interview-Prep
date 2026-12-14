// test.ts
import { test } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

type Target = typeof import('./starter');
const { resolveSafePath, walkFiles }: Target = require(process.env.TEST_SOLUTION ? './solution' : './starter');

test('NODE-09: Safe path traversal guard and recursive fs/promises walk', async (t) => {
  await t.test('1. resolveSafePath permits nested paths and blocks traversal/prefix escapes', () => {
    const root = path.resolve(os.tmpdir(), 'safe-root');
    assert.strictEqual(
      resolveSafePath(root, 'nested/../sub/file.txt'),
      path.join(root, 'sub', 'file.txt'),
    );

    assert.throws(() => resolveSafePath(root, '../outside.txt'), /forbidden|escape|traversal/i);
    assert.throws(() => resolveSafePath(root, '../safe-root-evil/pwn.txt'), /forbidden|escape|traversal/i);
  });

  await t.test('2. walkFiles traverses directories asynchronously and applies extFilter', async () => {
    const tmpRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'walk-test-'));
    try {
      await fs.mkdir(path.join(tmpRoot, 'sub', 'deep'), { recursive: true });
      await fs.writeFile(path.join(tmpRoot, 'index.js'), 'a');
      await fs.writeFile(path.join(tmpRoot, 'notes.md'), 'b');
      await fs.writeFile(path.join(tmpRoot, 'sub', 'helper.js'), 'c');
      await fs.writeFile(path.join(tmpRoot, 'sub', 'deep', 'core.js'), 'd');

      const allFiles = await walkFiles(tmpRoot);
      assert.deepStrictEqual(allFiles, ['index.js', 'notes.md', 'sub/deep/core.js', 'sub/helper.js']);

      const jsOnly = await walkFiles(tmpRoot, '.js');
      assert.deepStrictEqual(jsOnly, ['index.js', 'sub/deep/core.js', 'sub/helper.js']);
    } finally {
      await fs.rm(tmpRoot, { recursive: true, force: true });
    }
  });
});
