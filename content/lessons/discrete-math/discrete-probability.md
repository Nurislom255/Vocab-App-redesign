---
title: Discrete probability
word: expected value
week: 10
topic: Discrete probability
tier: full
minutes: 5
---
## Core idea

Probability measures how likely an event is, from 0 (impossible) to 1 (certain). With a finite set of equally likely outcomes it is just counting, so everything from the last two weeks applies. Probability underlies randomised algorithms, hashing, networking and machine learning.

## Sample spaces and events

The **sample space** $S$ is the set of all outcomes; an **event** $E$ is a subset. If outcomes are equally likely,

$$P(E) = \frac{|E|}{|S|}$$

Two dice: 36 outcomes. A sum of 7 happens in 6 of them, so $P = 6/36 = 1/6$. The **complement** rule $P(\overline{E}) = 1 - P(E)$ makes "at least one" questions easy: the chance of at least one six in $n$ rolls is $1 - (5/6)^n$.

## Combining events

- $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- $A$ and $B$ are **independent** if $P(A \cap B) = P(A)\,P(B)$: knowing one tells you nothing about the other.

## Conditional probability and Bayes

The probability of $A$ given that $B$ happened:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$

**Bayes' theorem** turns it around: $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$. A test that is 99 % accurate for a disease that 1 % of people have gives a positive result to $0.99 \times 1 = 0.99$ % sick people and to $0.01 \times 99 = 0.99$ % healthy ones, so a positive result means only a 50 % chance of disease. Rare conditions make false positives matter.

## Expected value

A **random variable** $X$ assigns a number to each outcome. Its **expected value** is the probability-weighted average:

$$E[X] = \sum_x x \cdot P(X = x)$$

A fair die: $E = (1 + 2 + \dots + 6)/6 = 3.5$. Expectation is **linear**: $E[X + Y] = E[X] + E[Y]$, even for dependent variables.

## Worked example

You pay 2 to play; roll a die and win 9 on a six. $E[\text{gain}] = 9 \cdot \tfrac{1}{6} - 2 = -\tfrac{1}{2}$: you lose half a unit per game on average.

## Recap

- $P(E) = |E|/|S|$; complement $1 - P(E)$.
- Independent: $P(A \cap B) = P(A)P(B)$.
- $P(A \mid B) = P(A \cap B)/P(B)$; Bayes reverses it.
- $E[X] = \sum x\,P(X = x)$, and it's linear.

## Check yourself

### How many outcomes do two dice have?
- [ ] 12
- [x] 36
- [ ] 11
Why: $6 \times 6$.

### What does independence mean?
- [x] $P(A \cap B) = P(A)\,P(B)$
- [ ] $A$ and $B$ can't both happen
- [ ] $P(A) = P(B)$
Why: Disjoint events are actually very dependent.

### What is the expected value of a fair die roll?
- [ ] 3
- [x] 3.5
- [ ] 6
Why: $21/6$.

## Final test

### Two fair dice are rolled. What is the probability that the sum is [[s]]?
Given: s = 2..12
Require: s != 7
- [x] $[[frac(6 - abs(s - 7), 36)]]$
- [ ] $\dfrac{1}{11}$
- [ ] $[[frac(7 - abs(s - 7), 36)]]$
- [ ] $[[frac(6 - abs(s - 7), 12)]]$
Why: [[6 - abs(s - 7)]] of the 36 outcomes have sum [[s]].

### What is the probability of at least one six in [[n]] rolls of a fair die?
Given: n = 2..10
- [x] $[[round(1 - (5/6)^n, 3)]]$
- [ ] $[[round(1 - (5/6)^(n - 1), 3)]]$
- [ ] $[[round((5/6)^n, 3)]]$
- [ ] $[[round(n*(1/6)*(5/6)^(n - 1), 3)]]$
Why: $1 - (5/6)^{[[n]]} \approx [[round(1 - (5/6)^n, 3)]]$: subtract the chance of no sixes at all.

### Of [[N]] students, [[a]] study CS; [[b]] of those passed, and [[d]] students passed in total. What is [[pick(t, "P(passed | CS)", "P(CS | passed)")]]?
Given: N = 100..200 step 20; a = 40..60; b = 20..38; d = 50..90; t = 0..1
- [x] $[[pick(t, frac(b, a), frac(b, d))]]$
- [ ] $[[pick(t, frac(b, d), frac(b, a))]]$
- [ ] $[[frac(b, N)]]$
- [ ] $[[pick(t, frac(d, N), frac(a, N))]]$
Why: [[pick(t, "Among the " + a + " CS students, " + b + " passed", "Among the " + d + " who passed, " + b + " study CS")]].

