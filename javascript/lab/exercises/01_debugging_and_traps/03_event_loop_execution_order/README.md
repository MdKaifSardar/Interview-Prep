# JS Drill 03: Event Loop, `async/await` & Microtask Order (Q55, Q56)

## Problem Statement
In JavaScript runtimes, synchronous code runs to completion first, followed by draining the microtask queue (`Promise.then`, `await` continuations, `queueMicrotask`), before macrotasks (`setTimeout(..., 0)`) execute.

## Task
Implement `collectJsEventLoopOrder()` in `starter.js`:
Schedule operations using real `setTimeout(..., 0)`, `Promise.resolve().then(...)`, an `async` function with `await`, and synchronous code, returning a Promise resolving to:
`['sync_1', 'async_sync_part', 'sync_2', 'promise_microtask', 'async_after_await', 'setTimeout_0']`
*(Hint: Code inside an `async` function before its first `await` executes synchronously when called.)*

## Visual Example
```text
1. Call Stack (sync)      : 'sync_1' -> 'async_sync_part' -> 'sync_2'
2. Microtask Queue        : 'promise_microtask' -> 'async_after_await'
3. Macrotask Queue (0ms)  : 'setTimeout_0'

await collectJsEventLoopOrder()
// ['sync_1', 'async_sync_part', 'sync_2', 'promise_microtask', 'async_after_await', 'setTimeout_0']
```
