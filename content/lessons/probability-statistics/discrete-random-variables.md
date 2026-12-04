---
title: Discrete random variables
word: expected value
week: 4
topic: PMF, CDF, expectation and variance
tier: full
minutes: 6
---
## Core idea

A **random variable** turns the outcome of an experiment into a number: the sum of two dice, the number of packets lost, a program's running time. Once outcomes are numbers we can ask for their average and spread. A **discrete** random variable takes separate values (usually counts), and is described by listing how likely each value is.

## PMF and CDF

The **probability mass function** (PMF) gives $p(x) = P(X = x)$ for each value. Every $p(x) \ge 0$, and they add up to 1.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $p(x)$ | 0.2 | 0.5 | 0.3 |

The **cumulative distribution function** (CDF) is $F(x) = P(X \le x)$: a running total of the PMF. Above, $F(1) = 0.2 + 0.5 = 0.7$. It rises from 0 to 1 in steps, and $P(X > x) = 1 - F(x)$.

## Expectation

The **expected value** (mean) is the probability-weighted average:

$$E[X] = \sum_x x\, p(x)$$

Above, $E[X] = 0(0.2) + 1(0.5) + 2(0.3) = 1.1$. It need not be a possible value; it is the long-run average over many repetitions. For a fair $n$-sided die, $E[X] = (n+1)/2$, so 3.5 for a normal die.

Expectation is **linear**: $E[aX + b] = aE[X] + b$ and $E[X + Y] = E[X] + E[Y]$ for *any* $X$ and $Y$, even dependent ones. So the expected sum of two dice is $3.5 + 3.5 = 7$.

The expected value of a bet tells you if it is worth it: paying $c$ to win $W$ with probability $p$ gives an expected profit of $pW - c$.

## Variance

$$\text{Var}(X) = E[(X - \mu)^2] = E[X^2] - (E[X])^2$$

Above, $E[X^2] = 0 + 0.5 + 4(0.3) = 1.7$, so $\text{Var}(X) = 1.7 - 1.21 = 0.49$ and the standard deviation is 0.7. Shifting doesn't change the spread, scaling does: $\text{Var}(aX + b) = a^2\,\text{Var}(X)$. For independent $X$ and $Y$, variances add: $\text{Var}(X+Y) = \text{Var}(X) + \text{Var}(Y)$.

```python
import numpy as np
x = np.array([0, 1, 2]); p = np.array([0.2, 0.5, 0.3])
mean = (x * p).sum()                 # 1.1
var = (x**2 * p).sum() - mean**2     # 0.49
```

## Worked example

A lottery ticket costs 2 and pays 50 with probability 1/40, otherwise nothing. Expected profit: $50/40 - 2 = -0.75$ per ticket. In the long run, each ticket loses 75 cents.

## Recap

- PMF $p(x) = P(X = x)$, sums to 1; CDF $F(x) = P(X \le x)$.
- $E[X] = \sum x\,p(x)$; linear: $E[aX+b] = aE[X]+b$.
- $\text{Var}(X) = E[X^2] - E[X]^2$; $\text{Var}(aX+b) = a^2\text{Var}(X)$.

## Check yourself

### What must the values of a PMF add up to?
- [ ] 0
- [x] 1
- [ ] The number of values
Why: Some value must occur.

### Must $E[X]$ be one of the values $X$ can take?
- [ ] Yes
- [x] No; a die's expected value is 3.5
- [ ] Only for even distributions
Why: It is a long-run average.

### What is $\text{Var}(X + 10)$?
- [x] $\text{Var}(X)$
- [ ] $\text{Var}(X) + 10$
- [ ] $\text{Var}(X) + 100$
Why: Shifting all values doesn't change their spread.

## Final test

### $X$ takes the values [[a]], [[a + d]] and [[a + 2*d]] with probabilities [[i/10]], [[j/10]] and [[(10 - i - j)/10]]. What is $E[X]$?
Given: a = 0..5; d = 1..4; i = 1..4; j = 1..4
- [x] [[(a*i + (a + d)*j + (a + 2*d)*(10 - i - j))/10]]
- [ ] [[a + d]]
- [ ] [[(a*i + (a + d)*j)/10]]
- [ ] [[a + 2*d]]
Why: $E[X] = [[a]](\,[[i/10]]\,) + [[a + d]](\,[[j/10]]\,) + [[a + 2*d]](\,[[(10 - i - j)/10]]\,) = [[(a*i + (a + d)*j + (a + 2*d)*(10 - i - j))/10]]$.

### $X$ is 0 with probability [[1 - p]] and [[c]] with probability [[p]]. What is [[pick(t, "E[X]", "Var(X)")]]?
Given: t = 0..1; i = 1..9; p = i/10; c = 2..10
Require: i != 5
- [x] [[pick(t, c*p, c^2*p*(1 - p))]]
- [ ] [[pick(t, c*(1 - p), c*p*(1 - p))]]
- [ ] [[pick(t, c/2, c^2*p)]]
- [ ] [[pick(t, c^2*p, c*p)]]
Why: $E[X] = [[c]] \times [[p]] = [[c*p]]$; $E[X^2] = [[c^2]] \times [[p]]$, so $\text{Var}(X) = [[c^2*p]] - [[c*p]]^2 = [[c^2*p*(1 - p)]]$.

