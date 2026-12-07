# Drill 27: Bounded Async Concurrency Pool

## Problem Statement
Calling `Promise.all(urls.map(fetchUrl))` on thousands of jobs launches all requests at once, exhausting database connection pools, file descriptors, or downstream rate limits.

## Task
Implement `runWithConcurrency(tasks, concurrency)` in `starter.js`:
- `tasks`: array of zero-argument functions `() => Promise<T>` (or sync value).
- `concurrency`: positive integer (`>= 1`); throw an Error if `< 1` or not a finite integer.
- Runs at most `concurrency` tasks in parallel at any point in time.
- Returns a Promise resolving to an array of results in the **same order** as `tasks`.
- If any task throws/rejects, the returned Promise rejects cleanly.
