[⬅️ Previous: 09 · Practical JS Modules](09-practical-js-modules-and-web-coding.md) &nbsp;|&nbsp; [📋 Index](../javascript-interview-answers.md) &nbsp;|&nbsp; ⏭️ (end)

---

## 10. Array & String Practice

**Goal:** Build muscle memory with JavaScript's built-in Array and String APIs (`split`, `join`, `slice`, `splice`, `trim`, `replace`, `reduce`, `Map`, `Set`, `sort((a,b) => a - b)`) using classic LeetCode problems. Every problem pairs **JavaScript-specific array/string mechanics** with **Brute Force**, **Optimal Solution**, and **Interview Gotchas**.

**Syntax Reference:** [JS DSA Revision Handbook](../../js%20dsa%20fundamentals/js-dsa-revision-handbook.md)

---

## ⚡ Quick JS-vs-C++ Array & String Cheat Sheet

| Operation | Complexity | Key Trap vs C++ |
| :--- | :--- | :--- |
| `arr.push(x)` / `arr.pop()` | $O(1)$ Amortized | Safe stack operations at the tail. |
| `arr.unshift(x)` / `arr.shift()` | **$O(n)$** | Shifts every element in memory; avoid inside loops! |
| `arr.includes(x)` / `indexOf(x)` | $O(n)$ | Linear scan; use `Set.has(x)` ($O(1)$) inside loops. |
| `Set.has(x)` / `Map.get(k)` | **$O(1)$ Amortized** | Hash-backed; prefer `Map` over `{}` for dynamic/numeric keys. |
| `arr.sort((a, b) => a - b)` | $O(n \log n)$ | **Trap:** `[10, 2].sort()` gives `[10, 2]` (UTF-16 string sort) without `(a, b) => a - b`! |
| `str[0] = 'x'` | **Silent No-Op / Error** | JS strings are **immutable** (unlike C++ `std::string`). Convert via `str.split('')` or build an array and `.join('')`. |

---

## 1. String Manipulation & Built-in Fluency

### 74. 🔴 P0 [Q] [LeetCode 344: Reverse String](https://leetcode.com/problems/reverse-string/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 344: Reverse String](https://leetcode.com/problems/reverse-string/)
- **Description:** Write a function that reverses a string. The input string is given as an array of characters `s`. You must modify the input array in-place with $O(1)$ extra memory.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Opposite-End Two Pointers (`left`, `right`).
- **JS Built-ins:** Destructuring swap `[s[left], s[right]] = [s[right], s[left]]` vs `s.reverse()`. (For an immutable string `str`, use `str.split('').reverse().join('')` or swap on `const chars = str.split('')`).

**🐢 Quick Built-in Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$ (on `char[]`, or $O(n)$ if converting a string)
```javascript
var reverseString = function(s) {
  s.reverse();
};
```

