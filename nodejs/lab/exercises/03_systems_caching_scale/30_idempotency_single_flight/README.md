# Drill 30: Single-Flight Lock & `Idempotency-Key` Middleware (Q40)

## Problem Statement
1. **Cache Stampede:** When 50 concurrent requests miss cache for the same expensive key, they all compute the same query simultaneously.
2. **Duplicate Mutation Retries:** When a client retries a `POST /orders` request with the same `Idempotency-Key` (or double-clicks), the server must neither charge twice nor run overlapping mutations.

## Task
Implement `createSingleFlight()` and `createIdempotencyMiddleware(store)` in `starter.js`:

1. **`createSingleFlight()`**
   - Returns `{ run(key, fn) }`.
   - If `key` already has an active in-flight promise, returns that same promise so `fn` runs only once concurrently.
   - Removes `key` in `finally` when settled (resolved or rejected), allowing subsequent calls to execute fresh.

2. **`createIdempotencyMiddleware(store = new Map())`**
   - Skips safe methods (`GET`, `HEAD`, `OPTIONS`) or requests missing the `Idempotency-Key` header.
   - If `store.get(key)` is `COMPLETED`, replays `{ statusCode, body }` immediately without invoking `next()`.
   - If `store.get(key)` is `IN_PROGRESS`, responds `409 Conflict`.
   - Otherwise marks `IN_PROGRESS`, captures `res.json(body)` to persist `{ status: 'COMPLETED', statusCode, body }`, and releases the lock if the response finishes/closes without completing.
