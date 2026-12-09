---
title: Efficient sorting
word: quicksort
week: 7
topic: Merge sort, quicksort, heap sort and the lower bound
tier: hard
minutes: 6
---
## Core idea

The elementary sorts take $O(n^2)$: for a million items, about $10^{12}$ steps. **Merge sort**, **quicksort** and **heap sort** take $O(n \log n)$, about $2 \times 10^7$. And there's a proof that no comparison sort can do better.

## Merge sort

Split the array in half, sort each half recursively, then **merge** the two sorted halves by repeatedly taking the smaller front element.

- Merging lists of sizes $a$ and $b$ takes at most $a + b - 1$ comparisons (at least $\min(a, b)$).
- $T(n) = 2T(n/2) + n = \Theta(n \log n)$ in every case.
- **Stable**, but needs $O(n)$ extra memory for merging.

## Quicksort

Pick a **pivot**, **partition** the array so smaller elements go left and larger go right, then sort both sides recursively.

```cpp
int partition(int a[], int lo, int hi) {      // Lomuto: pivot = last element
    int p = a[hi], i = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] < p) swap(a[i++], a[j]);
    swap(a[i], a[hi]);
    return i;                                 // pivot's final index
}
```

After partitioning, the pivot is at index = number of smaller elements, its final place.

- Average $\Theta(n \log n)$, in place, very fast in practice. **Not stable**.
- Worst case $\Theta(n^2)$ when pivots are always the smallest or largest (e.g. sorted input with last-element pivot): $n(n-1)/2$ comparisons. Random or median-of-three pivots avoid this.

## Heap sort

Build a max-heap (week 11) in $O(n)$, then repeatedly move the maximum to the end and restore the heap: $\Theta(n \log n)$ worst case, in place, not stable.

## The lower bound

A comparison sort must distinguish all $n!$ orders. Each comparison has two outcomes, so it needs at least $\lceil \log_2 n! \rceil$ comparisons in the worst case, which is $\Theta(n \log n)$.

## Counting sort

If keys are integers in a small range $0..k-1$, count how many times each occurs, then take prefix sums to find where each value starts. $O(n + k)$, beating the lower bound because it never compares elements.

## Worked example

Counting sort with counts 3 zeros, 2 ones, 4 twos: the twos start at index $3 + 2 = 5$.

## Recap

- Merge sort: $\Theta(n\log n)$ always, stable, extra memory.
- Quicksort: average $\Theta(n\log n)$, worst $n^2$, in place.
- Heap sort: $\Theta(n\log n)$ worst, in place.
- Comparison sorts need $\ge \lceil\log_2 n!\rceil$ comparisons; counting sort is $O(n + k)$.

## Check yourself

### What is quicksort's worst case?
- [ ] $\Theta(n \log n)$
- [x] $\Theta(n^2)$
- [ ] $\Theta(n)$
Why: When every pivot is an extreme value.

### Which of these sorts is stable?
- [x] Merge sort
- [ ] Quicksort
- [ ] Heap sort
Why: Merging takes from the left half on ties.

### How does counting sort beat the $n \log n$ lower bound?
- [x] It doesn't compare elements at all
- [ ] It uses more CPUs
- [ ] It only works on sorted data
Why: The bound applies only to comparison sorts.

## Final test

### Lomuto partition with the last element as pivot on `[[pick(t, "[5, 1, 4, 2, 8]", "[3, 9, 2, 7, 1]", "[6, 2, 9, 4, 5]", "[8, 3, 5, 1, 7]", "[4, 7, 1, 9, 3, 6]")]]`. At which index does the pivot end up?
Given: t = 0..4
- [x] [[pick(t, 4, 0, 2, 3, 3)]]
- [ ] [[pick(t, 0, 4, 4, 4, 5)]]
- [ ] [[pick(t, 2, 2, 3, 2, 2)]]
- [ ] [[pick(t, 3, 1, 1, 1, 4)]]
Why: The pivot's final index equals the number of elements smaller than it.

### Merging two sorted lists of sizes [[a]] and [[b]]: how many comparisons in the [[pick(t, "worst", "best")]] case?
Given: a = 3..20; b = 3..20; t = 0..1
Require: a != b
- [x] [[pick(t, a + b - 1, min(a, b))]]
- [ ] [[pick(t, a + b, max(a, b))]]
- [ ] [[a*b]]
- [ ] [[pick(t, max(a, b), a + b - 1)]]
Why: [[pick(t, "Every comparison outputs one element, and the last one needs no comparison", "If every element of the shorter list is smaller, it empties after min(a, b) comparisons")]].

