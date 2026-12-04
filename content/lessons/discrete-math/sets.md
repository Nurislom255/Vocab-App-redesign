---
title: Sets
word: set
week: 5
topic: Sets
tier: full
minutes: 5
---
## Core idea

A **set** is a collection of distinct objects, with no order and no repeats: $\{1, 2, 3\} = \{3, 1, 2\}$. Sets are the language for data in maths and computing: a database table is a set of rows, and a type is a set of values.

## Notation

- $x \in A$: $x$ is an element of $A$. $|A|$: the number of elements (**cardinality**).
- $A \subseteq B$: every element of $A$ is in $B$. $\emptyset$: the empty set, a subset of every set.
- Set-builder notation: $\{x \in \mathbb{Z} : x > 0\}$.

## Operations

| Operation | Contains | Example, $A = \{1,2,3\}$, $B = \{3,4\}$ |
|---|---|---|
| union $A \cup B$ | in $A$ or $B$ | $\{1,2,3,4\}$ |
| intersection $A \cap B$ | in both | $\{3\}$ |
| difference $A - B$ | in $A$, not in $B$ | $\{1,2\}$ |
| complement $\overline{A}$ | in the universe $U$, not in $A$ | |

**Venn diagrams** draw sets as overlapping circles. Counting the overlap twice is the classic error, so:

$$|A \cup B| = |A| + |B| - |A \cap B|$$

## Power sets and Cartesian products

- The **power set** $\mathcal{P}(A)$ is the set of all subsets. If $|A| = n$, then $|\mathcal{P}(A)| = 2^n$: each element is either in or out.
- The **Cartesian product** $A \times B = \{(a, b) : a \in A, b \in B\}$ is the set of ordered pairs; $|A \times B| = |A| \cdot |B|$. A table with columns from $A$ and $B$ is a subset of $A \times B$.

## Worked example

Among the numbers 1 to 30, $A$ = multiples of 2 (15 of them), $B$ = multiples of 3 (10). $A \cap B$ = multiples of 6 (5). So $|A \cup B| = 15 + 10 - 5 = 20$.

## Recap

- No order, no repeats; $|A|$ is the size.
- $\cup$, $\cap$, $-$, complement; $|A \cup B| = |A| + |B| - |A \cap B|$.
- $|\mathcal{P}(A)| = 2^n$; $|A \times B| = |A||B|$.

## Check yourself

### Is $\{1, 2, 2, 3\}$ different from $\{1, 2, 3\}$?
- [ ] Yes
- [x] No
- [ ] Only if order matters
Why: Repeats don't count in a set.

### Is the empty set a subset of every set?
- [x] Yes
- [ ] No
- [ ] Only of empty sets
Why: It has no element that could fail to be in the other set.

### What does $A \times B$ contain?
- [ ] Elements in both $A$ and $B$
- [x] Ordered pairs $(a, b)$
- [ ] Products $a \cdot b$
Why: The Cartesian product.

## Final test

### $|A| = [[a]]$, $|B| = [[b]]$ and $|A \cap B| = [[c]]$. What is $|A \cup B|$?
Given: a = 5..40; b = 5..40; c = 1..5
- [x] $[[a + b - c]]$
- [ ] $[[a + b]]$
- [ ] $[[a + b - 2*c]]$
- [ ] $[[a + b + c]]$
Why: The overlap is counted twice in $|A| + |B|$: $[[a]] + [[b]] - [[c]] = [[a + b - c]]$.

### How many of the numbers 1 to [[N]] are divisible by [[p]] or by [[q]]?
Given: t = 0..2; p = pick(t, 2, 2, 3); q = pick(t, 3, 5, 5); N = 20..100 step 10
- [x] $[[floor(N/p) + floor(N/q) - floor(N/(p*q))]]$
- [ ] $[[floor(N/p) + floor(N/q)]]$
- [ ] $[[floor(N/(p*q))]]$
- [ ] $[[N - floor(N/p) - floor(N/q)]]$
Why: $[[floor(N/p)]] + [[floor(N/q)]] - [[floor(N/(p*q))]]$ (subtract the multiples of [[p*q]], counted twice).

