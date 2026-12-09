---
title: Functions
word: bijection
week: 6
topic: Functions and growth of functions
tier: full
minutes: 5
---
## Core idea

A **function** $f: A \to B$ assigns to **every** element of the **domain** $A$ **exactly one** element of the **codomain** $B$. Functions model everything from hash tables to encryption, and the kind of function decides whether you can undo it.

## Injective, surjective, bijective

- **Injective** (one-to-one): different inputs give different outputs. $f(x) = 2x$ on the integers.
- **Surjective** (onto): every element of $B$ is hit. $f(x) = \lfloor x/2 \rfloor$ on the integers.
- **Bijective**: both. Each output comes from exactly one input, so $f$ has an **inverse** $f^{-1}$. $f(x) = x + 5$ on the integers.

$f(x) = x^2$ from $\mathbb{Z}$ to $\mathbb{Z}$ is neither: $f(-2) = f(2)$, and 3 is never hit. Between finite sets of the same size, injective and surjective mean the same thing.

## Composition and inverses

$(f \circ g)(x) = f(g(x))$: apply $g$ first. Order matters: with $f(x) = 2x$ and $g(x) = x + 1$, $f(g(3)) = 8$ but $g(f(3)) = 7$.

For $f(x) = ax + b$ with $a \neq 0$, solve $y = ax + b$ for $x$: $f^{-1}(y) = (y - b)/a$.

## Counting functions

From a set of size $m$ to a set of size $n$ there are $n^m$ functions (each input picks any output) and, if $m \le n$, $n(n-1)\cdots(n-m+1)$ injective ones.

## Floor and ceiling

$\lfloor x \rfloor$ rounds down, $\lceil x \rceil$ rounds up: $\lfloor 3.7 \rfloor = 3$, $\lceil 3.2 \rceil = 4$, $\lfloor -1.5 \rfloor = -2$. Splitting 17 items into boxes of 5 needs $\lceil 17/5 \rceil = 4$ boxes.

## Growth of functions: Big-O

$f(n) = O(g(n))$ means $f$ grows **no faster** than $g$, up to a constant factor, for large $n$. Keep the fastest-growing term and drop constants: $3n^2 + 100n + 7 = O(n^2)$. The usual order is

$$1 < \log n < n < n \log n < n^2 < n^3 < 2^n < n!$$

## Worked example

$f(x) = 3x - 2$ and $g(x) = x^2$: $(f \circ g)(2) = f(4) = 10$, while $(g \circ f)(2) = g(4) = 16$. $f$ is a bijection on the reals with $f^{-1}(y) = (y + 2)/3$.

## Recap

- Injective: no two inputs share an output. Surjective: every output hit. Bijective: both, so invertible.
- $(f \circ g)(x) = f(g(x))$.
- $n^m$ functions from an $m$-set to an $n$-set.
- Big-O keeps the dominant term.

## Check yourself

### What must be true for $f$ to have an inverse?
- [x] It must be a bijection
- [ ] It must be injective only
- [ ] It must be linear
Why: Every output must come from exactly one input.

### In $(f \circ g)(x)$, which function is applied first?
- [ ] $f$
- [x] $g$
- [ ] Both at once
Why: $f(g(x))$.

### What is $\lfloor -2.5 \rfloor$?
- [ ] $-2$
- [x] $-3$
- [ ] $2$
Why: Floor rounds toward minus infinity.

## Final test

### $f(x) = [[a]]x [[+b]]$ and $g(x) = [[c]]x [[+d]]$. What is $([[pick(t, "f \circ g", "g \circ f")]])([[x]])$?
Given: a = 2..5; b = -5..5; c = 2..5; d = -5..5; x = -3..4; t = 0..1
Require: b != 0 and d != 0 and a != c
- [x] $[[pick(t, a*(c*x + d) + b, c*(a*x + b) + d)]]$
- [ ] $[[pick(t, c*(a*x + b) + d, a*(c*x + d) + b)]]$
- [ ] $[[(a*x + b)*(c*x + d)]]$
- [ ] $[[a*x + b + c*x + d]]$
Why: Apply the inner function first: [[pick(t, "g(" + x + ") = " + (c*x + d) + ", then f gives " + (a*(c*x + d) + b), "f(" + x + ") = " + (a*x + b) + ", then g gives " + (c*(a*x + b) + d))]].

### $f(x) = [[a]]x [[+b]]$. What is $f^{-1}([[a*k + b]])$?
Given: a = 2..9; b = -9..9; k = -5..9
Require: b != 0 and k != 0
- [x] $[[k]]$
- [ ] $[[a*(a*k + b) + b]]$
- [ ] $[[(a*k + 2*b)/a]]$
- [ ] $[[k + b]]$
Why: $f^{-1}(y) = (y [[+(-b)]])/[[a]]$: $([[a*k + b]] [[+(-b)]])/[[a]] = [[k]]$. Check: $f([[k]]) = [[a*k + b]]$.

