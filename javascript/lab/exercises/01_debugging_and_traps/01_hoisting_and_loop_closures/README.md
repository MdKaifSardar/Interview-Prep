# JS Drill 01: Fix `var` Hoisting & Async Loop Closure Bugs (Q52, Q53)

## Problem Statement
Classic JavaScript interviews test two scope traps:
1. `var` hoisting shadows/collides across function-wide blocks instead of block scope.
2. `for (var i = 0; ...)` inside async timers shares a single mutable binding, causing every callback to see `i === n`.

## Task
Fix the two buggy functions in `starter.js`:
- `createMultipliers(factors)` — returns an array of functions `[() => 0*1, () => 1*factor, ...]` or `fn()` returning `[0*factor, 1*factor, ...]` where index `i` multiplies by `factors[i]` without leaking `i`.
- `collectDelayedIndices(count)` — schedules `count` timers with `setTimeout` and resolves to `[0, 1, ..., count - 1]`.

## Visual Example
- ❌ With `var i`: `[() => i * 2, () => i * 2, ...]` → all read shared `i = 4` → `[8, 8, 8, 8]`
- ✅ With `let i`: `[() => 0 * 2, () => 1 * 2, ...]` → per-iteration scope → `[0, 2, 4, 6]`
- `await collectDelayedIndices(4)` → `[0, 1, 2, 3]`
