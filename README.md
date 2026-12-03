# Interview Sheet

155 coding interview problems, grouped by the pattern that solves them, with solutions in Python, Java, C++ and JavaScript. Every solution is run against the same tests by one harness, in CI, on every push.

## How to use it

- Work through the patterns in order. Each one builds on the ones before it.
- Try a problem on LeetCode first, then compare with the solution here.
- The solutions are written to paste into LeetCode unchanged.

## Run the tests

You need Node.js 22 or newer, Python 3.11+, a C++17 compiler (g++ or clang++) and a JDK 17+ for Java.

```
node harness/run.mjs --dir problems            # every problem, every language
node harness/run.mjs --dir problems two-sum    # one problem
node harness/run.mjs --dir problems --lang py  # one language
```

Languages without a toolchain are skipped with a clear message. When this README was generated, Python, Java, C++, JavaScript passed for every problem listed.

## Problems

### 01. Hashing

Maps and sets.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) | Easy | [py](problems/contains-duplicate/solution.py) · [java](problems/contains-duplicate/Solution.java) · [cpp](problems/contains-duplicate/solution.cpp) · [js](problems/contains-duplicate/solution.js) |
| 2 | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) | Easy | [py](problems/valid-anagram/solution.py) · [java](problems/valid-anagram/Solution.java) · [cpp](problems/valid-anagram/solution.cpp) · [js](problems/valid-anagram/solution.js) |
| 3 | [Two Sum](https://leetcode.com/problems/two-sum/) | Easy | [py](problems/two-sum/solution.py) · [java](problems/two-sum/Solution.java) · [cpp](problems/two-sum/solution.cpp) · [js](problems/two-sum/solution.js) |
| 4 | [Majority Element](https://leetcode.com/problems/majority-element/) | Easy | [py](problems/majority-element/solution.py) · [java](problems/majority-element/Solution.java) · [cpp](problems/majority-element/solution.cpp) · [js](problems/majority-element/solution.js) |
| 5 | [Group Anagrams](https://leetcode.com/problems/group-anagrams/) | Medium | [py](problems/group-anagrams/solution.py) · [java](problems/group-anagrams/Solution.java) · [cpp](problems/group-anagrams/solution.cpp) · [js](problems/group-anagrams/solution.js) |
| 6 | [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/) | Medium | [py](problems/longest-consecutive-sequence/solution.py) · [java](problems/longest-consecutive-sequence/Solution.java) · [cpp](problems/longest-consecutive-sequence/solution.cpp) · [js](problems/longest-consecutive-sequence/solution.js) |
| 7 | [Valid Sudoku](https://leetcode.com/problems/valid-sudoku/) | Medium | [py](problems/valid-sudoku/solution.py) · [java](problems/valid-sudoku/Solution.java) · [cpp](problems/valid-sudoku/solution.cpp) · [js](problems/valid-sudoku/solution.js) |

### 02. Prefix Sums

Running totals.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) | Easy | [py](problems/find-pivot-index/solution.py) · [java](problems/find-pivot-index/Solution.java) · [cpp](problems/find-pivot-index/solution.cpp) · [js](problems/find-pivot-index/solution.js) |
| 2 | [Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) | Easy | [py](problems/range-sum-query-immutable/solution.py) · [java](problems/range-sum-query-immutable/Solution.java) · [cpp](problems/range-sum-query-immutable/solution.cpp) · [js](problems/range-sum-query-immutable/solution.js) |
| 3 | [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | Medium | [py](problems/product-of-array-except-self/solution.py) · [java](problems/product-of-array-except-self/Solution.java) · [cpp](problems/product-of-array-except-self/solution.cpp) · [js](problems/product-of-array-except-self/solution.js) |
| 4 | [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) | Medium | [py](problems/subarray-sum-equals-k/solution.py) · [java](problems/subarray-sum-equals-k/Solution.java) · [cpp](problems/subarray-sum-equals-k/solution.cpp) · [js](problems/subarray-sum-equals-k/solution.js) |
| 5 | [Continuous Subarray Sum](https://leetcode.com/problems/continuous-subarray-sum/) | Medium | [py](problems/continuous-subarray-sum/solution.py) · [java](problems/continuous-subarray-sum/Solution.java) · [cpp](problems/continuous-subarray-sum/solution.cpp) · [js](problems/continuous-subarray-sum/solution.js) |
| 6 | [Contiguous Array](https://leetcode.com/problems/contiguous-array/) | Medium | [py](problems/contiguous-array/solution.py) · [java](problems/contiguous-array/Solution.java) · [cpp](problems/contiguous-array/solution.cpp) · [js](problems/contiguous-array/solution.js) |

### 03. Two Pointers

Walk from both ends.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) | Easy | [py](problems/valid-palindrome/solution.py) · [java](problems/valid-palindrome/Solution.java) · [cpp](problems/valid-palindrome/solution.cpp) · [js](problems/valid-palindrome/solution.js) |
| 2 | [Move Zeroes](https://leetcode.com/problems/move-zeroes/) | Easy | [py](problems/move-zeroes/solution.py) · [java](problems/move-zeroes/Solution.java) · [cpp](problems/move-zeroes/solution.cpp) · [js](problems/move-zeroes/solution.js) |
| 3 | [Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/) | Easy | [py](problems/squares-of-a-sorted-array/solution.py) · [java](problems/squares-of-a-sorted-array/Solution.java) · [cpp](problems/squares-of-a-sorted-array/solution.cpp) · [js](problems/squares-of-a-sorted-array/solution.js) |
| 4 | [Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) | Medium | [py](problems/two-sum-ii-input-array-is-sorted/solution.py) · [java](problems/two-sum-ii-input-array-is-sorted/Solution.java) · [cpp](problems/two-sum-ii-input-array-is-sorted/solution.cpp) · [js](problems/two-sum-ii-input-array-is-sorted/solution.js) |
| 5 | [3Sum](https://leetcode.com/problems/3sum/) | Medium | [py](problems/3sum/solution.py) · [java](problems/3sum/Solution.java) · [cpp](problems/3sum/solution.cpp) · [js](problems/3sum/solution.js) |
| 6 | [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | Medium | [py](problems/container-with-most-water/solution.py) · [java](problems/container-with-most-water/Solution.java) · [cpp](problems/container-with-most-water/solution.cpp) · [js](problems/container-with-most-water/solution.js) |
| 7 | [Sort Colors](https://leetcode.com/problems/sort-colors/) | Medium | [py](problems/sort-colors/solution.py) · [java](problems/sort-colors/Solution.java) · [cpp](problems/sort-colors/solution.cpp) · [js](problems/sort-colors/solution.js) |
| 8 | [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) | Hard | [py](problems/trapping-rain-water/solution.py) · [java](problems/trapping-rain-water/Solution.java) · [cpp](problems/trapping-rain-water/solution.cpp) · [js](problems/trapping-rain-water/solution.js) |

### 04. Sliding Window

Grow and shrink a range.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | Easy | [py](problems/best-time-to-buy-and-sell-stock/solution.py) · [java](problems/best-time-to-buy-and-sell-stock/Solution.java) · [cpp](problems/best-time-to-buy-and-sell-stock/solution.cpp) · [js](problems/best-time-to-buy-and-sell-stock/solution.js) |
| 2 | [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) | Easy | [py](problems/maximum-average-subarray-i/solution.py) · [java](problems/maximum-average-subarray-i/Solution.java) · [cpp](problems/maximum-average-subarray-i/solution.cpp) · [js](problems/maximum-average-subarray-i/solution.js) |
| 3 | [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) | Medium | [py](problems/longest-substring-without-repeating-characters/solution.py) · [java](problems/longest-substring-without-repeating-characters/Solution.java) · [cpp](problems/longest-substring-without-repeating-characters/solution.cpp) · [js](problems/longest-substring-without-repeating-characters/solution.js) |
| 4 | [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) | Medium | [py](problems/longest-repeating-character-replacement/solution.py) · [java](problems/longest-repeating-character-replacement/Solution.java) · [cpp](problems/longest-repeating-character-replacement/solution.cpp) · [js](problems/longest-repeating-character-replacement/solution.js) |
| 5 | [Permutation in String](https://leetcode.com/problems/permutation-in-string/) | Medium | [py](problems/permutation-in-string/solution.py) · [java](problems/permutation-in-string/Solution.java) · [cpp](problems/permutation-in-string/solution.cpp) · [js](problems/permutation-in-string/solution.js) |
| 6 | [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) | Medium | [py](problems/minimum-size-subarray-sum/solution.py) · [java](problems/minimum-size-subarray-sum/Solution.java) · [cpp](problems/minimum-size-subarray-sum/solution.cpp) · [js](problems/minimum-size-subarray-sum/solution.js) |
| 7 | [Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) | Hard | [py](problems/minimum-window-substring/solution.py) · [java](problems/minimum-window-substring/Solution.java) · [cpp](problems/minimum-window-substring/solution.cpp) · [js](problems/minimum-window-substring/solution.js) |
| 8 | [Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) | Hard | [py](problems/sliding-window-maximum/solution.py) · [java](problems/sliding-window-maximum/Solution.java) · [cpp](problems/sliding-window-maximum/solution.cpp) · [js](problems/sliding-window-maximum/solution.js) |

### 05. Binary Search

Halve the search space.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Binary Search](https://leetcode.com/problems/binary-search/) | Easy | [py](problems/binary-search/solution.py) · [java](problems/binary-search/Solution.java) · [cpp](problems/binary-search/solution.cpp) · [js](problems/binary-search/solution.js) |
| 2 | [Search a 2D Matrix](https://leetcode.com/problems/search-a-2d-matrix/) | Medium | [py](problems/search-a-2d-matrix/solution.py) · [java](problems/search-a-2d-matrix/Solution.java) · [cpp](problems/search-a-2d-matrix/solution.cpp) · [js](problems/search-a-2d-matrix/solution.js) |
| 3 | [Find First and Last Position of Element in Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) | Medium | [py](problems/find-first-and-last-position-of-element-in-sorted-array/solution.py) · [java](problems/find-first-and-last-position-of-element-in-sorted-array/Solution.java) · [cpp](problems/find-first-and-last-position-of-element-in-sorted-array/solution.cpp) · [js](problems/find-first-and-last-position-of-element-in-sorted-array/solution.js) |
| 4 | [Find Minimum in Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) | Medium | [py](problems/find-minimum-in-rotated-sorted-array/solution.py) · [java](problems/find-minimum-in-rotated-sorted-array/Solution.java) · [cpp](problems/find-minimum-in-rotated-sorted-array/solution.cpp) · [js](problems/find-minimum-in-rotated-sorted-array/solution.js) |
| 5 | [Search in Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) | Medium | [py](problems/search-in-rotated-sorted-array/solution.py) · [java](problems/search-in-rotated-sorted-array/Solution.java) · [cpp](problems/search-in-rotated-sorted-array/solution.cpp) · [js](problems/search-in-rotated-sorted-array/solution.js) |
| 6 | [Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/) | Medium | [py](problems/koko-eating-bananas/solution.py) · [java](problems/koko-eating-bananas/Solution.java) · [cpp](problems/koko-eating-bananas/solution.cpp) · [js](problems/koko-eating-bananas/solution.js) |
| 7 | [Capacity To Ship Packages Within D Days](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/) | Medium | [py](problems/capacity-to-ship-packages-within-d-days/solution.py) · [java](problems/capacity-to-ship-packages-within-d-days/Solution.java) · [cpp](problems/capacity-to-ship-packages-within-d-days/solution.cpp) · [js](problems/capacity-to-ship-packages-within-d-days/solution.js) |
| 8 | [Median of Two Sorted Arrays](https://leetcode.com/problems/median-of-two-sorted-arrays/) | Hard | [py](problems/median-of-two-sorted-arrays/solution.py) · [java](problems/median-of-two-sorted-arrays/Solution.java) · [cpp](problems/median-of-two-sorted-arrays/solution.cpp) · [js](problems/median-of-two-sorted-arrays/solution.js) |

### 06. Stacks

Stack and monotonic stack.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) | Easy | [py](problems/valid-parentheses/solution.py) · [java](problems/valid-parentheses/Solution.java) · [cpp](problems/valid-parentheses/solution.cpp) · [js](problems/valid-parentheses/solution.js) |
| 2 | [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) | Easy | [py](problems/next-greater-element-i/solution.py) · [java](problems/next-greater-element-i/Solution.java) · [cpp](problems/next-greater-element-i/solution.cpp) · [js](problems/next-greater-element-i/solution.js) |
| 3 | [Min Stack](https://leetcode.com/problems/min-stack/) | Medium | [py](problems/min-stack/solution.py) · [java](problems/min-stack/Solution.java) · [cpp](problems/min-stack/solution.cpp) · [js](problems/min-stack/solution.js) |
| 4 | [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) | Medium | [py](problems/evaluate-reverse-polish-notation/solution.py) · [java](problems/evaluate-reverse-polish-notation/Solution.java) · [cpp](problems/evaluate-reverse-polish-notation/solution.cpp) · [js](problems/evaluate-reverse-polish-notation/solution.js) |
| 5 | [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) | Medium | [py](problems/daily-temperatures/solution.py) · [java](problems/daily-temperatures/Solution.java) · [cpp](problems/daily-temperatures/solution.cpp) · [js](problems/daily-temperatures/solution.js) |
| 6 | [Decode String](https://leetcode.com/problems/decode-string/) | Medium | [py](problems/decode-string/solution.py) · [java](problems/decode-string/Solution.java) · [cpp](problems/decode-string/solution.cpp) · [js](problems/decode-string/solution.js) |
| 7 | [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) | Hard | [py](problems/largest-rectangle-in-histogram/solution.py) · [java](problems/largest-rectangle-in-histogram/Solution.java) · [cpp](problems/largest-rectangle-in-histogram/solution.cpp) · [js](problems/largest-rectangle-in-histogram/solution.js) |

### 07. Fast and Slow Pointers

Cycle detection.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) | Easy | [py](problems/linked-list-cycle/solution.py) · [java](problems/linked-list-cycle/Solution.java) · [cpp](problems/linked-list-cycle/solution.cpp) · [js](problems/linked-list-cycle/solution.js) |
| 2 | [Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) | Easy | [py](problems/middle-of-the-linked-list/solution.py) · [java](problems/middle-of-the-linked-list/Solution.java) · [cpp](problems/middle-of-the-linked-list/solution.cpp) · [js](problems/middle-of-the-linked-list/solution.js) |
| 3 | [Happy Number](https://leetcode.com/problems/happy-number/) | Easy | [py](problems/happy-number/solution.py) · [java](problems/happy-number/Solution.java) · [cpp](problems/happy-number/solution.cpp) · [js](problems/happy-number/solution.js) |
| 4 | [Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) | Easy | [py](problems/palindrome-linked-list/solution.py) · [java](problems/palindrome-linked-list/Solution.java) · [cpp](problems/palindrome-linked-list/solution.cpp) · [js](problems/palindrome-linked-list/solution.js) |
| 5 | [Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/) | Medium | [py](problems/linked-list-cycle-ii/solution.py) · [java](problems/linked-list-cycle-ii/Solution.java) · [cpp](problems/linked-list-cycle-ii/solution.cpp) · [js](problems/linked-list-cycle-ii/solution.js) |
| 6 | [Find the Duplicate Number](https://leetcode.com/problems/find-the-duplicate-number/) | Medium | [py](problems/find-the-duplicate-number/solution.py) · [java](problems/find-the-duplicate-number/Solution.java) · [cpp](problems/find-the-duplicate-number/solution.cpp) · [js](problems/find-the-duplicate-number/solution.js) |

### 08. Linked Lists

Reverse and rewire.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) | Easy | [py](problems/reverse-linked-list/solution.py) · [java](problems/reverse-linked-list/Solution.java) · [cpp](problems/reverse-linked-list/solution.cpp) · [js](problems/reverse-linked-list/solution.js) |
| 2 | [Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/) | Easy | [py](problems/merge-two-sorted-lists/solution.py) · [java](problems/merge-two-sorted-lists/Solution.java) · [cpp](problems/merge-two-sorted-lists/solution.cpp) · [js](problems/merge-two-sorted-lists/solution.js) |
| 3 | [Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) | Medium | [py](problems/remove-nth-node-from-end-of-list/solution.py) · [java](problems/remove-nth-node-from-end-of-list/Solution.java) · [cpp](problems/remove-nth-node-from-end-of-list/solution.cpp) · [js](problems/remove-nth-node-from-end-of-list/solution.js) |
| 4 | [Reorder List](https://leetcode.com/problems/reorder-list/) | Medium | [py](problems/reorder-list/solution.py) · [java](problems/reorder-list/Solution.java) · [cpp](problems/reorder-list/solution.cpp) · [js](problems/reorder-list/solution.js) |
| 5 | [Add Two Numbers](https://leetcode.com/problems/add-two-numbers/) | Medium | [py](problems/add-two-numbers/solution.py) · [java](problems/add-two-numbers/Solution.java) · [cpp](problems/add-two-numbers/solution.cpp) · [js](problems/add-two-numbers/solution.js) |
| 6 | [LRU Cache](https://leetcode.com/problems/lru-cache/) | Medium | [py](problems/lru-cache/solution.py) · [java](problems/lru-cache/Solution.java) · [cpp](problems/lru-cache/solution.cpp) · [js](problems/lru-cache/solution.js) |
| 7 | [Reverse Nodes in k-Group](https://leetcode.com/problems/reverse-nodes-in-k-group/) | Hard | [py](problems/reverse-nodes-in-k-group/solution.py) · [java](problems/reverse-nodes-in-k-group/Solution.java) · [cpp](problems/reverse-nodes-in-k-group/solution.cpp) · [js](problems/reverse-nodes-in-k-group/solution.js) |

### 09. Intervals

Sort, then sweep.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Merge Intervals](https://leetcode.com/problems/merge-intervals/) | Medium | [py](problems/merge-intervals/solution.py) · [java](problems/merge-intervals/Solution.java) · [cpp](problems/merge-intervals/solution.cpp) · [js](problems/merge-intervals/solution.js) |
| 2 | [Insert Interval](https://leetcode.com/problems/insert-interval/) | Medium | [py](problems/insert-interval/solution.py) · [java](problems/insert-interval/Solution.java) · [cpp](problems/insert-interval/solution.cpp) · [js](problems/insert-interval/solution.js) |
| 3 | [Non-overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/) | Medium | [py](problems/non-overlapping-intervals/solution.py) · [java](problems/non-overlapping-intervals/Solution.java) · [cpp](problems/non-overlapping-intervals/solution.cpp) · [js](problems/non-overlapping-intervals/solution.js) |
| 4 | [Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) | Medium | [py](problems/minimum-number-of-arrows-to-burst-balloons/solution.py) · [java](problems/minimum-number-of-arrows-to-burst-balloons/Solution.java) · [cpp](problems/minimum-number-of-arrows-to-burst-balloons/solution.cpp) · [js](problems/minimum-number-of-arrows-to-burst-balloons/solution.js) |
| 5 | [Interval List Intersections](https://leetcode.com/problems/interval-list-intersections/) | Medium | [py](problems/interval-list-intersections/solution.py) · [java](problems/interval-list-intersections/Solution.java) · [cpp](problems/interval-list-intersections/solution.cpp) · [js](problems/interval-list-intersections/solution.js) |
| 6 | [Car Pooling](https://leetcode.com/problems/car-pooling/) | Medium | [py](problems/car-pooling/solution.py) · [java](problems/car-pooling/Solution.java) · [cpp](problems/car-pooling/solution.cpp) · [js](problems/car-pooling/solution.js) |

### 10. Heaps and Top K

Priority queues.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Kth Largest Element in a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) | Easy | [py](problems/kth-largest-element-in-a-stream/solution.py) · [java](problems/kth-largest-element-in-a-stream/Solution.java) · [cpp](problems/kth-largest-element-in-a-stream/solution.cpp) · [js](problems/kth-largest-element-in-a-stream/solution.js) |
| 2 | [Kth Largest Element in an Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) | Medium | [py](problems/kth-largest-element-in-an-array/solution.py) · [java](problems/kth-largest-element-in-an-array/Solution.java) · [cpp](problems/kth-largest-element-in-an-array/solution.cpp) · [js](problems/kth-largest-element-in-an-array/solution.js) |
| 3 | [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) | Medium | [py](problems/top-k-frequent-elements/solution.py) · [java](problems/top-k-frequent-elements/Solution.java) · [cpp](problems/top-k-frequent-elements/solution.cpp) · [js](problems/top-k-frequent-elements/solution.js) |
| 4 | [K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/) | Medium | [py](problems/k-closest-points-to-origin/solution.py) · [java](problems/k-closest-points-to-origin/Solution.java) · [cpp](problems/k-closest-points-to-origin/solution.cpp) · [js](problems/k-closest-points-to-origin/solution.js) |
| 5 | [Task Scheduler](https://leetcode.com/problems/task-scheduler/) | Medium | [py](problems/task-scheduler/solution.py) · [java](problems/task-scheduler/Solution.java) · [cpp](problems/task-scheduler/solution.cpp) · [js](problems/task-scheduler/solution.js) |
| 6 | [Merge k Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/) | Hard | [py](problems/merge-k-sorted-lists/solution.py) · [java](problems/merge-k-sorted-lists/Solution.java) · [cpp](problems/merge-k-sorted-lists/solution.cpp) · [js](problems/merge-k-sorted-lists/solution.js) |
| 7 | [Find Median from Data Stream](https://leetcode.com/problems/find-median-from-data-stream/) | Hard | [py](problems/find-median-from-data-stream/solution.py) · [java](problems/find-median-from-data-stream/Solution.java) · [cpp](problems/find-median-from-data-stream/solution.cpp) · [js](problems/find-median-from-data-stream/solution.js) |

### 11. Tree BFS

Level by level.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Average of Levels in Binary Tree](https://leetcode.com/problems/average-of-levels-in-binary-tree/) | Easy | [py](problems/average-of-levels-in-binary-tree/solution.py) · [java](problems/average-of-levels-in-binary-tree/Solution.java) · [cpp](problems/average-of-levels-in-binary-tree/solution.cpp) · [js](problems/average-of-levels-in-binary-tree/solution.js) |
| 2 | [Minimum Depth of Binary Tree](https://leetcode.com/problems/minimum-depth-of-binary-tree/) | Easy | [py](problems/minimum-depth-of-binary-tree/solution.py) · [java](problems/minimum-depth-of-binary-tree/Solution.java) · [cpp](problems/minimum-depth-of-binary-tree/solution.cpp) · [js](problems/minimum-depth-of-binary-tree/solution.js) |
| 3 | [Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) | Medium | [py](problems/binary-tree-level-order-traversal/solution.py) · [java](problems/binary-tree-level-order-traversal/Solution.java) · [cpp](problems/binary-tree-level-order-traversal/solution.cpp) · [js](problems/binary-tree-level-order-traversal/solution.js) |
| 4 | [Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/) | Medium | [py](problems/binary-tree-right-side-view/solution.py) · [java](problems/binary-tree-right-side-view/Solution.java) · [cpp](problems/binary-tree-right-side-view/solution.cpp) · [js](problems/binary-tree-right-side-view/solution.js) |
| 5 | [Binary Tree Zigzag Level Order Traversal](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) | Medium | [py](problems/binary-tree-zigzag-level-order-traversal/solution.py) · [java](problems/binary-tree-zigzag-level-order-traversal/Solution.java) · [cpp](problems/binary-tree-zigzag-level-order-traversal/solution.cpp) · [js](problems/binary-tree-zigzag-level-order-traversal/solution.js) |
| 6 | [Maximum Width of Binary Tree](https://leetcode.com/problems/maximum-width-of-binary-tree/) | Medium | [py](problems/maximum-width-of-binary-tree/solution.py) · [java](problems/maximum-width-of-binary-tree/Solution.java) · [cpp](problems/maximum-width-of-binary-tree/solution.cpp) · [js](problems/maximum-width-of-binary-tree/solution.js) |

### 12. Tree DFS and BST

Recursion on trees.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) | Easy | [py](problems/maximum-depth-of-binary-tree/solution.py) · [java](problems/maximum-depth-of-binary-tree/Solution.java) · [cpp](problems/maximum-depth-of-binary-tree/solution.cpp) · [js](problems/maximum-depth-of-binary-tree/solution.js) |
| 2 | [Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) | Easy | [py](problems/invert-binary-tree/solution.py) · [java](problems/invert-binary-tree/Solution.java) · [cpp](problems/invert-binary-tree/solution.cpp) · [js](problems/invert-binary-tree/solution.js) |
| 3 | [Same Tree](https://leetcode.com/problems/same-tree/) | Easy | [py](problems/same-tree/solution.py) · [java](problems/same-tree/Solution.java) · [cpp](problems/same-tree/solution.cpp) · [js](problems/same-tree/solution.js) |
| 4 | [Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/) | Easy | [py](problems/diameter-of-binary-tree/solution.py) · [java](problems/diameter-of-binary-tree/Solution.java) · [cpp](problems/diameter-of-binary-tree/solution.cpp) · [js](problems/diameter-of-binary-tree/solution.js) |
| 5 | [Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) | Easy | [py](problems/balanced-binary-tree/solution.py) · [java](problems/balanced-binary-tree/Solution.java) · [cpp](problems/balanced-binary-tree/solution.cpp) · [js](problems/balanced-binary-tree/solution.js) |
| 6 | [Path Sum](https://leetcode.com/problems/path-sum/) | Easy | [py](problems/path-sum/solution.py) · [java](problems/path-sum/Solution.java) · [cpp](problems/path-sum/solution.cpp) · [js](problems/path-sum/solution.js) |
| 7 | [Convert Sorted Array to Binary Search Tree](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/) | Easy | [py](problems/convert-sorted-array-to-binary-search-tree/solution.py) · [java](problems/convert-sorted-array-to-binary-search-tree/Solution.java) · [cpp](problems/convert-sorted-array-to-binary-search-tree/solution.cpp) · [js](problems/convert-sorted-array-to-binary-search-tree/solution.js) |
| 8 | [Count Good Nodes in Binary Tree](https://leetcode.com/problems/count-good-nodes-in-binary-tree/) | Medium | [py](problems/count-good-nodes-in-binary-tree/solution.py) · [java](problems/count-good-nodes-in-binary-tree/Solution.java) · [cpp](problems/count-good-nodes-in-binary-tree/solution.cpp) · [js](problems/count-good-nodes-in-binary-tree/solution.js) |
| 9 | [Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) | Medium | [py](problems/validate-binary-search-tree/solution.py) · [java](problems/validate-binary-search-tree/Solution.java) · [cpp](problems/validate-binary-search-tree/solution.cpp) · [js](problems/validate-binary-search-tree/solution.js) |
| 10 | [Kth Smallest Element in a BST](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) | Medium | [py](problems/kth-smallest-element-in-a-bst/solution.py) · [java](problems/kth-smallest-element-in-a-bst/Solution.java) · [cpp](problems/kth-smallest-element-in-a-bst/solution.cpp) · [js](problems/kth-smallest-element-in-a-bst/solution.js) |
| 11 | [Lowest Common Ancestor of a Binary Search Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/) | Medium | [py](problems/lowest-common-ancestor-of-a-binary-search-tree/solution.py) · [java](problems/lowest-common-ancestor-of-a-binary-search-tree/Solution.java) · [cpp](problems/lowest-common-ancestor-of-a-binary-search-tree/solution.cpp) · [js](problems/lowest-common-ancestor-of-a-binary-search-tree/solution.js) |
| 12 | [Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) | Medium | [py](problems/construct-binary-tree-from-preorder-and-inorder-traversal/solution.py) · [java](problems/construct-binary-tree-from-preorder-and-inorder-traversal/Solution.java) · [cpp](problems/construct-binary-tree-from-preorder-and-inorder-traversal/solution.cpp) · [js](problems/construct-binary-tree-from-preorder-and-inorder-traversal/solution.js) |
| 13 | [Binary Tree Maximum Path Sum](https://leetcode.com/problems/binary-tree-maximum-path-sum/) | Hard | [py](problems/binary-tree-maximum-path-sum/solution.py) · [java](problems/binary-tree-maximum-path-sum/Solution.java) · [cpp](problems/binary-tree-maximum-path-sum/solution.cpp) · [js](problems/binary-tree-maximum-path-sum/solution.js) |

### 13. Backtracking

Choose, explore, undo.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Subsets](https://leetcode.com/problems/subsets/) | Medium | [py](problems/subsets/solution.py) · [java](problems/subsets/Solution.java) · [cpp](problems/subsets/solution.cpp) · [js](problems/subsets/solution.js) |
| 2 | [Permutations](https://leetcode.com/problems/permutations/) | Medium | [py](problems/permutations/solution.py) · [java](problems/permutations/Solution.java) · [cpp](problems/permutations/solution.cpp) · [js](problems/permutations/solution.js) |
| 3 | [Combination Sum](https://leetcode.com/problems/combination-sum/) | Medium | [py](problems/combination-sum/solution.py) · [java](problems/combination-sum/Solution.java) · [cpp](problems/combination-sum/solution.cpp) · [js](problems/combination-sum/solution.js) |
| 4 | [Letter Combinations of a Phone Number](https://leetcode.com/problems/letter-combinations-of-a-phone-number/) | Medium | [py](problems/letter-combinations-of-a-phone-number/solution.py) · [java](problems/letter-combinations-of-a-phone-number/Solution.java) · [cpp](problems/letter-combinations-of-a-phone-number/solution.cpp) · [js](problems/letter-combinations-of-a-phone-number/solution.js) |
| 5 | [Generate Parentheses](https://leetcode.com/problems/generate-parentheses/) | Medium | [py](problems/generate-parentheses/solution.py) · [java](problems/generate-parentheses/Solution.java) · [cpp](problems/generate-parentheses/solution.cpp) · [js](problems/generate-parentheses/solution.js) |
| 6 | [Word Search](https://leetcode.com/problems/word-search/) | Medium | [py](problems/word-search/solution.py) · [java](problems/word-search/Solution.java) · [cpp](problems/word-search/solution.cpp) · [js](problems/word-search/solution.js) |
| 7 | [Palindrome Partitioning](https://leetcode.com/problems/palindrome-partitioning/) | Medium | [py](problems/palindrome-partitioning/solution.py) · [java](problems/palindrome-partitioning/Solution.java) · [cpp](problems/palindrome-partitioning/solution.cpp) · [js](problems/palindrome-partitioning/solution.js) |
| 8 | [N-Queens](https://leetcode.com/problems/n-queens/) | Hard | [py](problems/n-queens/solution.py) · [java](problems/n-queens/Solution.java) · [cpp](problems/n-queens/solution.cpp) · [js](problems/n-queens/solution.js) |

### 14. Graph BFS and DFS

Grids and networks.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Flood Fill](https://leetcode.com/problems/flood-fill/) | Easy | [py](problems/flood-fill/solution.py) · [java](problems/flood-fill/Solution.java) · [cpp](problems/flood-fill/solution.cpp) · [js](problems/flood-fill/solution.js) |
| 2 | [Number of Islands](https://leetcode.com/problems/number-of-islands/) | Medium | [py](problems/number-of-islands/solution.py) · [java](problems/number-of-islands/Solution.java) · [cpp](problems/number-of-islands/solution.cpp) · [js](problems/number-of-islands/solution.js) |
| 3 | [Max Area of Island](https://leetcode.com/problems/max-area-of-island/) | Medium | [py](problems/max-area-of-island/solution.py) · [java](problems/max-area-of-island/Solution.java) · [cpp](problems/max-area-of-island/solution.cpp) · [js](problems/max-area-of-island/solution.js) |
| 4 | [Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) | Medium | [py](problems/rotting-oranges/solution.py) · [java](problems/rotting-oranges/Solution.java) · [cpp](problems/rotting-oranges/solution.cpp) · [js](problems/rotting-oranges/solution.js) |
| 5 | [01 Matrix](https://leetcode.com/problems/01-matrix/) | Medium | [py](problems/01-matrix/solution.py) · [java](problems/01-matrix/Solution.java) · [cpp](problems/01-matrix/solution.cpp) · [js](problems/01-matrix/solution.js) |
| 6 | [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/) | Medium | [py](problems/pacific-atlantic-water-flow/solution.py) · [java](problems/pacific-atlantic-water-flow/Solution.java) · [cpp](problems/pacific-atlantic-water-flow/solution.cpp) · [js](problems/pacific-atlantic-water-flow/solution.js) |
| 7 | [Surrounded Regions](https://leetcode.com/problems/surrounded-regions/) | Medium | [py](problems/surrounded-regions/solution.py) · [java](problems/surrounded-regions/Solution.java) · [cpp](problems/surrounded-regions/solution.cpp) · [js](problems/surrounded-regions/solution.js) |
| 8 | [Clone Graph](https://leetcode.com/problems/clone-graph/) | Medium | [py](problems/clone-graph/solution.py) · [java](problems/clone-graph/Solution.java) · [cpp](problems/clone-graph/solution.cpp) · [js](problems/clone-graph/solution.js) |
| 9 | [Word Ladder](https://leetcode.com/problems/word-ladder/) | Hard | [py](problems/word-ladder/solution.py) · [java](problems/word-ladder/Solution.java) · [cpp](problems/word-ladder/solution.cpp) · [js](problems/word-ladder/solution.js) |

### 15. Topological Sort

Order with dependencies.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Course Schedule](https://leetcode.com/problems/course-schedule/) | Medium | [py](problems/course-schedule/solution.py) · [java](problems/course-schedule/Solution.java) · [cpp](problems/course-schedule/solution.cpp) · [js](problems/course-schedule/solution.js) |
| 2 | [Course Schedule II](https://leetcode.com/problems/course-schedule-ii/) | Medium | [py](problems/course-schedule-ii/solution.py) · [java](problems/course-schedule-ii/Solution.java) · [cpp](problems/course-schedule-ii/solution.cpp) · [js](problems/course-schedule-ii/solution.js) |
| 3 | [Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/) | Medium | [py](problems/find-eventual-safe-states/solution.py) · [java](problems/find-eventual-safe-states/Solution.java) · [cpp](problems/find-eventual-safe-states/solution.cpp) · [js](problems/find-eventual-safe-states/solution.js) |
| 4 | [Minimum Height Trees](https://leetcode.com/problems/minimum-height-trees/) | Medium | [py](problems/minimum-height-trees/solution.py) · [java](problems/minimum-height-trees/Solution.java) · [cpp](problems/minimum-height-trees/solution.cpp) · [js](problems/minimum-height-trees/solution.js) |
| 5 | [Course Schedule IV](https://leetcode.com/problems/course-schedule-iv/) | Medium | [py](problems/course-schedule-iv/solution.py) · [java](problems/course-schedule-iv/Solution.java) · [cpp](problems/course-schedule-iv/solution.cpp) · [js](problems/course-schedule-iv/solution.js) |

### 16. Union-Find

Merge groups fast.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Number of Provinces](https://leetcode.com/problems/number-of-provinces/) | Medium | [py](problems/number-of-provinces/solution.py) · [java](problems/number-of-provinces/Solution.java) · [cpp](problems/number-of-provinces/solution.cpp) · [js](problems/number-of-provinces/solution.js) |
| 2 | [Redundant Connection](https://leetcode.com/problems/redundant-connection/) | Medium | [py](problems/redundant-connection/solution.py) · [java](problems/redundant-connection/Solution.java) · [cpp](problems/redundant-connection/solution.cpp) · [js](problems/redundant-connection/solution.js) |
| 3 | [Number of Operations to Make Network Connected](https://leetcode.com/problems/number-of-operations-to-make-network-connected/) | Medium | [py](problems/number-of-operations-to-make-network-connected/solution.py) · [java](problems/number-of-operations-to-make-network-connected/Solution.java) · [cpp](problems/number-of-operations-to-make-network-connected/solution.cpp) · [js](problems/number-of-operations-to-make-network-connected/solution.js) |
| 4 | [Satisfiability of Equality Equations](https://leetcode.com/problems/satisfiability-of-equality-equations/) | Medium | [py](problems/satisfiability-of-equality-equations/solution.py) · [java](problems/satisfiability-of-equality-equations/Solution.java) · [cpp](problems/satisfiability-of-equality-equations/solution.cpp) · [js](problems/satisfiability-of-equality-equations/solution.js) |
| 5 | [Accounts Merge](https://leetcode.com/problems/accounts-merge/) | Medium | [py](problems/accounts-merge/solution.py) · [java](problems/accounts-merge/Solution.java) · [cpp](problems/accounts-merge/solution.cpp) · [js](problems/accounts-merge/solution.js) |

### 17. Shortest Paths

BFS and Dijkstra.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Shortest Path in Binary Matrix](https://leetcode.com/problems/shortest-path-in-binary-matrix/) | Medium | [py](problems/shortest-path-in-binary-matrix/solution.py) · [java](problems/shortest-path-in-binary-matrix/Solution.java) · [cpp](problems/shortest-path-in-binary-matrix/solution.cpp) · [js](problems/shortest-path-in-binary-matrix/solution.js) |
| 2 | [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | Medium | [py](problems/network-delay-time/solution.py) · [java](problems/network-delay-time/Solution.java) · [cpp](problems/network-delay-time/solution.cpp) · [js](problems/network-delay-time/solution.js) |
| 3 | [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) | Medium | [py](problems/path-with-minimum-effort/solution.py) · [java](problems/path-with-minimum-effort/Solution.java) · [cpp](problems/path-with-minimum-effort/solution.cpp) · [js](problems/path-with-minimum-effort/solution.js) |
| 4 | [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | Medium | [py](problems/cheapest-flights-within-k-stops/solution.py) · [java](problems/cheapest-flights-within-k-stops/Solution.java) · [cpp](problems/cheapest-flights-within-k-stops/solution.cpp) · [js](problems/cheapest-flights-within-k-stops/solution.js) |
| 5 | [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | Hard | [py](problems/swim-in-rising-water/solution.py) · [java](problems/swim-in-rising-water/Solution.java) · [cpp](problems/swim-in-rising-water/solution.cpp) · [js](problems/swim-in-rising-water/solution.js) |

### 18. 1D Dynamic Programming

Build answers from smaller ones.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | Easy | [py](problems/climbing-stairs/solution.py) · [java](problems/climbing-stairs/Solution.java) · [cpp](problems/climbing-stairs/solution.cpp) · [js](problems/climbing-stairs/solution.js) |
| 2 | [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | Easy | [py](problems/min-cost-climbing-stairs/solution.py) · [java](problems/min-cost-climbing-stairs/Solution.java) · [cpp](problems/min-cost-climbing-stairs/solution.cpp) · [js](problems/min-cost-climbing-stairs/solution.js) |
| 3 | [House Robber](https://leetcode.com/problems/house-robber/) | Medium | [py](problems/house-robber/solution.py) · [java](problems/house-robber/Solution.java) · [cpp](problems/house-robber/solution.cpp) · [js](problems/house-robber/solution.js) |
| 4 | [House Robber II](https://leetcode.com/problems/house-robber-ii/) | Medium | [py](problems/house-robber-ii/solution.py) · [java](problems/house-robber-ii/Solution.java) · [cpp](problems/house-robber-ii/solution.cpp) · [js](problems/house-robber-ii/solution.js) |
| 5 | [Decode Ways](https://leetcode.com/problems/decode-ways/) | Medium | [py](problems/decode-ways/solution.py) · [java](problems/decode-ways/Solution.java) · [cpp](problems/decode-ways/solution.cpp) · [js](problems/decode-ways/solution.js) |
| 6 | [Coin Change](https://leetcode.com/problems/coin-change/) | Medium | [py](problems/coin-change/solution.py) · [java](problems/coin-change/Solution.java) · [cpp](problems/coin-change/solution.cpp) · [js](problems/coin-change/solution.js) |
| 7 | [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | Medium | [py](problems/maximum-product-subarray/solution.py) · [java](problems/maximum-product-subarray/Solution.java) · [cpp](problems/maximum-product-subarray/solution.cpp) · [js](problems/maximum-product-subarray/solution.js) |
| 8 | [Word Break](https://leetcode.com/problems/word-break/) | Medium | [py](problems/word-break/solution.py) · [java](problems/word-break/Solution.java) · [cpp](problems/word-break/solution.cpp) · [js](problems/word-break/solution.js) |
| 9 | [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | Medium | [py](problems/longest-increasing-subsequence/solution.py) · [java](problems/longest-increasing-subsequence/Solution.java) · [cpp](problems/longest-increasing-subsequence/solution.cpp) · [js](problems/longest-increasing-subsequence/solution.js) |
| 10 | [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | Medium | [py](problems/partition-equal-subset-sum/solution.py) · [java](problems/partition-equal-subset-sum/Solution.java) · [cpp](problems/partition-equal-subset-sum/solution.cpp) · [js](problems/partition-equal-subset-sum/solution.js) |

### 19. 2D Dynamic Programming

Grids, strings, knapsack.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Unique Paths](https://leetcode.com/problems/unique-paths/) | Medium | [py](problems/unique-paths/solution.py) · [java](problems/unique-paths/Solution.java) · [cpp](problems/unique-paths/solution.cpp) · [js](problems/unique-paths/solution.js) |
| 2 | [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) | Medium | [py](problems/minimum-path-sum/solution.py) · [java](problems/minimum-path-sum/Solution.java) · [cpp](problems/minimum-path-sum/solution.cpp) · [js](problems/minimum-path-sum/solution.js) |
| 3 | [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | Medium | [py](problems/longest-common-subsequence/solution.py) · [java](problems/longest-common-subsequence/Solution.java) · [cpp](problems/longest-common-subsequence/solution.cpp) · [js](problems/longest-common-subsequence/solution.js) |
| 4 | [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | Medium | [py](problems/longest-palindromic-substring/solution.py) · [java](problems/longest-palindromic-substring/Solution.java) · [cpp](problems/longest-palindromic-substring/solution.cpp) · [js](problems/longest-palindromic-substring/solution.js) |
| 5 | [Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/) | Medium | [py](problems/palindromic-substrings/solution.py) · [java](problems/palindromic-substrings/Solution.java) · [cpp](problems/palindromic-substrings/solution.cpp) · [js](problems/palindromic-substrings/solution.js) |
| 6 | [Edit Distance](https://leetcode.com/problems/edit-distance/) | Medium | [py](problems/edit-distance/solution.py) · [java](problems/edit-distance/Solution.java) · [cpp](problems/edit-distance/solution.cpp) · [js](problems/edit-distance/solution.js) |
| 7 | [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | Medium | [py](problems/coin-change-ii/solution.py) · [java](problems/coin-change-ii/Solution.java) · [cpp](problems/coin-change-ii/solution.cpp) · [js](problems/coin-change-ii/solution.js) |
| 8 | [Target Sum](https://leetcode.com/problems/target-sum/) | Medium | [py](problems/target-sum/solution.py) · [java](problems/target-sum/Solution.java) · [cpp](problems/target-sum/solution.cpp) · [js](problems/target-sum/solution.js) |
| 9 | [Best Time to Buy and Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | Medium | [py](problems/best-time-to-buy-and-sell-stock-with-cooldown/solution.py) · [java](problems/best-time-to-buy-and-sell-stock-with-cooldown/Solution.java) · [cpp](problems/best-time-to-buy-and-sell-stock-with-cooldown/solution.cpp) · [js](problems/best-time-to-buy-and-sell-stock-with-cooldown/solution.js) |

### 20. Greedy

Best local choice.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | Medium | [py](problems/maximum-subarray/solution.py) · [java](problems/maximum-subarray/Solution.java) · [cpp](problems/maximum-subarray/solution.cpp) · [js](problems/maximum-subarray/solution.js) |
| 2 | [Jump Game](https://leetcode.com/problems/jump-game/) | Medium | [py](problems/jump-game/solution.py) · [java](problems/jump-game/Solution.java) · [cpp](problems/jump-game/solution.cpp) · [js](problems/jump-game/solution.js) |
| 3 | [Jump Game II](https://leetcode.com/problems/jump-game-ii/) | Medium | [py](problems/jump-game-ii/solution.py) · [java](problems/jump-game-ii/Solution.java) · [cpp](problems/jump-game-ii/solution.cpp) · [js](problems/jump-game-ii/solution.js) |
| 4 | [Gas Station](https://leetcode.com/problems/gas-station/) | Medium | [py](problems/gas-station/solution.py) · [java](problems/gas-station/Solution.java) · [cpp](problems/gas-station/solution.cpp) · [js](problems/gas-station/solution.js) |
| 5 | [Hand of Straights](https://leetcode.com/problems/hand-of-straights/) | Medium | [py](problems/hand-of-straights/solution.py) · [java](problems/hand-of-straights/Solution.java) · [cpp](problems/hand-of-straights/solution.cpp) · [js](problems/hand-of-straights/solution.js) |
| 6 | [Partition Labels](https://leetcode.com/problems/partition-labels/) | Medium | [py](problems/partition-labels/solution.py) · [java](problems/partition-labels/Solution.java) · [cpp](problems/partition-labels/solution.cpp) · [js](problems/partition-labels/solution.js) |

### 21. Tries

Prefix trees.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Implement Trie (Prefix Tree)](https://leetcode.com/problems/implement-trie-prefix-tree/) | Medium | [py](problems/implement-trie-prefix-tree/solution.py) · [java](problems/implement-trie-prefix-tree/Solution.java) · [cpp](problems/implement-trie-prefix-tree/solution.cpp) · [js](problems/implement-trie-prefix-tree/solution.js) |
| 2 | [Design Add and Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/) | Medium | [py](problems/design-add-and-search-words-data-structure/solution.py) · [java](problems/design-add-and-search-words-data-structure/Solution.java) · [cpp](problems/design-add-and-search-words-data-structure/solution.cpp) · [js](problems/design-add-and-search-words-data-structure/solution.js) |
| 3 | [Replace Words](https://leetcode.com/problems/replace-words/) | Medium | [py](problems/replace-words/solution.py) · [java](problems/replace-words/Solution.java) · [cpp](problems/replace-words/solution.cpp) · [js](problems/replace-words/solution.js) |
| 4 | [Word Search II](https://leetcode.com/problems/word-search-ii/) | Hard | [py](problems/word-search-ii/solution.py) · [java](problems/word-search-ii/Solution.java) · [cpp](problems/word-search-ii/solution.cpp) · [js](problems/word-search-ii/solution.js) |

### 22. Bit Manipulation

Think in binary.

| # | Problem | Difficulty | Solutions |
| --- | --- | --- | --- |
| 1 | [Single Number](https://leetcode.com/problems/single-number/) | Easy | [py](problems/single-number/solution.py) · [java](problems/single-number/Solution.java) · [cpp](problems/single-number/solution.cpp) · [js](problems/single-number/solution.js) |
| 2 | [Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) | Easy | [py](problems/number-of-1-bits/solution.py) · [java](problems/number-of-1-bits/Solution.java) · [cpp](problems/number-of-1-bits/solution.cpp) · [js](problems/number-of-1-bits/solution.js) |
| 3 | [Counting Bits](https://leetcode.com/problems/counting-bits/) | Easy | [py](problems/counting-bits/solution.py) · [java](problems/counting-bits/Solution.java) · [cpp](problems/counting-bits/solution.cpp) · [js](problems/counting-bits/solution.js) |
| 4 | [Missing Number](https://leetcode.com/problems/missing-number/) | Easy | [py](problems/missing-number/solution.py) · [java](problems/missing-number/Solution.java) · [cpp](problems/missing-number/solution.cpp) · [js](problems/missing-number/solution.js) |
| 5 | [Sum of Two Integers](https://leetcode.com/problems/sum-of-two-integers/) | Medium | [py](problems/sum-of-two-integers/solution.py) · [java](problems/sum-of-two-integers/Solution.java) · [cpp](problems/sum-of-two-integers/solution.cpp) · [js](problems/sum-of-two-integers/solution.js) |

## License

[MIT](LICENSE).
