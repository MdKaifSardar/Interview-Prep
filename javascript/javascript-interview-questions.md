# JavaScript Technical Interview Master List (99 Questions)

**Track:** Fresher → 0–1 YOE → Junior Full Stack / Backend / Frontend / Startup

## Legend

**Priority** — 🔴 P0 Essential (Highest startup/interview ROI) · 🟠 P1 Important

**Type** — [C] Conceptual · [Q] Code/Mechanism · [D] Architecture/Design · [P] Performance/Optimization

---

## Fundamentals

1. 🔴 P0 [Q] What is the difference between primitive and reference types in how they are stored, copied, and compared?
2. 🟠 P1 [C] What does typeof do, and why does typeof null return "object"?
3. 🟠 P1 [Q] What is the difference between null, undefined, and an undeclared variable?
4. 🟠 P1 [C] What is NaN, why is NaN !== NaN, and how do Number.isNaN() and Object.is() differ from ===?
5. 🟠 P1 [C] What are truthy and falsy values, and what are all the falsy values in JavaScript?
6. 🔴 P0 [Q] What is type coercion (implicit vs explicit), and how does == differ from ===?
7. 🟠 P1 [Q] How do &&, ||, ??, and ?. work, and what is short-circuit evaluation?
8. 🟠 P1 [C] What are JavaScript's key characteristics (dynamically typed, single-threaded, garbage-collected, multi-paradigm), and how is it related to ECMAScript?

## How JavaScript Works

9. 🔴 P0 [C] What is a JavaScript engine (e.g., V8), what happens between writing code and running it (parsing, AST, bytecode interpreter, JIT-optimized machine code), and is JavaScript interpreted, compiled, or both?
10. 🔴 P0 [D] What is the difference between the JavaScript engine and the runtime environment (browser vs Node.js), what does "single-threaded" actually mean, and what are the parts of the runtime (memory heap, call stack, Web APIs/libuv, task queues, event loop)?
11. 🔴 P0 [Q] What is an execution context, what happens in its creation (memory) phase and execution phase, what is a lexical environment, and how does the call stack manage global and function execution contexts?
12. 🟠 P1 [C] How is memory managed in JavaScript (stack vs heap, garbage collection via mark-and-sweep and reachability), and what causes memory leaks (closures, forgotten event listeners, timers)?

## Scope & Hoisting

13. 🔴 P0 [Q] What is the difference between var, let, and const in scope, redeclaration, and reassignment, and can a const object be modified?
14. 🟠 P1 [C] What are global, function, block, and lexical scope, and how do the scope chain and variable shadowing work?
15. 🔴 P0 [Q] What is hoisting, how do var, let/const, function declarations, and function expressions each behave, and what is the Temporal Dead Zone?

## Functions & Closures

16. 🟠 P1 [C] What are first-class functions, higher-order functions, and callback functions?
17. 🔴 P0 [Q] What is the difference between function declarations, function expressions, and arrow functions, including whether arrow functions have their own this and arguments and whether they can be constructors?
18. 🟠 P1 [Q] What are rest parameters, spread syntax, default parameters, and the arguments object?
19. 🔴 P0 [Q] What is a closure, how does it work, and what are its practical uses (including IIFEs)?
20. 🟠 P1 [C] What is a pure function, and what is a side effect?
21. 🟠 P1 [C] What are currying and function composition?

## this & Binding

22. 🔴 P0 [C] How is the value of this determined: default binding (and the effect of strict mode), implicit binding, explicit binding, new, and arrow functions?
23. 🔴 P0 [Q] What happens to this when a method is passed as a callback, and how do you fix it?
24. 🔴 P0 [Q] What is the difference between call(), apply(), and bind()?

## Objects & Prototypes

25. 🟠 P1 [C] How are objects created and accessed (dot vs bracket notation), how does destructuring work for objects and arrays, and what do Object.keys(), Object.values(), and Object.entries() do?
26. 🔴 P0 [Q] What is the difference between a shallow and a deep copy, and what are the limitations of spread, Object.assign(), JSON.parse(JSON.stringify(obj)), and structuredClone()?
27. 🟠 P1 [C] What are object mutation and immutability, and why does Object.freeze() not deeply freeze an object?
28. 🔴 P0 [Q] What is the prototype chain, how does prototypal inheritance work, and what is the difference between prototype and \_\_proto\_\_?

## Classes & Structures

29. 🟠 P1 [Q] What happens internally when new is used, and how do constructor functions and Object.create() relate to it?
30. 🟠 P1 [C] How do classes relate to prototypes, and how do extends, super, static methods, method overriding, getters/setters, and #private fields work?
31. 🟠 P1 [Q] When would you use a Map or Set instead of an object or array, and how do you remove duplicates from an array with a Set?

## Array Methods & Iteration

32. 🟠 P1 [Q] When would you use map(), filter(), reduce(), forEach(), find(), some(), and every(), and how do they differ?
33. 🟠 P1 [Q] Which array methods mutate the original array, including slice() vs splice(), the numeric sort() pitfall, flat(), and the non-mutating toSorted() and toReversed()?
34. 🟠 P1 [Q] What is the difference between for...in and for...of?

