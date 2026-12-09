---
title: Counting I
word: permutation
week: 8
topic: Sum and product rules, permutations
tier: full
minutes: 5
---
## Core idea

Counting tells you how many passwords, IP addresses, test cases or schedules are possible, without listing them. Two rules do most of the work, and **permutations** count arrangements where order matters.

## The two rules

- **Product rule**: a task in two steps, with $m$ ways for the first and $n$ for the second, can be done in $m \cdot n$ ways. A licence plate of 2 letters then 3 digits: $26^2 \cdot 10^3 = 676{,}000$.
- **Sum rule**: if a task can be done in one of two **separate** ways, $m$ or $n$ options, there are $m + n$ choices. Choosing one project from 8 in AI or 5 in networks: 13.

Bit strings of length $n$: $2^n$, by the product rule.

## Permutations

A **permutation** is an ordered arrangement. All $n$ objects can be arranged in $n! = n(n-1)\cdots 1$ ways ($0! = 1$). Choosing and ordering $k$ of $n$:

$$P(n, k) = n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$$

Gold, silver and bronze among 10 runners: $P(10, 3) = 720$.

## Special arrangements

- **Repeated letters**: divide by the arrangements of identical items. BANANA (6 letters, A three times, N twice): $\dfrac{6!}{3!\,2!} = 60$.
- **Around a circle**, rotations are the same, so fix one person: $(n-1)!$.
- **Restrictions**: deal with the restricted positions first. Two people who must sit together: glue them into one block ($2 \cdot (n-1)!$ in a row).

## Worked example

How many 4-digit PINs have no repeated digit? $10 \cdot 9 \cdot 8 \cdot 7 = P(10, 4) = 5040$, compared with $10^4 = 10{,}000$ in all.

## Recap

- Product rule: steps multiply. Sum rule: separate alternatives add.
- $n!$ arrangements; $P(n,k) = n!/(n-k)!$.
- Repeats: divide by $k!$ for each repeated group; circle: $(n-1)!$.

## Check yourself

### When do you use the sum rule rather than the product rule?
- [x] When you choose one option from separate groups
- [ ] When a task has several steps
- [ ] When order matters
Why: Separate alternatives add; steps multiply.

### What is $0!$?
- [ ] 0
- [x] 1
- [ ] Undefined
Why: There is exactly one way to arrange nothing.

### Why do circular arrangements use $(n-1)!$?
- [x] Rotations of the same arrangement count once
- [ ] One person must stand
- [ ] Circles have no start
Why: Fixing one person removes the $n$ rotations.

## Final test

### A code is [[a]] letters (A–Z) followed by [[d]] digits. How many codes are possible?
Given: a = 1..3; d = 1..4
- [x] $[[26^a*10^d]]$
- [ ] $[[26*a + 10*d]]$
- [ ] $[[36^(a + d)]]$
- [ ] $[[26^a + 10^d]]$
Why: Product rule: $26^{[[a]]} \times 10^{[[d]]} = [[26^a*10^d]]$.

### A student picks one elective: [[a]] in AI, [[b]] in networks or [[c]] in security, with no overlaps. How many choices?
Given: a = 2..12; b = 2..12; c = 2..12
- [x] $[[a + b + c]]$
- [ ] $[[a*b*c]]$
- [ ] $[[a*b + c]]$
- [ ] $[[max(a, max(b, c))]]$
Why: One course from separate groups: sum rule.

### In how many ways can the top [[k]] places (in order) be awarded among [[n]] runners?
Given: n = 5..15; k = 2..4
- [x] $[[pick(k - 2, n*(n - 1), n*(n - 1)*(n - 2), n*(n - 1)*(n - 2)*(n - 3))]]$
- [ ] $[[n^k]]$
- [ ] $[[pick(k - 2, n*(n - 1)/2, n*(n - 1)*(n - 2)/6, n*(n - 1)*(n - 2)*(n - 3)/24)]]$
- [ ] $[[n*k]]$
Why: $P([[n]], [[k]])$: [[n]] choices for first place, then one fewer each time.

