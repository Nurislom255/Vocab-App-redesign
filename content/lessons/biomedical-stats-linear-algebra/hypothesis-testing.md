---
title: Hypothesis testing
word: p-value
week: 11
topic: Hypothesis testing
tier: full
minutes: 9
---
## Core idea

A hypothesis test asks whether a difference in the data is bigger than chance alone would usually produce. We assume **no effect** (the **null hypothesis**, H₀), measure how far the data are from it, and compute a **p-value**: the probability of a result at least this extreme if H₀ were true. A small p-value is evidence against H₀.

## The steps

1. State H₀ (e.g. the drug does not change blood pressure) and the alternative H₁.
2. Choose the significance level α, usually 0.05.
3. Compute a **test statistic**: (estimate − null value) / SE.
4. Find the p-value. If p < α, reject H₀ ("statistically significant").

Two kinds of error:
- **Type I**: rejecting a true H₀ (false positive). Its probability is α.
- **Type II**: missing a real effect (false negative), probability β. **Power** = 1 − β, usually planned at 80%.

## t-tests

- **One-sample**: compare a mean to a fixed value. $t = (\bar{x} - \mu_0)/(s/\sqrt{n})$.
- **Two-sample (independent)**: compare two separate groups, e.g. drug vs placebo.
- **Paired**: the same patients measured twice (before and after). Work with the differences d and do a one-sample test on them: $t = \bar{d}/(s_d/\sqrt{n})$. Pairing removes patient-to-patient variation, so it is more powerful.

With large samples, |t| > 1.96 means p < 0.05 (two-sided).

## Multiple testing

Test 20 true null hypotheses at α = 0.05 and you expect one false positive. Testing many outcomes or genes needs a correction. The **Bonferroni** correction uses α/m for m tests.

## Example

A diet is tried on 25 patients. Cholesterol falls by a mean of 8 mg/dL, SD of the differences 15. t = 8/(15/√25) = 2.67 > 1.96, so p < 0.05: the fall is statistically significant. Whether 8 mg/dL matters for patients is a separate, clinical question.

## Recap

- p-value: probability of data this extreme if H₀ is true; p < α → reject H₀.
- Type I error = α; power = 1 − Type II error.
- One-sample, two-sample and paired t-tests; pairing removes between-patient variation.
- Many tests → expect false positives; Bonferroni uses α/m.
- Statistical significance is not clinical importance.

## Check yourself

### What does p = 0.03 mean?
- [x] If there were no effect, data this extreme would occur 3% of the time
- [ ] There is a 3% chance the null hypothesis is true
- [ ] The effect is 3% large
Why: The p-value assumes H₀ is true.

### Blood pressure is measured in the same patients before and after a drug. Which test?
- [x] Paired t-test
- [ ] Two-sample t-test
- [ ] No test is possible
Why: The measurements come in pairs.

## Final test

### A sample of [[n]] patients has mean [[m]] and SD [[s]]. What is the one-sample t statistic against μ₀ = [[mu]]?
Given: n = one of 16, 25, 36, 64, 100; s = one of 4, 8, 10, 12; mu = one of 70, 100, 120; d = one of -4, -3, -2, 2, 3, 5, 6; m = mu + d
- [x] [[round((m - mu)/(s/sqrt(n)), 3)]]
- [ ] [[round((m - mu)/s, 3)]]
- [ ] [[round((m - mu)/(s/n), 3)]]
- [ ] [[round((m - mu)*sqrt(n), 3)]]
Why: t = ([[m]] − [[mu]]) / ([[s]]/√[[n]]).

### In a paired study of [[n]] patients, the mean difference is [[d]] and the SD of the differences is [[s]]. What is t?
Given: n = one of 9, 16, 25, 36, 49; d = one of 2, 3, 4, 5, 8; s = one of 3, 5, 6, 10, 12
- [x] [[round(d/(s/sqrt(n)), 3)]]
- [ ] [[round(d/s, 3)]]
- [ ] [[round(d/(s/n), 3)]]
- [ ] [[round(d*s/sqrt(n), 3)]]
Why: A one-sample t-test on the differences.

