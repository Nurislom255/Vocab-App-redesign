---
title: Chi-square tests, ANOVA and A/B testing
word: A/B test
week: 12
topic: Chi-square tests, one-way ANOVA and A/B testing for software products
tier: full
minutes: 6
---
## Core idea

The t-test compares one or two means. Real questions often involve **counts in categories** ("is this die fair?", "does browser choice depend on country?") or **more than two groups** ("do these four servers differ in speed?"). Chi-square tests and ANOVA handle those, and the **A/B test** brings it all to software: show two versions to random users and test whether the difference is real.

## Chi-square goodness of fit

Do observed counts $O_i$ match the expected counts $E_i$ of a model?

$$\chi^2 = \sum_i \frac{(O_i - E_i)^2}{E_i}, \qquad df = k - 1 \text{ for } k \text{ categories}$$

Large $\chi^2$ means a poor fit; the p-value comes from the chi-square distribution with $df$ degrees of freedom. A die rolled 60 times should show each face about $E = 10$ times. Expected counts should be at least about 5 for the test to be reliable.

## Chi-square test of independence

For a **contingency table** of two categorical variables (rows × columns), $H_0$ says they are independent. Under $H_0$, the expected count of a cell is

$$E = \frac{\text{row total} \times \text{column total}}{\text{grand total}}$$

and the same $\chi^2$ sum is used with $df = (r - 1)(c - 1)$.

## One-way ANOVA

To compare the means of $k$ groups, ANOVA compares variation **between** group means with variation **within** groups:

$$F = \frac{\text{MSB}}{\text{MSW}} = \frac{\text{SSB}/(k - 1)}{\text{SSW}/(N - k)}$$

If all means are equal, $F$ is around 1; a large $F$ means the group means differ more than chance explains. ANOVA says *that* some means differ, not *which*; follow-up tests (with corrections) find out. Running many pairwise t-tests instead inflates the false-positive rate.

## A/B testing

Randomly split users: group A sees the current version, group B the new one. Compare a metric such as conversion rate with a two-proportion z-test (or a chi-square test on the 2×2 table). Good practice:

- Decide the metric, sample size and test length **in advance** (a power calculation).
- **Randomise** assignment, so the groups differ only in the version.
- Don't "peek" and stop as soon as $p < 0.05$; that inflates false positives.
- Report the effect size, e.g. absolute lift $p_B - p_A$ and relative lift $(p_B - p_A)/p_A$, with a confidence interval.

```python
from scipy import stats
stats.chisquare([8, 12, 9, 11, 13, 7])           # goodness of fit, equal expected
stats.chi2_contingency(table)                     # independence
stats.f_oneway(group1, group2, group3)            # one-way ANOVA
```

## Worked example

A: 5000 users, 200 sign-ups (4.0 %). B: 5000 users, 250 sign-ups (5.0 %). Absolute lift 1.0 percentage point; relative lift $1/4 = 25\%$. A two-proportion test gives $z \approx 2.4$, $p \approx 0.016$: B is significantly better at $\alpha = 0.05$.

## Recap

- $\chi^2 = \sum (O - E)^2/E$; GOF $df = k - 1$; independence $df = (r-1)(c-1)$.
- Expected cell = row total × column total / grand total.
- ANOVA $F = \text{MSB}/\text{MSW}$ for $k$ means.
- A/B: randomise, fix the plan in advance, no peeking, report effect sizes.

## Check yourself

### What does a large $\chi^2$ statistic suggest?
- [x] The observed counts differ a lot from the expected ones
- [ ] The model fits perfectly
- [ ] The sample is too small
Why: Each term grows with the squared difference.

### Why use ANOVA instead of many pairwise t-tests?
- [ ] ANOVA is always more accurate for two groups
- [x] Many tests inflate the chance of a false positive
- [ ] t-tests can't compare means
Why: ANOVA tests all groups at once at level $\alpha$.

### Why must A/B groups be assigned randomly?
- [ ] To make the test faster
- [x] So the groups differ only in the version shown
- [ ] To make the p-value smaller
Why: Otherwise other differences could explain the result.

## Final test

### A die is rolled 60 times, giving counts [[10 + d1]], [[10 + d2]], [[10 + d3]], [[10 + d4]], [[10 + d5]], [[10 + d6]]. What is the chi-square statistic for fairness?
Given: d1 = -3..3; d2 = -3..3; d3 = -3..3; d4 = -3..3; d5 = -3..3; d6 = -(d1 + d2 + d3 + d4 + d5); S = d1^2 + d2^2 + d3^2 + d4^2 + d5^2 + d6^2
Require: S > 0
- [x] [[S/10]]
- [ ] [[S]]
- [ ] [[round(S/60, 4)]]
- [ ] [[(abs(d1) + abs(d2) + abs(d3) + abs(d4) + abs(d5) + abs(d6))/10]]
Why: Each face expects 10: $\chi^2 = \sum (O - 10)^2/10 = [[S]]/10 = [[S/10]]$, with 5 degrees of freedom.

### How many degrees of freedom does a chi-square test of [[pick(t, "goodness of fit with " + r + " categories", "independence on a " + r + " × " + c + " table")]] have?
Given: t = 0..1; r = 3..8; c = 2..6
Require: r != c
- [x] [[pick(t, r - 1, (r - 1)*(c - 1))]]
- [ ] [[pick(t, r, r*c)]]
- [ ] [[pick(t, r - 2, r + c - 2)]]
- [ ] [[pick(t, 2*r - 1, r*c - 1)]]
Why: [[pick(t, "Goodness of fit: k − 1.", "Independence: (r − 1)(c − 1).")]]

