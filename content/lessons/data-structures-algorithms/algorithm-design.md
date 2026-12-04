---
title: Algorithm design strategies
word: dynamic programming
week: 14
topic: Divide and conquer, greedy algorithms and dynamic programming
tier: hard
minutes: 8
---
## Core idea

Most efficient algorithms follow a few design patterns. **Divide and conquer** splits a problem into independent parts. A **greedy** algorithm makes the choice that looks best right now and never looks back. **Dynamic programming** (DP) solves every smaller subproblem once, stores the answers and builds up. Knowing the patterns tells you where to start on a new problem, and knowing when each one fails is just as important.

## Divide and conquer

Split the input, solve the parts recursively, combine. Merge sort, quicksort and binary search all work this way. A neat example is **Karatsuba multiplication**: multiplying two $n$-digit numbers the school way takes $n^2$ digit products. Splitting each number in half needs four half-size products, which gains nothing, but Karatsuba gets by with three. For $n = 2^k$ digits that is $3^k$ digit products instead of $4^k$, so $O(n^{1.585})$ instead of $O(n^2)$.

## Greedy algorithms

A greedy algorithm is fast and simple, but only correct when the problem has the **greedy-choice property**: some optimal solution starts with the greedy choice.

- **Coin change** with coins 1, 5, 10, 25: always take the largest coin that fits. For 63: 25, 25, 10, 1, 1, 1 → 6 coins, which is optimal.
- With coins 1, 3, 4 and amount 6, greedy takes 4, 1, 1 (3 coins), but 3 + 3 needs only 2. Greedy fails.
- **Activity selection**: to fit the most non-overlapping meetings in one room, repeatedly pick the one that **finishes earliest** among those that start after the last chosen one ends. This greedy rule is provably optimal.

## Dynamic programming

DP applies when a problem has **optimal substructure** (an optimal answer is built from optimal answers to subproblems) and **overlapping subproblems** (the same subproblems come up again and again). Plain recursion would recompute them exponentially often; DP computes each once:

- **Memoisation** (top-down): recursion plus a cache.
- **Tabulation** (bottom-up): fill a table in an order where every entry's inputs are ready.

**0/1 knapsack**: items with weights $w_i$ and values $v_i$, capacity $C$; choose items to maximise total value. Greedy by value per kilogram fails here. DP uses $K[i][c]$ = best value using the first $i$ items with capacity $c$:

$$K[i][c] = \max\big(K[i-1][c],\ v_i + K[i-1][c - w_i]\big)$$

This takes $O(nC)$ time.

**Longest common subsequence** (LCS) of strings $X$ (length $m$) and $Y$ (length $n$): letters in the same order, not necessarily adjacent. With a table of $(m+1)(n+1)$ entries:

```cpp
for (int i = 1; i <= m; i++)
    for (int j = 1; j <= n; j++)
        L[i][j] = (X[i-1] == Y[j-1]) ? L[i-1][j-1] + 1
                                     : std::max(L[i-1][j], L[i][j-1]);
```

LCS is the idea behind `diff` and DNA sequence comparison.

## Worked example

LCS of ABCDE and ACE: matching A, C and E in order gives ACE, length 3. Knapsack with capacity 5 and items (weight 2, value 3), (3, 4), (4, 5): the pairs that fit are only the first two, value 7; any single item is worth at most 5, so the best is 7.

## Recap

- Divide and conquer: split, recurse, combine; Karatsuba uses $3^k$ products, not $4^k$.
- Greedy: best local choice; correct for coins 1/5/10/25 and activity selection, wrong for coins 1/3/4.
- DP: optimal substructure + overlapping subproblems; memoise or tabulate.
- Knapsack $O(nC)$; LCS table $(m+1)(n+1)$.

## Check yourself

### When does dynamic programming help?
- [ ] When subproblems never repeat
- [x] When the same subproblems are solved again and again
- [ ] Only for sorting
Why: Storing each answer once removes the repeated work.

### Does greedy coin change always give the fewest coins?
- [ ] Yes, for any set of coins
- [x] No; it depends on the coin values
- [ ] Only for amounts under 100
Why: With coins 1, 3, 4 and amount 6, greedy uses 3 coins but 2 are enough.

### What is memoisation?
- [x] Recursion that caches each subproblem's answer
- [ ] Writing notes in code comments
- [ ] Sorting the input first
Why: It is the top-down form of dynamic programming.

## Final test

### Greedy coin change with coins of 1, 5, 10 and 25. How many coins does it use for [[a]]?
Given: a = 11..99; c = floor(a/25) + floor((a % 25)/10) + floor((a % 25 % 10)/5) + a % 5
Require: c >= 2
- [x] [[c]]
- [ ] [[c - 1]]
- [ ] [[c + 1]]
- [ ] [[c + 2]]
Why: [[floor(a/25)]] × 25, then [[floor((a % 25)/10)]] × 10, [[floor((a % 25 % 10)/5)]] × 5 and [[a % 5]] × 1: [[c]] coins.

### Coins: [[pick(t, "1, 3, 4", "1, 5, 6", "1, 7, 10", "1, 4, 6")]]. Amount: [[pick(t, 6, 10, 14, 8)]]. How many coins does greedy use, and what is the fewest possible?
Given: t = 0..3
- [x] Greedy [[pick(t, 3, 5, 5, 3)]], fewest 2
- [ ] Greedy 2, fewest [[pick(t, 3, 5, 5, 3)]]
- [ ] Greedy 2, fewest 2
- [ ] Greedy [[pick(t, 3, 5, 5, 3)]], fewest [[pick(t, 3, 5, 5, 3)]]
Why: Greedy takes [[pick(t, "4 + 1 + 1", "6 + 1 + 1 + 1 + 1", "10 + 1 + 1 + 1 + 1", "6 + 1 + 1")]], but [[pick(t, "3 + 3", "5 + 5", "7 + 7", "4 + 4")]] uses only 2 coins.