### $A$ has [[n]] elements. How many [[pick(t, "subsets", "proper subsets (not equal to A)", "subsets containing one particular element")]] does it have?
Given: n = 3..10; t = 0..2
- [x] $[[pick(t, 2^n, 2^n - 1, 2^(n - 1))]]$
- [ ] $[[pick(t, 2^n - 1, 2^n, 2^n)]]$
- [ ] $[[n^2]]$
- [ ] $[[2*n]]$
Why: [[pick(t, "Each element is in or out", "All subsets except A itself", "Fix that element in; the other " + (n - 1) + " are free")]]: $[[pick(t, 2^n, 2^n - 1, 2^(n - 1))]]$.

### $|A| = [[a]]$ and $|B| = [[b]]$. What is $|[[pick(t, "A \times B", "A \times A", "A \times B \times B")]]|$?
Given: a = 2..12; b = 2..12; t = 0..2
Require: a != b
- [x] $[[pick(t, a*b, a*a, a*b*b)]]$
- [ ] $[[pick(t, a + b, 2*a, a + 2*b)]]$
- [ ] $[[pick(t, 2^(a + b), 2^a, a*b)]]$
- [ ] $[[pick(t, a*b + 1, a*a - 1, a*a*b)]]$
Why: The size of a Cartesian product is the product of the sizes.

### $A = \{x \in \mathbb{Z} : 1 \le x \le [[n]]\}$ and $B$ = the multiples of [[k]] in $A$. What is $|A - B|$?
Given: n = 10..50; k = 2..7
- [x] $[[n - floor(n/k)]]$
- [ ] $[[floor(n/k)]]$
- [ ] $[[n - k]]$
- [ ] $[[n]]$
Why: $|A| - |B| = [[n]] - [[floor(n/k)]] = [[n - floor(n/k)]]$, since $B \subseteq A$.

### The universe has [[u]] elements, $|A| = [[a]]$, $|B| = [[b]]$ and $|A \cap B| = [[c]]$. How many elements are in neither set?
Given: u = 60..100 step 10; a = 10..30; b = 10..30; c = 1..9
- [x] $[[u - a - b + c]]$
- [ ] $[[u - a - b]]$
- [ ] $[[u - a - b - c]]$
- [ ] $[[a + b - c]]$
Why: $|\overline{A \cup B}| = [[u]] - ([[a]] + [[b]] - [[c]]) = [[u - a - b + c]]$.

### What is $\mathcal{P}(\emptyset)$?
- [ ] $\emptyset$
- [x] $\{\emptyset\}$
- [ ] $\{0\}$
- [ ] Undefined
Why: The empty set has one subset: itself. $2^0 = 1$.

### What does $A \subseteq B$ mean?
- [x] Every element of $A$ is also in $B$
- [ ] $A$ and $B$ share an element
- [ ] $A$ is smaller than $B$
- [ ] $A$ and $B$ are disjoint
Why: $A$ may equal $B$.

### When are two sets disjoint?
- [ ] When they are equal
- [x] When their intersection is empty
- [ ] When one is a subset of the other
- [ ] When they have the same size
Why: $A \cap B = \emptyset$.

### Is $(1, 2)$ the same as $(2, 1)$ in $A \times B$?
- [ ] Yes
- [x] No, pairs are ordered
- [ ] Only if $A = B$
- [ ] Only for numbers
Why: Unlike sets, pairs keep their order.

### What is $A - B$?
- [ ] Elements in both
- [x] Elements in $A$ but not in $B$
- [ ] Elements in $B$ but not in $A$
- [ ] Elements in neither
Why: Also written $A \setminus B$.

### What is the complement of $A$?
- [x] All elements of the universe not in $A$
- [ ] The empty set
- [ ] $A$ itself
- [ ] All subsets of $A$
Why: It depends on the universe $U$.

### Why is $|\mathcal{P}(A)| = 2^n$?
- [ ] Because there are $n$ elements
- [x] Each element is independently in or out of a subset
- [ ] Because subsets come in pairs
- [ ] It isn't
Why: $n$ yes/no choices.

### Which notation defines the set of positive integers?
- [x] $\{x \in \mathbb{Z} : x > 0\}$
- [ ] $(x > 0)$
- [ ] $[1, \infty]$
- [ ] $x \subseteq \mathbb{Z}$
Why: Set-builder notation.