**🚀 Optimal Two-Pointer Approach (No `.reverse()`)**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var reverseString = function(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **String vs `char[]`:** In JavaScript interviews, if given a plain string `"hello"` instead of `['h','e','l','l','o']`, `s[0] = 'o'` will **not** mutate the string because JS strings are immutable. Split to an array first (`str.split('')`) and `.join('')` at the end.

---

### 75. 🔴 P0 [Q] [LeetCode 557: Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 557: Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/)
- **Description:** Given a string `s`, reverse the order of characters in each word within a sentence while still preserving whitespace and initial word order (e.g., `"Let's take"` $\rightarrow$ `"s'teL ekat"`).

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Tokenize $\rightarrow$ Transform Each Word $\rightarrow$ Join.
- **JS Built-ins:** `.split(' ')`, `.map()`, `.reverse()`, `.join('')`.

**🚀 Clean JS Pipeline Solution**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var reverseWords = function(s) {
  return s
    .split(' ')
    .map((word) => word.split('').reverse().join(''))
    .join(' ');
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Without Built-in `.reverse()`:** Interviewers often follow up with *"Solve without `.reverse()`"*—simply scan for spaces and reverse each word's character slice `[start, end]` in a `chars = s.split('')` array using two pointers.

---

### 76. 🟠 P1 [Q] [LeetCode 151: Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 151: Reverse Words in a String](https://leetcode.com/problems/reverse-words-in-a-string/)
- **Description:** Given an input string `s`, reverse the order of the words. Return a string of the words in reverse order concatenated by a single space (stripping extra leading, trailing, and middle spaces).

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Regex Whitespace Tokenization.
- **JS Built-ins:** `s.trim()`, `.split(/\s+/)`, `.reverse()`, `.join(' ')`.

**🐢 Manual Split Loop**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var reverseWords = function(s) {
  const words = s.split(' ');
  const filtered = [];
  for (let i = words.length - 1; i >= 0; i--) {
    if (words[i].length > 0) filtered.push(words[i]);
  }
  return filtered.join(' ');
};
```

**🚀 Optimal Idiomatic JS Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var reverseWords = function(s) {
  return s.trim().split(/\s+/).reverse().join(' ');
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **`split(' ')` Trap:** Calling `split(' ')` on `"a   good"` inserts empty strings `""` between spaces. Using `trim().split(/\s+/)` handles multiple spaces cleanly.

---

### 77. 🔴 P0 [Q] [LeetCode 14: Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 14: Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)
- **Description:** Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string `""`.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Horizontal Prefix Shrinking (or Vertical Character Scan).
- **JS Built-ins:** `str.startsWith(prefix)` and `prefix.slice(0, -1)`.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(S)$ where $S$ is sum of all characters | **Space:** $O(1)$
```javascript
var longestCommonPrefix = function(strs) {
  if (strs.length === 0) return '';

  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return '';
    }
  }
  return prefix;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **`slice(0, -1)` vs `substring()`:** Negative indices work in `.slice(0, -1)` to drop the last character cleanly, whereas `substring(0, -1)` treats negatives as `0` and returns `""`!

---

### 78. 🟠 P1 [Q] [LeetCode 58: Length of Last Word](https://leetcode.com/problems/length-of-last-word/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 58: Length of Last Word](https://leetcode.com/problems/length-of-last-word/)
- **Description:** Given a string `s` consisting of words and spaces, return the length of the last word in the string.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Reverse Pointer Scan (vs `trim().split(/\s+/)`).
- **JS Built-ins:** `s.trimEnd()` / `s.split(/\s+/)` vs $O(1)$ space backward index scan.

**🐢 Built-in One-Liner**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var lengthOfLastWord = function(s) {
  const parts = s.trim().split(/\s+/);
  return parts[parts.length - 1].length;
};
```

**🚀 Optimal $O(1)$-Space Reverse Scan**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var lengthOfLastWord = function(s) {
  let i = s.length - 1;
  let length = 0;

  while (i >= 0 && s[i] === ' ') i--;
  while (i >= 0 && s[i] !== ' ') {
    length++;
    i--;
  }

  return length;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Trailing Spaces (`"hello world   "`):** Always trim or skip trailing spaces first before counting word characters.

---

### 79. 🟠 P1 [Q] [LeetCode 443: String Compression](https://leetcode.com/problems/string-compression/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 443: String Compression](https://leetcode.com/problems/string-compression/)
- **Description:** Given an array of characters `chars`, compress consecutive repeating characters (`["a","a","b","b","c","c","c"]` $\rightarrow$ `["a","2","b","2","c","3"]`) in-place and return the new length. Single characters have no count appended.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Run-Length Encoding with Read/Write Pointers.
- **JS Built-ins:** `String(count)` (or `count.toString()`) to split multi-digit counts like `12` into `'1'`, `'2'`.

**🚀 Optimal In-Place Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var compress = function(chars) {
  let write = 0;
  let read = 0;

  while (read < chars.length) {
    const currentChar = chars[read];
    let count = 0;

    while (read < chars.length && chars[read] === currentChar) {
      read++;
      count++;
    }

    chars[write++] = currentChar;

    if (count > 1) {
      for (const digit of String(count)) {
        chars[write++] = digit;
      }
    }
  }

  return write;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Multi-digit Counts (`12`):** Never write `chars[write++] = 12`; convert `String(count)` and loop over each digit character (`'1'`, `'2'`).

---

## 2. Hash Maps, Sets & Frequency Counting

### 80. 🔴 P0 [Q] [LeetCode 1: Two Sum](https://leetcode.com/problems/two-sum/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 1: Two Sum](https://leetcode.com/problems/two-sum/)
- **Description:** Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** `Map` Complement Lookup.
- **Mnemonic:** *"Store visited numbers in a `Map`; look back for `target - nums[i]` in $O(1)$."*

**🐢 Brute Force Approach**
- **Complexity:** **Time:** $O(n^2)$ | **Space:** $O(1)$
```javascript
var twoSum = function(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return [];
};
```

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var twoSum = function(nums, target) {
  const map = new Map(); // value -> index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }

  return [];
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Falsy Index `0` Trap:** If using a plain `{}` object instead of `Map`, `if (obj[complement])` fails when the index is `0`! `Map.has()` avoids this bug cleanly.

---

### 81. 🔴 P0 [Q] [LeetCode 217: Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 217: Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)
- **Description:** Given an integer array `nums`, return `true` if any value appears at least twice in the array, and `false` if every element is distinct.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** `Set` Uniqueness Check.
- **JS Built-ins:** `new Set(nums).size !== nums.length` vs early-exit loop with `seen.has(num)`.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
// Early-exit version (stops immediately on first duplicate)
var containsDuplicate = function(nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
};

// Concise ES6 one-liner:
// const containsDuplicate = (nums) => new Set(nums).size !== nums.length;
```

**⚠️ Edge Cases & Interview Gotchas**
- **`Set.size` vs `Array.length`:** Remember `Set` uses `.size` (a property, not `.size()` and not `.length`).

---

### 82. 🔴 P0 [Q] [LeetCode 242: Valid Anagram](https://leetcode.com/problems/valid-anagram/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 242: Valid Anagram](https://leetcode.com/problems/valid-anagram/)
- **Description:** Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** 26-Element Fixed Frequency Array (`charCodeAt`).
- **JS Built-ins:** `s.split('').sort().join('')` vs `new Array(26).fill(0)`.

**🐢 Sorting Approach**
- **Complexity:** **Time:** $O(n \log n)$ | **Space:** $O(n)$
```javascript
var isAnagram = function(s, t) {
  if (s.length !== t.length) return false;
  return s.split('').sort().join('') === t.split('').sort().join('');
};
```

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var isAnagram = function(s, t) {
  if (s.length !== t.length) return false;

  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }

  return count.every((c) => c === 0);
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Unicode Follow-Up:** If strings can contain Unicode/emojis/mixed symbols instead of `'a'–'z'`, use a `Map` instead of a 26-slot array.

---

### 83. 🔴 P0 [Q] [LeetCode 49: Group Anagrams](https://leetcode.com/problems/group-anagrams/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 49: Group Anagrams](https://leetcode.com/problems/group-anagrams/)
- **Description:** Given an array of strings `strs`, group the anagrams together in any order.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Canonical Key Hashing with `Map`.
- **JS Built-ins:** `s.split('').sort().join('')`, `Map`, `Array.from(map.values())`.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n \cdot k \log k)$ | **Space:** $O(n \cdot k)$
```javascript
var groupAnagrams = function(strs) {
  const map = new Map();

  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }

  return Array.from(map.values());
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **`Map` Reference Mutation:** `map.get(key).push(s)` mutates the array inside the `Map` in place—no need to call `map.set()` again.

---

### 84. 🔴 P0 [Q] [LeetCode 387: First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 387: First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/)
- **Description:** Given a string `s`, find the first non-repeating character in it and return its index. If it does not exist, return `-1`.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** Two-Pass Frequency Counting.
- **JS Built-ins:** `s.indexOf(ch) === s.lastIndexOf(ch)` ($O(n^2)$ trap) vs `new Array(26).fill(0)` ($O(n)$).

**🐢 Brute Force (`indexOf` / `lastIndexOf`)**
- **Complexity:** **Time:** $O(n^2)$ | **Space:** $O(1)$
```javascript
var firstUniqChar = function(s) {
  for (let i = 0; i < s.length; i++) {
    if (s.indexOf(s[i]) === s.lastIndexOf(s[i])) return i;
  }
  return -1;
};
```

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var firstUniqChar = function(s) {
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
  }
  for (let i = 0; i < s.length; i++) {
    if (count[s.charCodeAt(i) - 97] === 1) return i;
  }
  return -1;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Why not `indexOf === lastIndexOf`?** Interviewers explicitly test whether you know `indexOf` and `lastIndexOf` scan the string every iteration, turning a simple loop into $O(n^2)$.

---

### 85. 🟠 P1 [Q] [LeetCode 349: Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 349: Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/)
- **Description:** Given two integer arrays `nums1` and `nums2`, return an array of their unique intersecting elements.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** `Set` Membership & `Set.delete()` Deduplication.
- **JS Built-ins:** `new Set(nums1)`, `.has()`, `.delete()`.

**🐢 Brute Force (`filter` + `includes`)**
- **Complexity:** **Time:** $O(n \cdot m)$ | **Space:** $O(n)$
```javascript
var intersection = function(nums1, nums2) {
  return [...new Set(nums1.filter((x) => nums2.includes(x)))];
};
```

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n + m)$ | **Space:** $O(n)$
```javascript
var intersection = function(nums1, nums2) {
  const set1 = new Set(nums1);
  const result = [];

  for (const num of nums2) {
    if (set1.has(num)) {
      result.push(num);
      set1.delete(num);
    }
  }
  return result;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Returning Unique vs Duplicate Counts:** Deleting from `set1` ensures uniqueness in $O(1)$. If duplicates are required (LC 350), replace `Set` with a `Map` frequency counter.

---

## 3. Two Pointers & Array Manipulation

### 86. 🔴 P0 [Q] [LeetCode 125: Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 125: Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)
- **Description:** Determine if a string is a palindrome, considering only alphanumeric characters and ignoring cases.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Inward Two Pointers vs Regex + `reverse()`.
- **JS Built-ins:** `.toLowerCase().replace(/[^a-z0-9]/g, '')` vs `s.charCodeAt()`.

**🐢 Regex + Reverse Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var isPalindrome = function(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
};
```

**🚀 Optimal $O(1)$-Space Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var isPalindrome = function(s) {
  let left = 0;
  let right = s.length - 1;

  const isAlnum = (code) =>
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122);

  while (left < right) {
    while (left < right && !isAlnum(s.charCodeAt(left))) left++;
    while (left < right && !isAlnum(s.charCodeAt(right))) right--;

    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Underscore `_` Trap:** Do **not** use `/\W/g` in regex because `\W` keeps underscores `_`, which are *not* alphanumeric! Use `/[^a-z0-9]/g`.

---

### 87. 🔴 P0 [Q] [LeetCode 26: Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 26: Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)
- **Description:** Given a sorted integer array `nums`, remove duplicates in-place so each unique element appears once and return the count `k` of unique elements.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** Slow/Fast Read-Write Pointers.
- **Mnemonic:** *"Slow pointer marks the last unique value; fast pointer scouts for the next different value."*

**🚀 Optimal In-Place Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var removeDuplicates = function(nums) {
  if (nums.length === 0) return 0;

  let write = 1;
  for (let read = 1; read < nums.length; read++) {
    if (nums[read] !== nums[read - 1]) {
      nums[write] = nums[read];
      write++;
    }
  }
  return write;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Why not `nums.splice(i, 1)` inside a loop?** `splice()` shifts elements in $O(n)$, degrading the loop to $O(n^2)$ and shifting indices! Also remember for *unsorted* arrays returning a new array, `[...new Set(nums)]` is the standard JS idiom.

---

### 88. 🟠 P1 [Q] [LeetCode 283: Move Zeroes](https://leetcode.com/problems/move-zeroes/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 283: Move Zeroes](https://leetcode.com/problems/move-zeroes/)
- **Description:** Move all `0`s to the end of `nums` in-place while maintaining the relative order of non-zero elements.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** Same-Direction Read/Write Swap.
- **JS Built-ins:** Destructuring swap `[nums[write], nums[read]] = [nums[read], nums[write]]`.

**🚀 Optimal In-Place Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var moveZeroes = function(nums) {
  let write = 0;

  for (let read = 0; read < nums.length; read++) {
    if (nums[read] !== 0) {
      if (read !== write) {
        [nums[write], nums[read]] = [nums[read], nums[write]];
      }
      write++;
    }
  }
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Avoid `filter` + `push`:** Returning a new array fails in-place mutation checks.

---

### 89. 🟠 P1 [Q] [LeetCode 88: Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 88: Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/)
- **Description:** Merge `nums2` (length `n`) into `nums1` (length `m + n`, trailing `0` buffer) in-place in sorted order.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** 3-Pointer Back-to-Front Merge.
- **JS Built-ins:** Contrast with `nums1.sort((a, b) => a - b)` numeric comparator.

**🐢 Sort Approach**
- **Complexity:** **Time:** $O((m+n) \log (m+n))$ | **Space:** $O(1)$
```javascript
var merge = function(nums1, m, nums2, n) {
  for (let i = 0; i < n; i++) nums1[m + i] = nums2[i];
  nums1.sort((a, b) => a - b); // Numeric comparator mandatory!
};
```

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(m + n)$ | **Space:** $O(1)$
```javascript
var merge = function(nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;
  let p = m + n - 1;

  while (p2 >= 0) {
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[p--] = nums1[p1--];
    } else {
      nums1[p--] = nums2[p2--];
    }
  }
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Numeric Sort Trap:** Writing `nums1.sort()` without `(a, b) => a - b` sorts `-10` before `-2` or `10` before `2`!

---

### 90. 🟠 P1 [Q] [LeetCode 189: Rotate Array](https://leetcode.com/problems/rotate-array/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 189: Rotate Array](https://leetcode.com/problems/rotate-array/)
- **Description:** Given an integer array `nums`, rotate the array to the right by `k` steps, where `k` is non-negative.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** 3-Step Subarray Reversal (vs `splice` + `slice`).
- **Mnemonic:** *"Reverse all $\rightarrow$ Reverse first `k` $\rightarrow$ Reverse remaining `n - k`."*

**🐢 `splice` + `unshift` Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var rotate = function(nums, k) {
  k = k % nums.length;
  const tail = nums.splice(nums.length - k, k);
  nums.unshift(...tail);
};
```

**🚀 Optimal $O(1)$-Space Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var rotate = function(nums, k) {
  const n = nums.length;
  k = k % n;
  if (k === 0) return;

  function reverse(l, r) {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++;
      r--;
    }
  }

  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **`k > nums.length`:** Always normalize with `k = k % nums.length` first! Also, `nums.unshift(...tail)` throws a stack error if `tail` has >100k items.

---

### 91. 🔴 P0 [Q] [LeetCode 268: Missing Number](https://leetcode.com/problems/missing-number/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 268: Missing Number](https://leetcode.com/problems/missing-number/)
- **Description:** Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Gauss Sum (`n * (n + 1) / 2`) with `reduce()` (or XOR).

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var missingNumber = function(nums) {
  const n = nums.length;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **XOR Alternative:** In languages with 32-bit integer overflow (C++/Java), `sum` can overflow; in JS, numbers are safe up to $2^{53} - 1$, or you can XOR indices and values (`xor ^= i ^ nums[i]`) starting with `xor = nums.length`.

---

## 4. Sliding Window, Subarrays & Bracket Parsing

### 92. 🔴 P0 [Q] [LeetCode 121: Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 121: Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)
- **Description:** Given `prices[i]`, choose a single day to buy and a future day to sell to maximize profit. Return `0` if no profit is possible.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** Single-Pass Running Minimum & Max Profit.
- **JS Built-ins:** `Infinity`, `Math.min()`, `Math.max()`.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var maxProfit = function(prices) {
  let minPrice = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    if (price < minPrice) {
      minPrice = price;
    } else {
      bestProfit = Math.max(bestProfit, price - minPrice);
    }
  }

  return bestProfit;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Strict Future Sell:** You cannot sell before you buy; initializing `minPrice = Infinity` and `bestProfit = 0` handles monotonically decreasing arrays cleanly.

---

### 93. 🔴 P0 [Q] [LeetCode 53: Maximum Subarray](https://leetcode.com/problems/maximum-subarray/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 53: Maximum Subarray](https://leetcode.com/problems/maximum-subarray/)
- **Description:** Given an integer array `nums`, find the contiguous subarray with the largest sum and return its sum.

**🧠 Solution Summary & Pattern Mnemonic**
- **Pattern:** Kadane's Algorithm.
- **Mnemonic:** *"If the running prefix sum hurts me (`< 0`), restart from `nums[i]`."*

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(1)$
```javascript
var maxSubArray = function(nums) {
  let currentMax = nums[0];
  let globalMax = nums[0];

  for (let i = 1; i < nums.length; i++) {
    currentMax = Math.max(nums[i], currentMax + nums[i]);
    globalMax = Math.max(globalMax, currentMax);
  }

  return globalMax;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **All-Negative Arrays (`[-3, -2, -5]`):** Never initialize `globalMax = 0`! Initialize both `currentMax` and `globalMax` to `nums[0]` so `-2` is returned instead of `0`.

---

### 94. 🔴 P0 [Q] [LeetCode 3: Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 3: Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/)
- **Description:** Given a string `s`, find the length of the longest substring without duplicate characters.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Dynamic Sliding Window with `Map` Index Jumping.
- **JS Built-ins:** `Map`, `Math.max()`.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(\min(n, \sigma))$
```javascript
var lengthOfLongestSubstring = function(s) {
  let maxLen = 0;
  let left = 0;
  const lastSeen = new Map();

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch)) {
      left = Math.max(left, lastSeen.get(ch) + 1);
    }
    lastSeen.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **The `"abba"` Trap:** Always take `Math.max(left, lastSeen.get(ch) + 1)` so `left` never moves backward to stale duplicates outside the current window.

---

### 95. 🟠 P1 [Q] [LeetCode 20: Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 20: Valid Parentheses](https://leetcode.com/problems/valid-parentheses/)
- **Description:** Given a string `s` containing `'('`, `')'`, `'{'`, `'}'`, `'['`, `']'`, determine if the brackets are closed in the correct order.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Array Stack (`push`/`pop`) + Lookup Object.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var isValid = function(s) {
  if (s.length % 2 !== 0) return false;

  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };

  for (const ch of s) {
    if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }

  return stack.length === 0;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Empty Pop (`"]"`):** `[].pop()` safely returns `undefined`, which does not equal `'['`, immediately returning `false`.

---

### 96. 🟠 P1 [Q] [LeetCode 56: Merge Intervals](https://leetcode.com/problems/merge-intervals/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 56: Merge Intervals](https://leetcode.com/problems/merge-intervals/)
- **Description:** Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of the non-overlapping intervals.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Custom Numeric `.sort((a, b) => a[0] - b[0])` + Linear Merge.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n \log n)$ | **Space:** $O(n)$
```javascript
var merge = function(intervals) {
  if (intervals.length <= 1) return intervals;

  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const last = res[res.length - 1];
    const [start, end] = intervals[i];

    if (start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      res.push([start, end]);
    }
  }

  return res;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Default `.sort()` Trap:** Never call `intervals.sort()` without a comparator — JS converts elements to strings (`[10, 12]` would sort before `[2, 5]`).

---

### 97. 🟠 P1 [Q] [LeetCode 347: Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 347: Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)
- **Description:** Given an integer array `nums` and an integer `k`, return the `k` most frequent elements.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Frequency `Map` + Bucket Array (`Array.from`) for $O(n)$ time.

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var topKFrequent = function(nums, k) {
  const freq = new Map();
  for (const n of nums) {
    freq.set(n, (freq.get(n) || 0) + 1);
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, count] of freq.entries()) {
    buckets[count].push(num);
  }

  const res = [];
  for (let i = buckets.length - 1; i >= 0 && res.length < k; i--) {
    for (const num of buckets[i]) {
      res.push(num);
      if (res.length === k) break;
    }
  }

  return res;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Shared Bucket Pitfall:** Never use `new Array(n + 1).fill([])` — every index would share the **same** array reference! Always use `Array.from({ length: n + 1 }, () => [])`.

---

### 98. 🟠 P1 [Q] [LeetCode 560: Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 560: Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/)
- **Description:** Given an integer array `nums` and an integer `k`, return the total number of continuous subarrays whose sum equals `k`.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** Running Prefix Sum + Frequency `Map` (`prefixCount.get(sum - k)`).

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(n)$ | **Space:** $O(n)$
```javascript
var subarraySum = function(nums, k) {
  const prefixCount = new Map([[0, 1]]);
  let sum = 0;
  let count = 0;

  for (const n of nums) {
    sum += n;
    count += prefixCount.get(sum - k) || 0;
    prefixCount.set(sum, (prefixCount.get(sum) || 0) + 1);
  }

  return count;
};
```

**⚠️ Edge Cases & Interview Gotchas**
- **Seed `new Map([[0, 1]])`:** Without `{ 0 => 1 }`, any subarray starting at index `0` whose prefix equals `k` would be missed. Also sliding window fails here because `nums` can contain negative numbers.

---

### 99. 🔴 P0 [D] [LeetCode 146: LRU Cache](https://leetcode.com/problems/lru-cache/)

**📜 Problem Statement & LeetCode Link**
- **LeetCode Link:** [LeetCode 146: LRU Cache](https://leetcode.com/problems/lru-cache/)
- **Description:** Design a data structure following Least Recently Used (LRU) eviction with $O(1)$ average time complexity for `get(key)` and `put(key, value)`.

**🧠 Solution Summary & JS Built-ins**
- **Pattern:** JavaScript `Map` Insertion-Order Trick (`delete` + `set` moves a key to most-recently-used; `map.keys().next().value` gives the oldest key in $O(1)$).

**🚀 Optimal Approach**
- **Complexity:** **Time:** $O(1)$ per `get`/`put` | **Space:** $O(\text{capacity})$
```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    this.cache.set(key, value);
  }
}
```

**⚠️ Edge Cases & Interview Gotchas**
- **Updating an Existing Key:** `map.set(existingKey, newVal)` alone does **not** move `existingKey` to the end in JS `Map` — you must `delete(key)` before `set(key, value)`! Also be ready to explain how you'd implement it with a Doubly Linked List + `Map` if the interviewer disallows relying on `Map` ordering.

---

---

[⬅️ Previous: 09 · Practical JS Modules](09-practical-js-modules-and-web-coding.md) &nbsp;|&nbsp; [📋 Index](../javascript-interview-answers.md) &nbsp;|&nbsp; ⏭️ (end)
