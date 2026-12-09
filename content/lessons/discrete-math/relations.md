---
title: Relations
word: equivalence relation
week: 7
topic: Relations
tier: full
minutes: 5
---
## Core idea

A **relation** $R$ on a set $A$ is any set of ordered pairs from $A \times A$; we write $a\,R\,b$ when $(a, b) \in R$. "Is less than", "divides", "is friends with" and "has the same birthday as" are all relations. Their properties decide what we can do with them: group things, or order them.

## Properties

A relation $R$ on $A$ is:

- **reflexive** if $a\,R\,a$ for every $a$;
- **symmetric** if $a\,R\,b$ implies $b\,R\,a$;
- **antisymmetric** if $a\,R\,b$ and $b\,R\,a$ imply $a = b$;
- **transitive** if $a\,R\,b$ and $b\,R\,c$ imply $a\,R\,c$.

$\le$ is reflexive, antisymmetric and transitive. $<$ is transitive but not reflexive. "$|a - b| \le 1$" is reflexive and symmetric but **not** transitive ($1 \sim 2$, $2 \sim 3$, but not $1 \sim 3$).

## Equivalence relations

Reflexive + symmetric + transitive = **equivalence relation**. It splits $A$ into disjoint **equivalence classes** (a **partition**). "$a \equiv b \pmod 3$" splits the integers into three classes: remainders 0, 1 and 2.

## Partial orders

Reflexive + antisymmetric + transitive = **partial order**: $\le$ on numbers, $\subseteq$ on sets, divisibility $\mid$ on positive integers. "Partial" because some pairs are not comparable: neither $2 \mid 3$ nor $3 \mid 2$. A **Hasse diagram** draws it with smaller elements lower and only the direct links. **Maximal** elements have nothing above them.

## Closures and counting

The **transitive closure** adds the fewest pairs needed to make $R$ transitive: for a chain $1 \to 2 \to 3$ it adds $(1, 3)$. It answers "can I get from $a$ to $b$ in any number of steps?"

A relation is any subset of $A \times A$, so a set of $n$ elements has $2^{n^2}$ relations.

## Worked example

On $\{1, \dots, 6\}$ with divisibility: the pairs with $a = 1$ number 6, with $a = 2$: 3 (2, 4, 6), $a = 3$: 2, and 1 each for 4, 5, 6. That is 14 pairs. The maximal elements are 4, 5 and 6.

## Recap

- Reflexive, symmetric, antisymmetric, transitive.
- Equivalence = R + S + T → partition into classes.
- Partial order = R + antisymmetric + T → Hasse diagram.
- Transitive closure = reachability; $2^{n^2}$ relations on $n$ elements.

## Check yourself

### Which properties make an equivalence relation?
- [x] Reflexive, symmetric, transitive
- [ ] Reflexive, antisymmetric, transitive
- [ ] Symmetric and transitive only
Why: Antisymmetry gives a partial order instead.

### Why is divisibility only a partial order?
- [ ] It isn't transitive
- [x] Some pairs, like 2 and 3, are not comparable
- [ ] It isn't reflexive
Why: Neither divides the other.

### What do equivalence classes form?
- [x] A partition of the set
- [ ] A chain
- [ ] A function
Why: Disjoint classes that cover everything.

## Final test

### How many [[pick(t, "relations", "reflexive relations", "symmetric relations")]] are there on a set of [[n]] elements?
Given: n = 2..5; t = 0..2
- [x] $[[pick(t, 2^(n^2), 2^(n^2 - n), 2^(n*(n + 1)/2))]]$
- [ ] $[[pick(t, 2^n, 2^(n^2), 2^(n^2))]]$
- [ ] $[[n^2]]$
- [ ] $[[pick(t, 2^(n^2) - 1, 2^(n^2 - n) + 1, 2^(n*(n - 1)/2))]]$
Why: [[pick(t, "Each of the " + n*n + " pairs is in or out", "The " + n + " pairs (a, a) must be in; the other " + (n*n - n) + " are free", "Choose freely for the " + n + " diagonal pairs and the " + n*(n - 1)/2 + " unordered pairs {a, b}")]].

