# JS Drill 14: Flat Records to Nested Tree (`buildTree`) (Q68)

## Problem Statement
Relational DB tables store hierarchies as flat rows with `{ id, parentId }`, while UI components need nested `{ ...node, children: [...] }` trees built in $O(n)$ time.

## Task
Implement `buildTree(items)` in `starter.js`:
- Runs in $O(n)$ using a lookup `Map`.
- Clones items (adding `children: []`) so input objects are **not mutated**.
- Attaches any node whose `parentId == null` (or whose `parentId` doesn't exist) to the top-level roots array, preserving order.

## Visual Example
```text
Input:  [{ id: 1, parentId: null }, { id: 2, parentId: 1 }, { id: 3, parentId: 2 }]

Output:
  [{ id: 1, parentId: null, children: [
       { id: 2, parentId: 1, children: [
           { id: 3, parentId: 2, children: [] }
       ]}
  ]}]
```
