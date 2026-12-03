[⬅️ Previous: 09 · DSA in JavaScript](09-dsa-in-javascript.md) &nbsp;|&nbsp; [📋 Index](../javascript-interview-answers.md) &nbsp;|&nbsp; (end) ⏭️

---

## 10. Practical JS Modules & Web Coding

### 79. 🔴 P0 [Q] Implement deep array flattening (`flatten(arr, depth = Infinity)`) from scratch without `Array.prototype.flat()`.

> **TL;DR:** Recursively traverse elements, pushing non-arrays directly to `result` and recursing into nested arrays while `depth > 0`. Alternatively, an iterative stack preserves order without risking call-stack overflow on extremely deep arrays.

**💡 Core Concept & Explanation**
1. **Base Case (`depth <= 0`):** Stop unpacking and return a shallow copy (`arr.slice()`).
2. **Recursive Expansion:** Loop through items; if `Array.isArray(item)` and `depth > 0`, recursively flatten with `depth - 1` and spread/push into the result.
3. **Iterative Stack Alternative:** Maintain a stack of `[value, currentDepth]` pairs for arbitrarily deep structures without hitting V8's max call stack limit.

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

console.log(flatten([1, [2, [3, [4]], 5]], 1)); // [1, 2, [3, [4]], 5]
console.log(flatten([1, [2, [3, [4]], 5]]));    // [1, 2, 3, 4, 5]
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Spread Overflow:** Doing `result.push(...flatten(...))` on arrays with 100k+ items can exceed JS maximum call argument limits (`RangeError: Maximum call stack size exceeded`). Using a loop (`for (const sub of ...)` `result.push(sub)`) or `flattenIterative` avoids this.

---

### 80. 🔴 P0 [Q] Shape API response arrays: implement `groupBy(arr, key)` and `dedupeById(arr)` using `reduce()` and `Map`.

> **TL;DR:** API payloads often return flat arrays that UIs or services must group by category or deduplicate by primary key. `reduce()` builds grouped lookup objects in $O(n)$, while `Map` preserves insertion order and removes duplicate objects by `id` in $O(n)$.

**💡 Core Concept & Explanation**
- **`groupBy(arr, keyOrFn)`:** Support both a property string (`'role'`) and a selector function (`(item) => item.age >= 18 ? 'adult' : 'minor'`).
- **`dedupeById(arr)`:** Unlike `new Set(arr)` (which compares object references and fails when two distinct objects have the same `{ id: 1 }`), keying a `Map` by `item.id` deduplicates in $O(n)$ time while keeping either the first or latest occurrence.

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
- **Prototype Key Collision:** If `groupKey` happens to be `"constructor"` or `"toString"`, `acc[groupKey]` on a plain `{}` collides with `Object.prototype` methods! Using `Object.create(null)` or `Object.hasOwn(acc, groupKey)` avoids this classic bug.

---

### 81. 🟠 P1 [Q] Convert a flat array of relational records (`{ id, parentId }`) into a nested tree structure (`buildTree(items)`).

> **TL;DR:** Build the tree in $O(n)$ time using two passes with a `Map`: Pass 1 indexes every node by `id` with an empty `children: []` array; Pass 2 attaches each child to its parent's `children` array (or to `roots` if `parentId === null`).

