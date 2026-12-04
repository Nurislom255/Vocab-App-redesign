---
title: Algorithm analysis
word: time complexity
week: 1
topic: Algorithm analysis
tier: full
minutes: 5
---
## Core idea

Two programs can solve the same problem, yet one finishes instantly and the other takes days. **Algorithm analysis** predicts how running time (and memory) grows with the input size $n$, without depending on the computer or language. We count basic operations and describe their growth.

## Counting operations

```cpp
for (int i = 0; i < n; i++)          // n times
    for (int j = 0; j < i; j++)      // 0 + 1 + ... + (n-1) times in total
        sum += a[i] * a[j];          // runs n(n-1)/2 times
```

- A single loop over $n$ items: about $n$ steps.
- Two nested full loops: $n^2$; the triangular loop above: $n(n-1)/2$, still quadratic.
- A loop that **doubles** (`for (i = 1; i < n; i *= 2)`) runs about $\log_2 n$ times.

## Big-O, Big-Ω, Big-Θ

| Notation | Meaning | Like |
|---|---|---|
| $f = O(g)$ | $f$ grows **at most** like $g$ | $\le$ |
| $f = \Omega(g)$ | $f$ grows **at least** like $g$ | $\ge$ |
| $f = \Theta(g)$ | both: grows **exactly** like $g$ | $=$ |

Formally, $f(n) = O(g(n))$ if $f(n) \le c\,g(n)$ for some constant $c$ and all large $n$. Drop constants and lower-order terms: $3n^2 + 5n + 2 = \Theta(n^2)$.

## Best, worst and average case

