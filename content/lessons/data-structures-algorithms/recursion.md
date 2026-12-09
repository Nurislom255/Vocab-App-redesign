---
title: Recursion
word: recursion
week: 5
topic: Recursion, recursion trees and backtracking
tier: hard
minutes: 6
---
## Core idea

A **recursive** function solves a problem by calling itself on smaller versions of it. Every recursive function needs a **base case** that stops the calls, and each call must move toward it. Many data structures (trees, lists) and algorithms (merge sort, quicksort, search) are naturally recursive.

## Recursive thinking

```cpp
int sum(int n) {                  // 1 + 2 + ... + n
    if (n == 0) return 0;         // base case
    return n + sum(n - 1);        // smaller problem
}
```

Trust that `sum(n - 1)` works, and build the answer for $n$ from it. Each call gets its own **stack frame**; `sum(n)` reaches a depth of $n + 1$ calls. Too deep a recursion overflows the stack.

## Recursion trees

Draw each call as a node with its recursive calls as children, and write the work done at each node. Summing level by level gives the running time.

- `fib(n) = fib(n-1) + fib(n-2)`: the tree doubles almost every level, so naive Fibonacci makes $2F_{n+1} - 1$ calls: exponential. Storing results (**memoisation**) makes it $O(n)$.
- Merge sort, $T(n) = 2T(n/2) + n$: $\log_2 n$ levels, each doing $n$ work in total: $\Theta(n \log n)$.

## The master theorem

For $T(n) = a\,T(n/b) + \Theta(n^d)$, compare $a$ with $b^d$: if $a < b^d$, $\Theta(n^d)$; if equal, $\Theta(n^d \log n)$; if $a > b^d$, $\Theta(n^{\log_b a})$.

## Backtracking

**Backtracking** builds a solution step by step and undoes a step when it can't lead to a valid solution: solving Sudoku, placing $n$ queens, finding paths in a maze, generating subsets or permutations.

```cpp
void subsets(int i, vector<int>& cur) {
    if (i == n) { print(cur); return; }
    subsets(i + 1, cur);                 // leave item i out
    cur.push_back(a[i]);
    subsets(i + 1, cur);                 // take item i
    cur.pop_back();                      // undo
}
```

This prints all $2^n$ subsets. Generating all permutations gives $n!$ leaves. **Pruning** (stopping early on hopeless branches) is what makes backtracking practical.

## Worked example

```cpp
void show(int n) { if (n == 0) return; cout << n; show(n - 1); cout << n; }
```

`show(3)` prints `321123`: digits on the way down, then again on the way back up.

## Recap

- Base case + progress toward it.
- Depth = number of nested calls; each needs a stack frame.
- Recursion trees: sum the work per level.
- Master theorem; memoisation fixes repeated subproblems.
- Backtracking: choose, explore, undo; prune early.

## Check yourself

### What happens without a base case?
- [x] The calls never stop, until the stack overflows
- [ ] It returns 0
- [ ] The compiler adds one
Why: Every call makes another call.

### Why is naive recursive Fibonacci slow?
- [ ] Additions are slow
- [x] It recomputes the same values exponentially many times
- [ ] It uses loops
Why: Memoisation stores each value once.

### What does the "undo" step in backtracking do?
- [x] Restores the state before trying the next choice
- [ ] Deletes the solution
- [ ] Ends the search
Why: Each branch must start from the same state.

## Final test

### What does [[pick(t, "sum(" + n + ") (sum of 1..n, as in the lesson)", "fact(" + n + ") where fact(n) = n <= 1 ? 1 : n * fact(n - 1)", "pow2(" + n + ") where pow2(n) = n == 0 ? 1 : 2 * pow2(n - 1)")]] return?
Given: t = 0..2; n = 3..10
- [x] [[pick(t, n*(n + 1)/2, pick(n - 3, 6, 24, 120, 720, 5040, 40320, 362880, 3628800), 2^n)]]
- [ ] [[pick(t, n*(n - 1)/2, pick(n - 3, 2, 6, 24, 120, 720, 5040, 40320, 362880), 2^(n - 1))]]
- [ ] [[pick(t, n*n, n*(n + 1)/2, 2*n)]]
- [ ] [[pick(t, n, pick(n - 3, 9, 16, 25, 36, 49, 64, 81, 100), n^2)]]
Why: Unfold the calls down to the base case and combine on the way back.

### How many calls does naive recursive `fib([[n]])` make in total (with `fib(0)` and `fib(1)` as base cases)?
Given: n = 3..10
- [x] [[pick(n - 3, 5, 9, 15, 25, 41, 67, 109, 177)]]
- [ ] [[n + 1]]
- [ ] [[2^n]]
- [ ] [[pick(n - 3, 2, 3, 5, 8, 13, 21, 34, 55)]]
Why: The count satisfies $C(n) = C(n-1) + C(n-2) + 1$, which is $2F_{n+1} - 1$. Memoisation would need only [[n + 1]] distinct calls.

### What is the maximum recursion depth (number of active calls) of [[pick(t, "sum(" + n + ")", "a function that calls itself on n/2 (integer division) until n == 1, starting from " + n)]]?
Given: t = 0..1; n = one of 16, 32, 64, 128, 256, 1024
- [x] [[pick(t, n + 1, round(log10(n)/log10(2)) + 1)]]
- [ ] [[pick(t, n, round(log10(n)/log10(2)))]]
- [ ] [[pick(t, round(log10(n)/log10(2)) + 1, n + 1)]]
- [ ] [[pick(t, 2*n, n/2)]]
Why: [[pick(t, "Calls go n, n−1, …, 0", "Calls go n, n/2, …, 1")]].

