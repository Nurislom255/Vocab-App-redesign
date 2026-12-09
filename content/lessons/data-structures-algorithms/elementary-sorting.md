---
title: Elementary sorting and searching
word: insertion sort
week: 6
topic: Elementary sorting and searching
tier: full
minutes: 5
---
## Core idea

Searching is much faster in **sorted** data, so sorting is one of the most-used operations in computing. The three elementary sorts are easy to write and analyse, all $O(n^2)$ in the worst case, and still useful for small or nearly sorted inputs.

## Searching

- **Linear search** works on any array: $O(n)$.
- **Binary search** needs a sorted array: compare with the middle element `mid = (lo + hi) / 2`, then keep only the half that can hold the target. $O(\log n)$.

## Bubble sort

Repeatedly walk the array and swap neighbours that are out of order. After pass $k$, the $k$ largest elements are in their final places at the end. Stop early if a pass makes no swaps.

## Selection sort

For each position $i$, find the smallest remaining element and swap it into position $i$. Always $n(n-1)/2$ comparisons, but at most $n - 1$ swaps: good when writes are expensive.

## Insertion sort

Keep the left part sorted; take the next element and shift larger ones right until it fits.

```cpp
for (int i = 1; i < n; i++) {
    int x = a[i], j = i - 1;
    while (j >= 0 && a[j] > x) { a[j + 1] = a[j]; j--; }
    a[j + 1] = x;
}
```

On sorted input it makes only $n - 1$ comparisons: $\Theta(n)$. On reversed input, $n(n-1)/2$. The number of shifts equals the number of **inversions** (pairs in the wrong order).

## Comparison

| | Best | Worst | Swaps | Stable |
|---|---|---|---|---|
| Bubble | $n$ (with early stop) | $n^2$ | many | yes |
| Selection | $n^2$ | $n^2$ | $\le n-1$ | no |
| Insertion | $n$ | $n^2$ | many | yes |

A **stable** sort keeps equal elements in their original order.

## Worked example

`[5, 1, 4, 2, 8]` has 4 inversions: (5,1), (5,4), (5,2), (4,2). Insertion sort shifts exactly 4 times. One bubble pass gives `[1, 4, 2, 5, 8]`.

## Recap

- Binary search: sorted data, $O(\log n)$.
- Bubble: swap neighbours; selection: pick the minimum; insertion: insert into the sorted part.
- All $O(n^2)$ worst case; insertion sort is $O(n)$ on sorted input.
- Shifts in insertion sort = inversions.

## Check yourself

### Which elementary sort makes the fewest swaps?
- [ ] Bubble sort
- [x] Selection sort
- [ ] Insertion sort
Why: At most one swap per position.

### What is an inversion?
- [x] A pair of elements in the wrong order
- [ ] A reversed array
- [ ] A swap
Why: Sorting removes all inversions.

### What does a stable sort preserve?
- [ ] The array size
- [x] The original order of equal elements
- [ ] The first element
Why: Important when sorting by one key after another.

## Final test

### What is `[[pick(t, "[5, 1, 4, 2, 8]", "[3, 9, 2, 7, 1]", "[6, 2, 9, 4, 5]", "[8, 3, 5, 1, 7]")]]` after [[pick(s, "one pass of bubble sort", "one step of selection sort (the minimum swapped to the front)", "insertion sort has placed the first three elements")]]?
Given: t = 0..3; s = 0..2
- [x] `[[pick(3*t + s, "[1, 4, 2, 5, 8]", "[1, 5, 4, 2, 8]", "[1, 4, 5, 2, 8]", "[3, 2, 7, 1, 9]", "[1, 9, 2, 7, 3]", "[2, 3, 9, 7, 1]", "[2, 6, 4, 5, 9]", "[2, 6, 9, 4, 5]", "[2, 6, 9, 4, 5]", "[3, 5, 1, 7, 8]", "[1, 3, 5, 8, 7]", "[3, 5, 8, 1, 7]")]]`
- [ ] `[[pick(3*t + s, "[1, 5, 4, 2, 8]", "[1, 4, 5, 2, 8]", "[1, 4, 2, 5, 8]", "[1, 9, 2, 7, 3]", "[2, 3, 9, 7, 1]", "[3, 2, 7, 1, 9]", "[2, 6, 9, 4, 5]", "[2, 6, 4, 5, 9]", "[2, 6, 4, 5, 9]", "[1, 3, 5, 8, 7]", "[3, 5, 8, 1, 7]", "[3, 5, 1, 7, 8]")]]`
- [ ] `[[pick(t, "[1, 2, 4, 5, 8]", "[1, 2, 3, 7, 9]", "[2, 4, 5, 6, 9]", "[1, 3, 5, 7, 8]")]]`
- [ ] `[[pick(t, "[8, 5, 4, 2, 1]", "[9, 7, 3, 2, 1]", "[9, 6, 5, 4, 2]", "[8, 7, 5, 3, 1]")]]`
Why: [[pick(s, "Bubble sort swaps neighbours left to right, carrying the largest value to the end", "Selection sort swaps the smallest value into position 0", "Insertion sort keeps the first three elements sorted and leaves the rest untouched")]].

