# JS Drill 17: Bounded Async Concurrency (`runWithConcurrencyLimit`) (Q71)

## Problem Statement
Running `Promise.all(1000_fetches)` overwhelms browser connection limits (6 per host) and backend APIs. A bounded concurrency pool runs at most `limit` tasks concurrently while preserving output order.

## Task
Implement `runWithConcurrencyLimit(tasks, limit)` in `starter.js`:
- `tasks`: array of `() => Promise<T>` functions.
- `limit`: positive integer (`>= 1`, throw `RangeError` if `< 1` or non-integer).
- Runs at most `limit` promises concurrently using shared worker loop.
- Resolves to results array matching original `tasks` order.

## Visual Example
- **5 tasks with `limit = 2`:**
  - **Worker 1:** `[task 0 (30ms)]` → `[task 3 (5ms)]` → `[task 4 (15ms)]`
  - **Worker 2:** `[task 1 (10ms)]` → `[task 2 (25ms)]` → done
- Active count never exceeds `2`; result order stays `[res0, res1, res2, res3, res4]`
