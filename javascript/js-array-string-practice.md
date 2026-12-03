# JavaScript Array & String Practice Sheet (22 LeetCode Drills)

**Goal:** Build muscle memory with JavaScript's built-in Array and String APIs (`split`, `join`, `slice`, `splice`, `trim`, `replace`, `reduce`, `Map`, `Set`, `sort((a,b) => a - b)`) using classic interview problems.

**Solutions & Explanations:** [js-array-string-practice.md](answers/js-array-string-practice.md) · **Syntax Reference:** [JS DSA Revision Handbook](../js%20dsa%20fundamentals/js-dsa-revision-handbook.md) · **Core JS Sheet:** [JavaScript Interview Master List (73 Questions)](javascript-interview-questions.md)

## Legend

**Priority** — 🔴 P0 Essential (Highest frequency warm-ups) · 🟠 P1 Important (Fluency builders)

**Type** — [Q] Code & JS Built-ins

---

## 1. String Manipulation & Built-in Fluency

1. 🔴 P0 [Q] [LeetCode 344: Reverse String](https://leetcode.com/problems/reverse-string/) — Reverse a character array in-place using two pointers vs understanding why JS strings are immutable.
2. 🔴 P0 [Q] [LeetCode 557: Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/) — Reverse the characters of each word while preserving word order using `split()`, `map()`, `reverse()`, and `join()`.
3. 🟠 P1 [Q] [LeetCode 151: Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/) — Reverse word order, trim leading/trailing spaces, and collapse multiple spaces using `trim()` and `/\s+/`.
4. 🔴 P0 [Q] [LeetCode 14: Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/) — Find the longest common prefix across an array of strings using `startsWith()` and `slice()`.
5. 🟠 P1 [Q] [LeetCode 58: Length of Last Word](https://leetcode.com/problems/length-of-last-word/) — Find the length of the last word ignoring trailing whitespace using reverse scanning vs `trim().split(/\s+/)`.
6. 🟠 P1 [Q] [LeetCode 443: String Compression](https://leetcode.com/problems/string-compression/) — Compress consecutive repeating characters in-place using read/write pointers and `String(count)`.

## 2. Hash Maps, Sets & Frequency Counting

7. 🔴 P0 [Q] [LeetCode 1: Two Sum](https://leetcode.com/problems/two-sum/) — Find two indices summing to target using `Map` complement lookup vs nested loops.
8. 🔴 P0 [Q] [LeetCode 217: Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) — Detect duplicate elements in $O(n)$ using `Set.size` comparison or early-exit `Set.has()`.
9. 🔴 P0 [Q] [LeetCode 242: Valid Anagram](https://leetcode.com/problems/valid-anagram/) — Check whether two strings are anagrams using a 26-element `charCodeAt()` array vs `split().sort().join()`.
10. 🔴 P0 [Q] [LeetCode 49: Group Anagrams](https://leetcode.com/problems/group-anagrams/) — Group anagram clusters using sorted canonical string keys in a `Map`.
11. 🔴 P0 [Q] [LeetCode 387: First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) — Find the earliest non-repeating character using two-pass frequency counting vs `indexOf`/`lastIndexOf`.
12. 🟠 P1 [Q] [LeetCode 349: Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/) — Find unique overlapping elements using `Set.has()` + `Set.delete()` vs linear `includes()`.

## 3. Two Pointers & Array Manipulation

13. 🔴 P0 [Q] [LeetCode 125: Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) — Validate alphanumeric palindromes using two pointers with `charCodeAt()` vs regex `replace()` + `reverse()`.
14. 🔴 P0 [Q] [LeetCode 26: Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) — Deduplicate a sorted array in-place with slow/fast pointers vs `[...new Set(nums)]` on unsorted arrays.
15. 🟠 P1 [Q] [LeetCode 283: Move Zeroes](https://leetcode.com/problems/move-zeroes/) — Move all `0`s to the end in-place while preserving non-zero order using read/write pointers.
16. 🟠 P1 [Q] [LeetCode 88: Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) — Merge two sorted arrays into `nums1` in-place from back to front vs `sort((a, b) => a - b)`.
17. 🟠 P1 [Q] [LeetCode 189: Rotate Array](https://leetcode.com/problems/rotate-array/) — Rotate an array right by `k` steps in-place using 3 reversals vs `slice()`/`splice()`.
18. 🔴 P0 [Q] [LeetCode 268: Missing Number](https://leetcode.com/problems/missing-number/) — Find the missing integer in `[0..n]` using `reduce()` Gauss sum or XOR.

## 4. Sliding Window, Subarrays & Bracket Parsing

19. 🔴 P0 [Q] [LeetCode 121: Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) — Track running minimum buy price and maximum profit in a single linear pass.
20. 🔴 P0 [Q] [LeetCode 53: Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) — Find the largest contiguous subarray sum in $O(n)$ using Kadane's algorithm.
21. 🔴 P0 [Q] [LeetCode 3: Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Find the longest unique-character substring using a sliding window and `Map` index jumping.
22. 🟠 P1 [Q] [LeetCode 20: Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) — Validate nested bracket strings using an array stack (`push`/`pop`) and lookup map.
