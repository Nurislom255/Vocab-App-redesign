---
title: Hypothesis testing
word: p-value
week: 11
topic: Null and alternative hypotheses, p-values, type I and II errors and t-tests
tier: hard
minutes: 8
---
## Core idea

Did the new caching layer really make pages faster, or did we just get a lucky week? A **hypothesis test** answers such questions by asking: *if nothing had changed, how surprising would data like ours be?* If the answer is "very surprising", we conclude something did change. The logic is like a trial: the default is innocence, and we convict only on strong evidence.

## Hypotheses

- The **null hypothesis** $H_0$ is the default, "no effect": $\mu = \mu_0$ (mean load time is still 2.5 s).
- The **alternative** $H_1$ is what we're looking for: $\mu \ne \mu_0$ (**two-sided**) or $\mu < \mu_0$ (**one-sided**), decided *before* seeing the data.

## Test statistic and p-value

Measure how far the estimate is from $H_0$ in standard errors. For a mean with known $\sigma$:

$$z = \frac{\bar{x} - \mu_0}{\sigma/\sqrt{n}}$$

The **p-value** is the probability, assuming $H_0$ is true, of a test statistic at least as extreme as the observed one. With the standard normal CDF $\Phi$: one-sided $p = 1 - \Phi(|z|)$; two-sided $p = 2(1 - \Phi(|z|))$.

Choose a **significance level** $\alpha$ in advance (often 0.05). If $p < \alpha$, **reject $H_0$**; otherwise **fail to reject** it. For a two-sided test at $\alpha = 0.05$, that's the same as $|z| > 1.96$. Failing to reject is not proof that $H_0$ is true; there may just be too little data.

## t-tests

With $\sigma$ unknown, use $s$ and the t-distribution with $n - 1$ degrees of freedom:

$$t = \frac{\bar{x} - \mu_0}{s/\sqrt{n}}$$

A **two-sample t-test** compares the means of two groups (old vs new version); a **paired t-test** compares before/after measurements on the same items, by testing whether the mean difference is 0.

```python
from scipy import stats
stats.ttest_1samp(times, 2.5)        # one sample vs 2.5
stats.ttest_ind(old, new)            # two independent groups
```

## Errors and power

| | $H_0$ true | $H_0$ false |
|---|---|---|
| Reject $H_0$ | **Type I error** (false positive), probability $\alpha$ | correct |
| Fail to reject | correct | **Type II error** (false negative), probability $\beta$ |

The **power** $1 - \beta$ is the probability of detecting a real effect; it grows with sample size and effect size. Lowering $\alpha$ makes false positives rarer but false negatives more common.

## Multiple testing

Run $m$ independent tests of true nulls at $\alpha = 0.05$ and you expect $m\alpha$ false positives; with 20 tests, at least one is "significant" with probability $1 - 0.95^{20} \approx 64\%$. The **Bonferroni correction** tests each at $\alpha/m$. And a tiny p-value doesn't mean a large or important effect: with huge samples, trivial differences become "significant".

## Worked example

$H_0: \mu = 2.5$ s, $\sigma = 0.6$ s, $n = 36$, $\bar{x} = 2.3$ s. SE $= 0.1$, $z = -2$, two-sided $p = 2(1 - 0.9772) = 0.046 < 0.05$: reject $H_0$; the new version is faster.

## Recap

- $H_0$ = no effect; $H_1$ one- or two-sided, chosen in advance.
- $z$ or $t$ = (estimate − null)/SE; p-value = P(this extreme | $H_0$).
- Reject if $p < \alpha$; failing to reject ≠ proving $H_0$.
- Type I ($\alpha$), Type II ($\beta$), power $1-\beta$; beware multiple tests.

## Check yourself

### What is a p-value?
- [ ] The probability that $H_0$ is true
- [x] The probability, if $H_0$ were true, of data at least as extreme as observed
- [ ] The probability of a Type II error
Why: It's computed assuming $H_0$.

### What is a Type I error?
- [x] Rejecting $H_0$ when it is true
- [ ] Failing to reject $H_0$ when it is false
- [ ] Using the wrong test
Why: A false positive; its probability is $\alpha$.

### Does $p = 0.3$ prove $H_0$?
- [ ] Yes
- [x] No; it only means the data isn't strong evidence against $H_0$
- [ ] Only for large samples
Why: Absence of evidence is not evidence of absence.

## Final test

### $H_0: \mu = [[m0]]$, $\sigma = [[s]]$, $n = [[k^2]]$, and $\bar{x} = [[xb]]$. What is [[pick(t, "the z statistic", "the decision of a two-sided test at α = 0.05")]]?
Given: t = 0..1; k = 4..10; s = one of 10, 20, 30; m0 = 50..150; z = one of -2.5, -2, -1.5, -1, 1, 1.5, 2.5, 3; xb = m0 + z*s/k; L = if(abs(z) > 1.96, 0, 1)
- [x] [[pick(t, "" + z, pick(L, "Reject H₀", "Fail to reject H₀"))]]
- [ ] [[pick(t, "" + round(z/k, 3), pick(1 - L, "Reject H₀", "Fail to reject H₀"))]]
- [ ] [[pick(t, "" + round(z*k, 3), pick(L, "Accept H₁ as certainly true", "Accept H₀ as proven"))]]
- [ ] [[pick(t, "" + (-z), pick(1 - L, "Accept H₁ as certainly true", "Accept H₀ as proven"))]]
Why: SE $= [[s]]/[[k]]$, so $z = ([[xb]] - [[m0]])/[[round(s/k, 3)]] = [[z]]$. Since $|z|$ is [[pick(L, "above", "below")]] 1.96, we [[pick(L, "reject", "fail to reject")]] $H_0$.

