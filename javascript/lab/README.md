# JavaScript Technical Interview Hands-On Lab

A zero-dependency, 100% local coding workspace for all high-ROI JavaScript interview coding questions **not covered by LeetCode** (debugging traps, JS polyfills, async concurrency, and practical frontend/module utilities).

---

## Quick Start

```bash
cd "e:\CSE\interview prep\javascript\lab"

node runner.js list              # List all 3 sections & 19 drills
node runner.js 06                # Test your starter.js for Drill 06 (debounce)
node runner.js section 2         # Run all Polyfills & Utilities drills
node runner.js all               # Run all 19 drills
node runner.js all --solution    # Verify all reference solutions
node runner.js reset 15          # Reset Drill 15 starter.js to original template
node runner.js reset section 3   # Reset all Section 3 starter.js files
node runner.js reset all         # Reset all 19 starter.js files
```

---

## Drill Catalog (19 Non-LeetCode Coding Drills)

### 1. Output & Debugging Traps (4 Drills)
*Folder: [`exercises/01_debugging_and_traps/`](./exercises/01_debugging_and_traps/) — Fix hoisting, loop closures, `this` binding, event-loop ordering, and async race conditions.*

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **01** | [`01_hoisting_and_loop_closures`](./exercises/01_debugging_and_traps/01_hoisting_and_loop_closures/) | Q52, Q53 | Fix `var` hoisting trap and `for (var i...)` async loop closure bug |
| **02** | [`02_this_binding_and_stale_closure`](./exercises/01_debugging_and_traps/02_this_binding_and_stale_closure/) | Q54, Q58 | Fix detached callback `this` binding and stale closure state |
| **03** | [`03_event_loop_execution_order`](./exercises/01_debugging_and_traps/03_event_loop_execution_order/) | Q55, Q56 | Sync vs `Promise` / `async-await` microtasks vs `setTimeout` macrotasks |
| **04** | [`04_async_bug_fixes`](./exercises/01_debugging_and_traps/04_async_bug_fixes/) | Q57 | Fix `await` inside `forEach()`, unhandled rejections, and async race conditions |

### 2. High-Yield Polyfills & Core Utilities (7 Drills)
*Folder: [`exercises/02_polyfills_and_utilities/`](./exercises/02_polyfills_and_utilities/) — Classic JS machine-coding polyfills built from scratch.*

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **05** | [`05_array_reduce_polyfill`](./exercises/02_polyfills_and_utilities/05_array_reduce_polyfill/) | Q59 | `Array.prototype.myReduce` with empty array & sparse/missing `initialValue` handling |
| **06** | [`06_debounce`](./exercises/02_polyfills_and_utilities/06_debounce/) | Q60 | Closure-based `debounce(fn, delay, { leading })` preserving `this` + `.cancel()` |
| **07** | [`07_throttle`](./exercises/02_polyfills_and_utilities/07_throttle/) | Q61 | Interval-gated `throttle(fn, limit)` preserving `this` and args |
| **08** | [`08_promise_all_polyfill`](./exercises/02_polyfills_and_utilities/08_promise_all_polyfill/) | Q62 | `myPromiseAll(iterable)` with order preservation, fast-reject, and non-promise items |
| **09** | [`09_memoize`](./exercises/02_polyfills_and_utilities/09_memoize/) | Q63 | `memoize(fn, keyResolver)` caching results across calls with `this` forwarding |
| **10** | [`10_custom_event_emitter`](./exercises/02_polyfills_and_utilities/10_custom_event_emitter/) | Q64 | `EventEmitter` (`on`, `emit`, `once`, `off`, `listenerCount`) |
| **11** | [`11_deep_clone`](./exercises/02_polyfills_and_utilities/11_deep_clone/) | Q65 | `deepClone(value)` supporting objects, arrays, `Date`, `RegExp`, `Map`, `Set` & circular refs |

### 3. Practical JS Modules & Web Coding (8 Drills)
*Folder: [`exercises/03_practical_js_modules/`](./exercises/03_practical_js_modules/) — Real-world frontend & utility engineering problems.*

| # | Folder | Target Questions | Skills Tested |
| :-: | :--- | :--- | :--- |
| **12** | [`12_deep_flatten`](./exercises/03_practical_js_modules/12_deep_flatten/) | Q66 | Recursive/iterative `flatten(arr, depth = Infinity)` without `.flat()` |
| **13** | [`13_group_by_and_dedupe`](./exercises/03_practical_js_modules/13_group_by_and_dedupe/) | Q67 | `groupBy(arr, keyOrFn)` and `dedupeById(arr)` using `reduce` & `Map` |
| **14** | [`14_flat_to_tree`](./exercises/03_practical_js_modules/14_flat_to_tree/) | Q68 | $O(n)$ `buildTree(items)` converting `{ id, parentId }` lists into nested trees |
| **15** | [`15_deep_equal_and_get`](./exercises/03_practical_js_modules/15_deep_equal_and_get/) | Q69 | `deepEqual(a, b)` and nested path lookup `get(obj, path, defaultValue)` |
| **16** | [`16_retry_with_backoff`](./exercises/03_practical_js_modules/16_retry_with_backoff/) | Q70 | `sleep(ms)` and async `retryWithBackoff(fn, retries, delayMs)` |
| **17** | [`17_async_concurrency_limit`](./exercises/03_practical_js_modules/17_async_concurrency_limit/) | Q71 | `runWithConcurrencyLimit(tasks, limit)` worker pool preserving output order |
| **18** | [`18_curry_and_bind`](./exercises/03_practical_js_modules/18_curry_and_bind/) | Q72 | `curry(fn)` multi-call partial application and `Function.prototype.myBind` |
| **19** | [`19_abort_fetch_and_ttl_storage`](./exercises/03_practical_js_modules/19_abort_fetch_and_ttl_storage/) | Q73 | Stale-request-safe `createAbortableSearch(fetcher)` + `createTtlStorage(storage)` |