### In a contingency table with [[N]] people in total, a row totals [[R]] and a column totals [[C]]. Under independence, what is the expected count in their cell?
Given: N = one of 200, 400, 500; i = 2..8; j = 2..8; R = N*i/10; C = N*j/20
- [x] [[R*C/N]]
- [ ] [[R*C]]
- [ ] [[(R + C)/2]]
- [ ] [[round(R/C, 3)]]
Why: $E = \dfrac{[[R]] \times [[C]]}{[[N]]} = [[R*C/N]]$.

### Version A converts [[xa]] of [[n]] users; version B converts [[xb]] of [[n]]. What is B's [[pick(t, "absolute lift (in percentage points)", "relative lift (in %)")]] over A?
Given: t = 0..1; n = one of 1000, 2000, 5000; a = 2..6; b = 1..3; xa = n*a/100; xb = n*(a + b)/100
- [x] [[pick(t, b, round(100*b/a, 2))]]
- [ ] [[pick(t, round(100*b/a, 2), b)]]
- [ ] [[pick(t, a + b, round(100*(a + b)/a, 2))]]
- [ ] [[pick(t, round(b/2, 2), round(100*b/(a + b), 2))]]
Why: Rates are [[a]] % and [[a + b]] %: absolute lift [[b]] points; relative lift $[[b]]/[[a]] \approx [[round(100*b/a, 2)]]\%$.

### One-way ANOVA with [[k]] groups and [[N]] observations in total gives SSB = [[SSB]] and SSW = [[SSW]]. What is $F$?
Given: k = 3..5; N = one of 20, 30, 40; SSB = 20..120; SSW = 100..400
- [x] [[round((SSB/(k - 1))/(SSW/(N - k)), 3)]]
- [ ] [[round(SSB/SSW, 3)]]
- [ ] [[round((SSB/k)/(SSW/N), 3)]]
- [ ] [[round((SSW/(N - k))/(SSB/(k - 1)), 3)]]
Why: MSB $= [[SSB]]/[[k - 1]]$, MSW $= [[SSW]]/[[N - k]]$, $F = \text{MSB}/\text{MSW} \approx [[round((SSB/(k - 1))/(SSW/(N - k)), 3)]]$.

### Which test fits: [[pick(t, "is a die fair, from 600 rolls?", "does preferred browser depend on country?", "do 4 server types have different mean response times?", "is the new app version's mean load time different from the old one's?", "do visitors pick the 5 menu items equally often?", "is subscription plan related to age group?", "do three teaching methods give different average scores?", "do two groups of students differ in mean exam score?")]]
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Chi-square goodness-of-fit test", "Chi-square test of independence", "One-way ANOVA", "Two-sample t-test")]]
- [ ] [[pick((L + 1) % 4, "Chi-square goodness-of-fit test", "Chi-square test of independence", "One-way ANOVA", "Two-sample t-test")]]
- [ ] [[pick((L + 2) % 4, "Chi-square goodness-of-fit test", "Chi-square test of independence", "One-way ANOVA", "Two-sample t-test")]]
- [ ] [[pick((L + 3) % 4, "Chi-square goodness-of-fit test", "Chi-square test of independence", "One-way ANOVA", "Two-sample t-test")]]
Why: Counts vs a model: goodness of fit. Two categorical variables: independence. Means of 3+ groups: ANOVA. Means of 2 groups: t-test.

### What does a contingency table show?
- [ ] One variable's mean
- [x] Counts for combinations of two categorical variables
- [ ] A regression line
- [ ] Sorted data
Why: Rows for one variable, columns for the other.

### What is "peeking" in an A/B test?
- [x] Checking repeatedly and stopping as soon as $p < 0.05$
- [ ] Looking at the code
- [ ] Randomising users
- [ ] Reporting the confidence interval
Why: Every look is another chance for a false positive.

### What does a significant ANOVA result tell you?
- [ ] Which groups differ
- [x] That at least one group mean differs from the others
- [ ] That all means are different
- [ ] That the data is normal
Why: Follow-up tests are needed to find which.

### When is the chi-square approximation unreliable?
- [ ] When expected counts are large
- [x] When expected counts are small, below about 5
- [ ] When there are many categories
- [ ] When observed counts are even
Why: The approximation needs enough data per cell.

### What is $F$ close to when all group means are equal?
- [ ] 0
- [x] About 1
- [ ] Very large
- [ ] Negative
Why: Then between-group and within-group variation estimate the same thing.

### Why decide an A/B test's sample size in advance?
- [ ] To save money only
- [x] So the test has enough power and you aren't tempted to stop early
- [ ] Because SciPy requires it
- [ ] To make $\alpha$ larger
Why: A power calculation fixes the plan.

### What should you report besides a p-value?
- [x] The effect size, with a confidence interval
- [ ] Only the p-value
- [ ] The names of the users
- [ ] The number of tests that failed
Why: Significance doesn't tell you how big or useful the effect is.

### What is SSW in ANOVA?
- [ ] The variation between group means
- [x] The variation of values around their own group's mean
- [ ] The total of all values
- [ ] The number of groups
Why: Within-group variation is the "noise".
