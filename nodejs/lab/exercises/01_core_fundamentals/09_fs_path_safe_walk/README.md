# Drill 09: `fs/promises` Recursive Walk & `path` Traversal Guard (Q15, Q16)

## Problem Statement
Backend file handlers frequently fail on two real-world traps: using blocking `*Sync` filesystem APIs and allowing path traversal (`../../etc/passwd`) when joining user-supplied paths.

## Task
Implement `resolveSafePath(rootDir, userPath)` and `walkFiles(rootDir, extFilter)` in `starter.js`:

1. **`resolveSafePath(rootDir, userPath)`**
   - Resolves `rootDir` and joins/resolves `userPath` safely.
   - Throws an `Error` if the resolved target escapes `rootDir` (including sibling directory prefix tricks like `/tmp/root-evil` when `rootDir` is `/tmp/root`).
   - Returns the absolute resolved path when safe.

2. **`walkFiles(rootDir, extFilter)`** (async)
   - Recursively scans `rootDir` using `fs/promises` (`readdir` with `{ withFileTypes: true }`).
   - Returns a sorted array of relative file paths normalized with forward slashes (`/`), e.g. `['a.txt', 'sub/b.js']`.
   - If `extFilter` (e.g. `'.js'`) is provided, only includes files ending with that extension (`path.extname(name) === extFilter`).
