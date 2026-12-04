---
title: The law of large numbers and the central limit theorem
word: central limit theorem
week: 8
topic: Law of large numbers, central limit theorem and the normal approximation
tier: hard
minutes: 8
---
## Core idea

One coin flip is unpredictable; the fraction of heads in a million flips is almost exactly one half. Two theorems explain why averages behave so well. The **law of large numbers** says the average of many independent observations settles down to the true mean. The **central limit theorem** says *how* it fluctuates on the way: approximately normally, with a spread that shrinks like $1/\sqrt{n}$. Together they justify polling, A/B tests, Monte Carlo simulation and nearly all of statistical inference.

## Sums and averages of i.i.d. variables

Let $X_1, \dots, X_n$ be **independent and identically distributed** (i.i.d.) with mean $\mu$ and standard deviation $\sigma$. By linearity and independence:

- The sum $S_n = X_1 + \dots + X_n$ has mean $n\mu$ and standard deviation $\sigma\sqrt{n}$.
- The sample mean $\bar{X} = S_n / n$ has mean $\mu$ and standard deviation

$$\text{SE} = \frac{\sigma}{\sqrt{n}}$$

called the **standard error**. Quadrupling $n$ only halves the SE: to shrink it by a factor $f$ you need $f^2$ times as much data.

## Law of large numbers

As $n \to \infty$, $\bar{X}$ converges to $\mu$: for any small margin, the probability that $\bar{X}$ misses $\mu$ by more than that margin goes to 0. This is why the long-run average of a die's rolls approaches 3.5, why casinos can count on their edge, and why a Monte Carlo estimate improves with more samples. It says nothing about any single outcome: after ten tails in a row, the next flip is still 50/50 (the "gambler's fallacy" is believing otherwise).

## Central limit theorem

For large $n$, whatever the shape of the original distribution (as long as $\sigma$ is finite),

$$\bar{X} \approx N\!\left(\mu, \frac{\sigma^2}{n}\right), \qquad \text{so} \quad Z = \frac{\bar{X} - \mu}{\sigma/\sqrt{n}} \approx N(0, 1)$$

In practice $n \ge 30$ is usually enough, more for very skewed data. Note the denominator: the z-score of a *sample mean* uses $\sigma/\sqrt{n}$, not $\sigma$.

## Normal approximation to the binomial

A binomial is a sum of Bernoulli variables, so for large $n$ (rule of thumb: $np \ge 10$ and $n(1-p) \ge 10$),

$$X \sim \text{Bin}(n, p) \approx N\big(np,\ np(1-p)\big)$$

E.g. 100 fair coin flips: mean 50, SD 5, so 60 heads is 2 SDs above the mean, which happens only about 2.3 % of the time.

## Worked example

Download times have $\mu = 4$ s and $\sigma = 3$ s (skewed, not normal). For 36 downloads, SE $= 3/\sqrt{36} = 0.5$ s. $P(\bar{X} > 5) \approx P(Z > (5 - 4)/0.5) = P(Z > 2) \approx 0.023$, although one single download takes over 5 s far more often.

## Recap

- Sum: mean $n\mu$, SD $\sigma\sqrt{n}$. Mean: mean $\mu$, SE $\sigma/\sqrt{n}$.
- LLN: $\bar{X} \to \mu$; no "catching up" for single trials.
- CLT: $\bar{X} \approx N(\mu, \sigma^2/n)$ for large $n$, any shape.
- $\text{Bin}(n, p) \approx N(np, np(1-p))$.

## Check yourself

### What does the law of large numbers say?
- [x] The sample mean approaches the true mean as the sample grows
- [ ] Every sample is normally distributed
- [ ] After many tails, heads becomes more likely
Why: It is about averages, not individual outcomes.

### Does the CLT require the original data to be normal?
- [ ] Yes
- [x] No; it works for any distribution with finite variance
- [ ] Only for discrete data
Why: That's what makes it so powerful.

### How much more data do you need to halve the standard error?
- [ ] Twice as much
- [x] Four times as much
- [ ] Half as much
Why: SE $= \sigma/\sqrt{n}$.

## Final test

### A population has standard deviation [[s]]. What is the standard error of the mean of a sample of [[k^2]] values?
Given: k = 3..10; s = 5..40
- [x] [[round(s/k, 3)]]
- [ ] [[round(s/k^2, 3)]]
- [ ] [[s]]
- [ ] [[round(s^2/k^2, 3)]]
Why: SE $= \sigma/\sqrt{n} = [[s]]/\sqrt{[[k^2]]} = [[round(s/k, 3)]]$.

### Values have mean [[m]] and standard deviation [[s]]. A sample of [[k^2]] values has mean [[xb]]. What is the z-score of this sample mean?
Given: k = 4..10; m = 50..100; s = one of 10, 20, 30, 40; z = one of -2, -1.5, -1, 1, 1.5, 2, 2.5; xb = m + z*s/k
- [x] [[z]]
- [ ] [[round(z/k, 3)]]
- [ ] [[round(z*k, 3)]]
- [ ] [[-z]]
Why: $z = \dfrac{[[xb]] - [[m]]}{[[s]]/\sqrt{[[k^2]]}} = \dfrac{[[round(z*s/k, 3)]]}{[[round(s/k, 3)]]} = [[z]]$. Dividing by $\sigma$ alone gives [[round(z/k, 3)]].

