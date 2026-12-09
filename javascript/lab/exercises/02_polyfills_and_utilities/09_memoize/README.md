# JS Drill 09: `memoize(fn, keyResolver)` from Scratch (Q63)

## Problem Statement
Memoization caches expensive function outputs in a closure keyed by input arguments so repeated calls return instantly.

## Task
Implement `memoize(fn, keyResolver)` in `starter.js`:
- Caches return values using a `Map` (must use `cache.has(key)` so falsy results like `0`, `false`, or `undefined` are still cached!).
- Supports multiple arguments (defaults to `JSON.stringify(args)` when no `keyResolver` is provided; calls `keyResolver(...args)` when provided).
- Preserves `this` context (`fn.apply(this, args)`).
- Exposes `.cache` on the returned wrapper for inspection/clearing if needed.

## Visual Example
- `const add = memoize((a, b) => a + b);`
  - `add(0, 0)` → computes `0`, stores `cache.set('[0,0]', 0)`
  - `add(0, 0)` → `cache.has('[0,0]') === true` → returns `0` immediately (no recompute!)
- `const byId = memoize((u) => u.name.toUpperCase(), (u) => u.id);`
  - `byId({ id: 1, name: 'alice' })` → `'ALICE'` (cached under key `1`)
  - `byId({ id: 1, name: 'ignored' })` → `'ALICE'` (cache hit on key `1`)
