---
title: Common distributions
word: normal distribution
week: 9
topic: Distributions
tier: full
minutes: 8
---
## Core idea

A few distributions describe most biomedical data. Pick the one whose story matches how the data arise: counting successes in fixed trials (**binomial**), counting rare events in a time or space (**Poisson**), or adding up many small effects (**normal**). The **central limit theorem** explains why averages are almost always normal.

## The three workhorses

- **Binomial(n, p)**: number of successes in n independent trials, each with probability p (patients who respond to a drug). $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$; mean $np$, variance $np(1-p)$.
- **Poisson(λ)**: number of rare events in a fixed interval (seizures per week, mutations per gene). $P(X = k) = e^{-\lambda}\lambda^k/k!$; mean and variance both λ.
- **Normal(μ, σ)**: symmetric bell curve (height, blood pressure, measurement error). About 68% of values fall within 1σ of μ, 95% within 1.96σ, 99.7% within 3σ. Any normal value becomes a **z-score**: $z = (x - \mu)/\sigma$.
- **Log-normal**: a variable whose logarithm is normal. Right-skewed, always positive: hormone levels, drug concentrations, hospital stay lengths. Analyse log(x), then transform back.

## Central limit theorem

Take many independent measurements from almost any distribution with mean μ and SD σ. Their average is approximately normal with mean μ and **standard error** $\sigma/\sqrt{n}$, once n is moderately large (often n ≥ 30). This is why confidence intervals and t-tests (weeks 10–11) work even for skewed data.

## Example

A vaccine causes a fever in 10% of patients. In 20 patients the number with fever is Binomial(20, 0.1): mean 2, variance 1.8. P(nobody gets a fever) = 0.9²⁰ = 0.12.

A ward sees on average 3 falls per month (Poisson). P(no falls next month) = e⁻³ = 0.05.

Systolic blood pressure is normal with μ = 120, σ = 15 mmHg. A reading of 150 has z = 2: unusually high, in the top 2.5%.

## Recap

- Binomial: successes in n trials; mean np, variance np(1 − p).
- Poisson: rare counts; mean = variance = λ.
- Normal: z = (x − μ)/σ; 68–95–99.7 rule.
- Log-normal: skewed positive data; analyse the log.
- CLT: averages are near-normal with SE σ/√n.

## Check yourself

### Which distribution fits "number of patients out of 50 who recover"?
- [x] Binomial
- [ ] Poisson
- [ ] Log-normal
Why: A fixed number of independent yes/no trials.

### For a Poisson variable with mean 4, what is its variance?
- [x] 4
- [ ] 2
- [ ] 16
Why: Poisson mean and variance are equal.

## Final test

### A treatment works in [[p]] of patients. For [[n]] patients, what are the mean and variance of the number who respond?
Given: n = one of 10, 20, 40, 50, 100; p = one of 0.1, 0.2, 0.3, 0.4, 0.6
- [x] Mean [[n*p]], variance [[round(n*p*(1-p), 2)]]
- [ ] Mean [[n*p]], variance [[n*p]]
- [ ] Mean [[n*p]], variance [[round(sqrt(n*p*(1-p)), 3)]]
- [ ] Mean [[n*(1-p)]], variance [[round(n*p*(1-p), 2)]]
Why: Binomial mean np, variance np(1 − p).

### Each of [[n]] patients independently has a [[p]] chance of a side effect. What is the probability that none of them has it?
Given: n = 2..8; p = one of 0.05, 0.1, 0.2, 0.3
- [x] [[round((1-p)^n, 4)]]
- [ ] [[round(1 - (1-p)^n, 4)]]
- [ ] [[round(p^n, 6)]]
- [ ] [[round(1 - n*p, 4)]]
Why: All n must avoid it: (1 − p)ⁿ.

