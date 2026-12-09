---
title: Random variables
word: expected value
week: 8
topic: Random variables
tier: full
minutes: 8
---
## Core idea

A **random variable** attaches a number to each outcome of a chance process: the number of side effects a patient has, the time until a pacemaker battery fails, a patient's cholesterol. Describing its **distribution** lets you compute averages, spreads and risks before the data even arrive.

## Discrete random variables

Take countable values (0, 1, 2, …). The **probability mass function** (pmf) gives P(X = x) for each value; the probabilities sum to 1.

- **Expected value** (mean): $E[X] = \sum x\,P(X = x)$, the long-run average.
- **Variance**: $\text{Var}(X) = E[(X - \mu)^2] = E[X^2] - \mu^2$; SD = √Var.
- **Cumulative distribution function**: F(x) = P(X ≤ x).

Example: number of adverse events per patient: P(0) = 0.6, P(1) = 0.3, P(2) = 0.1. E[X] = 0.3 + 0.2 = 0.5; E[X²] = 0.3 + 0.4 = 0.7; Var = 0.7 − 0.25 = 0.45.

## Continuous random variables

Take any value in an interval (weight, time, concentration). Described by a **probability density function** f(x):
- P(a ≤ X ≤ b) = area under f between a and b; the total area is 1.
- P(X = exactly x) = 0; only intervals have probability.
- E[X] = ∫ x f(x) dx.

Two simple continuous distributions:
- **Uniform** on [a, b]: f = 1/(b − a); mean (a + b)/2; variance (b − a)²/12.
- **Exponential** with rate λ: f(x) = λe^{−λx}; mean 1/λ; P(X > t) = e^{−λt}. Models waiting times between random events and lifetimes of components without wear-out; it is **memoryless**.

## Rules for combining

