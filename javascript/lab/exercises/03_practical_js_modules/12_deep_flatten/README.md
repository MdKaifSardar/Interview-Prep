# JS Drill 12: Deep Array Flattening (`flatten`) Without `.flat()` (Q66)

## Problem Statement
Implementing `Array.prototype.flat(depth)` without built-in `.flat()` tests recursion/stack traversal, `depth` limits (`depth = 0`, `1`, `Infinity`), and non-mutation.

## Task
Implement `flatten(arr, depth = Infinity)` in `starter.js`:
- Does NOT use `Array.prototype.flat` or `Array.prototype.flatMap`.
- Flattens nested arrays up to `depth` levels deep (with `depth = 0`, returns a shallow copy).
- Does not mutate the input array.

## Visual Example
```js
const input = [1, [2, [3, [4]], 5]];

flatten(input, 0)         // -> [1, [2, [3, [4]], 5]]
flatten(input, 1)         // -> [1, 2, [3, [4]], 5]
flatten(input, 2)         // -> [1, 2, 3, [4], 5]
flatten(input)            // -> [1, 2, 3, 4, 5]  (depth = Infinity)
```