### $A$ and $B$ are independent, with $P(A) = [[pa]]$ and $P(B) = [[pb]]$. What is $P([[pick(t, "A \cap B", "A \cup B")]])$?
Given: i = 1..9; j = 1..9; pa = i/10; pb = j/10; t = 0..1
- [x] $[[pick(t, round(pa*pb, 2), round(pa + pb - pa*pb, 2))]]$
- [ ] $[[pick(t, round(pa + pb - pa*pb, 2), round(pa*pb, 2))]]$
- [ ] $[[round(pa + pb, 2)]]$
- [ ] $[[round(abs(pa - pb) + 0.05, 2)]]$
Why: Independent: $P(A \cap B) = [[pa]] \times [[pb]] = [[round(pa*pb, 2)]]$, and $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

### You pay [[c]] to play. A fair die is rolled and you win [[W]] on a six. What is your expected gain per game?
Given: c = 1..5; W = 3..30
Require: W != 6*c
- [x] $[[frac(W - 6*c, 6)]]$
- [ ] $[[frac(W, 6)]]$
- [ ] $[[W - c]]$
- [ ] $[[frac(W - c, 6)]]$
Why: $[[W]] \cdot \tfrac{1}{6} - [[c]] = [[frac(W - 6*c, 6)]]$.

### A test detects [[s]] % of sick people and gives a false positive for [[f]] % of healthy people. [[p]] % of people are sick. What is the chance that someone who tests positive is sick?
Given: s = one of 90, 95, 99; f = one of 1, 5, 10; p = one of 1, 2, 5, 10
- [x] [[round(100*s*p/(s*p + f*(100 - p)), 1)]] %
- [ ] [[s]] %
- [ ] [[100 - f]] %
- [ ] [[round(100*s*p/(s*p + f*100), 1) + 10]] %
Why: True positives $[[s/100]] \times [[p]] = [[s*p/100]]$; false positives $[[f/100]] \times [[100 - p]] = [[f*(100 - p)/100]]$ (per 100 people). Share that are true: [[round(100*s*p/(s*p + f*(100 - p)), 1)]] %.

### What is a sample space?
- [x] The set of all possible outcomes
- [ ] A single outcome
- [ ] The probability of an event
- [ ] A random variable
Why: Events are subsets of it.

### Are two disjoint events with positive probabilities independent?
- [ ] Yes
- [x] No: if one happens, the other can't
- [ ] Always
- [ ] Only for dice
Why: $P(A \cap B) = 0 \ne P(A)P(B)$.

### What is the complement rule?
- [x] $P(\overline{E}) = 1 - P(E)$
- [ ] $P(\overline{E}) = P(E)$
- [ ] $P(\overline{E}) = 0$
- [ ] $P(\overline{E}) = 1/P(E)$
Why: Either $E$ happens or it doesn't.

### What is linearity of expectation?
- [ ] $E[XY] = E[X]E[Y]$ always
- [x] $E[X + Y] = E[X] + E[Y]$, even if $X$ and $Y$ are dependent
- [ ] $E[X]$ is always an integer
- [ ] $E[X] = X$
Why: A powerful shortcut in algorithm analysis.

### Why can a 99 % accurate test still give mostly false positives?
- [ ] The test is broken
- [x] When the condition is rare, the few errors among many healthy people outnumber the true cases
- [ ] Accuracy doesn't matter
- [ ] Probability can't apply to tests
Why: Bayes' theorem with a small prior.

### What is $P(A \mid B)$ when $A$ and $B$ are independent?
- [x] $P(A)$
- [ ] $P(B)$
- [ ] $0$
- [ ] $1$
Why: Knowing $B$ doesn't change $A$'s chance.

### What is a random variable?
- [ ] A variable in code with a random name
- [x] A function that gives a number for each outcome
- [ ] An event
- [ ] A probability
Why: Like "the sum of two dice".

### When can you use $P(E) = |E|/|S|$?
- [x] When all outcomes are equally likely
- [ ] Always
- [ ] Only for coins
- [ ] When $E$ is empty
Why: A loaded die breaks it.