### Quicksort (last-element pivot) sorts [[n]] elements that are already sorted. How many comparisons does it make?
Given: n = 5..50
- [x] [[n*(n - 1)/2]]
- [ ] [[n - 1]]
- [ ] [[round(n*log10(n)/log10(2))]]
- [ ] [[n*n]]
Why: Each partition peels off only the pivot: $(n-1) + (n-2) + \dots + 1 = [[n*(n - 1)/2]]$.

### At least how many comparisons does any comparison sort need in the worst case for [[n]] elements?
Given: n = 3..8
- [x] [[pick(n - 3, 3, 5, 7, 10, 13, 16)]]
- [ ] [[n - 1]]
- [ ] [[n*(n - 1)/2]]
- [ ] [[pick(n - 3, 6, 24, 120, 720, 5040, 40320)]]
Why: $\lceil \log_2 [[n]]! \rceil = \lceil \log_2 [[pick(n - 3, 6, 24, 120, 720, 5040, 40320)]] \rceil = [[pick(n - 3, 3, 5, 7, 10, 13, 16)]]$.

### Counting sort on values 0–3 finds [[c0]] zeros, [[c1]] ones, [[c2]] twos and [[c3]] threes. At which index does the first [[v]] go?
Given: c0 = 1..9; c1 = 1..9; c2 = 1..9; c3 = 1..9; v = 1..3
- [x] [[pick(v - 1, c0, c0 + c1, c0 + c1 + c2)]]
- [ ] [[pick(v - 1, c1, c1 + c2, c2 + c3)]]
- [ ] [[pick(v - 1, c0 + 1, c0 + c1 + 1, c0 + c1 + c2 + 1)]]
- [ ] [[v]]
Why: The prefix sum of the counts of smaller values gives the start index.

### Merge sort on $n = [[2^k]]$ elements: how many levels of merging are there?
Given: k = 3..12
- [x] [[k]]
- [ ] [[2^k]]
- [ ] [[k + 2]]
- [ ] [[2^(k - 1)]]
Why: Sizes double from 1 to $2^{[[k]]}$: $\log_2 [[2^k]] = [[k]]$ merge levels.

### Which sort is [[pick(t, "stable, Θ(n log n) worst case, but needs O(n) extra memory", "in place and fastest on average, but Θ(n²) worst case", "in place with Θ(n log n) worst case, but not stable", "stable and in place, but Θ(n²) worst case")]]?
Given: t = 0..3
- [x] [[pick(t, "Merge sort", "Quicksort", "Heap sort", "Insertion sort")]]
- [ ] [[pick(t, "Quicksort", "Heap sort", "Insertion sort", "Merge sort")]]
- [ ] [[pick(t, "Heap sort", "Insertion sort", "Merge sort", "Quicksort")]]
- [ ] [[pick(t, "Insertion sort", "Merge sort", "Quicksort", "Heap sort")]]
Why: Each sort trades stability, memory and worst-case time differently.

### How do you avoid quicksort's worst case in practice?
- [x] Choose the pivot randomly or as a median of three
- [ ] Always use the first element
- [ ] Sort the input first
- [ ] Use smaller arrays
Why: Then extreme pivots are very unlikely.

### What does partitioning guarantee about the pivot?
- [ ] It is the median
- [x] It ends in its final sorted position
- [ ] It moves to the front
- [ ] It is removed
Why: Smaller elements are left of it, larger right.

### Why does merge sort need extra memory?
- [ ] For recursion only
- [x] Merging two halves needs a temporary array
- [ ] To store the pivot
- [ ] It doesn't
Why: Merging in place is complicated and slow.

### What limits counting sort?
- [x] The keys must be integers in a reasonably small range
- [ ] It only works on sorted data
- [ ] It is $O(n^2)$
- [ ] It can't handle duplicates
Why: The count array has one slot per possible key.

### Why can't any comparison sort beat $\Theta(n \log n)$ in the worst case?
- [ ] Computers are too slow
- [x] It must tell apart $n!$ possible orders using yes/no comparisons
- [ ] Recursion is required
- [ ] Memory is limited
Why: $\log_2 n! = \Theta(n \log n)$.

### Which sort does `std::sort` typically use?
- [ ] Bubble sort
- [x] Introsort: quicksort that switches to heap sort when recursion gets deep, and insertion sort for small parts
- [ ] Counting sort
- [ ] Selection sort
Why: It combines quicksort's speed with a guaranteed $n \log n$.

### What does "in place" mean for a sort?
- [x] It uses only a small, constant amount of extra memory
- [ ] It doesn't move elements
- [ ] It is stable
- [ ] It sorts in one pass
Why: Quicksort and heap sort are in place.