### Each of [[n]] independent jobs takes a mean of [[m]] s with standard deviation [[s]] s. What is the [[pick(t, "mean", "standard deviation")]] of the total time?
Given: t = 0..1; k = 2..6; n = k^2; m = 2..9; s = 1..5
- [x] [[pick(t, n*m, s*k)]]
- [ ] [[pick(t, m, s*n)]]
- [ ] [[pick(t, n*m + s, s)]]
- [ ] [[pick(t, k*m, s*n*n)]]
Why: Means add: $[[n]] \times [[m]] = [[n*m]]$. Variances add, so the SD is $[[s]]\sqrt{[[n]]} = [[s*k]]$.

### A survey of [[n0]] people has a standard error that is too large. How many people are needed to make it [[f]] times smaller?
Given: n0 = one of 100, 200, 250, 400; f = 2..5
- [x] [[f^2*n0]]
- [ ] [[f*n0]]
- [ ] [[n0 + f]]
- [ ] [[round(sqrt(f)*n0)]]
Why: SE $\propto 1/\sqrt{n}$, so $n$ must grow by $[[f]]^2 = [[f^2]]$: [[f^2*n0]] people.

### Values have mean $\mu$ and SD $\sigma$; samples of size $n$ have $\sigma/\sqrt{n} = [[se]]$. Using the CLT and $\Phi([[z]]) = [[P]]$, what is $P(\bar{X} > \mu + [[z*se]])$?
Given: q = 0..1; z = pick(q, 1, 2); P = pick(q, 0.8413, 0.9772); se = one of 0.5, 2, 3, 5
- [x] [[round(1 - P, 4)]]
- [ ] [[P]]
- [ ] [[round(2*(1 - P), 4)]]
- [ ] 0.5
Why: $\mu + [[z*se]]$ is $[[z*se]]/[[se]] = [[z]]$ standard errors above the mean: $1 - \Phi([[z]]) = [[round(1 - P, 4)]]$.

### $X \sim \text{Bin}([[n]], [[p]])$. Using the normal approximation, what is the z-score of $X = [[x]]$?
Given: n = one of 100, 400; p = one of 0.5, 0.2, 0.1; z = one of -2, -1, 1, 1.5, 2, 3; x = n*p + z*sqrt(n*p*(1 - p))
- [x] [[z]]
- [ ] [[round((x - n*p)/(n*p*(1 - p)), 3)]]
- [ ] [[round((x - n*p)/sqrt(n), 3)]]
- [ ] [[round(x/n, 3)]]
Why: Mean $np = [[n*p]]$, SD $\sqrt{np(1-p)} = [[sqrt(n*p*(1 - p))]]$: $z = ([[x]] - [[n*p]])/[[sqrt(n*p*(1 - p))]] = [[z]]$.

### What is the gambler's fallacy?
- [ ] Believing averages converge
- [x] Believing that after a run of one outcome, the other becomes more likely
- [ ] Using the CLT for small samples
- [ ] Betting the expected value
Why: Independent trials have no memory.

### What is the standard error?
- [ ] The standard deviation of the population
- [x] The standard deviation of the sample mean, $\sigma/\sqrt{n}$
- [ ] A mistake in the data
- [ ] The variance of one observation
Why: It measures how much sample means vary.

### About how large must $n$ usually be for the CLT approximation to work well?
- [ ] 2
- [x] Around 30, more for very skewed data
- [ ] At least 10,000
- [ ] Exactly 100
Why: It's a rule of thumb, not a law.

### What does i.i.d. mean?
- [x] Independent and identically distributed
- [ ] Integer and discrete
- [ ] Increasing in distribution
- [ ] Identically independent of data
Why: Each observation comes from the same distribution, independently.

### Why do Monte Carlo estimates improve with more samples?
- [ ] Random numbers get more accurate
- [x] By the law of large numbers, averages converge to the true value
- [ ] Computers run faster
- [ ] The CLT makes them exact
Why: Their error shrinks like $1/\sqrt{n}$.

### When is the normal approximation to $\text{Bin}(n, p)$ reasonable?
- [ ] Always
- [x] When $np$ and $n(1-p)$ are both at least about 10
- [ ] Only when $p = 0.5$ exactly
- [ ] When $n < 10$
Why: Then the binomial is not too skewed.

### The SD of one value is 10. What is the SD of the sum of 25 independent values?
- [ ] 250
- [x] 50
- [ ] 10
- [ ] 2
Why: $10\sqrt{25}$.

### Which distribution does the CLT say the sample mean approaches?
- [ ] Uniform
- [x] Normal
- [ ] Poisson
- [ ] The original data's distribution
Why: Whatever the data's shape, for large $n$.