### How many [[pick(t, "functions", "injective functions")]] are there from a set of [[m]] elements to a set of [[n]] elements?
Given: m = 2..4; n = 4..7; t = 0..1
- [x] $[[pick(t, n^m, pick(m - 2, n*(n - 1), n*(n - 1)*(n - 2), n*(n - 1)*(n - 2)*(n - 3)))]]$
- [ ] $[[pick(t, pick(m - 2, n*(n - 1), n*(n - 1)*(n - 2), n*(n - 1)*(n - 2)*(n - 3)), n^m)]]$
- [ ] $[[m^n]]$
- [ ] $[[m*n]]$
Why: [[pick(t, "Each of the " + m + " inputs picks any of " + n + " outputs", "Each input must pick an output not used yet")]].

### Is $f: [[pick(t, "\mathbb{Z} \to \mathbb{Z},\ f(x) = x + 5", "\mathbb{Z} \to \mathbb{Z},\ f(x) = 2x", "\mathbb{Z} \to \mathbb{Z},\ f(x) = \lfloor x/2 \rfloor", "\mathbb{Z} \to \mathbb{Z},\ f(x) = x^2", "\mathbb{R} \to \mathbb{R},\ f(x) = x^3", "\mathbb{R} \to \mathbb{R},\ f(x) = |x|", "\mathbb{R} \to [0, \infty),\ f(x) = x^2")]]$ injective, surjective or both?
Given: t = 0..6
- [x] [[pick(t, "Bijective (both)", "Injective, not surjective", "Surjective, not injective", "Neither", "Bijective (both)", "Neither", "Surjective, not injective")]]
- [ ] [[pick(t, "Injective, not surjective", "Surjective, not injective", "Neither", "Bijective (both)", "Injective, not surjective", "Bijective (both)", "Bijective (both)")]]
- [ ] [[pick(t, "Surjective, not injective", "Neither", "Bijective (both)", "Injective, not surjective", "Neither", "Injective, not surjective", "Neither")]]
- [ ] [[pick(t, "Neither", "Bijective (both)", "Injective, not surjective", "Surjective, not injective", "Surjective, not injective", "Surjective, not injective", "Injective, not surjective")]]
Why: Check for two inputs with the same output (not injective) and for outputs never reached (not surjective).

### What is $\lfloor [[a]]/[[k]] \rfloor + \lceil [[a]]/[[k]] \rceil$?
Given: a = 7..60; k = 2..9
Require: a % k != 0
- [x] $[[floor(a/k) + ceil(a/k)]]$
- [ ] $[[2*floor(a/k)]]$
- [ ] $[[2*ceil(a/k)]]$
- [ ] $[[floor(a/k) + ceil(a/k) + 2]]$
Why: $[[a]]/[[k]] \approx [[round(a/k, 2)]]$, so floor is [[floor(a/k)]] and ceiling is [[ceil(a/k)]].

### What is the simplest $g$ with $[[pick(t, "3n^2 + 100n", "5n \log n + 20n", "2^n + n^5", "7n + \log n", "n^3/1000 + 10^6 n^2")]] = O(g(n))$?
Given: t = 0..4
- [x] $[[pick(t, "n^2", "n \log n", "2^n", "n", "n^3")]]$
- [ ] $[[pick(t, "n", "n", "n^5", "\log n", "n^2")]]$
- [ ] $[[pick(t, "n^3", "n^2", "n^6", "n \log n", "n^4")]]$
- [ ] $[[pick(t, "100n", "20n", "n!", "7", "10^6 n^2")]]$
Why: Keep the fastest-growing term and drop constant factors, however large.

### What does a function require of every element of its domain?
- [x] It is mapped to exactly one element of the codomain
- [ ] It is mapped to at least two elements
- [ ] It is mapped to itself
- [ ] Nothing
Why: One input, one output.

### Is $f(x) = 2x$ from $\mathbb{Z}$ to $\mathbb{Z}$ surjective?
- [ ] Yes
- [x] No, odd numbers are never reached
- [ ] Only for positive $x$
- [ ] It isn't a function
Why: 3 is not $2x$ for any integer $x$.

### For finite sets of equal size, what does injective imply?
- [x] Surjective too, so bijective
- [ ] Nothing more
- [ ] Not surjective
- [ ] Constant
Why: $n$ distinct outputs fill all $n$ places.

### What does $f(n) = O(g(n))$ mean?
- [ ] $f$ equals $g$
- [x] $f$ grows no faster than a constant times $g$ for large $n$
- [ ] $f$ is always smaller than $g$
- [ ] $f$ grows faster than $g$
Why: An upper bound on growth.

### Which grows fastest?
- [ ] $n^3$
- [ ] $2^n$
- [x] $n!$
- [ ] $n \log n$
Why: $n! > 2^n$ for $n \ge 4$, and the gap explodes.

### Is composition of functions commutative?
- [ ] Yes
- [x] No, in general $f \circ g \ne g \circ f$
- [ ] Only for linear functions
- [ ] Only for bijections
Why: Order of application matters.

### What is the inverse of $f(x) = x + 7$?
- [x] $f^{-1}(y) = y - 7$
- [ ] $f^{-1}(y) = 7 - y$
- [ ] $f^{-1}(y) = y/7$
- [ ] It has none
Why: Undo adding 7.

### What is the codomain of a function?
- [ ] The set of inputs
- [x] The set the outputs are allowed to come from
- [ ] The set of outputs actually hit
- [ ] The inverse
Why: The outputs actually hit form the range.
