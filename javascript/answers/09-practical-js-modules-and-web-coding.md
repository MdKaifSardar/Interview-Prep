[⬅️ Previous: 08 · Polyfills & Utilities](08-coding-challenges-and-polyfills.md) &nbsp;|&nbsp; [📋 Index](../javascript-interview-answers.md) &nbsp;|&nbsp; [Next: 10 · Array & String Practice ➡️](10-array-and-string-practice.md)

---

## 9. Practical JS Modules & Web Coding

### 66. 🔴 P0 [Q] Implement deep array flattening (`flatten(arr, depth = Infinity)`) from scratch without `Array.prototype.flat()`.

> **TL;DR:** Recursively traverse elements, pushing non-arrays directly to `result` and recursing into nested arrays while `depth > 0`. Alternatively, an iterative stack preserves order without risking call-stack overflow on extremely deep arrays.

**💡 Core Concept & Explanation**
1. **Base Case (`depth <= 0`):** Stop unpacking and return a shallow copy (`arr.slice()`).
2. **Recursive Expansion:** Loop through items; if `Array.isArray(item)` and `depth > 0`, recursively flatten with `depth - 1` and push items into the result.
3. **Iterative Stack Alternative:** Maintain a stack for arbitrarily deep structures without hitting V8's max call stack limit.

**🛠️ Code**

```javascript
function flatten(arr, depth = Infinity) {
  if (depth <= 0) return arr.slice();

  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...flatten(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

// Iterative Stack Version (No recursion stack overflow):
function flattenIterative(arr) {
  const stack = [...arr];
  const result = [];
  while (stack.length > 0) {
    const next = stack.pop();
    if (Array.isArray(next)) {
      stack.push(...next);
    } else {
      result.push(next);
    }
  }
  return result.reverse();
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Spread Overflow:** Doing `result.push(...flatten(...))` on arrays with 100k+ items can exceed JS maximum call argument limits (`RangeError`). Iterating with a `for...of` push loop avoids this.

---

### 67. 🔴 P0 [Q] Shape API response arrays: implement `groupBy(arr, key)` and `dedupeById(arr)` using `reduce()` and `Map`.

> **TL;DR:** API payloads often return flat arrays that UIs or services must group by category or deduplicate by primary key. `reduce()` builds grouped lookup objects in $O(n)$, while `Map` preserves insertion order and removes duplicate objects by `id` in $O(n)$.

**💡 Core Concept & Explanation**
- **`groupBy(arr, keyOrFn)`:** Support both a property string (`'role'`) and a selector function (`(item) => item.age >= 18 ? 'adult' : 'minor'`).
- **`dedupeById(arr)`:** Unlike `new Set(arr)` (which compares object references and fails when two distinct objects share `{ id: 1 }`), keying a `Map` by `item.id` deduplicates in $O(n)$ time.

**🛠️ Code**

```javascript
function groupBy(arr, keyOrFn) {
  return arr.reduce((acc, item) => {
    const groupKey = typeof keyOrFn === 'function' ? keyOrFn(item) : item[keyOrFn];
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(item);
    return acc;
  }, {});
}

// Note: Modern JS (ES2024 / Node 21+) also has Object.groupBy(arr, item => item.role)

