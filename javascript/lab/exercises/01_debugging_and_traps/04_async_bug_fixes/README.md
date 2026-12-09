# JS Drill 04: Fix `await` in `forEach`, Error Handling & Async Race Conditions (Q57)

## Problem Statement
Three high-frequency async JavaScript bugs in interviews and production:
1. Calling `async` callbacks inside `Array.prototype.forEach()` does NOT `await` completion before returning.
2. Ignoring failed rejections or throwing inside unawaited operations drops failures.
3. Out-of-order async responses overwrite newer requests with stale results (race condition).

## Task
Fix all three functions in `starter.js`:
1. **`processSequentially(items, asyncWorker)`** — executes `asyncWorker(item)` one by one in order and returns the collected array of results (do not return early while `forEach` is still pending).
2. **`collectSafeResults(tasks)`** — awaits all task functions concurrently and returns `{ fulfilled: [...], rejected: [...] }` without crashing on rejections.
3. **`createLatestOnly(asyncFn)`** — wraps `asyncFn`; if multiple calls overlap, earlier slower calls do not overwrite later ones (`{ value, isStale }` or returns only latest / ignores stale — here return `{ call(arg) }` resolving to `undefined` if superseded by a newer call, or the value if still latest!).

## Visual Example
- `await processSequentially([30, 5, 10], worker)` → runs `30ms`, then `5ms`, then `10ms` → `[60, 10, 20]`
- `await collectSafeResults([() => 'a', () => Promise.reject(err), () => 'b'])` → `{ fulfilled: ['a', 'b'], rejected: [err] }`
- **Overlap race:** `call('stale', 40ms)` at `t=0ms` and `call('fresh', 10ms)` at `t=0ms` → fast call resolves `'fresh'`, slow call later resolves `undefined`
