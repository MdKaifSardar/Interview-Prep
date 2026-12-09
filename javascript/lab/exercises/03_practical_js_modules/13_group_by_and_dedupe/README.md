# JS Drill 13: API Data Shaping (`groupBy` & `dedupeById`) (Q67)

## Problem Statement
Frontend and backend JS coding interviews routinely ask you to reshape raw API arrays cleanly using `reduce()` and `Map`.

## Task
Implement `groupBy(arr, keyOrFn)` and `dedupeById(arr)` in `starter.js`:
1. **`groupBy(arr, keyOrFn)`**:
   - Groups items into an object keyed by `item[keyOrFn]` (when `keyOrFn` is a string) or `keyOrFn(item)` (when function).
   - Uses `Object.create(null)` or `Object.prototype.hasOwnProperty` safely so keys like `'constructor'` or `'toString'` don't crash.
2. **`dedupeById(arr)`**:
   - Removes duplicate objects sharing the same `.id`, keeping the **first** occurrence in original order (or updating cleanly via `Map` without losing order).

## Visual Example
- Given `users = [{ id: 1, role: 'admin', name: 'A' }, { id: 2, role: 'user', name: 'B' }, { id: 1, role: 'admin', name: 'Dup' }]`
- `groupBy(users, 'role')` → `{ admin: [{ id: 1, role: 'admin', name: 'A' }, { id: 1, role: 'admin', name: 'Dup' }], user: [{ id: 2, role: 'user', name: 'B' }] }`
- `dedupeById(users)` → `[{ id: 1, role: 'admin', name: 'A' }, { id: 2, role: 'user', name: 'B' }]`