**💡 Core Concept & Explanation**
- **Why not naive recursion?** Filtering `items.filter(x => x.parentId === id)` inside a recursive call takes $O(n^2)$ time.
- **Two-Pass Hash Map ($O(n)$):**
  1. Clone each item into a lookup `Map<id, node>` with `children: []` so we never mutate input objects.
  2. Iterate once more: if `parentId` is `null` (or parent doesn't exist), push into `roots`; otherwise push into `map.get(item.parentId).children`.

**🛠️ Code**

```javascript
function buildTree(items) {
  const nodeMap = new Map();
  const roots = [];

  // Pass 1: Clone and index all nodes
  for (const item of items) {
    nodeMap.set(item.id, { ...item, children: [] });
  }

  // Pass 2: Wire parent-child references
  for (const item of items) {
    const node = nodeMap.get(item.id);
    if (item.parentId === null || item.parentId === undefined) {
      roots.push(node);
    } else {
      const parent = nodeMap.get(item.parentId);
      if (parent) {
        parent.children.push(node);
      } else {
        roots.push(node); // Orphan fallback
      }
    }
  }

  return roots;
}
```

**⚠️ Interview Pitfall / Pro-Tip**
- **Order Independence:** Because Pass 1 indexes *all* nodes first, Pass 2 works even if a child record appears *before* its parent in the SQL query result!

---

### 82. 🟠 P1 [Q] Implement `deepEqual(a, b)` and safe nested object path lookup `get(obj, path, defaultValue)`.

> **TL;DR:** `deepEqual` compares primitives with `Object.is`, verifies both values are non-null objects with matching types/key counts, and recurses on keys. `get` splits string paths like `'a.b[0].c'` into tokens and walks safely without throwing on `null`/`undefined`.

**💡 Core Concept & Explanation**
- **`deepEqual(a, b)`:**
  1. Fast path: `if (Object.is(a, b)) return true;` (handles `NaN === NaN` and `-0 !== +0`).
  2. Reject if either is `null` or not `'object'`, or if one is an Array and the other isn't.
  3. Compare `Object.keys(a)` vs `Object.keys(b)` lengths, then verify `Object.hasOwn(b, key)` and `deepEqual(a[key], b[key])`.
- **`get(obj, path, defaultValue)`:** Normalize bracket notation `'a[0].b'` $\rightarrow$ `['a', '0', 'b']` and traverse step-by-step.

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
- **`{ a: undefined }` vs `{}`:** Always check `Object.hasOwn(b, key)` inside `deepEqual`! Otherwise `deepEqual({ a: undefined }, {})` falsely evaluates `undefined === undefined` and returns `true`.

---

### 83. 🔴 P0 [Q] Implement an async `retryWithBackoff(fn, retries, delayMs)` helper (with `sleep(ms)`).

> **TL;DR:** Wrap `await fn()` in a retry loop catching failures; on each failure, wait using an exponentially growing delay (`delayMs * 2 ** attempt`) via `await sleep(...)`, and re-throw the final error if all attempts fail.

**💡 Core Concept & Explanation**
- **Why Exponential Backoff?** Retrying immediately hammers a struggling server (thundering herd). Doubling the delay (`200ms` $\rightarrow$ `400ms` $\rightarrow$ `800ms`) gives transient network blips or rate-limited APIs time to recover.
- **Jitter (Production Bonus):** Adding small random jitter (`+ Math.random() * 100`) prevents thousands of clients from retrying in lockstep at the exact same millisecond.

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
- **Don't Retry Non-Retryable Errors:** In production, only retry transient failures (`503`, `429`, network timeouts). Never retry a `400 Bad Request` or `401 Unauthorized`!

---

### 84. 🔴 P0 [Q] Implement an async concurrency limiter (`runWithConcurrencyLimit(tasks, limit)`) to execute $N$ tasks with at most $K$ running in parallel.

> **TL;DR:** Spawn `Math.min(limit, tasks.length)` async worker loops that all pull the next task index from a shared `nextIndex++` counter, storing results at `results[currentIdx]` to preserve input order without exceeding `limit` active promises.

**💡 Core Concept & Explanation**
- **Why not `Promise.all(tasks.map(t => t()))`?** Firing 1,000 API calls or DB queries simultaneously exhausts connection pools, triggers `429` rate limits, or crashes browser tabs.
- **Worker Pool Pattern:**
  - `tasks` is an array of **functions returning Promises** (`() => fetch(...)`), *not* already-started Promises (because Promises start executing the instant they are constructed!).
  - Each worker pulls `const idx = nextIndex++`, awaits `tasks[idx]()`, writes `results[idx]`, and loops until `nextIndex >= tasks.length`.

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
- **Thread-Safety in JS:** Because JavaScript runs single-threaded until an `await` yields, `const currentIndex = nextIndex++` runs atomically before `await tasks[currentIndex]()`, so two workers can never grab the same index!

---

### 85. 🟠 P1 [Q] Implement `curry(fn)` (supporting partial application across multiple calls) and `Function.prototype.myBind()`.

> **TL;DR:** `curry(fn)` collects arguments in a closure until `args.length >= fn.length` (the function's declared arity), then invokes `fn.apply(this, args)`. `myBind` returns a wrapper function that merges preset and call-time arguments while preserving `this` (and `new` constructor behavior).

**💡 Core Concept & Explanation**
- **`curry(fn)`:** Uses `fn.length` (number of named parameters). If fewer arguments are provided, return a new function that concatenates old + new arguments and recurses.
- **`myBind(context, ...boundArgs)`:** Captures `fn = this` and combines `[...boundArgs, ...callArgs]`. If invoked with `new`, `this instanceof boundFn` is `true`, so `this` must point to the newly created instance rather than `context`.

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
- **`fn.length` Edge Case:** Functions with default parameters (`(a, b = 1) => ...`) or rest parameters (`(...nums) => ...`) have `fn.length` excluding parameters after the first default/rest! Always mention this limitation if asked.

---

### 86. 🔴 P0 [Q] Build a stale-request-safe search fetcher using `AbortController` and a `localStorage`/memory TTL wrapper (`createTtlStorage()`).

> **TL;DR:** Storing an active `AbortController` in closure state lets each new search call `controller.abort()` on the previous in-flight `fetch()` request, preventing slow older responses from overwriting newer UI results. A TTL storage wrapper stores `{ value, expiresAt }` and evicts expired entries lazily on `get()`.

**💡 Core Concept & Explanation**
- **Async Race Condition (`AbortController`):** If typing `"re"` takes `800ms` and typing `"react"` takes `150ms`, `"re"` resolves *last* and overwrites `"react"`'s results unless aborted or ignored.
- **TTL Storage Wrapper:** Store JSON `{ value, expiresAt: Date.now() + ttlMs }`. On `get(key)`, check `Date.now() > entry.expiresAt` and delete/return `null` if expired.

**🛠️ Code**

```javascript
function createSearchFetcher() {
  let activeController = null;

  return async function search(url) {
    if (activeController) {
      activeController.abort(); // Cancel previous in-flight request
    }
    activeController = new AbortController();

    try {
      const res = await fetch(url, { signal: activeController.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (err.name === 'AbortError') {
        return null; // Intentionally cancelled — not a real failure
      }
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
- **Swallowing Real Errors vs `AbortError`:** Always check `if (err.name === 'AbortError')` before swallowing errors—otherwise real network crashes or `500` responses get silently ignored!

---

[⬅️ Previous: 09 · DSA in JavaScript](09-dsa-in-javascript.md) &nbsp;|&nbsp; [📋 Index](../javascript-interview-answers.md) &nbsp;|&nbsp; (end) ⏭️