### On the integers, what is the relation "[[pick(t, "a − b is divisible by 5", "a ≤ b", "a < b", "a divides b (positive integers)", "|a − b| ≤ 1", "a and b have the same last digit")]]"?
Given: t = 0..5
- [x] [[pick(t, "An equivalence relation", "A partial order", "Transitive, but not reflexive", "A partial order", "Reflexive and symmetric, but not transitive", "An equivalence relation")]]
- [ ] [[pick(t, "A partial order", "An equivalence relation", "A partial order", "An equivalence relation", "An equivalence relation", "A partial order")]]
- [ ] [[pick(t, "Reflexive and symmetric, but not transitive", "Transitive, but not reflexive", "An equivalence relation", "Transitive, but not reflexive", "A partial order", "Transitive, but not reflexive")]]
- [ ] [[pick(t, "Transitive, but not reflexive", "Reflexive and symmetric, but not transitive", "Reflexive and symmetric, but not transitive", "Reflexive and symmetric, but not transitive", "Transitive, but not reflexive", "Reflexive and symmetric, but not transitive")]]
Why: Test each property in turn: reflexive, symmetric or antisymmetric, transitive.

### On $\{1, 2, \dots, [[n]]\}$, how many elements are in the equivalence class of [[r]] under congruence mod [[k]]?
Given: n = 20..60; k = 3..7; r = 1..7
Require: r <= k
- [x] $[[floor((n - r)/k) + 1]]$
- [ ] $[[floor(n/k)]]$
- [ ] $[[k]]$
- [ ] $[[floor((n - r)/k) + 2]]$
Why: The class is [[r]], [[r + k]], [[r + 2*k]], …, up to [[n]]: $\lfloor ([[n]] - [[r]])/[[k]] \rfloor + 1 = [[floor((n - r)/k) + 1]]$ numbers.

### How many pairs $(a, b)$ with $a \mid b$ are there on $\{1, 2, \dots, [[n]]\}$?
Given: n = 4..10
- [x] $[[pick(n - 4, 8, 10, 14, 16, 20, 23, 27)]]$
- [ ] $[[n*n]]$
- [ ] $[[n*(n + 1)/2]]$
- [ ] $[[pick(n - 4, 8, 10, 14, 16, 20, 23, 27) - n]]$
Why: For each $a$, the multiples of $a$ up to [[n]] number $\lfloor [[n]]/a \rfloor$; add them up.

### $R = \{(1,2), (2,3), \dots, ([[n - 1]], [[n]])\}$ on $\{1, \dots, [[n]]\}$. How many pairs does its transitive closure have?
Given: n = 4..12
- [x] $[[n*(n - 1)/2]]$
- [ ] $[[n - 1]]$
- [ ] $[[n*n]]$
- [ ] $[[n*(n + 1)/2]]$
Why: Every $a < b$ can be reached: $\binom{[[n]]}{2} = [[n*(n - 1)/2]]$ pairs.

### In the divisibility order on $\{1, 2, \dots, [[n]]\}$, how many maximal elements are there?
Given: n = 6..30
- [x] $[[n - floor(n/2)]]$
- [ ] $1$
- [ ] $[[floor(n/2)]]$
- [ ] $[[n]]$
Why: $x$ is maximal when $2x > [[n]]$, so nothing in the set is a multiple of it: the numbers from [[floor(n/2) + 1]] to [[n]].

### Is "is a sibling of" (excluding yourself) transitive?
- [ ] Yes, always
- [x] No: A ~ B and B ~ A, but A is not a sibling of A
- [ ] It is reflexive
- [ ] It is antisymmetric
Why: Transitivity would force A ~ A.

### What is a Hasse diagram?
- [x] A drawing of a partial order showing only direct links, smaller below
- [ ] A Venn diagram
- [ ] A truth table
- [ ] A graph of a function
Why: Transitive and reflexive links are left implied.

### What does antisymmetric mean?
- [ ] If $a\,R\,b$ then $b\,R\,a$
- [x] If $a\,R\,b$ and $b\,R\,a$ then $a = b$
- [ ] $a\,R\,a$ never holds
- [ ] $a\,R\,b$ for all $a, b$
Why: Two different elements can't be related both ways.

### What does the transitive closure of a "direct flight" relation describe?
- [ ] Only direct flights
- [x] Every pair of cities connected by some sequence of flights
- [ ] Flights in both directions
- [ ] Cities with no flights
Why: It captures reachability.

### Is $\subseteq$ on sets a partial order?
- [x] Yes
- [ ] No, it isn't transitive
- [ ] No, it isn't reflexive
- [ ] Only for finite sets
Why: Reflexive, antisymmetric and transitive.

### How many equivalence classes does congruence mod 7 have on the integers?
- [ ] Infinitely many
- [x] 7
- [ ] 6
- [ ] 1
Why: One for each remainder 0–6.

### Is $<$ on numbers reflexive?
- [ ] Yes
- [x] No
- [ ] Only for integers
- [ ] Only for 0
Why: $a < a$ is never true.

### What is a relation on a set $A$?
- [x] A subset of $A \times A$
- [ ] A function from $A$ to $A$
- [ ] An element of $A$
- [ ] A partition of $A$
Why: Any set of ordered pairs counts.
