# JS Drill 19: `AbortController` Search & TTL `localStorage` Wrapper (Q73)

## Problem Statement
Real-world web apps combine two resilience patterns:
1. Canceling previous in-flight search requests with `AbortController` so slow responses never overwrite newer queries.
2. Wrapping `localStorage` (or a compatible storage interface) with JSON serialization + TTL expiration.

## Task
Implement `createAbortableSearch(fetcher)` and `createTtlStorage(storage)` in `starter.js`:

1. **`createAbortableSearch(fetcher)`**:
   - Returns an async `search(query)` function.
   - Before invoking `fetcher(query, signal)`, aborts any still-pending previous `AbortController`.
   - If a call is aborted (`err.name === 'AbortError'`), resolves to `undefined` instead of throwing; real errors still reject.

2. **`createTtlStorage(storage)`**:
   - Accepts a storage object `{ getItem, setItem, removeItem }` (defaults to an in-memory `Map`-backed store if omitted).
   - `set(key, value, ttlMs)`: persists JSON `{ value, expiresAt: Date.now() + ttlMs }`.
   - `get(key)`: returns stored value if present and not expired (`Date.now() < expiresAt`), otherwise calls `removeItem(key)` and returns `null`.
   - `remove(key)`: delegates to `storage.removeItem(key)`.

## Visual Example
- **Abortable search:**
  - `search('slow')` → starts fetch 1 (`signal1`)
  - `search('fast')` → aborts `signal1` (`p1` resolves `undefined`) → fetch 2 resolves `'res:fast'`
- **TTL storage:** `ttlStore.set('token', { user: 'kaif' }, 30)`
  - `t = 10ms` → `ttlStore.get('token')` === `{ user: 'kaif' }`
  - `t = 45ms` → `ttlStore.get('token')` === `null` *(expired & deleted from storage)*