function dedupeById(arr, keepLatest = false) {
  const seen = new Map();
  for (const item of arr) {
    if (keepLatest || !seen.has(item.id)) {
      seen.set(item.id, item);
    }
  }
  return Array.from(seen.values());
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Prototype Key Collision:** If `groupKey` is `"constructor"` or `"toString"`, `acc[groupKey]` on `{}` collides with `Object.prototype`. Use `Object.create(null)` or `Object.hasOwn(acc, groupKey)`.

---

### 68. 🟠 P1 [Q] Convert a flat array of relational records (`{ id, parentId }`) into a nested tree structure (`buildTree(items)`).

> **TL;DR:** Build the tree in $O(n)$ time using two passes with a `Map`: Pass 1 indexes every node by `id` with `children: []`; Pass 2 wires each child to its parent's `children` array (or `roots` when `parentId == null`).

**💡 Core Concept & Explanation**
- **Two-Pass Hash Map ($O(n)$ vs Naive $O(n^2)$):**
  1. Clone each item into `Map<id, node>` with `children: []` so input objects are never mutated.
  2. Iterate once more: attach children to `nodeMap.get(item.parentId).children` or `roots`.

**🛠️ Code**

```javascript
function buildTree(items) {
  const nodeMap = new Map();
  const roots = [];

  for (const item of items) {
    nodeMap.set(item.id, { ...item, children: [] });
  }

  for (const item of items) {
    const node = nodeMap.get(item.id);
    if (item.parentId === null || item.parentId === undefined) {
      roots.push(node);
    } else {
      const parent = nodeMap.get(item.parentId);
      if (parent) {
        parent.children.push(node);
      } else {
        roots.push(node);
      }
    }
  }

  return roots;
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Order Independence:** Because Pass 1 indexes *all* nodes first, Pass 2 works even if a child record appears *before* its parent in the input list.

---

### 69. 🟠 P1 [Q] Implement `deepEqual(a, b)` and safe nested object path lookup `get(obj, path, defaultValue)`.

> **TL;DR:** `deepEqual` compares primitives with `Object.is`, verifies both values are non-null objects with matching types/key counts, and recurses on keys. `get` normalizes paths like `'a.b[0].c'` and walks safely without throwing on `null`/`undefined`.

**💡 Core Concept & Explanation**
- **`deepEqual(a, b)`:** Use `Object.is(a, b)` for `NaN`/`-0`, guard `Array.isArray(a) !== Array.isArray(b)`, and verify `Object.hasOwn(b, key)`.
- **`get(obj, path, defaultValue)`:** Convert `'a[0].b'` $\rightarrow$ `['a', '0', 'b']` and traverse safely.

**🛠️ Code**

```javascript
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.hasOwn(b, key) || !deepEqual(a[key], b[key])) {
      return false;
    }
  }
  return true;
}

function get(obj, path, defaultValue) {
  if (obj == null) return defaultValue;
  const keys = Array.isArray(path)
    ? path
    : path.replace(/\[(\d+)\]/g, '.$1').split('.').filter(Boolean);

  let current = obj;
  for (const key of keys) {
    if (current == null) return defaultValue;
    current = current[key];
  }
  return current === undefined ? defaultValue : current;
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **`{ a: undefined }` vs `{}`:** Always check `Object.hasOwn(b, key)` inside `deepEqual` so missing keys are not confused with keys explicitly holding `undefined`.

---

### 70. 🔴 P0 [Q] Implement an async `retryWithBackoff(fn, retries, delayMs)` helper (with `sleep(ms)`).

> **TL;DR:** Wrap `await fn()` in a retry loop catching failures; on each failure, pause using exponentially increasing delay (`delayMs * 2 ** attempt`) via `await sleep(...)`, and re-throw the last error if all attempts fail.

**💡 Core Concept & Explanation**
- **Exponential Backoff:** Doubling the wait (`200ms` $\rightarrow$ `400ms` $\rightarrow$ `800ms`) prevents hammering struggling servers and avoids thundering-herd retries.

**🛠️ Code**

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retryWithBackoff(fn, retries = 3, delayMs = 200) {
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === retries) break;

      const backoff = delayMs * Math.pow(2, attempt);
      await sleep(backoff);
    }
  }

  throw lastError;
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Non-Retryable Errors:** In production, only retry transient failures (`503`, `429`, timeouts)—never retry `400` or `401` errors.

---

### 71. 🔴 P0 [Q] Implement an async concurrency limiter (`runWithConcurrencyLimit(tasks, limit)`) to execute N tasks with at most K running in parallel.

> **TL;DR:** Spawn `Math.min(limit, tasks.length)` async worker loops pulling indices from a shared `nextIndex++` counter, writing results to `results[currentIndex]` to preserve order without exceeding `limit` active promises.

**💡 Core Concept & Explanation**
- **Worker Pool Pattern:** `tasks` must be an array of thunk functions `() => fetch(...)` rather than already-invoked Promises (which start immediately on creation).

