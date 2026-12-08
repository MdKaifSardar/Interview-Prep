# JS Drill 11: `deepClone(value)` with Circular References (Q65)

## Problem Statement
`JSON.parse(JSON.stringify(obj))` breaks on `Date`, `RegExp`, `Map`, `Set`, `undefined`, and throws on circular references.

## Task
Implement `deepClone(value, seen = new WeakMap())` in `starter.js`:
- Returns primitives and functions unchanged.
- Deeply clones `Date`, `RegExp`, `Array`, `Map`, `Set`, and plain objects (creating fresh references so mutating the clone never mutates the original).
- Uses a `WeakMap` (`seen`) to handle **circular references** cleanly without infinite recursion.