### A z-test gives $z = [[z]]$, and $\Phi([[abs(z)]]) = [[P]]$. What is the [[pick(t, "one-sided", "two-sided")]] p-value?
Given: t = 0..1; q = 0..3; sg = one of -1, 1; z = sg*pick(q, 1, 1.5, 2, 2.5); P = pick(q, 0.8413, 0.9332, 0.9772, 0.9938)
- [x] [[round(pick(t, 1 - P, 2*(1 - P)), 4)]]
- [ ] [[round(pick(t, 2*(1 - P), 1 - P), 4)]]
- [ ] [[P]]
- [ ] [[round(2*P - 1, 4)]]
Why: The tail beyond $|z|$ has probability $1 - [[P]] = [[round(1 - P, 4)]]$; a two-sided test counts both tails.

### $H_0$: [[pick(t, "the email is legitimate", "the patient is healthy", "the new code has no bug", "the coin is fair")]]. Which outcome is this: [[pick(u, pick(t, "a legitimate email goes to the spam folder", "a healthy patient is told they are ill", "a test fails on correct code", "a fair coin is declared biased"), pick(t, "a spam email reaches the inbox", "an ill patient is told they are healthy", "a real bug passes the tests", "a biased coin is declared fair"))]]?
Given: t = 0..3; u = 0..1
- [x] [[pick(u, "Type I error (false positive)", "Type II error (false negative)")]]
- [ ] [[pick(1 - u, "Type I error (false positive)", "Type II error (false negative)")]]
- [ ] A correct decision
- [ ] The power of the test
Why: Rejecting a true $H_0$ is Type I; failing to reject a false $H_0$ is Type II.

### $H_0: \mu = [[m0]]$. A sample of [[k^2]] values has $\bar{x} = [[xb]]$ and $s = [[s]]$. What is the t statistic, and its degrees of freedom?
Given: k = 3..7; s = 2..12; m0 = 10..90; t0 = one of -3, -2.5, -1.5, 1.2, 2, 2.8; xb = m0 + t0*s/k
- [x] t = [[t0]], df = [[k^2 - 1]]
- [ ] t = [[t0]], df = [[k^2]]
- [ ] t = [[round(t0/k, 3)]], df = [[k^2 - 1]]
- [ ] t = [[round(t0*k, 3)]], df = [[k^2 - 1]]
Why: $t = ([[xb]] - [[m0]])/([[s]]/[[k]]) = [[t0]]$ with $n - 1 = [[k^2 - 1]]$ degrees of freedom.

### [[m]] independent tests are run at α = [[a]], and every null hypothesis is true. What is [[pick(t, "the expected number of false positives", "the Bonferroni-corrected level for each test")]]?
Given: t = 0..1; m = one of 10, 20, 50, 100; a = one of 0.05, 0.01
- [x] [[pick(t, m*a, a/m)]]
- [ ] [[pick(t, a/m, m*a)]]
- [ ] [[a]]
- [ ] [[round(1 - (1 - a)^m, 4)]]
Why: Each test has probability [[a]] of a false positive, so [[m*a]] are expected; Bonferroni uses $[[a]]/[[m]] = [[a/m]]$. The last option is the chance of at least one.

### A test gives $p = [[p]]$. With significance level α = [[a]], what do you conclude?
Given: p = one of 0.001, 0.008, 0.03, 0.04, 0.07, 0.2; a = one of 0.01, 0.05, 0.1; L = if(p < a, 0, 1)
- [x] [[pick(L, "Reject H₀", "Fail to reject H₀")]]
- [ ] [[pick(1 - L, "Reject H₀", "Fail to reject H₀")]]
- [ ] [[pick(L, "H₀ is proven false with certainty", "H₀ is proven true")]]
- [ ] The test must be repeated until p < α
Why: Reject exactly when $p < \alpha$: [[p]] is [[pick(L, "below", "not below")]] [[a]].

### What is the power of a test?
- [ ] $\alpha$
- [x] The probability of rejecting $H_0$ when it is false, $1 - \beta$
- [ ] The p-value
- [ ] The sample size
Why: It's the chance of detecting a real effect.

### How can you increase a test's power?
- [x] Collect more data
- [ ] Use a smaller sample
- [ ] Choose $H_1$ after seeing the data
- [ ] Round the p-value down
Why: Larger samples shrink the SE, making real effects easier to see.

### When should a one-sided alternative be chosen?
- [ ] After seeing which way the data points
- [x] Before collecting data, when only one direction matters
- [ ] Whenever the p-value is too large
- [ ] Never
Why: Choosing it after the fact doubles the real false-positive rate.

### What does a paired t-test compare?
- [ ] Two unrelated groups
- [x] Before/after measurements on the same items, via their differences
- [ ] Two proportions
- [ ] Variances
Why: Pairing removes item-to-item variation.

### What does "statistically significant" not guarantee?
- [ ] That $p < \alpha$
- [x] That the effect is large or practically important
- [ ] That a test was run
- [ ] That $H_0$ was rejected
Why: With huge samples, tiny effects become significant.

### What is the trade-off when lowering $\alpha$ from 0.05 to 0.01?
- [x] Fewer false positives, but more false negatives
- [ ] More false positives and more power
- [ ] No change in errors
- [ ] It makes the sample larger
Why: A stricter threshold makes rejecting harder.

### What is the null hypothesis usually?
- [ ] The effect we hope to find
- [x] The "no effect" or "no difference" default
- [ ] The sample mean
- [ ] The p-value
Why: We look for evidence against it.

### At α = 0.05, a two-sided z-test rejects $H_0$ when…
- [ ] $|z| > 1.645$
- [x] $|z| > 1.96$
- [ ] $|z| > 0.05$
- [ ] $z < 0$
Why: 2.5 % lies in each tail beyond ±1.96.
