# JS Drill 15: `deepEqual(a, b)` & Safe Path Lookup `get(obj, path)` (Q69)

## Problem Statement
Comparing nested objects by value and safely reading deep paths like `'user.profile.roles[0].name'` without throwing `Cannot read properties of undefined` are everyday JS utility staples.

## Task
Implement `deepEqual(a, b)` and `get(obj, path, defaultValue)` in `starter.js`:
1. **`deepEqual(a, b)`**:
   - Handles primitives (including `NaN` vs `NaN` via `Object.is`), `null`, arrays vs plain objects (note `[]` is NOT equal to `{}`), key count mismatches, and nested recursion.
2. **`get(obj, path, defaultValue)`**:
   - Supports dot + bracket paths (`'a.b[0].c'`) or array paths (`['a', 'b', '0', 'c']`).
   - Returns `defaultValue` when any intermediate segment is `null`/`undefined` or final value is `undefined` (must still return falsy values like `0`, `false`, or `''` if present!).

## Visual Example
```js
deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }) // -> true
deepEqual([], {})                                    // -> false
deepEqual(NaN, NaN)                                  // -> true

const obj = { user: { scores: [{ val: 0 }, { val: 42 }] } };
get(obj, 'user.scores[1].val', 99)                   // -> 42
get(obj, 'user.scores[0].val', 99)                   // -> 0  (NOT 99!)
get(obj, 'user.missing.x', 'fallback')               // -> 'fallback'
```