### How many different arrangements are there of the letters of [[pick(t, "BANANA", "LEVEL", "APPLE", "LETTER", "COOKIE", "MISSISSIPPI")]]?
Given: t = 0..5
- [x] $[[pick(t, 60, 30, 60, 180, 360, 34650)]]$
- [ ] $[[pick(t, 720, 120, 120, 720, 720, 39916800)]]$
- [ ] $[[pick(t, 120, 60, 30, 360, 180, 69300)]]$
- [ ] $[[pick(t, 20, 15, 20, 90, 120, 17325)]]$
Why: $[[pick(t, "\dfrac{6!}{3!\,2!}", "\dfrac{5!}{2!\,2!}", "\dfrac{5!}{2!}", "\dfrac{6!}{2!\,2!}", "\dfrac{6!}{2!}", "\dfrac{11!}{4!\,4!\,2!}")]] = [[pick(t, 60, 30, 60, 180, 360, 34650)]]$: divide by the arrangements of repeated letters.

### In how many ways can [[n]] people sit around a round table (rotations count as the same)?
Given: n = 4..9
- [x] $[[pick(n - 4, 6, 24, 120, 720, 5040, 40320)]]$
- [ ] $[[pick(n - 4, 24, 120, 720, 5040, 40320, 362880)]]$
- [ ] $[[pick(n - 4, 3, 12, 60, 360, 2520, 20160)]]$
- [ ] $[[n^2]]$
Why: $([[n]] - 1)! = [[pick(n - 4, 6, 24, 120, 720, 5040, 40320)]]$.

### How many bit strings of length [[n]] [[pick(t, "are there", "start with 1", "end in 00", "start and end with 1")]]?
Given: n = 4..12; t = 0..3
- [x] $[[pick(t, 2^n, 2^(n - 1), 2^(n - 2), 2^(n - 2))]]$
- [ ] $[[pick(t, 2*n, 2^n - 1, 2^n - 2, 2^(n - 1))]]$
- [ ] $[[pick(t, n^2, n, n - 2, n - 2)]]$
- [ ] $[[pick(t, 2^(n + 1), 2^n, 2^(n - 1), 2^n - 2)]]$
Why: Each free position has 2 choices; fixed positions have 1.

### What is $P(n, n)$?
- [x] $n!$
- [ ] $1$
- [ ] $n$
- [ ] $n^2$
Why: Arranging all $n$ objects.

### How many 3-letter strings from A–Z have no repeated letter?
- [ ] $26^3$
- [x] $26 \cdot 25 \cdot 24$
- [ ] $3!$
- [ ] $26 \cdot 3$
Why: Each later letter has one fewer choice.

### In the product rule, why are the counts multiplied?
- [ ] Because they are added in parallel
- [x] Each way of doing step 1 combines with every way of doing step 2
- [ ] Because order doesn't matter
- [ ] To avoid double counting
Why: Like a grid of $m$ rows and $n$ columns.

### What goes wrong if you use the sum rule on overlapping groups?
- [x] Items in both groups are counted twice
- [ ] Nothing
- [ ] Some items are missed
- [ ] The result is negative
Why: Inclusion–exclusion (next week) fixes this.

### How can you count arrangements where two people must sit together?
- [ ] Ignore them
- [x] Glue them into one block, then multiply by their 2 internal orders
- [ ] Divide by 2
- [ ] Use the sum rule
Why: $2 \cdot (n-1)!$ in a row of $n$ people.

### Does a permutation care about order?
- [x] Yes
- [ ] No
- [ ] Only for letters
- [ ] Only in circles
Why: ABC and CBA are different permutations.

### How many ways can 5 books be arranged on a shelf?
- [ ] 25
- [x] 120
- [ ] 5
- [ ] 60
Why: $5! = 120$.

### What is $P(n, 1)$?
- [ ] 1
- [x] $n$
- [ ] $n!$
- [ ] 0
Why: Choose and place one object.
