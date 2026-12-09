---
title: Mathematical preliminaries
word: formal language
week: 1
topic: Alphabets, strings, languages and their operations; proof by construction, contradiction and induction
tier: full
minutes: 6
---
## Core idea

What can a computer compute, and how much memory does it need? To answer precisely, the theory of computation models every problem as a question about **strings**: is this input in the set of "yes" inputs? A compiler checking syntax, a regex matching an email address and a program deciding whether a number is prime all fit this view. This week sets up the vocabulary.

## Alphabets, strings, languages

- An **alphabet** $\Sigma$ is a finite, non-empty set of symbols, e.g. $\{0, 1\}$ or $\{a, b, c\}$.
- A **string** over $\Sigma$ is a finite sequence of symbols. Its **length** is $|w|$. The **empty string** $\varepsilon$ has length 0.
- $\Sigma^n$ is the set of strings of length $n$: it has $|\Sigma|^n$ elements. $\Sigma^*$ is the set of all strings, of any length.
- A **language** is any set of strings, a subset of $\Sigma^*$. It can be finite ($\{ab, ba\}$) or infinite (all binary strings with an even number of 1s).

A **prefix** of $w$ is any start of it, including $\varepsilon$ and $w$ itself, so a string of length $n$ has $n + 1$ prefixes. The **reverse** $w^R$ reads $w$ backwards; a **palindrome** equals its reverse.

## Operations on languages

Languages are sets, so union, intersection and complement apply. Two more operations matter:

- **Concatenation:** $L_1 L_2 = \{xy : x \in L_1, y \in L_2\}$.
- **Kleene star:** $L^*$ = all concatenations of zero or more strings from $L$; it always contains $\varepsilon$.

For example $\{a, ab\}\{b, c\} = \{ab, ac, abb, abc\}$.

## Proof techniques

- **Construction:** prove something exists by building it (e.g. an automaton for a language).
- **Contradiction:** assume the opposite and derive something impossible. The pumping lemma (week 6) works this way.
- **Induction:** prove a base case, then that case $k$ implies case $k + 1$. Used for statements about all string lengths.

## Worked example

Over $\Sigma = \{a, b, c\}$ there are $3^4 = 81$ strings of length 4, and $1 + 3 + 9 + 27 = 40$ strings of length at most 3 (including $\varepsilon$).

## Recap

- Alphabet $\Sigma$, strings, length, $\varepsilon$; $|\Sigma^n| = |\Sigma|^n$.
- A language is a set of strings; problems become membership questions.
- Concatenation, Kleene star (always contains $\varepsilon$), set operations.
- Proofs by construction, contradiction, induction.

## Check yourself

### What is a language in this course?
- [ ] A programming language only
- [x] Any set of strings over an alphabet
- [ ] An alphabet
Why: It can be finite or infinite.

### What is the length of the empty string?
- [x] 0
- [ ] 1
- [ ] Infinite
Why: It contains no symbols.

### Does $L^*$ always contain $\varepsilon$?
- [x] Yes
- [ ] Only if $\varepsilon \in L$
- [ ] No
Why: Concatenating zero strings gives $\varepsilon$.

## Final test

### An alphabet has [[k]] symbols. How many strings are there of length [[pick(t, "exactly " + n, "at most " + n + " (including ε)")]]?
Given: t = 0..1; k = 2..5; n = 2..6
Require: k^n <= 20000
- [x] [[pick(t, k^n, (k^(n + 1) - 1)/(k - 1))]]
- [ ] [[pick(t, n^k, k^n)]]
- [ ] [[pick(t, k*n, k^(n + 1))]]
- [ ] [[pick(t, k^(n - 1), (k^(n + 1) - 1)/(k - 1) - 1)]]
Why: [[pick(t, "Each of the " + n + " positions has " + k + " choices.", "Sum of " + k + "^i for i = 0 to " + n + ".")]]

### A string has length [[n]] and all its symbols are different. How many [[pick(t, "prefixes (including ε and the string itself)", "proper prefixes (excluding the string itself, including ε)", "non-empty substrings", "suffixes of length at least 2")]] does it have?
Given: t = 0..3; n = 3..15
- [x] [[pick(t, n + 1, n, n*(n + 1)/2, n - 1)]]
- [ ] [[pick(t, n, n + 1, n*n, n)]]
- [ ] [[pick(t, n*(n + 1)/2, 2^n, n + 1, n + 1)]]
- [ ] [[pick(t, 2^n, n - 1, n*(n - 1)/2, n*(n + 1)/2)]]
Why: [[pick(t, "Lengths 0 to " + n + ".", "Lengths 0 to " + (n - 1) + ".", "One per (start, end) pair with start ≤ end: n(n+1)/2.", "Lengths 2 to " + n + ".")]]

