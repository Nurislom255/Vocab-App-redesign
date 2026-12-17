---
title: Estimation and confidence intervals
word: confidence interval
week: 10
topic: Estimation
tier: full
minutes: 8
---
## Core idea

We almost never measure the whole population, only a **sample**. A sample mean is an **estimate** of the true mean, and it would change with another sample. A **confidence interval** (CI) gives a range of plausible values for the true mean, with its width showing how precise the estimate is.

## Sampling and standard error

- A **random sample** gives every member of the population the same chance of being chosen, so the estimate is unbiased.
- The sample mean $\bar{x}$ varies from sample to sample with **standard error** $SE = s/\sqrt{n}$, where s is the sample SD (week 9).
- Bigger samples give smaller SEs: quadrupling n halves the SE.

## Confidence intervals

A 95% CI for a mean (large n):
$$\bar{x} \pm 1.96 \times \frac{s}{\sqrt{n}}$$
- Use 2.576 instead of 1.96 for a 99% CI (wider, more confident).
- For small samples, replace 1.96 with the **t-value** for n − 1 degrees of freedom, which is a little larger.
- For a proportion p̂ from n people: $\hat{p} \pm 1.96\sqrt{\hat{p}(1-\hat{p})/n}$.

Meaning: if we repeated the study many times, 95% of the intervals made this way would contain the true value. It is **not** "a 95% chance the true mean is in this particular interval".

## Sample size

To estimate a mean within a margin of error E (95%):
$$n = \left(\frac{1.96\,\sigma}{E}\right)^2$$
rounded **up**. Halving the margin needs four times as many people. A pilot study or earlier literature gives σ.

## Example

40 patients have mean fasting glucose 102 mg/dL, SD 12. SE = 12/√40 = 1.90. 95% CI: 102 ± 3.72 = 98.3 to 105.7 mg/dL.

To estimate it within ±2 mg/dL: n = (1.96 × 12 / 2)² = 138.3, so 139 patients.

## Recap

- SE = s/√n measures how much the sample mean varies.
- 95% CI = estimate ± 1.96 SE (t-value for small n; 2.576 for 99%).
- Proportion CI uses SE = √(p̂(1 − p̂)/n).
- Sample size n = (1.96σ/E)², rounded up.

## Check yourself

### What happens to a 95% CI if the sample size increases?
- [x] It gets narrower
- [ ] It gets wider
- [ ] It stays the same
Why: SE = s/√n shrinks.

### Which interval is wider for the same data?
- [x] The 99% CI
- [ ] The 95% CI
- [ ] They are equal
Why: More confidence needs a wider range (2.576 vs 1.96).

## Final test

### A sample of [[n]] patients has SD [[s]]. What is the standard error of the mean?
Given: n = one of 16, 25, 36, 49, 64, 100; s = one of 6, 10, 14, 20, 30
- [x] [[round(s/sqrt(n), 3)]]
- [ ] [[round(s/n, 3)]]
- [ ] [[round(s^2/n, 3)]]
- [ ] [[round(sqrt(s/n), 3)]]
Why: SE = s/√n = [[s]]/√[[n]].

### [[n]] patients have mean [[m]] and SD [[s]]. What is the 95% CI for the mean?
Given: n = one of 36, 49, 64, 100, 144; m = one of 80, 95, 110, 120, 140; s = one of 6, 12, 18, 24
- [x] [[round(m - 1.96*s/sqrt(n), 2)]] to [[round(m + 1.96*s/sqrt(n), 2)]]
- [ ] [[round(m - 1.96*s, 2)]] to [[round(m + 1.96*s, 2)]]
- [ ] [[round(m - s/sqrt(n), 2)]] to [[round(m + s/sqrt(n), 2)]]
- [ ] [[round(m - 1.96*s/n, 3)]] to [[round(m + 1.96*s/n, 3)]]
Why: SE = [[round(s/sqrt(n), 3)]]; margin = 1.96 × SE.

### [[k]] of [[n]] patients had a complication. What is the standard error of this proportion?
Given: n = one of 50, 100, 200, 400; p = one of 0.1, 0.2, 0.25, 0.4, 0.5; k = n*p
- [x] [[round(sqrt(p*(1-p)/n), 4)]]
- [ ] [[round(p*(1-p)/n, 5)]]
- [ ] [[round(sqrt(p/n), 4)]]
- [ ] [[round(sqrt(p*(1-p)), 4)]]
Why: p̂ = [[p]]; SE = √(p̂(1 − p̂)/n).

### With SD [[s]], how many patients are needed to estimate the mean within ±[[E]] (95%)?
Given: s = one of 8, 10, 12, 15, 20; E = one of 1, 2, 3, 4, 5
Require: (1.96*s/E)^2 > 10
- [x] [[ceil((1.96*s/E)^2)]]
- [ ] [[ceil(1.96*s/E)]]
- [ ] [[ceil((s/E)^2)]]
- [ ] [[ceil((1.96*s/E)^2/2)]]
Why: n = (1.96σ/E)², rounded up.

### A 95% CI has margin of error [[E]] with [[n]] patients. What margin would [[4*n]] patients give?
Given: E = one of 2, 3, 4, 5, 6, 8; n = one of 25, 30, 50, 60, 100
- [x] [[E/2]]
- [ ] [[E/4]]
- [ ] [[E*2]]
- [ ] [[E]]
Why: The margin scales with 1/√n; four times n halves it.

### What does a standard error describe?
- [x] How much a sample estimate would vary between samples
- [ ] How much individual patients vary
- [ ] The bias of the estimate
- [ ] The range of the data
Why: SE = s/√n; the SD describes individuals.

### What is a random sample?
- [x] One where every member of the population has the same chance of being chosen
- [ ] Any convenient group of patients
- [ ] The sickest patients
- [ ] Volunteers only
Why: It avoids systematic bias.

### What is the correct meaning of a 95% CI?
- [x] Intervals made this way contain the true value in 95% of repeated studies
- [ ] There is a 95% chance the sample mean is inside it
- [ ] 95% of patients have values inside it
- [ ] The true value changes 95% of the time
Why: The confidence is in the method.

### When should a t-value replace 1.96?
- [x] For small samples, when σ is estimated from the data
- [ ] For very large samples
- [ ] For proportions
- [ ] Never
Why: The t-distribution allows for extra uncertainty.

### What multiplier is used for a 99% CI with a large sample?
- [x] 2.576
- [ ] 1.645
- [ ] 1.96
- [ ] 3.29
Why: More confidence, wider interval.

### To halve the margin of error, how must the sample size change?
- [x] Multiply it by 4
- [ ] Multiply it by 2
- [ ] Halve it
- [ ] Multiply it by √2
Why: Margin ∝ 1/√n.

### Why is the sample-size formula rounded up?
- [x] Rounding down would give a margin slightly larger than required
- [ ] Patients come in whole pairs
- [ ] It is a convention with no reason
- [ ] To make the CI wider
Why: You can't recruit a fraction of a patient, and the target margin must be met.

### Where does σ in a sample-size calculation usually come from?
- [x] A pilot study or earlier published studies
- [ ] The final study results
- [ ] It is always 1
- [ ] The margin of error
Why: It must be known before recruiting.

### What is an estimate?
- [x] A value computed from a sample to approximate a population value
- [ ] The exact population value
- [ ] A guess without data
- [ ] A hypothesis
Why: e.g. the sample mean estimates the true mean.

### Which change makes a CI narrower?
- [x] A larger sample
- [ ] A higher confidence level
- [ ] More variable data
- [ ] A smaller sample
Why: Larger n means smaller SE.
