# JS Drill 05: `Array.prototype.myReduce` Polyfill (Q59)

## Problem Statement
`Array.prototype.reduce` is one of the most tested JS polyfills because of subtle edge cases when `initialValue` is omitted or the array is empty/sparse.

## Task
Implement `Array.prototype.myReduce` inside `starter.js` (also exported as `{ install }` or attached when required):
- Must throw a `TypeError` if `callback` is not a function.
- Must throw a `TypeError` on an empty array when `initialValue` is omitted (`arguments.length < 2`).
- When `initialValue` is omitted, starts `acc` at the first present element (skipping holes in sparse arrays) and starts iterating from the next index.
- Calls `callback(acc, value, index, array)` for each present element.
