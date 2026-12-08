# JS Drill 07: `throttle(fn, limit)` from Scratch (Q61)

## Problem Statement
Throttling guarantees a function executes at most once every `limit` milliseconds — critical for scroll listeners, resize events, and rate-limited button clicks.

## Task
Implement `throttle(fn, limit)` in `starter.js`:
- Invokes `fn` immediately on the first call, then ignores or trails subsequent calls until `limit` ms have passed.
- Preserves `this` context and forwards arguments.
- Supports a trailing invocation with the latest args if calls happened during cooldown (after `limit` ms elapses, the last pending call runs).