**🛠️ Code**

```javascript
async function runWithConcurrencyLimit(tasks, limit = 3) {
  if (tasks.length === 0) return [];
  const results = new Array(tasks.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < tasks.length) {
      const currentIndex = nextIndex++;
      results[currentIndex] = await tasks[currentIndex]();
    }
  }

  const workerCount = Math.min(limit, tasks.length);
  const workers = Array.from({ length: workerCount }, () => worker());
  await Promise.all(workers);

  return results;
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Single-Threaded Index Grab:** `const currentIndex = nextIndex++` executes synchronously before `await`, so two workers can never claim the same task index.

---

### 72. 🟠 P1 [Q] Implement `curry(fn)` (supporting partial application across multiple calls) and `Function.prototype.myBind()`.

> **TL;DR:** `curry(fn)` accumulates arguments in closures until `args.length >= fn.length` and calls `fn.apply(this, args)`. `myBind` merges preset and call-time arguments while preserving `this` and `new` constructor invocations.

**💡 Core Concept & Explanation**
- **`curry(fn)`:** Uses `fn.length` (function arity) to decide when enough arguments have been supplied.
- **`myBind(context, ...boundArgs)`:** Checks `this instanceof boundFn` so calling a bound function with `new` binds `this` to the new instance instead of `context`.

**🛠️ Code**

```javascript
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}

Function.prototype.myBind = function (context, ...boundArgs) {
  if (typeof this !== 'function') {
    throw new TypeError('Bind must be called on a function');
  }
  const fn = this;
  return function boundFn(...callArgs) {
    const isConstructorCall = this instanceof boundFn;
    return fn.apply(isConstructorCall ? this : context, [...boundArgs, ...callArgs]);
  };
};
```

**⚠️ Interview Pitfall / Pro-Tip**
- **`fn.length` Limitation:** Default parameters (`(a, b = 1) => ...`) and rest parameters (`(...args) => ...`) are excluded from `fn.length`.

---

### 73. 🔴 P0 [Q] Build a stale-request-safe search fetcher using `AbortController` and a `localStorage`/memory TTL wrapper (`createTtlStorage()`).

> **TL;DR:** Keep the active `AbortController` in closure state and abort any previous in-flight `fetch()` when a new search begins so slow stale responses never overwrite newer results. A TTL storage wrapper stores `{ value, expiresAt }` and evicts expired entries lazily on `get()`.

**💡 Core Concept & Explanation**
- **Async Race Condition (`AbortController`):** Cancels superseded network requests cleanly and distinguishes intentional `AbortError` from real failures.
- **TTL Storage:** Stores JSON `{ value, expiresAt: Date.now() + ttlMs }` and invalidates expired keys on read.

**🛠️ Code**

```javascript
function createSearchFetcher() {
  let activeController = null;

  return async function search(url) {
    if (activeController) {
      activeController.abort();
    }
    activeController = new AbortController();

    try {
      const res = await fetch(url, { signal: activeController.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (err.name === 'AbortError') return null;
      throw err;
    }
  };
}

function createTtlStorage(store = new Map()) {
  return {
    set(key, value, ttlMs) {
      const expiresAt = ttlMs ? Date.now() + ttlMs : null;
      store.set(key, JSON.stringify({ value, expiresAt }));
    },
    get(key) {
      const raw = store.get(key);
      if (!raw) return null;
      const { value, expiresAt } = JSON.parse(raw);
      if (expiresAt && Date.now() > expiresAt) {
        store.delete(key);
        return null;
      }
      return value;
    },
  };
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Check `err.name === 'AbortError'`:** Never catch and ignore *all* errors in `search()`—only ignore `AbortError` so real network or `500` errors still surface.

---

[⬅️ Previous: 08 · Polyfills & Utilities](08-coding-challenges-and-polyfills.md) &nbsp;|&nbsp; [📋 Index](../javascript-interview-answers.md) &nbsp;|&nbsp; [Next: 10 · Array & String Practice ➡️](10-array-and-string-practice.md)