### Seizures occur at an average of [[l]] per week (Poisson). What is the probability of exactly one seizure next week?
Given: l = one of 0.5, 1, 1.5, 2, 3, 4
- [x] [[round(l*exp(-l), 4)]]
- [ ] [[round(exp(-l), 4)]]
- [ ] [[round(1 - exp(-l), 4)]]
- [ ] [[round(1/l, 4)]]
Why: P(1) = λe^{−λ}.

### Cholesterol is normal with mean [[m]] mg/dL and SD [[s]] mg/dL. What is the z-score of a reading of [[x]]?
Given: m = one of 180, 190, 200; s = one of 20, 25, 40; k = one of -2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5; x = m + k*s
- [x] [[k]]
- [ ] [[-k]]
- [ ] [[round(x/s, 2)]]
- [ ] [[k*s]]
Why: z = (x − μ)/σ = ([[x]] − [[m]])/[[s]].

### Measurements have SD [[s]]. What is the standard error of the mean of [[n]] of them?
Given: s = one of 4, 6, 8, 10, 12, 20; n = one of 4, 9, 16, 25, 36, 64, 100
- [x] [[round(s/sqrt(n), 3)]]
- [ ] [[round(s/n, 3)]]
- [ ] [[s]]
- [ ] [[round(s*sqrt(n), 2)]]
Why: SE = σ/√n.

### Heart rate is normal with mean [[m]] and SD [[s]]. Between which values do about 95% of people fall?
Given: m = one of 60, 65, 70, 72, 75; s = one of 5, 8, 10, 12
- [x] [[round(m - 1.96*s, 2)]] to [[round(m + 1.96*s, 2)]]
- [ ] [[m - s]] to [[m + s]]
- [ ] [[m - 3*s]] to [[m + 3*s]]
- [ ] [[round(m - 1.96*s/2, 2)]] to [[round(m + 1.96*s/2, 2)]]
Why: 95% within 1.96σ of the mean.

### What does the binomial distribution count?
- [x] Successes in a fixed number of independent trials with the same probability
- [ ] Rare events in an interval with no upper limit
- [ ] Continuous measurements
- [ ] Waiting times
Why: e.g. responders out of n patients.

### Which data are often log-normal?
- [x] Drug concentrations and hospital stay lengths
- [ ] Coin flips
- [ ] Heights in adults
- [ ] Number of heads in 10 tosses
Why: Positive and right-skewed.

### What does the central limit theorem say?
- [x] Averages of many independent values are approximately normal, whatever the original distribution
- [ ] Every variable is normal
- [ ] The median equals the mean
- [ ] Large samples have no variability
Why: This is why many tests use the normal.

### What share of a normal population lies within one SD of the mean?
- [x] About 68%
- [ ] About 50%
- [ ] About 95%
- [ ] About 99.7%
Why: The 68–95–99.7 rule.

### What is special about the Poisson distribution's mean and variance?
- [x] They are equal
- [ ] The variance is always 1
- [ ] The mean is always 0
- [ ] The variance is the square of the mean
Why: Both equal λ.

### When is a Poisson model appropriate?
- [x] Counting rare, independent events in a fixed time or space
- [ ] Counting successes in exactly n trials with large p
- [ ] Measuring blood pressure
- [ ] Ranking patients
Why: e.g. falls per month on a ward.

### What does a z-score measure?
- [x] How many SDs a value is from the mean
- [ ] The probability of the value
- [ ] The value's rank
- [ ] The sample size
Why: z = (x − μ)/σ.

### How should log-normal data usually be analysed?
- [x] Take logarithms, analyse as normal, then transform back
- [ ] Ignore the skew
- [ ] Remove the large values
- [ ] Square the values
Why: The log is normal.

### What happens to the standard error when the sample size quadruples?
- [x] It halves
- [ ] It quarters
- [ ] It doubles
- [ ] It stays the same
Why: SE = σ/√n.

### Which shape is the normal distribution?
- [x] Symmetric and bell-shaped
- [ ] Right-skewed
- [ ] Flat
- [ ] U-shaped
Why: Mean = median = mode.