Linear search for a value: **best case** 1 comparison (it's first), **worst case** $n$ (last or absent), **average** about $n/2$. Worst-case bounds are the usual guarantee.

## Empirical timing

Measure the time at $n$ and $2n$. If the time doubles, the algorithm behaves like $\Theta(n)$; if it quadruples, $\Theta(n^2)$; times 8, $\Theta(n^3)$. Use large inputs and repeat runs, since small timings are noisy.

## Worked example

A $\Theta(n^2)$ algorithm takes 2 s for $n = 10{,}000$. For $n = 30{,}000$ (3× larger) expect about $2 \times 3^2 = 18$ s.

## Recap

- Count how often the innermost statement runs.
- $O$ upper, $\Omega$ lower, $\Theta$ exact; drop constants.
- Doubling loops are logarithmic.
- Best, worst, average case; timing ratios reveal the growth.

## Check yourself

### What does $f = \Theta(g)$ mean?
- [x] $f$ grows exactly like $g$, up to constant factors
- [ ] $f$ is always smaller than $g$
- [ ] $f$ equals $g$
Why: It is both $O(g)$ and $\Omega(g)$.

### What is $4n^3 + 100n^2$ in Θ notation?
- [ ] $\Theta(n^2)$
- [x] $\Theta(n^3)$
- [ ] $\Theta(4n^3)$
Why: Keep the fastest-growing term, drop the constant.

### What is the best case of linear search?
- [x] One comparison
- [ ] $n$ comparisons
- [ ] $\log n$ comparisons
Why: The target is the first element.

## Final test

### How many times does the inner statement run for $n = [[n]]$? `for (int i = 0; i < n; i++) for (int j = 0; j [[pick(t, "< n", "< i", "<= i")]]; j++) count++;`
Given: n = 5..60; t = 0..2
- [x] $[[pick(t, n*n, n*(n - 1)/2, n*(n + 1)/2)]]$
- [ ] $[[pick(t, n*(n - 1)/2, n*n, n*(n - 1)/2)]]$
- [ ] $[[pick(t, 2*n, n, n)]]$
- [ ] $[[pick(t, n*(n + 1)/2, n*(n + 1)/2, n*n)]]$
Why: [[pick(t, "Both loops run n times", "j runs 0 + 1 + … + (n−1) times", "j runs 1 + 2 + … + n times")]]: [[pick(t, n*n, n*(n - 1)/2, n*(n + 1)/2)]].

### How many times does the body of `for (int i = 1; i < [[n]]; i *= 2)` run?
Given: n = one of 10, 50, 100, 500, 1000, 5000, 100000, 1000000
- [x] $[[ceil(log10(n)/log10(2))]]$
- [ ] $[[n/2]]$
- [ ] $[[ceil(log10(n)/log10(2)) + 1]]$
- [ ] $[[round(sqrt(n))]]$
Why: $i$ takes the values $1, 2, 4, \dots$ below [[n]]: $\lceil \log_2 [[n]] \rceil = [[ceil(log10(n)/log10(2))]]$ values.

### A $\Theta([[pick(t, "n", "n^2", "n^3")]])$ algorithm takes [[T]] s for an input of size $n$. About how long for size $[[k]]n$?
Given: t = 0..2; T = 1..6; k = 2..10
- [x] [[T*k^(t + 1)]] s
- [ ] [[T*k]] s
- [ ] [[T*k^(t + 2)]] s
- [ ] [[T + k]] s
Why: Time grows like $n^{[[t + 1]]}$: $[[T]] \times [[k]]^{[[t + 1]]} = [[T*k^(t + 1)]]$ s.

### Linear search in an array of [[n]] elements. How many comparisons if the target is [[pick(t, "at index " + p, "not in the array")]]?
Given: n = 10..100; p = 0..9; t = 0..1
- [x] [[pick(t, p + 1, n)]]
- [ ] [[pick(t, p, n - 1)]]
- [ ] [[pick(t, n - p, n + 1)]]
- [ ] [[pick(t, n, 1)]]
Why: [[pick(t, "It checks indices 0 to " + p, "It must check every element")]]: [[pick(t, p + 1, n)]].

### What is the worst-case (or stated) running time of [[pick(t, "binary search", "linear search, best case", "insertion sort on already sorted input", "insertion sort, worst case", "merge sort, worst case")]]?
Given: t = 0..4
- [x] $[[pick(t, "\Theta(\log n)", "\Theta(1)", "\Theta(n)", "\Theta(n^2)", "\Theta(n \log n)")]]$
- [ ] $[[pick(t, "\Theta(n)", "\Theta(n)", "\Theta(n^2)", "\Theta(n \log n)", "\Theta(n^2)")]]$
- [ ] $[[pick(t, "\Theta(1)", "\Theta(\log n)", "\Theta(n \log n)", "\Theta(n)", "\Theta(n)")]]$
- [ ] $[[pick(t, "\Theta(n \log n)", "\Theta(n \log n)", "\Theta(1)", "\Theta(2^n)", "\Theta(\log n)")]]$
Why: Binary search halves the range; insertion sort does one comparison per element on sorted input but shifts everything on reversed input; merge sort always splits and merges.

### An algorithm takes [[T]] ms for $n$ items and about [[T*2^(t + 1)]] ms for $2n$ items. What is its likely growth?
Given: t = 0..2; T = 10..90 step 10
- [x] $[[pick(t, "\Theta(n)", "\Theta(n^2)", "\Theta(n^3)")]]$
- [ ] $[[pick(t, "\Theta(n^2)", "\Theta(n^3)", "\Theta(n)")]]$
- [ ] $[[pick(t, "\Theta(\log n)", "\Theta(n)", "\Theta(n^2)")]]$
- [ ] $\Theta(2^n)$
Why: The time grew [[2^(t + 1)]] times, and $(2n)^{[[t + 1]]} = [[2^(t + 1)]] \cdot n^{[[t + 1]]}$.

### What does $f = O(g)$ say?
- [ ] $f$ grows faster than $g$
- [x] $f$ grows no faster than a constant times $g$, for large $n$
- [ ] $f$ and $g$ are equal
- [ ] $f$ is always below $g$ for every $n$
Why: Small $n$ and constants don't matter.

### Why is worst-case analysis usually preferred?
- [x] It gives a guarantee that holds for every input
- [ ] It is always the same as the average
- [ ] It is easier to measure
- [ ] Best cases never happen
Why: Users notice the slow cases.

### Why are constant factors dropped in Big-O?
- [ ] They are always 1
- [x] They depend on the machine and language, and growth dominates for large $n$
- [ ] They are negative
- [ ] They make it Big-Θ
Why: $100n$ eventually beats $n^2$.

### What does Big-Ω give?
- [ ] An upper bound
- [x] A lower bound on growth
- [ ] The average case
- [ ] The memory use
Why: "At least this fast-growing".

### Why repeat timing runs on large inputs?
- [x] Small timings are noisy and dominated by overheads
- [ ] The first run is always wrong
- [ ] Computers get faster
- [ ] To use more memory
Why: Growth shows only at scale.

### Is an $O(n)$ algorithm also $O(n^2)$?
- [x] Yes, since $O$ is only an upper bound
- [ ] No
- [ ] Only for small $n$
- [ ] Only if it is $\Theta(n^2)$
Why: That's why Θ is more precise.

### What is the average case of linear search for a present, uniformly random target?
- [ ] 1
- [x] About $n/2$
- [ ] $n$
- [ ] $\log n$
Why: On average it is found halfway.

### Which grows slowest?
- [x] $\log n$
- [ ] $\sqrt{n}$
- [ ] $n$
- [ ] $n \log n$
Why: Logarithms grow very slowly.