### How many inversions does `[[pick(t, "[5, 1, 4, 2, 8]", "[3, 9, 2, 7, 1]", "[6, 2, 9, 4, 5]", "[8, 3, 5, 1, 7]", "[2, 1, 4, 3, 6, 5]", "[4, 3, 2, 1]")]]` have (= shifts made by insertion sort)?
Given: t = 0..5
- [x] [[pick(t, 4, 7, 5, 6, 3, 6)]]
- [ ] [[pick(t, 5, 6, 4, 7, 2, 4)]]
- [ ] [[pick(t, 3, 8, 6, 5, 4, 3)]]
- [ ] [[pick(t, 10, 10, 10, 10, 15, 10)]]
Why: Count every pair (i < j) with a[i] > a[j].

### How many comparisons does insertion sort make on [[n]] elements that are [[pick(t, "already sorted", "in reverse order")]]?
Given: n = 5..50; t = 0..1
- [x] [[pick(t, n - 1, n*(n - 1)/2)]]
- [ ] [[pick(t, n*(n - 1)/2, n - 1)]]
- [ ] [[n*n]]
- [ ] [[pick(t, n, n*(n + 1)/2)]]
Why: [[pick(t, "Each new element is compared once and stays put", "Each new element is compared with every element before it")]].

### Selection sort on [[n]] elements: how many [[pick(t, "comparisons", "swaps at most")]] does it make?
Given: n = 5..50; t = 0..1
- [x] [[pick(t, n*(n - 1)/2, n - 1)]]
- [ ] [[pick(t, n - 1, n*(n - 1)/2)]]
- [ ] [[pick(t, n*n, n)]]
- [ ] [[pick(t, n*(n + 1)/2, n + 1)]]
Why: [[pick(t, "Finding each minimum scans the rest: (n−1) + … + 1", "One swap per position, except the last")]].

### Binary search for [[pick(i, 3, 8, 12, 17, 21, 25, 30, 34, 40, 47, 52)]] in `[3, 8, 12, 17, 21, 25, 30, 34, 40, 47, 52]` with `mid = (lo + hi) / 2`. How many elements does it compare?
Given: i = 0..10
- [x] [[pick(i, 3, 4, 2, 3, 4, 1, 3, 4, 2, 3, 4)]]
- [ ] [[i + 1]]
- [ ] [[pick(i, 4, 3, 3, 4, 3, 2, 4, 3, 3, 4, 3)]]
- [ ] 11
Why: The first probe is index 5 (25); each probe halves the range of indices.

### Bubble sort with early stopping runs on [[n]] elements that are already sorted. How many comparisons does it make?
Given: n = 5..60
- [x] [[n - 1]]
- [ ] [[n*(n - 1)/2]]
- [ ] [[n]]
- [ ] 0
Why: One pass with no swaps proves the array is sorted.

### Why does binary search need sorted data?
- [x] To know which half can't contain the target
- [ ] To find the middle
- [ ] To avoid duplicates
- [ ] It doesn't
Why: Order tells you which way to go.

### Which elementary sort is best for nearly sorted data?
- [ ] Selection sort
- [x] Insertion sort
- [ ] Bubble sort without early stopping
- [ ] All are equal
Why: Its work equals the number of inversions.

### Is selection sort stable?
- [ ] Yes
- [x] No: a long-distance swap can jump an element past an equal one
- [ ] Only for integers
- [ ] Only with early stopping
Why: Bubble and insertion sort are stable.

### After $k$ passes of bubble sort, what is guaranteed?
- [x] The $k$ largest elements are in their final positions at the end
- [ ] The first $k$ elements are sorted
- [ ] Nothing
- [ ] The array is half sorted
Why: Each pass carries the largest remaining value to the end.

### What is the worst-case running time of all three elementary sorts?
- [ ] $O(n)$
- [ ] $O(n \log n)$
- [x] $O(n^2)$
- [ ] $O(2^n)$
Why: Next week's sorts do better.

### Why might you still use insertion sort?
- [x] It's simple and fast for small or nearly sorted arrays
- [ ] It is always the fastest
- [ ] It uses no comparisons
- [ ] It is the only stable sort
Why: Library sorts switch to it for small pieces.

### How does binary search's cost grow if the array doubles?
- [ ] It doubles
- [x] It goes up by one comparison
- [ ] It quadruples
- [ ] It stays exactly the same
Why: $\log_2(2n) = \log_2 n + 1$.

### What does insertion sort do with the element it is inserting?
- [ ] Swaps it to the end
- [x] Shifts larger sorted elements right, then drops it into the gap
- [ ] Finds the minimum
- [ ] Compares it with its right neighbour only
Why: The left part stays sorted.
