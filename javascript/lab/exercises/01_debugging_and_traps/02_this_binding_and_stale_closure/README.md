# JS Drill 02: Fix Detached `this` Binding & Stale Closures (Q54, Q58)

## Problem Statement
1. Extracting a method (`const fn = obj.greet`) or passing it as a callback detaches `this`, turning `this` into `undefined` (strict mode) or `globalThis`.
2. Capturing a primitive `let count = 0` inside an inner snapshot (`const current = count`) causes stale reads after state updates.

## Task
Fix the two bugs in `starter.js`:
- `createUserGreeting(name)` — returns `{ name, greet, invokeDetached }` where calling `const { greet } = createUserGreeting('Kaif'); greet()` STILL returns `'Hello, Kaif'`.
- `createCounter()` — returns `{ increment, logDeferred }` where `increment()` increments count and `logDeferred()` schedules a `setTimeout(..., 10)` that resolves to the **latest** count at execution time (not the stale value when `logDeferred` was called).

## Visual Example
```js
const { greet } = createUserGreeting('Alice');
greet(); // ❌ "Hello, undefined"  ──▶  ✅ "Hello, Alice"

const c = createCounter();
const pending = c.logDeferred(); // schedules timer
c.increment();                   // count = 1
c.increment();                   // count = 2
await pending;                   // ❌ 0 (stale snapshot)  ──▶  ✅ 2 (live count)
```
