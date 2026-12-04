---
title: Confidence intervals
word: confidence interval
week: 10
topic: Intervals for means and proportions, the t-distribution and the bootstrap
tier: hard
minutes: 8
---
## Core idea

A point estimate like "average load time 2.31 s" hides how uncertain it is. A **confidence interval** (CI) gives a range of plausible values, such as "2.31 ± 0.12 s", built so that the method captures the true parameter in a stated share of samples (the **confidence level**, usually 95 %). Reporting intervals instead of bare numbers is the single biggest step towards honest data analysis.

## The general recipe

$$\text{estimate} \pm \underbrace{\text{critical value} \times \text{standard error}}_{\text{margin of error}}$$

For a mean with known $\sigma$ (or a large sample), the CLT gives

$$\bar{x} \pm z^* \frac{\sigma}{\sqrt{n}}$$

with $z^* = 1.645$ for 90 %, $1.96$ for 95 % and $2.576$ for 99 % confidence: the values that cut off the middle 90 %, 95 % or 99 % of the standard normal.

## Proportions

For a proportion, $\hat{p} \pm z^*\sqrt{\hat{p}(1 - \hat{p})/n}$. With 400 users and $\hat{p} = 0.20$: SE $= 0.02$, margin $1.96 \times 0.02 \approx 0.039$, CI from 0.161 to 0.239.

## Unknown $\sigma$: the t-distribution

Usually $\sigma$ is unknown and we plug in the sample SD $s$. That adds uncertainty, so we use the **t-distribution** with $n - 1$ **degrees of freedom**, which has heavier tails than the normal:

$$\bar{x} \pm t^*_{n-1} \frac{s}{\sqrt{n}}$$

For 95 %: $t^* = 2.306$ ($df = 8$), $2.131$ ($df = 15$), $2.064$ ($df = 24$), $2.030$ ($df = 35$), approaching 1.96 as $df$ grows. Small samples need the t-distribution (and roughly normal data).

## Width and sample size

The interval gets **narrower** with more data (margin $\propto 1/\sqrt{n}$) and **wider** with higher confidence or more variable data. To reach a margin $E$, solve for $n$:

$$n = \left(\frac{z^*\sigma}{E}\right)^2, \text{ rounded up}$$

## What "95 % confidence" means

If we repeated the study many times, about 95 % of the intervals produced would contain the true value. It does **not** mean there is a 95 % probability that this particular fixed interval contains it; the parameter isn't random, the interval is.

## The bootstrap

When no formula is handy (a median, a ratio), **resample**: draw $B$ samples of size $n$ *with replacement* from the data, compute the statistic for each, sort the $B$ results, and take the 2.5th and 97.5th percentiles as a 95 % interval.

```python
import numpy as np
boot = [np.median(np.random.choice(data, len(data))) for _ in range(10_000)]
np.percentile(boot, [2.5, 97.5])
```

## Worked example

25 load times: $\bar{x} = 2.31$ s, $s = 0.30$ s. SE $= 0.30/5 = 0.06$; $t^*_{24} = 2.064$; margin $= 0.124$. 95 % CI: 2.186 to 2.434 s.

## Recap

- Estimate ± critical value × SE.
- $z^*$: 1.645, 1.96, 2.576; unknown $\sigma$ → $t^*_{n-1}$.
- Proportion SE $\sqrt{\hat p(1-\hat p)/n}$; $n = (z^*\sigma/E)^2$.
- 95 % is about the method; bootstrap by resampling with replacement.

## Check yourself

### What happens to a CI when the sample size grows?
- [x] It gets narrower
- [ ] It gets wider
- [ ] It doesn't change
Why: The SE shrinks like $1/\sqrt{n}$.

### When should you use $t^*$ instead of $z^*$?
- [ ] When the data is huge
- [x] When $\sigma$ is unknown and estimated by $s$, especially with small samples
- [ ] For proportions
Why: Estimating $\sigma$ adds uncertainty.

### What does a bootstrap resample do?
- [ ] Draws without replacement
- [x] Draws $n$ values with replacement from the observed data
- [ ] Collects new real data
Why: Each resample mimics a new sample from the population.

## Final test

### A sample of [[k^2]] values has mean [[xb]], and $\sigma = [[s]]$ is known. What is the margin of error of a [[pick(c, 90, 95, 99)]] % confidence interval?
Given: c = 0..2; k = 4..10; s = 5..30; xb = 50..200; z = pick(c, 1.645, 1.96, 2.576)
- [x] [[round(z*s/k, 3)]]
- [ ] [[round(pick((c + 1) % 3, 1.645, 1.96, 2.576)*s/k, 3)]]
- [ ] [[round(z*s, 3)]]
- [ ] [[round(s/k, 3)]]
Why: Margin $= z^* \sigma/\sqrt{n} = [[z]] \times [[s]]/[[k]] \approx [[round(z*s/k, 3)]]$.