### Knapsack capacity [[C]] kg. Items: [[w1]] kg worth [[v1]], [[w2]] kg worth [[v2]], [[w3]] kg worth [[v3]]. Each item is taken whole or not at all. What is the best total value?
Given: w1 = 2..4; w2 = 3..5; w3 = 4..6; v1 = 3..6; v2 = 4..8; v3 = 5..10; C = 7..9; b = max(max(max(v1, v2), v3), max(max(if(w1 + w2 <= C, v1 + v2, 0), if(w1 + w3 <= C, v1 + v3, 0)), if(w2 + w3 <= C, v2 + v3, 0)))
Require: w1 + w2 + w3 > C
Require: b != max(max(v1, v2), v3)
- [x] [[b]]
- [ ] [[v1 + v2 + v3]]
- [ ] [[max(max(v1, v2), v3)]]
- [ ] [[b + 2]]
Why: All three weigh [[w1 + w2 + w3]] kg, too much. Checking each pair that fits within [[C]] kg, the best is [[b]]. [[v1 + v2 + v3]] ignores the capacity.

### What is the length of the longest common subsequence of [[pick(t, "ABCBDAB", "AGGTAB", "ABCDE", "ABC", "XMJYAUZ")]] and [[pick(t, "BDCABA", "GXTXAYB", "ACE", "DEF", "MZJAWXU")]]?
Given: t = 0..4
- [x] [[pick(t, 4, 4, 3, 0, 4)]]
- [ ] [[pick(t, 3, 3, 2, 1, 3)]]
- [ ] [[pick(t, 5, 5, 4, 2, 5)]]
- [ ] [[pick(t, 6, 6, 5, 3, 7)]]
Why: One longest common subsequence is [[pick(t, "BCBA", "GTAB", "ACE", "empty: no letters are shared", "MJAU")]].

### The LCS table for strings of lengths [[m]] and [[n]] includes a row and a column for empty prefixes. How many entries does it have?
Given: m = 5..20; n = 5..20
- [x] [[(m + 1)*(n + 1)]]
- [ ] [[m*n]]
- [ ] [[m + n + 2]]
- [ ] [[2^m]]
Why: $([[m]] + 1)([[n]] + 1) = [[(m + 1)*(n + 1)]]$. Filling it takes $O(mn)$ time.

### Meetings (start, end): [[pick(t, "(1, 3), (2, 5), (4, 6), (6, 8), (5, 9)", "(0, 2), (1, 4), (3, 5), (4, 7), (6, 8), (7, 9)", "(1, 2), (2, 3), (3, 4), (1, 4)", "(0, 10), (1, 2), (3, 4), (5, 6), (7, 8)")]]. A meeting may start when another ends. What is the most that fit in one room?
Given: t = 0..3
- [x] [[pick(t, 3, 3, 3, 4)]]
- [ ] [[pick(t, 2, 2, 2, 3)]]
- [ ] [[pick(t, 4, 4, 4, 5)]]
- [ ] [[pick(t, 5, 6, 1, 1)]]
Why: Earliest finish first picks [[pick(t, "(1, 3), (4, 6), (6, 8)", "(0, 2), (3, 5), (6, 8)", "(1, 2), (2, 3), (3, 4)", "(1, 2), (3, 4), (5, 6), (7, 8)")]].

### Two numbers with $[[2^k]]$ digits each are multiplied with Karatsuba's method, recursing down to single digits. How many single-digit products does it compute?
Given: k = 2..8
- [x] [[3^k]]
- [ ] [[4^k]]
- [ ] [[2^k]]
- [ ] [[3*k]]
Why: Each level replaces one product with 3 half-size products: $3^{[[k]]} = [[3^k]]$. The school method needs $4^{[[k]]} = [[4^k]]$.

### What does a greedy algorithm do?
- [x] Makes the best-looking choice at each step and never undoes it
- [ ] Tries every possible solution
- [ ] Solves all subproblems and stores them
- [ ] Splits the problem in half
Why: That is why it is fast, and why it can be wrong.

### Which two properties make dynamic programming work?
- [ ] Sorted input and small numbers
- [x] Optimal substructure and overlapping subproblems
- [ ] Greedy choice and randomness
- [ ] Recursion and pointers
Why: The first lets answers combine; the second makes storing them pay off.

### Which is a divide-and-conquer algorithm?
- [x] Merge sort
- [ ] Bubble sort
- [ ] Linear search
- [ ] Prim's algorithm
Why: It splits the array, sorts the halves and merges them.

### Why does greedy by value per kilogram fail for 0/1 knapsack?
- [ ] It is too slow
- [x] Items can't be split, so the best-ratio item can waste capacity
- [ ] It ignores the values
- [ ] It only works on sorted input
Why: Greedy is optimal only for the fractional knapsack, where items can be cut.

### What is tabulation?
- [ ] Printing a table of results
- [x] Bottom-up DP: filling a table so each entry's inputs are already computed
- [ ] Recursion without a base case
- [ ] Sorting by key
Why: It avoids recursion overhead entirely.

### How fast is plain recursive Fibonacci compared with the DP version?
- [ ] Both are $O(n)$
- [x] Plain recursion is exponential; DP is $O(n)$
- [ ] DP is exponential; recursion is $O(n)$
- [ ] Both are exponential
Why: Plain recursion recomputes the same values again and again.

### Which greedy rule is optimal for activity selection?
- [ ] Pick the shortest meeting first
- [ ] Pick the earliest-starting meeting first
- [x] Pick the meeting that ends earliest first
- [ ] Pick meetings at random
Why: Finishing early leaves the most room for the rest.
