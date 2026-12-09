# JS Drill 16: `sleep(ms)` & `retryWithBackoff(fn, retries, delayMs)` (Q70)

## Problem Statement
Transient network glitches should be retried with increasing backoff delays instead of immediately failing or hammering the server.

## Task
Implement `sleep(ms)` and `retryWithBackoff(fn, retries = 3, delayMs = 20)` in `starter.js`:
- `sleep(ms)`: returns a Promise resolving after `ms` milliseconds.
- `retryWithBackoff(fn, retries, delayMs)`: calls `fn()`, waiting `delayMs * (2 ** attempt)` ms between failed attempts up to `retries` retries (`1 + retries` total attempts). Re-throws the last error if all attempts fail.

## Visual Example
- `retryWithBackoff(fn, retries = 3, delayMs = 15)`:
  - **Attempt 1 (`0ms`):** fails → wait `15ms` (`15 * 2^0`)
  - **Attempt 2 (`15ms`):** fails → wait `30ms` (`15 * 2^1`)
  - **Attempt 3 (`45ms`):** succeeds → returns `'success'`!