### [[x]] of [[n]] users clicked. What is the 95 % confidence interval for the click rate?
Given: n = one of 100, 400, 900; i = 1..9; x = n*i/10; ph = i/10; me = 1.96*sqrt(ph*(1 - ph)/n)
- [x] [[round(ph - me, 3) + " to " + round(ph + me, 3)]]
- [ ] [[round(ph - me/1.96, 3) + " to " + round(ph + me/1.96, 3)]]
- [ ] [[round(ph - 2.576*me/1.96, 3) + " to " + round(ph + 2.576*me/1.96, 3)]]
- [ ] [[round(ph - 1.645*me/1.96, 3) + " to " + round(ph + 1.645*me/1.96, 3)]]
Why: $\hat p = [[ph]]$, SE $= \sqrt{[[ph]] \times [[round(1 - ph, 1)]]/[[n]]}$, margin $= 1.96 \times \text{SE} \approx [[round(me, 3)]]$.

### $\sigma = [[s]]$. How large a sample is needed for a 95 % confidence interval with margin of error at most [[E]]?
Given: s = one of 10, 15, 20, 25; E = one of 1, 2, 4, 5
- [x] [[ceil((1.96*s/E)^2)]]
- [ ] [[ceil(1.96*s/E)]]
- [ ] [[ceil((s/E)^2)]]
- [ ] [[ceil((1.645*s/E)^2)]]
Why: $n = (1.96 \times [[s]]/[[E]])^2 \approx [[round((1.96*s/E)^2, 2)]]$, rounded up.

### A sample of [[k^2]] values has $s = [[s]]$. With $t^*_{[[k^2 - 1]]} = [[t]]$ for 95 %, what is the margin of error?
Given: q = 0..3; k = pick(q, 3, 4, 5, 6); t = pick(q, 2.306, 2.131, 2.064, 2.03); s = 2..20
- [x] [[round(t*s/k, 3)]]
- [ ] [[round(1.96*s/k, 3)]]
- [ ] [[round(t*s, 3)]]
- [ ] [[round(t*s/k^2, 3)]]
Why: Margin $= t^* s/\sqrt{n} = [[t]] \times [[s]]/[[k]] \approx [[round(t*s/k, 3)]]$. Using 1.96 would understate the uncertainty for a small sample.

### What happens to a confidence interval if you [[pick(t, "collect four times as much data", "raise the confidence level from 95 % to 99 %", "study data with a larger standard deviation", "lower the confidence level from 95 % to 90 %", "use a smaller sample", "use 99.9 % confidence instead of 95 %")]]?
Given: t = 0..5; L = pick(t, 0, 1, 1, 0, 1, 1)
- [x] [[pick(L, "It gets narrower", "It gets wider")]]
- [ ] [[pick(1 - L, "It gets narrower", "It gets wider")]]
- [ ] It stays exactly the same
- [ ] It shrinks to a single point
Why: Width $\propto z^* \sigma / \sqrt{n}$: more data narrows it; more confidence or more variability widens it.

### A bootstrap makes [[B]] resample medians and sorts them. Which sorted positions give a [[pick(c, 95, 90)]] % percentile interval?
Given: B = one of 1000, 2000, 4000, 10000; c = 0..1; lo = pick(c, 0.025, 0.05)*B
- [x] Positions [[lo]] and [[B - lo]]
- [ ] Positions [[pick(c, 0.05, 0.025)*B]] and [[B - pick(c, 0.05, 0.025)*B]]
- [ ] Positions 1 and [[B]]
- [ ] Positions [[0.25*B]] and [[0.75*B]]
Why: Cut off [[pick(c, "2.5", "5")]] % at each end: [[lo]] values below and [[lo]] above.

### What does "95 % confidence" mean?
- [ ] There is a 95 % chance the true value is in this interval
- [x] 95 % of intervals built this way, over many samples, contain the true value
- [ ] 95 % of the data lies in the interval
- [ ] The estimate is 95 % accurate
Why: The parameter is fixed; the interval is what varies.

### What is the critical value $z^*$ for 95 % confidence?
- [ ] 1.645
- [x] 1.96
- [ ] 2.576
- [ ] 3
Why: It cuts off 2.5 % in each tail of $N(0, 1)$.

### How does the t-distribution differ from the standard normal?
- [x] It has heavier tails, approaching the normal as degrees of freedom grow
- [ ] It is skewed to the right
- [ ] It is only for proportions
- [ ] It has lighter tails
Why: The extra spread accounts for estimating $\sigma$.

### How many degrees of freedom does the one-sample t interval use?
- [ ] $n$
- [x] $n - 1$
- [ ] $n + 1$
- [ ] 2
Why: One is used up by estimating the mean.

### Which quantity is not reduced by collecting more data?
- [ ] The standard error
- [ ] The margin of error
- [x] The bias from a non-random sample
- [ ] The width of the CI
Why: More biased data is still biased.

### What is the margin of error?
- [x] Critical value × standard error, half the width of the interval
- [ ] The standard deviation
- [ ] The difference between two samples
- [ ] The confidence level
Why: The CI is estimate ± margin.

### When is the bootstrap especially useful?
- [ ] When a simple formula exists
- [x] For statistics without a convenient formula for their standard error, like a median
- [ ] Only for normal data
- [ ] Only for huge samples
Why: Resampling approximates the sampling distribution directly.

### What sample size gives half the margin of error of $n = 100$?
- [ ] 50
- [ ] 200
- [x] 400
- [ ] 1000
Why: Margin $\propto 1/\sqrt{n}$.