### $L_1$ has [[a]] strings and $L_2$ has [[b]] strings, and all concatenations $xy$ are different. How many strings are in [[pick(t, "$L_1 L_2$", "$L_1 L_1$", "$L_2 L_1 L_2$")]]?
Given: t = 0..2; a = 2..9; b = 2..9
Require: a != b
- [x] [[pick(t, a*b, a*a, b*a*b)]]
- [ ] [[pick(t, a + b, 2*a, b + a + b)]]
- [ ] [[pick(t, a*b + 1, a*a + a, a*b)]]
- [ ] [[pick(t, max(a, b), a, b*b)]]
Why: Each string is built by independent choices, so the sizes multiply.

### $L = \{[[pick(t, "a", "ab", "aaa", "ba")]]\}$. How many strings of length at most [[m]] are in $L^*$?
Given: t = 0..3; m = 4..20; w = pick(t, 1, 2, 3, 2)
- [x] [[floor(m/w) + 1]]
- [ ] [[floor(m/w)]]
- [ ] [[m + 1]]
- [ ] [[floor(m/w) + 2]]
Why: $L^*$ holds $\varepsilon$ and the word repeated $1, 2, \dots$ times; each copy adds length [[w]], so up to $\lfloor [[m]]/[[w]] \rfloor$ copies.

### A string $w$ has length [[n]]. What is the length of [[pick(t, "$w^R$ (its reverse)", "$w w^R$", "$w^" + k + "$ (" + k + " copies of $w$)", "$w \varepsilon w$")]]?
Given: t = 0..3; n = 2..20; k = 3..6
- [x] [[pick(t, n, 2*n, k*n, 2*n)]]
- [ ] [[pick(t, 2*n, n, n + k, 2*n + 1)]]
- [ ] [[pick(t, n - 1, n*n, n^k, 3*n)]]
- [ ] [[pick(t, n + 1, 2*n + 1, k*n + 1, 2*n - 1)]]
Why: [[pick(t, "Reversing doesn't change length.", "Two copies of " + n + " symbols.", k + " × " + n + ".", "ε has length 0.")]]

### What is an alphabet?
- [ ] Any infinite set
- [x] A finite, non-empty set of symbols
- [ ] A set of strings
- [ ] Only the letters a to z
Why: E.g. $\{0, 1\}$.

### What is $\Sigma^*$?
- [ ] Strings of length 1
- [x] The set of all strings over $\Sigma$, of every length, including $\varepsilon$
- [ ] The empty set
- [ ] The alphabet itself
Why: It is infinite for any non-empty alphabet.

### Is the empty language $\emptyset$ the same as $\{\varepsilon\}$?
- [ ] Yes
- [x] No: $\emptyset$ has no strings; $\{\varepsilon\}$ has one string, the empty one
- [ ] Only for binary alphabets
- [ ] Both have no strings
Why: Sizes 0 and 1.

### Which proof technique assumes the opposite and derives something impossible?
- [ ] Induction
- [ ] Construction
- [x] Contradiction
- [ ] Enumeration
Why: Used to prove languages non-regular.

### What does an induction proof need?
- [x] A base case and a step showing case $k$ implies case $k + 1$
- [ ] Only one example
- [ ] A contradiction
- [ ] A computer
Why: Together they cover every case.

### Which string is a palindrome?
- [ ] abab
- [x] abba
- [ ] aabb
- [ ] abc
Why: It reads the same backwards.

### Why does the theory of computation model problems as languages?
- [ ] Strings are faster
- [x] Any decision problem becomes "is this input string in the set of yes-instances?"
- [ ] Only text problems matter
- [ ] It's a tradition with no reason
Why: E.g. PRIMES = binary strings of prime numbers.

### What is $\{a, b\}\{c\}$?
- [ ] $\{a, b, c\}$
- [x] $\{ac, bc\}$
- [ ] $\{abc\}$
- [ ] $\{ca, cb\}$
Why: Concatenation joins a string from the first with one from the second, in order.

### Is $\Sigma^*$ finite?
- [ ] Yes
- [x] No: it contains strings of every length, though each string is finite
- [ ] Only for $\{0, 1\}$
- [ ] It depends on $\varepsilon$
Why: Countably infinite.

### What is the complement of a language $L$ over $\Sigma$?
- [ ] $L$ reversed
- [x] $\Sigma^* \setminus L$: all strings over $\Sigma$ not in $L$
- [ ] The empty set
- [ ] $L^*$
Why: Complement is relative to $\Sigma^*$.
