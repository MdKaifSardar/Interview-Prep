# Drill 28: O(1) Bounded LRU + TTL Cache

## Problem Statement
A basic TTL cache without a size limit can grow until the Node.js heap runs out of memory (OOM). Production in-memory caches combine **TTL expiration** with **O(1) Least-Recently-Used (LRU) capacity eviction**.

## Task
Implement `class LruTtlCache` in `starter.js`:
- `constructor(maxSize)`: throw a `RangeError` if `maxSize < 1` or not an integer.
- `set(key, value, ttlMs)`: stores entry with optional expiration (`Date.now() + ttlMs` when `ttlMs != null`). Marks `key` as most-recently used. If capacity exceeds `maxSize` (after dropping expired keys or counting live entries), evicts the least-recently used entry in O(1) time.
- `get(key)`: returns `undefined` if missing or expired (deleting expired entry). Otherwise promotes `key` to most-recently used and returns its value.
- `has(key)`: returns `true` only if present and not expired.
- `size()`: returns count of active (non-expired) entries.
