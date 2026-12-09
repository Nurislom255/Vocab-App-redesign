---
title: Counting II
word: combination
week: 9
topic: Combinations, binomial theorem, pigeonhole principle, inclusion–exclusion
tier: hard
minutes: 6
---
## Core idea

When order does **not** matter (choosing a committee, a hand of cards, a subset of features) we count **combinations**. The same numbers appear in the binomial theorem and Pascal's triangle. Two more tools finish the toolkit: the **pigeonhole principle** and **inclusion–exclusion**.

## Combinations

The number of ways to choose $k$ of $n$ objects, ignoring order, is

$$\binom{n}{k} = \frac{n!}{k!\,(n-k)!} = \frac{P(n,k)}{k!}$$

Each unordered choice appears $k!$ times among the ordered ones. A committee of 3 from 10: $\binom{10}{3} = 120$. Useful facts: $\binom{n}{k} = \binom{n}{n-k}$ and $\binom{n}{0} + \binom{n}{1} + \dots + \binom{n}{n} = 2^n$.

**Repetition allowed** (choose $k$ items from $n$ types, like 3 doughnuts from 5 flavours): "stars and bars" gives $\binom{n+k-1}{k}$.

**Grid paths**: moving only right or up across an $m \times n$ grid takes $m + n$ steps, of which you choose which $m$ go right: $\binom{m+n}{m}$.

## The binomial theorem

