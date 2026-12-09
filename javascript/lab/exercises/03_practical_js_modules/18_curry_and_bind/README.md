# JS Drill 18: `curry(fn)` & `Function.prototype.myBind` Polyfill (Q72)

## Problem Statement
Currying transforms `fn(a, b, c)` into `curried(a)(b)(c)` or `curried(a, b)(c)`, while implementing `Function.prototype.bind` tests closure context locking, partial argument application, AND `new` constructor behavior.

## Task
Implement `curry(fn)` and `Function.prototype.myBind` in `starter.js`:
1. **`curry(fn)`**: collects arguments across calls until `args.length >= fn.length`, then invokes `fn.apply(this, args)`.
2. **`Function.prototype.myBind(context, ...boundArgs)`**:
   - Returns a new function combining `boundArgs` with later call args (`...callArgs`).
   - When invoked normally, runs with `this === context`.
   - When invoked with `new` (`this instanceof boundFn`), keeps the newly constructed `this` rather than overriding it with `context`!

## Visual Example
- `const sum = curry((a, b, c) => a + b + c);`
  - `sum(1)(2)(3) === 6` and `sum(1, 2)(3) === 6`
- `function greet(greeting, end) { return `${greeting}, ${this.name}${end}`; }`
  - `const sayHi = greet.myBind({ name: 'Kaif' }, 'Hi');`
  - `sayHi('!')` → `'Hi, Kaif!'`
