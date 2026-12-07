# Drill 29: Resilient Retry with Backoff & `AbortController` Timeout

## Problem Statement
Calling flaky downstream APIs without timeouts leaks pending requests, and retrying immediately in a tight loop creates retry storms that keep struggling services down.

## Task
Implement `withTimeout(fn, timeoutMs)` and `retryWithBackoff(fn, options)` in `starter.js`:

1. **`withTimeout(fn, timeoutMs)`** (async)
   - Creates an `AbortController`, sets a timer for `timeoutMs`, and calls `fn(controller.signal)`.
   - If `timeoutMs` fires first, aborts the signal and rejects with an `Error` whose `name === 'TimeoutError'`.
   - Always clears the timeout timer in `finally` so no dangling timer leaks.

2. **`retryWithBackoff(fn, options = {})`** (async)
   - Supports `{ retries = 3, baseDelayMs = 20, factor = 2, maxDelayMs = 1000, timeoutMs, shouldRetry }`.
   - Calls `fn(signal)` (wrapped via `withTimeout` when `timeoutMs` is set).
   - Retries up to `retries` times (`1 + retries` total attempts) unless `shouldRetry(err)` returns `false`.
   - Waits `Math.min(maxDelayMs, baseDelayMs * (factor ** attempt))` ms between attempts.