### $X$ takes values 1, 2, 3, 4 with probabilities [[p1/100]], [[p2/100]], [[p3/100]], [[(100 - p1 - p2 - p3)/100]]. What is $F([[k]]) = P(X \le [[k]])$?
Given: a = 1..5; b = 1..5; c = 1..5; p1 = 5*a; p2 = 5*b; p3 = 5*c; k = 2..3
- [x] [[pick(k - 2, p1 + p2, p1 + p2 + p3)/100]]
- [ ] [[pick(k - 2, p2, p3)/100]]
- [ ] [[pick(k - 2, p1, p1 + p2)/100]]
- [ ] [[1 - pick(k - 2, p1 + p2, p1 + p2 + p3)/100]]
Why: Add the PMF up to [[k]]: [[pick(k - 2, p1 + p2, p1 + p2 + p3)/100]]. The last option is $P(X > [[k]])$.

### $E[X] = [[m]]$ and $\text{Var}(X) = [[v]]$. What is [[pick(t, "E[" + s + "X + " + b + "]", "Var(" + s + "X + " + b + ")")]]?
Given: t = 0..1; m = 2..12; v = 2..9; s = 2..5; b = 1..9
- [x] [[pick(t, s*m + b, s^2*v)]]
- [ ] [[pick(t, s*m, s*v)]]
- [ ] [[pick(t, m + b, s^2*v + b)]]
- [ ] [[pick(t, s*(m + b), s*v + b)]]
Why: $E[aX+b] = aE[X] + b = [[s*m + b]]$; $\text{Var}(aX+b) = a^2\text{Var}(X) = [[s^2]] \times [[v]] = [[s^2*v]]$.

### A game costs [[c]] to play and pays [[W]] with probability $1/[[k]]$, otherwise nothing. What is the expected profit per game?
Given: k = one of 2, 4, 5, 10; q = 2..9; W = k*q; c = 1..12
Require: q != c
- [x] [[q - c]]
- [ ] [[q]]
- [ ] [[W - c]]
- [ ] [[-c]]
Why: Expected winnings $[[W]]/[[k]] = [[q]]$, minus the cost [[c]]: [[q - c]].

### A fair [[n]]-sided die (faces 1 to [[n]]) is used. What is the expected value of [[pick(t, "one roll", "the sum of two rolls")]]?
Given: t = 0..1; n = one of 4, 8, 10, 12, 20
- [x] [[pick(t, (n + 1)/2, n + 1)]]
- [ ] [[pick(t, n/2, n)]]
- [ ] [[pick(t, n + 1, (n + 1)/2)]]
- [ ] [[(n^2 - 1)/12]]
Why: One roll: $(1 + [[n]])/2 = [[(n + 1)/2]]$. By linearity, two rolls: $2 \times [[(n + 1)/2]] = [[n + 1]]$.

### What is a random variable?
- [ ] A variable in code that changes randomly
- [x] A function that assigns a number to each outcome
- [ ] A probability
- [ ] An event
Why: E.g. the sum of two dice.

### What does the CDF $F(x)$ give?
- [ ] $P(X = x)$
- [x] $P(X \le x)$
- [ ] $P(X > x)$
- [ ] The expected value
Why: It's the running total of the PMF.

### Is $E[X + Y] = E[X] + E[Y]$ only for independent variables?
- [ ] Yes
- [x] No; linearity of expectation holds always
- [ ] Only for discrete variables
- [ ] Only if $X = Y$
Why: Variances, by contrast, add only for independent variables.

### Which formula is a shortcut for the variance?
- [x] $E[X^2] - (E[X])^2$
- [ ] $E[X]^2 - E[X^2]$
- [ ] $E[X] - E[X]^2$
- [ ] $(E[X^2])^2$
Why: It avoids computing deviations one by one.

### What is the standard deviation?
- [ ] The variance squared
- [x] The square root of the variance
- [ ] The mean deviation
- [ ] The range divided by 4
Why: It has the same units as $X$.

### What does an expected profit of $-0.75$ per game mean?
- [ ] You lose every game
- [x] Over many games you lose 0.75 per game on average
- [ ] You win 75 % of games
- [ ] It's a fair game
Why: Individual games vary; the average converges.

### For independent $X$ and $Y$, what is $\text{Var}(X - Y)$?
- [ ] $\text{Var}(X) - \text{Var}(Y)$
- [x] $\text{Var}(X) + \text{Var}(Y)$
- [ ] 0
- [ ] $\text{Var}(X)\text{Var}(Y)$
Why: $\text{Var}(-Y) = (-1)^2\,\text{Var}(Y)$, and independent variances add.

### What does the CDF of a discrete variable look like?
- [ ] A smooth curve
- [x] A staircase rising from 0 to 1
- [ ] A bell shape
- [ ] A straight line
Why: It jumps at each possible value.