### A large study gives a test statistic of [[t]]. Is the result significant at α = 0.05 (two-sided)?
Given: t = one of -3.1, -2.5, -2.1, -1.5, -0.8, 0.9, 1.4, 1.8, 2.2, 2.6, 3.4
- [x] [[if(abs(t) > 1.96, "Yes, |t| > 1.96", "No, |t| ≤ 1.96")]]
- [ ] [[if(abs(t) > 1.96, "No, |t| ≤ 1.96", "Yes, |t| > 1.96")]]
- [ ] Only if t is positive
Why: Two-sided: compare |t| with 1.96.

### A study tests [[m]] independent outcomes, all with no real effect, at α = [[a]]. How many false positives are expected?
Given: m = one of 10, 20, 40, 60, 100; a = one of 0.01, 0.05, 0.1
- [x] [[round(m*a, 2)]]
- [ ] 0
- [ ] [[m]]
- [ ] [[round(a/m, 5)]]
Why: Each test has probability α of a false positive.

### With [[m]] tests and overall α = 0.05, what threshold does the Bonferroni correction use?
Given: m = one of 2, 4, 5, 10, 20, 25, 50
- [x] [[round(0.05/m, 5)]]
- [ ] [[round(0.05*m, 3)]]
- [ ] 0.05
- [ ] [[round(1 - 0.05/m, 4)]]
Why: α/m per test.

### A study has power [[pw]]. What is the probability of a Type II error?
Given: pw = one of 0.7, 0.8, 0.85, 0.9, 0.95
- [x] [[round(1 - pw, 2)]]
- [ ] [[pw]]
- [ ] 0.05
- [ ] [[round(pw/2, 3)]]
Why: Power = 1 − β.

### What is the null hypothesis?
- [x] The assumption of no effect or no difference
- [ ] The hypothesis the researcher wants to prove
- [ ] A hypothesis with zero data
- [ ] The final conclusion
Why: The test measures evidence against it.

### What is a Type I error?
- [x] Rejecting a true null hypothesis (false positive)
- [ ] Missing a real effect
- [ ] A calculation mistake
- [ ] Choosing the wrong test
Why: Its probability is α.

### What is statistical power?
- [x] The probability of detecting a real effect
- [ ] The size of the effect
- [ ] The p-value
- [ ] The sample mean
Why: Power = 1 − β, often planned at 80%.

### Why is a paired test more powerful than a two-sample test on the same patients?
- [x] It removes patient-to-patient variation
- [ ] It uses more patients
- [ ] It always gives p < 0.05
- [ ] It ignores the SD
Why: Each patient is their own control.

### When is a two-sample (independent) t-test used?
- [x] To compare the means of two separate groups
- [ ] To compare before and after in the same patients
- [ ] To compare a mean with a fixed value
- [ ] To compare proportions in a 2×2 table
Why: e.g. drug group vs placebo group.

### What does "statistically significant" not tell you?
- [x] Whether the effect is large enough to matter clinically
- [ ] That the data are unlikely under H₀
- [ ] That p < α
- [ ] That H₀ was rejected
Why: A tiny effect can be significant in a huge study.

### Why does testing many outcomes cause problems?
- [x] Some will be significant by chance alone
- [ ] The p-values get larger
- [ ] Power drops to zero
- [ ] The data change
Why: Each test has an α chance of a false positive.

### What is the usual significance level α?
- [x] 0.05
- [ ] 0.5
- [ ] 0.95
- [ ] 0.001 always
Why: A 5% Type I error rate by convention.

### What is a test statistic?
- [x] A measure of how far the estimate is from the null value, in standard errors
- [ ] The p-value
- [ ] The sample size
- [ ] The raw data
Why: (estimate − null value) / SE.
