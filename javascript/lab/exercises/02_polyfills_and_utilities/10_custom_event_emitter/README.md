# JS Drill 10: Custom `EventEmitter` (Pub/Sub Bus) (Q64)

## Problem Statement
Implementing a Pub/Sub `EventEmitter` tests closures, array mutation pitfalls during iteration, wrapper references for `.once()`, and `Map`-backed listener management.

## Task
Implement `class EventEmitter` in `starter.js`:
- `on(event, listener)` — attaches `listener` (throws `TypeError` if not a function) and returns `this`.
- `emit(event, ...args)` — invokes registered listeners synchronously in registration order over a shallow snapshot (`[...listeners]`), passing `this` and `...args`; returns `true` if listeners existed else `false`.
- `once(event, listener)` — fires at most once and unregisters itself before invoking `listener`; supports early removal via `off(event, listener)`.
- `off(event, listener)` — removes matching listener (including `.once()` wrappers via `._original`) and cleans empty event keys; returns `this`.
- `listenerCount(event)` — returns active count for `event` (`0` if none).
