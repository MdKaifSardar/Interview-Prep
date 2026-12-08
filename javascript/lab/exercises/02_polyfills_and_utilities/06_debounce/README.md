# JS Drill 06: `debounce(fn, delay, options)` from Scratch (Q60)

## Problem Statement
Debouncing delays invoking `fn` until `delay` ms have elapsed since the last call — ideal for search inputs and resize events.

## Task
Implement `debounce(fn, delay, { leading = false } = {})` in `starter.js`:
- Clears any pending timer on each new call and schedules execution after `delay` ms.
- Preserves the caller's `this` context (`fn.apply(this, args)`) and latest arguments.
- Supports optional `{ leading: true }` (fires immediately on first call in burst, then resets after quiet window).
- Attaches a `.cancel()` method on the debounced function to clear any scheduled timer.

## Visual Example
```text
Calls:   run('a')  run('b')  run('c')  ----(30ms quiet)---->
Timer:   [reset]   [reset]   [30ms....] ──▶ fires once with ('c')

With { leading: true }:
Calls:   fn('1') ──▶ fires immediately ('1') | fn('2') ignored during 30ms window
```