## Error Handling

35. 🟠 P1 [C] How do try/catch/finally work, and when would you create a custom Error class?

## Async & Event Loop

36. 🔴 P0 [Q] How does the event loop work, what is the difference between microtasks and macrotasks, why do Promise callbacks run before setTimeout(fn, 0), and what happens when the call stack is busy?
37. 🔴 P0 [C] What is the difference between concurrency and parallelism?
38. 🟠 P1 [C] What is callback hell, what are the limitations of callbacks, and why were Promises introduced?

## Promises & Async/Await

39. 🔴 P0 [C] What is a Promise, what are its three states, and what do .then(), .catch(), and .finally() do?
40. 🔴 P0 [Q] How does Promise chaining work when a .then() callback returns a value, returns another Promise, or throws an error?
41. 🔴 P0 [Q] What do Promise.resolve() and Promise.reject() do, and what is the difference between Promise.all(), allSettled(), race(), and any()?
42. 🔴 P0 [C] What does an async function return, and how is await related to Promises?
43. 🔴 P0 [Q] How do you handle errors with async/await, and what is an unhandled Promise rejection?
44. 🔴 P0 [Q] Why doesn't await work as expected inside forEach(), and what is the difference between sequential and parallel awaits?
45. 🟠 P1 [Q] How do async race conditions cause stale results, and how do AbortController and AbortSignal cancel in-flight requests to prevent them?

## DOM & Web APIs

46. 🟠 P1 [Q] What is the DOM, and how does JavaScript interact with it?
47. 🔴 P0 [Q] How do event bubbling, capturing, and delegation work, and what are the differences between event.target and event.currentTarget, and between preventDefault() and stopPropagation()?
48. 🟠 P1 [Q] What is the difference between innerHTML, innerText, and textContent, and what is the XSS risk with innerHTML?
49. 🟠 P1 [Q] What is the difference between localStorage, sessionStorage, and cookies, how do XSS and CSRF differ as risks, and what do the HttpOnly, Secure, and SameSite cookie flags do?
50. 🔴 P0 [C] What does fetch() return (the Response object), why doesn't it reject on 4xx/5xx errors and how do you check response.ok, how are credentials sent, and what is CORS and why does it exist?

## Modules

51. 🟠 P1 [Q] What is the difference between ES modules and CommonJS?

## Output & Debugging Questions

52. 🔴 P0 [Q] Predict the output of a var hoisting example and explain why.
53. 🔴 P0 [Q] Predict the output of a closure inside a loop and explain why.
54. 🔴 P0 [Q] Predict the output of this with regular vs arrow functions.
55. 🔴 P0 [Q] Predict the output of Promise + setTimeout() code and explain the event loop.
56. 🔴 P0 [Q] Predict the output of async/await + Promise code and explain microtask behavior.
57. 🔴 P0 [Q] Find and fix the bug in async code that uses await inside forEach(), leaves a Promise rejection unhandled, or shows stale results because of a race condition.
58. 🔴 P0 [Q] Find and fix the bug in code that loses this in a callback or reads a stale closure value.

## Coding Challenges (High-Yield Polyfills & Utilities)

59. 🔴 P0 [Q] Implement Array.prototype.reduce() from scratch (handling empty arrays and missing initialValue).
60. 🔴 P0 [Q] Implement debounce() and explain exactly how it works.
61. 🔴 P0 [Q] Implement throttle() and explain the difference from debounce.
62. 🔴 P0 [Q] Implement Promise.all() from scratch (order preservation, fast-reject).
63. 🔴 P0 [Q] Implement memoize() and explain how closures make it work.
64. 🟠 P1 [Q] Implement an EventEmitter with on(), off(), once(), and emit().
65. 🟠 P1 [Q] Implement a deep-clone utility (and explain structuredClone vs JSON.parse/stringify limitations).

## Practical JS Modules & Web Coding

66. 🔴 P0 [Q] Implement deep array flattening (`flatten(arr, depth = Infinity)`) from scratch without `Array.prototype.flat()`.
67. 🔴 P0 [Q] Shape API response arrays: implement `groupBy(arr, key)` and `dedupeById(arr)` using `reduce()` and `Map`.
68. 🟠 P1 [Q] Convert a flat array of relational records (`{ id, parentId }`) into a nested tree structure (`buildTree(items)`).
69. 🟠 P1 [Q] Implement `deepEqual(a, b)` and safe nested object path lookup `get(obj, path, defaultValue)`.
70. 🔴 P0 [Q] Implement an async `retryWithBackoff(fn, retries, delayMs)` helper (with `sleep(ms)`).
71. 🔴 P0 [Q] Implement an async concurrency limiter (`runWithConcurrencyLimit(tasks, limit)`) to execute N tasks with at most K running in parallel.
72. 🟠 P1 [Q] Implement `curry(fn)` (supporting partial application across multiple calls) and `Function.prototype.myBind()`.
73. 🔴 P0 [Q] Build a stale-request-safe search fetcher using `AbortController` and a `localStorage`/memory TTL wrapper (`createTtlStorage()`).