### `void show(int n) { if (n == 0) return; [[pick(t, "cout << n; show(n - 1); cout << n;", "cout << n; show(n - 1);", "show(n - 1); cout << n;")]] }` What does `show([[n]])` print?
Given: t = 0..2; n = 2..6
- [x] `[[pick(t, pick(n - 2, "2112", "321123", "43211234", "5432112345", "654321123456"), pick(n - 2, "21", "321", "4321", "54321", "654321"), pick(n - 2, "12", "123", "1234", "12345", "123456"))]]`
- [ ] `[[pick(t, pick(n - 2, "1221", "123321", "12344321", "1234554321", "123456654321"), pick(n - 2, "12", "123", "1234", "12345", "123456"), pick(n - 2, "21", "321", "4321", "54321", "654321"))]]`
- [ ] `[[pick(n - 2, "2", "3", "4", "5", "6")]]`
- [ ] `[[pick(t, pick(n - 2, "2121", "321321", "43214321", "5432154321", "654321654321"), pick(n - 2, "2", "3", "4", "5", "6"), pick(n - 2, "1", "1", "1", "1", "1"))]]`
Why: Output before the call happens on the way down; output after it happens on the way back up.

### A backtracking search generates every [[pick(t, "subset", "permutation", "subset of exactly 2 items")]] of [[n]] items. How many complete solutions (leaves) does it produce?
Given: t = 0..2; n = 4..8
- [x] [[pick(t, 2^n, pick(n - 4, 24, 120, 720, 5040, 40320), n*(n - 1)/2)]]
- [ ] [[pick(t, n^2, 2^n, n*(n - 1))]]
- [ ] [[pick(t, pick(n - 4, 24, 120, 720, 5040, 40320), n^2, 2^n)]]
- [ ] [[pick(t, 2*n, n, n*n)]]
Why: [[pick(t, "Each item is in or out", "n! orderings", "C(n, 2) pairs")]].

### By the master theorem, what is $T(n) = [[a]]T(n/2) + [[pick(d, "1", "n", "n^2")]]$?
Given: t = 0..5; a = pick(t, 1, 2, 4, 3, 2, 8); d = pick(t, 0, 1, 1, 1, 2, 2)
- [x] $[[pick(t, "\Theta(\log n)", "\Theta(n \log n)", "\Theta(n^2)", "\Theta(n^{\log_2 3})", "\Theta(n^2)", "\Theta(n^3)")]]$
- [ ] $[[pick(t, "\Theta(1)", "\Theta(n)", "\Theta(n \log n)", "\Theta(n \log n)", "\Theta(n^2 \log n)", "\Theta(n^2 \log n)")]]$
- [ ] $[[pick(t, "\Theta(n)", "\Theta(n^2)", "\Theta(n^4)", "\Theta(n^3)", "\Theta(n \log n)", "\Theta(n^2)")]]$
- [ ] $[[pick(t, "\Theta(n \log n)", "\Theta(\log n)", "\Theta(n)", "\Theta(n)", "\Theta(n)", "\Theta(n^8)")]]$
Why: Compare $a = [[a]]$ with $2^{[[d]]} = [[2^d]]$.

### The recursion tree of $T(n) = 2T(n/2) + n$ with $n = [[2^k]]$ (down to size 1). How many levels does it have, and how much work is done per level?
Given: k = 3..10
- [x] [[k + 1]] levels, [[2^k]] work per level
- [ ] [[2^k]] levels, [[k]] work per level
- [ ] [[k]] levels, [[2^(k - 1)]] work per level
- [ ] [[k + 1]] levels, [[2^(k + 1)]] work per level
Why: Sizes go $2^{[[k]]}, 2^{[[k - 1]]}, \dots, 1$: [[k + 1]] levels; level $i$ has $2^i$ calls of size $n/2^i$, totalling $n$.

### What is memoisation?
- [x] Storing results of calls so repeated subproblems are computed once
- [ ] Writing comments in recursive code
- [ ] Removing the base case
- [ ] Converting recursion to a loop by hand
Why: It turns naive Fibonacci from exponential to linear.

### What is stored in a stack frame?
- [ ] The whole program
- [x] A call's parameters, local variables and return address
- [ ] Only the return value
- [ ] Global variables
Why: Each active call has its own frame.

### What is pruning in backtracking?
- [x] Abandoning a branch as soon as it can't lead to a valid solution
- [ ] Deleting the input
- [ ] Sorting the choices
- [ ] Adding more base cases
Why: It can cut the search enormously.

### Can every recursive function be written with loops?
- [x] Yes, if necessary with an explicit stack
- [ ] No
- [ ] Only tail-recursive ones
- [ ] Only ones with one recursive call
Why: The explicit stack replaces the call stack.

### What causes a stack overflow in recursion?
- [ ] Too many local variables in main
- [x] Too many nested calls, often from a missing or unreachable base case
- [ ] Returning too early
- [ ] Using `int`
Why: The call stack has limited size.

### What must each recursive call do?
- [ ] Print something
- [x] Work on a smaller problem, getting closer to the base case
- [ ] Call two functions
- [ ] Use a global variable
Why: Otherwise it never terminates.

### In a recursion tree, what do you add up to get the running time?
- [ ] The number of levels only
- [x] The work done at every node, often level by level
- [ ] The leaves only
- [ ] The depth times 2
Why: Each node is the non-recursive work of one call.
