---
title: Algorithms and computational thinking
word: algorithm
week: 6
topic: Algorithms and computational thinking
tier: full
minutes: 5
---
## Core idea

**Computational thinking** is a way of attacking problems so that a computer (or a person) can solve them. It has four habits, and it leads to **algorithms**: precise step-by-step methods. Some algorithms are vastly faster than others, and some problems no algorithm can ever solve.

## Four habits

- **Decomposition**: break a big problem into smaller ones.
- **Pattern recognition**: notice what's similar to problems already solved.
- **Abstraction**: keep only the details that matter (a metro map ignores real distances).
- **Algorithm design**: write exact steps that always work.

## Searching

- **Linear search** checks items one by one: up to $n$ comparisons.
- **Binary search** works on a **sorted** list: look at the middle, then throw away the half that can't contain the target. Each step halves the list, so it needs at most about $\log_2 n + 1$ comparisons: about 20 for a million items instead of a million.

## Sorting

**Selection sort** repeatedly finds the smallest remaining item: about $n(n-1)/2$ comparisons, which grows like $n^2$. **Merge sort** splits the list, sorts the halves and merges them: about $n \log_2 n$, far faster for big lists.

## Efficiency

We describe how time grows with input size $n$:

| Growth | Example | Doubling $n$ makes it... |
|---|---|---|
| $O(\log n)$ | binary search | one step longer |
| $O(n)$ | linear search | 2× slower |
| $O(n^2)$ | selection sort | 4× slower |
| $O(2^n)$ | trying every subset | squared: hopeless |

## What computers cannot compute

Turing proved in 1936 that no program can decide, for **every** program and input, whether it will eventually stop: the **halting problem** is **undecidable**. Other problems are solvable but so slow (exponential) that large cases are out of reach.

## Worked example

Finding a name in a sorted list of 1,000 students: linear search may need 1,000 comparisons, binary search at most 10 ($2^{10} = 1024$).

## Recap

- Decomposition, pattern recognition, abstraction, algorithms.
- Binary search: sorted data, about $\log_2 n$ steps.
- Selection sort $\approx n^2/2$; merge sort $\approx n\log n$.
- Some problems (halting) can't be solved by any program.

## Check yourself

### What does binary search need?
- [x] A sorted list
- [ ] A list with no duplicates
- [ ] A list shorter than 1000
Why: Otherwise you can't tell which half to throw away.

### A metro map that ignores real distances is an example of:
- [ ] Decomposition
- [x] Abstraction
- [ ] Pattern recognition
Why: It keeps only what matters for the trip.

### What did Turing prove about the halting problem?
- [ ] It is easy for small programs
- [x] No program can solve it for every program and input
- [ ] It needs a quantum computer
Why: It is undecidable.

## Final test

### At most how many comparisons does [[pick(t, "binary", "linear")]] search need for a sorted list of [[n]] items?
Given: n = one of 100, 1000, 5000, 100000, 1000000; t = 0..1
- [x] [[pick(t, floor(log10(n)/log10(2)) + 1, n)]]
- [ ] [[pick(t, n, floor(log10(n)/log10(2)) + 1)]]
- [ ] [[n/2]]
- [ ] [[round(sqrt(n))]]
Why: [[pick(t, "Each comparison halves the list", "It may have to check every item")]]: [[pick(t, floor(log10(n)/log10(2)) + 1, n)]].

### An $O([[pick(t, "n", "n^2", "n^3")]])$ algorithm takes [[T]] s for some input. About how long for an input [[k]] times larger?
Given: t = 0..2; T = 1..5; k = 2..10
- [x] [[T*k^(t + 1)]] s
- [ ] [[T*k]] s
- [ ] [[T*k^(t + 2)]] s
- [ ] [[T + k]] s
Why: Time grows like $n^{[[t + 1]]}$: $[[T]] \times [[k]]^{[[t + 1]]} = [[T*k^(t + 1)]]$ s.

### About how many comparisons does selection sort make on [[n]] items?
Given: n = 5..40
- [x] [[n*(n - 1)/2]]
- [ ] [[n^2]]
- [ ] [[n]]
- [ ] [[n*(n + 1)]]
Why: $(n-1) + (n-2) + \dots + 1 = [[n]] \times [[n - 1]] / 2 = [[n*(n - 1)/2]]$.

