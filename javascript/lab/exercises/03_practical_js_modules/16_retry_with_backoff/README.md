# JS Drill 16: `sleep(ms)` & `retryWithBackoff(fn, retries, delayMs)` (Q70)

## Problem Statement
Transient network glitches should be retried with increasing backoff delays instead of immediately failing or hammering the server.

## Task
Implement `sleep(ms)` and `retryWithBackoff(fn, retries = 3, delayMs = 20)` in `starter.js`:
- `sleep(ms)`: returns a Promise resolving after `ms` milliseconds.
- `retryWithBackoff(fn, retries, delayMs)`: calls `fn()`, waiting `delayMs * (2 ** attempt)` ms between failed attempts up to `retries` retries (`1 + retries` total attempts). Re-throws the last error if all attempts fail.
