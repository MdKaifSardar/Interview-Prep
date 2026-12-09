# JS Drill 11: `deepClone(value)` with Circular References (Q65)

## Problem Statement
`JSON.parse(JSON.stringify(obj))` breaks on `Date`, `RegExp`, `Map`, `Set`, `undefined`, and throws on circular references.

## Task
Implement `deepClone(value, seen = new WeakMap())` in `starter.js`:
- Returns primitives and functions unchanged.
- Deeply clones `Date`, `RegExp`, `Array`, `Map`, `Set`, and plain objects (creating fresh references so mutating the clone never mutates the original).
- Uses a `WeakMap` (`seen`) to handle **circular references** cleanly without infinite recursion.

## Visual Example
- `const obj = { nested: { a: 1 }, date: new Date(), map: new Map([['k', { v: 10 }]]) };`
- `obj.self = obj;` *(circular reference)*
- `const copy = deepClone(obj);`
- `copy.nested.a = 99` → `obj.nested.a` stays `1`
- `copy.self === copy` → `true` (points to cloned `copy`, not original `obj`)