### Which computational-thinking habit is this: [[pick(t, "splitting 'build an online shop' into login, catalogue and checkout", "a subway map that ignores real distances and street names", "noticing that sorting by name and by date use the same steps", "writing exact steps that any person could follow to make a timetable", "treating every student as just a name, ID and grades")]]?
Given: t = 0..4
- [x] [[pick(t, "Decomposition", "Abstraction", "Pattern recognition", "Algorithm design", "Abstraction")]]
- [ ] [[pick(t, "Abstraction", "Pattern recognition", "Algorithm design", "Decomposition", "Decomposition")]]
- [ ] [[pick(t, "Pattern recognition", "Algorithm design", "Decomposition", "Abstraction", "Pattern recognition")]]
- [ ] [[pick(t, "Algorithm design", "Decomposition", "Abstraction", "Pattern recognition", "Algorithm design")]]
Why: Decomposition breaks up, abstraction hides details, pattern recognition reuses, algorithm design writes exact steps.

### Can a program be written that [[pick(t, "decides, for any program and input, whether it eventually stops", "sorts a list of a million numbers", "finds the shortest road route between two cities on a map", "decides whether any two programs always give the same output", "checks whether a number is prime")]]?
Given: t = 0..4
- [x] [[pick(t, "No: this is proven impossible", "Yes", "Yes", "No: this is proven impossible", "Yes")]]
- [ ] [[pick(t, "Yes", "No: this is proven impossible", "No: this is proven impossible", "Yes", "No: this is proven impossible")]]
- [ ] Only with a quantum computer
- [ ] Only with unlimited memory
Why: [[pick(t, "That is Turing's halting problem", "Sorting algorithms do this routinely", "Route-finding algorithms like Dijkstra's do this", "This would solve the halting problem too", "Trial division always works, just slowly for huge numbers")]].

### A problem has [[n]] yes/no choices and an algorithm tries every combination. How many combinations is that?
Given: n = 10..30 step 5
- [x] [[2^n]]
- [ ] [[n^2]]
- [ ] [[2*n]]
- [ ] [[n]]
Why: Each choice doubles the count: $2^{[[n]]} = [[2^n]]$. This exponential growth is why some problems are practically unsolvable.

### What is an algorithm?
- [x] A precise, finite sequence of steps that solves a problem
- [ ] Any computer program
- [ ] A mathematical formula
- [ ] A type of computer
Why: It must be exact enough for a machine to follow.

### What is decomposition?
- [ ] Hiding details
- [x] Breaking a problem into smaller parts
- [ ] Deleting old code
- [ ] Sorting a list
Why: Smaller parts are easier to solve and test.

### Why is merge sort faster than selection sort on big lists?
- [ ] It uses less memory
- [x] It needs about $n\log n$ comparisons instead of about $n^2$
- [ ] It only works on numbers
- [ ] It never compares items
Why: For a million items: about 20 million vs 500 billion.

### What does "doubling n makes it 4× slower" tell you?
- [ ] The algorithm is $O(n)$
- [x] The algorithm is $O(n^2)$
- [ ] The algorithm is $O(\log n)$
- [ ] Nothing
Why: $(2n)^2 = 4n^2$.

### What does undecidable mean?
- [x] No algorithm can solve it for all inputs
- [ ] It is slow
- [ ] Nobody has tried yet
- [ ] It needs more memory
Why: It is a proven limit, not a lack of effort.

### Why doesn't binary search work on an unsorted list?
- [ ] It is too long
- [x] Comparing with the middle doesn't tell you which half holds the target
- [ ] Unsorted lists have no middle
- [ ] It does work
Why: Order is what lets you throw half away.

### Which grows fastest as $n$ increases?
- [ ] $n^2$
- [ ] $n\log n$
- [x] $2^n$
- [ ] $n$
Why: Exponential growth overtakes every polynomial.

### What is pattern recognition in problem solving?
- [ ] Recognising faces
- [x] Spotting similarities with problems you've already solved
- [ ] Drawing patterns
- [ ] Sorting items
Why: Then you can reuse an existing solution.