- E[aX + b] = aE[X] + b; Var(aX + b) = a²Var(X). (Converting units: shifting doesn't change spread; scaling does.)
- E[X + Y] = E[X] + E[Y] always.
- Var(X + Y) = Var(X) + Var(Y) **if X and Y are independent**. Hence the SD of a sum grows like √n, and the SD of a mean of n independent measurements shrinks as σ/√n (week 10).

## Example

A device's component fails at random with rate λ = 0.02 per year. Mean lifetime 50 years; P(survives 10 years) = e^{−0.2} = 0.82. Two independent sensors with SD 3 mmHg each: the SD of their sum is √(9 + 9) = 4.24 mmHg, and of their average 2.12 mmHg.

## Recap

- Discrete: pmf, E[X] = Σx P(x), Var = E[X²] − μ², CDF.
- Continuous: pdf, area = probability, P(X = x) = 0.
- Uniform (mean (a + b)/2, var (b − a)²/12); exponential (mean 1/λ, survival e^{−λt}, memoryless).
- E and Var rules; variances add for independent variables.

## Check yourself

### For a continuous variable, what is P(X = 5.000…)?
- [x] 0
- [ ] f(5)
- [ ] 1
Why: Only intervals have probability.

### What is Var(3X)?
- [ ] 3 Var(X)
- [x] 9 Var(X)
- [ ] Var(X) + 3
Why: Var(aX) = a²Var(X).

## Final test

### P(X = 0) = [[p0]], P(X = 1) = [[p1]], P(X = 2) = [[p2]]. What is E[X]?
Given: p0 = one of 0.2, 0.3, 0.4, 0.5, 0.6; p1 = one of 0.1, 0.2, 0.3; p2 = round(1 - p0 - p1, 2)
Require: p2 > 0
- [x] [[round(p1 + 2*p2, 3)]]
- [ ] 1
- [ ] [[round(p1 + p2, 3)]]
- [ ] [[round(p0 + p1 + p2, 2) + 1]]
Why: 0·[[p0]] + 1·[[p1]] + 2·[[p2]].

### Same variable: P(0) = [[p0]], P(1) = [[p1]], P(2) = [[p2]]. What is Var(X)?
Given: p0 = one of 0.2, 0.3, 0.4, 0.5, 0.6; p1 = one of 0.1, 0.2, 0.3; p2 = round(1 - p0 - p1, 2)
Require: p2 > 0
- [x] [[round(p1 + 4*p2 - (p1 + 2*p2)^2, 4)]]
- [ ] [[round(p1 + 4*p2, 4)]]
- [ ] [[round((p1 + 2*p2)^2, 4)]]
- [ ] [[round(p1 + 2*p2 - (p1 + 2*p2)^2, 4)]]
Why: E[X²] − (E[X])².

### A component fails at rate [[l]] per year (exponential). What is the probability it survives [[t]] years, and its mean lifetime?
Given: l = one of 0.01, 0.02, 0.05, 0.1, 0.2; t = one of 1, 2, 5, 10
- [x] [[round(exp(-l*t), 4)]], [[round(1/l, 1)]] years
- [ ] [[round(1 - exp(-l*t), 4)]], [[round(1/l, 1)]] years
- [ ] [[round(exp(-l*t), 4)]], [[l]] years
Why: P(X > t) = e^{−λt}; mean 1/λ.

### X is uniform on [[[a]], [[b]]]. What are its mean and variance?
Given: a = 0..10; w = one of 2, 4, 6, 12; b = a + w
- [x] [[(a + b)/2]], [[round(w^2/12, 3)]]
- [ ] [[(a + b)/2]], [[round(w/12, 3)]]
- [ ] [[w/2]], [[round(w^2/12, 3)]]
- [ ] [[(a + b)/2]], [[round(w^2/4, 3)]]
Why: Mean (a + b)/2; variance (b − a)²/12.

### Two independent measurements have SDs [[s1]] and [[s2]]. What is the SD of their sum?
Given: s1 = one of 1, 2, 3, 4, 5; s2 = one of 2, 3, 6, 8, 12
Require: s1 != s2
- [x] [[round(sqrt(s1^2 + s2^2), 3)]]
- [ ] [[s1 + s2]]
- [ ] [[round(s1^2 + s2^2, 1)]]
- [ ] [[abs(s1 - s2)]]
Why: Variances add for independent variables.

### Temperature X has mean [[m]] °C and SD [[s]] °C. What are the mean and SD in °F (F = 1.8C + 32)?
Given: m = one of 36.5, 37, 37.5, 38; s = one of 0.3, 0.4, 0.5
- [x] [[round(1.8*m + 32, 2)]] °F, [[round(1.8*s, 2)]] °F
- [ ] [[round(1.8*m + 32, 2)]] °F, [[round(1.8*s + 32, 2)]] °F
- [ ] [[round(1.8*m, 2)]] °F, [[round(1.8*s, 2)]] °F
- [ ] [[round(1.8*m + 32, 2)]] °F, [[round(1.8^2*s, 3)]] °F
Why: Shifting doesn't affect spread; scaling does.

### What is a random variable?
- [x] A numerical value determined by the outcome of a random process
- [ ] A variable with no value
- [ ] A constant
- [ ] A biased measurement
Why: e.g. number of side effects.

### What is a probability mass function?
- [x] A function giving P(X = x) for each value of a discrete variable
- [ ] A density for continuous variables
- [ ] A cumulative probability
- [ ] A histogram of data
Why: Values sum to 1.

### What does a probability density function's area represent?
- [x] Probability over an interval
- [ ] Probability of exact values
- [ ] The mean
- [ ] The variance
Why: Total area = 1.

### What is the expected value?
- [x] The long-run average of a random variable
- [ ] The most likely value
- [ ] The middle value
- [ ] The maximum
Why: Σx P(x) or ∫x f(x)dx.

### What does "memoryless" mean for the exponential distribution?
- [x] The chance of failing in the next interval doesn't depend on how long it has already lasted
- [ ] It forgets its mean
- [ ] It has no variance
- [ ] It only applies to memory chips
Why: Constant hazard rate.

### What is the cumulative distribution function F(x)?
- [x] P(X ≤ x)
- [ ] P(X = x)
- [ ] P(X > x)
- [ ] The density at x
Why: Rises from 0 to 1.

### When do variances add, Var(X + Y) = Var(X) + Var(Y)?
- [x] When X and Y are independent
- [ ] Always
- [ ] Never
- [ ] Only when they have the same mean
Why: Otherwise a covariance term appears.

### Is E[X + Y] = E[X] + E[Y] true without independence?
- [x] Yes, expectation is always additive
- [ ] No, only for independent variables
- [ ] Only for discrete variables
- [ ] Only for normal variables
Why: Linearity of expectation.

### Which is a continuous random variable?
- [x] Blood glucose concentration
- [ ] Number of hospital visits
- [ ] Number of seizures per week
- [ ] Number of children
Why: Can take any value in a range.

### What does the SD of an average of n independent measurements do as n grows?
- [x] Shrinks as σ/√n
- [ ] Grows as √n
- [ ] Stays the same
- [ ] Shrinks as σ/n
Why: Averaging reduces noise.
