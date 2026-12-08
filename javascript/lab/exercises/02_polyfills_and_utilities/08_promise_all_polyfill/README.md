# JS Drill 08: `Promise.all` (`myPromiseAll`) from Scratch (Q62)

## Problem Statement
Implementing `Promise.all` tests core Promise mechanics: tracking completion count, preserving original input order regardless of completion speed, handling non-promise primitives, and rejecting immediately on the first failure.

## Task
Implement `myPromiseAll(iterable)` in `starter.js`:
- Accepts any iterable (such as an `Array`, `Set`, etc.).
- Resolves immediately to `[]` if the iterable is empty.
- Wraps non-promise values with `Promise.resolve(item)`.
- Resolves with an array of resolved values in **input order** once every item fulfills.
- Rejects immediately with the reason of the **first** rejected item.