## Array & String Practice

74. 🔴 P0 [Q] [LeetCode 344: Reverse String](https://leetcode.com/problems/reverse-string/) — Reverse a character array in-place with $O(1)$ extra memory.
75. 🔴 P0 [Q] [LeetCode 557: Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/) — Reverse characters of each word in a sentence while preserving whitespace order.
76. 🟠 P1 [Q] [LeetCode 151: Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/) — Normalize multiple spaces and reverse word order cleanly using `trim()` + regex `split()`.
77. 🔴 P0 [Q] [LeetCode 14: Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) — Find the longest common prefix string across an array of strings.
78. 🟠 P1 [Q] [LeetCode 58: Length of Last Word](https://leetcode.com/problems/length-of-last-word/) — Return the length of the final non-space word without allocating extra split arrays.
79. 🟠 P1 [Q] [LeetCode 443: String Compression](https://leetcode.com/problems/string-compression/) — Compress consecutive repeating characters in-place and return the new array length.
80. 🔴 P0 [Q] [LeetCode 1: Two Sum](https://leetcode.com/problems/two-sum/) — Find indices of two numbers adding up to target in $O(n)$ time using a `Map`.
81. 🔴 P0 [Q] [LeetCode 217: Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Detect duplicates in $O(n)$ time using a `Set`.
82. 🔴 P0 [Q] [LeetCode 242: Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Check character frequency equality using `Map` / fixed frequency array.
83. 🔴 P0 [Q] [LeetCode 49: Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Group anagrams using canonical sorted or frequency keys in a `Map`.
84. 🔴 P0 [Q] [LeetCode 387: First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Find the index of the first non-repeating character via two-pass frequency counting.
85. 🟠 P1 [Q] [LeetCode 349: Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/) — Compute unique array intersection in $O(n + m)$ time using `Set`.
86. 🔴 P0 [Q] [LeetCode 125: Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Verify alphanumeric palindrome symmetry ignoring case with two pointers.
87. 🔴 P0 [Q] [LeetCode 26: Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) — Deduplicate a sorted array in-place using slow/fast write pointers.
88. 🟠 P1 [Q] [LeetCode 283: Move Zeroes](https://leetcode.com/problems/move-zeroes/) — Shift all zeroes to the end in-place while preserving non-zero relative order.
89. 🟠 P1 [Q] [LeetCode 88: Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) — Merge two sorted arrays in-place from back to front without overwriting elements.
90. 🟠 P1 [Q] [LeetCode 189: Rotate Array](https://leetcode.com/problems/rotate-array/) — Rotate an array right by $k$ steps in-place via the three-reverse trick.
91. 🔴 P0 [Q] [LeetCode 268: Missing Number](https://leetcode.com/problems/missing-number/) — Find the single missing integer in $[0, n]$ in $O(1)$ space via math sum or XOR.
92. 🔴 P0 [Q] [LeetCode 121: Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Track running minimum buy price to compute maximum single-transaction profit.
93. 🔴 P0 [Q] [LeetCode 53: Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Find the maximum contiguous subarray sum in $O(n)$ time using Kadane's algorithm.
94. 🔴 P0 [Q] [LeetCode 3: Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Maintain a sliding window with last-seen character indices in a `Map`.
95. 🟠 P1 [Q] [LeetCode 20: Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) — Validate nested bracket matching in $O(n)$ time using a stack (`push`/`pop`).
96. 🟠 P1 [Q] [LeetCode 56: Merge Intervals](https://leetcode.com/problems/merge-intervals/) — Sort intervals with a numeric comparator and merge overlapping `[start, end]` ranges in $O(n \log n)$ time.
97. 🟠 P1 [Q] [LeetCode 347: Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) — Count element frequencies with a `Map` and extract the $k$ most frequent items via bucket sort or entry sorting.
98. 🟠 P1 [Q] [LeetCode 560: Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) — Count contiguous subarrays summing to $k$ in $O(n)$ time using a running prefix sum and frequency `Map`.
99. 🔴 P0 [D] [LeetCode 146: LRU Cache](https://leetcode.com/problems/lru-cache/) — Implement $O(1)$ `get` and `put` with least-recently-used eviction leveraging JavaScript `Map` insertion order.

---

## Related Guides

- **TypeScript Master List (50 Questions):** [TypeScript Full-Stack & GenAI Technical Master List](../typescript/typescript-interview-questions.md)

---

## Revision Modes

- **Core Interview Fast-Sweep:** all 🔴 P0 questions (Essential concepts, How JavaScript Works, Event Loop, Closures, `this`, Promises, Polyfills, Practical JS Modules, Array & String Drills)
- **Full Coverage:** 🔴 P0 + 🟠 P1
- **Machine Coding / Output Round:** Focus on Output & Debugging (#52–#58), Polyfills (#59–#65), Practical JS Modules (#66–#73), and Array & String Practice (#74–#99)
- **TypeScript Round:** Switch to [TypeScript Master List](../typescript/typescript-interview-questions.md)