$$(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^k y^{n-k}$$

The coefficients form **Pascal's triangle**, where each entry is the sum of the two above it: $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$. In $(2x + 1)^n$ the coefficient of $x^k$ is $\binom{n}{k} 2^k$.

## The pigeonhole principle

If $N$ objects go into $k$ boxes, some box holds at least $\lceil N/k \rceil$ objects. Among 13 people, two share a birth month. To **guarantee** that some box holds $r$ objects, you need $k(r-1) + 1$ objects.

## Inclusion–exclusion

$$|A \cup B| = |A| + |B| - |A \cap B|$$
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$$

Numbers from 1 to 100 divisible by 2 or 5: $50 + 20 - 10 = 60$.

## Worked example

A 5-question test where you must answer exactly 3: $\binom{5}{3} = 10$ choices. If question 1 is compulsory, choose 2 of the other 4: $\binom{4}{2} = 6$.

## Recap

- $\binom{n}{k} = \dfrac{n!}{k!(n-k)!}$; with repetition $\binom{n+k-1}{k}$; grid paths $\binom{m+n}{m}$.
- $(x+y)^n$ coefficients are $\binom{n}{k}$; rows of Pascal's triangle sum to $2^n$.
- Pigeonhole: some box has $\ge \lceil N/k \rceil$.
- Inclusion–exclusion: add singles, subtract pairs, add triples.

## Check yourself

### How do combinations differ from permutations?
- [x] Order doesn't matter in combinations
- [ ] Combinations allow repeats
- [ ] Permutations are always smaller
Why: $\binom{n}{k} = P(n,k)/k!$.

### What is $\binom{n}{n-k}$ equal to?
- [x] $\binom{n}{k}$
- [ ] $\binom{n}{k} - 1$
- [ ] $n - k$
Why: Choosing who is in = choosing who is out.

### How many people guarantee two share a birth month?
- [ ] 12
- [x] 13
- [ ] 24
Why: 12 months are the boxes.

## Final test

### In how many ways can a committee of [[k]] be chosen from [[n]] students?
Given: n = 6..20; k = 2..3
- [x] $[[pick(k - 2, n*(n - 1)/2, n*(n - 1)*(n - 2)/6)]]$
- [ ] $[[pick(k - 2, n*(n - 1), n*(n - 1)*(n - 2))]]$
- [ ] $[[n^k]]$
- [ ] $[[n*k]]$
Why: $\binom{[[n]]}{[[k]]} = P([[n]], [[k]]) / [[k]]! = [[pick(k - 2, n*(n - 1)/2, n*(n - 1)*(n - 2)/6)]]$: the order of members doesn't matter.

### What is the coefficient of $x^{[[k]]}$ in $([[c]]x + 1)^{[[n]]}$?
Given: n = 4..9; k = 1..3; c = 1..3
- [x] $[[pick(k - 1, n, n*(n - 1)/2, n*(n - 1)*(n - 2)/6)*c^k]]$
- [ ] $[[pick(k - 1, n, n*(n - 1)/2, n*(n - 1)*(n - 2)/6)]]$
- [ ] $[[c^k]]$
- [ ] $[[n*k*c]]$
Why: $\binom{[[n]]}{[[k]]} \cdot [[c]]^{[[k]]} = [[pick(k - 1, n, n*(n - 1)/2, n*(n - 1)*(n - 2)/6)]] \times [[c^k]]$.

### [[N]] files are stored in [[k]] folders. At least how many files must some folder contain?
Given: N = 20..100; k = 3..9
Require: N % k != 0
- [x] $[[ceil(N/k)]]$
- [ ] $[[floor(N/k)]]$
- [ ] $[[N - k]]$
- [ ] $[[ceil(N/k) + 1]]$
Why: $\lceil [[N]]/[[k]] \rceil = [[ceil(N/k)]]$: if every folder had fewer, there would be at most $[[k]] \times [[ceil(N/k) - 1]] = [[k*(ceil(N/k) - 1)]]$ files.

### How many people are needed to guarantee that at least [[r]] share a birth [[pick(t, "month", "weekday")]]?
Given: r = 2..6; t = 0..1
- [x] $[[pick(t, 12, 7)*(r - 1) + 1]]$
- [ ] $[[pick(t, 12, 7)*r]]$
- [ ] $[[pick(t, 12, 7)*(r - 1)]]$
- [ ] $[[pick(t, 12, 7) + r]]$
Why: With $[[pick(t, 12, 7)*(r - 1)]]$ people, each of the [[pick(t, 12, 7)]] boxes could hold just [[r - 1]]; one more forces [[r]].

### How many numbers from 1 to [[N]] are divisible by [[p]], [[q]] or [[s]]?
Given: N = 60..300 step 30; t = 0..1; p = 2; q = pick(t, 3, 5); s = pick(t, 5, 7)
- [x] $[[floor(N/p) + floor(N/q) + floor(N/s) - floor(N/(p*q)) - floor(N/(p*s)) - floor(N/(q*s)) + floor(N/(p*q*s))]]$
- [ ] $[[floor(N/p) + floor(N/q) + floor(N/s)]]$
- [ ] $[[floor(N/p) + floor(N/q) + floor(N/s) - floor(N/(p*q)) - floor(N/(p*s)) - floor(N/(q*s))]]$
- [ ] $[[floor(N/(p*q*s))]]$
Why: Singles $[[floor(N/p)]] + [[floor(N/q)]] + [[floor(N/s)]]$, minus pairs $[[floor(N/(p*q))]] + [[floor(N/(p*s))]] + [[floor(N/(q*s))]]$, plus the triple $[[floor(N/(p*q*s))]]$.

### How many shortest paths go from one corner of a [[m]] × [[n]] grid to the opposite corner (moving only right or up)?
Given: m = 1..3; n = 2..6
- [x] $[[pick(m - 1, n + 1, (n + 2)*(n + 1)/2, (n + 3)*(n + 2)*(n + 1)/6)]]$
- [ ] $[[(m + 1)*(n + 1)]]$
- [ ] $[[2^(m + n)]]$
- [ ] $[[m*n]]$
Why: Each path has [[m + n]] steps, [[m]] of them to the right: $\binom{[[m + n]]}{[[m]]}$.

### In how many ways can you choose [[k]] doughnuts from [[n]] flavours (repeats allowed)?
Given: n = 3..8; k = 2..3
- [x] $[[pick(k - 2, (n + 1)*n/2, (n + 2)*(n + 1)*n/6)]]$
- [ ] $[[pick(k - 2, n*(n - 1)/2, n*(n - 1)*(n - 2)/6)]]$
- [ ] $[[n^k]]$
- [ ] $[[n*k]]$
Why: Stars and bars: $\binom{[[n]] + [[k]] - 1}{[[k]]} = [[pick(k - 2, (n + 1)*n/2, (n + 2)*(n + 1)*n/6)]]$.

### What is the sum of row $n$ of Pascal's triangle, $\binom{n}{0} + \dots + \binom{n}{n}$?
- [ ] $n^2$
- [x] $2^n$
- [ ] $n!$
- [ ] $n + 1$
Why: It counts all subsets of an $n$-set.

### How is each entry in Pascal's triangle formed?
- [x] The sum of the two entries above it
- [ ] The product of the two above it
- [ ] Double the entry above it
- [ ] The row number squared
Why: $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$.

### What is $\binom{n}{1}$?
- [ ] 1
- [x] $n$
- [ ] $n!$
- [ ] $n - 1$
Why: Choose one of $n$.

### Why divide $P(n,k)$ by $k!$ to get $\binom{n}{k}$?
- [ ] To remove repeats of letters
- [x] Each group of $k$ appears in $k!$ different orders
- [ ] Because $k$ is small
- [ ] It's a convention
Why: Combinations ignore order.

### 101 different numbers are chosen from 1 to 200. Why must two of them be consecutive?
- [x] Pair the numbers as {1, 2}, {3, 4}, …, {199, 200}: 101 numbers in 100 pairs forces two into one pair
- [ ] Because more than half of them are even
- [ ] Because 101 is prime
- [ ] They don't have to be
Why: The pairs are the pigeonholes.

### In inclusion–exclusion for three sets, why add back the triple intersection?
- [ ] It was never counted
- [x] It was added 3 times and subtracted 3 times, so it ended at 0
- [ ] It was counted twice
- [ ] For symmetry only
Why: Each element must end up counted exactly once.

### What is $\binom{n}{0}$?
- [ ] 0
- [x] 1
- [ ] $n$
- [ ] Undefined
Why: One way to choose nothing.

### How many 5-card hands are there from a 52-card deck, written as a binomial?
- [ ] $52^5$
- [x] $\binom{52}{5}$
- [ ] $P(52, 5)$
- [ ] $5!$
Why: Order in a hand doesn't matter.
