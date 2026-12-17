---
title: Categorical and multi-group tests
word: chi-square test
week: 12
topic: Categorical and multi-group tests
tier: full
minutes: 9
---
## Core idea

t-tests compare two means. Clinical data often need more: comparing **proportions** (recovered or not), comparing **three or more groups**, or comparing groups when the data are skewed. Each situation has its own test, but the logic is the same as week 11: a statistic, a p-value, a decision.

## Chi-square test for categories

For counts in a table (e.g. treatment × outcome), compare the **observed** counts O with the **expected** counts E if there were no association:
$$E = \frac{\text{row total} \times \text{column total}}{\text{grand total}}, \qquad \chi^2 = \sum \frac{(O - E)^2}{E}$$
Degrees of freedom = (rows − 1)(columns − 1). For a 2×2 table (df = 1), χ² > 3.84 means p < 0.05. Expected counts should be at least 5; otherwise use **Fisher's exact test**.

## ANOVA for three or more means

Running many t-tests between pairs inflates false positives (week 11). **One-way ANOVA** tests all groups at once: H₀ says every group mean is equal.
- It compares variation **between** groups with variation **within** groups: F = MS_between / MS_within.
- A large F (small p) says at least one mean differs; **post-hoc** tests then find which.
- Assumes roughly normal data with similar spreads in each group.

## Non-parametric tests

When data are skewed, ordinal (pain scores) or have outliers, use rank-based tests that don't assume normality:
- **Mann–Whitney U** instead of the two-sample t-test.
- **Wilcoxon signed-rank** instead of the paired t-test.
- **Kruskal–Wallis** instead of one-way ANOVA.

They compare medians/ranks and are a little less powerful when data really are normal.

## Example

| | Recovered | Not | Total |
|---|---|---|---|
| Drug | 30 | 20 | 50 |
| Placebo | 20 | 30 | 50 |
| Total | 50 | 50 | 100 |

Every expected count is 50 × 50 / 100 = 25. χ² = 4 × (5²/25) = 4.0 > 3.84, so p < 0.05: recovery is associated with treatment.

## Recap

- Chi-square: observed vs expected counts; E = row × column / total; df = (r − 1)(c − 1).
- Small expected counts → Fisher's exact test.
- ANOVA: one test for 3+ means; F = between / within; post-hoc tests after.
- Non-parametric: Mann–Whitney, Wilcoxon, Kruskal–Wallis for skewed or ordinal data.

## Check yourself

### Which test compares mean blood pressure across four diets?
- [x] One-way ANOVA
- [ ] Chi-square test
- [ ] Paired t-test
Why: Three or more group means.

### What are the degrees of freedom of a 3×4 table?
- [x] 6
- [ ] 12
- [ ] 7
Why: (3 − 1)(4 − 1).

## Final test

### In a table, a cell's row total is [[r]], its column total is [[c]] and the grand total is [[n]]. What is its expected count?
Given: n = one of 100, 200, 400; r = one of 40, 50, 60, 80; c = one of 20, 30, 50, 70
- [x] [[round(r*c/n, 2)]]
- [ ] [[round(r*c, 0)]]
- [ ] [[round((r + c)/n, 3)]]
- [ ] [[round(r/n, 3)]]
Why: E = row total × column total / grand total.

### A cell has observed count [[o]] and expected count [[e]]. What does it add to χ²?
Given: e = one of 10, 20, 25, 40, 50; d = one of -8, -5, -4, 3, 6, 10; o = e + d
Require: o > 0
- [x] [[round(d^2/e, 3)]]
- [ ] [[round(d/e, 3)]]
- [ ] [[round(d^2/o, 3)]]
- [ ] [[d^2]]
Why: (O − E)²/E.

### How many degrees of freedom does an [[r]]×[[c]] table have?
Given: r = 2..5; c = 2..6
Require: r*c > 4
- [x] [[(r - 1)*(c - 1)]]
- [ ] [[r*c]]
- [ ] [[r*c - 1]]
- [ ] [[r + c - 2]]
Why: (rows − 1)(columns − 1).

### A 2×2 table gives χ² = [[x]]. Is the association significant at α = 0.05?
Given: x = one of 0.6, 1.9, 2.8, 3.2, 4.5, 6.1, 8.3, 11.2
- [x] [[if(x > 3.84, "Yes, χ² > 3.84", "No, χ² ≤ 3.84")]]
- [ ] [[if(x > 3.84, "No, χ² ≤ 3.84", "Yes, χ² > 3.84")]]
- [ ] It can't be decided without the raw data
Why: Critical value 3.84 for df = 1.

### A study compares [[k]] treatment groups with t-tests between every pair. How many t-tests is that?
Given: k = 3..8
- [x] [[k*(k - 1)/2]]
- [ ] [[k]]
- [ ] [[k*(k - 1)]]
- [ ] [[k - 1]]
Why: k(k − 1)/2 pairs, which inflates false positives; ANOVA tests them all at once.

### ANOVA gives MS between = [[b]] and MS within = [[w]]. What is F?
Given: b = one of 24, 40, 60, 90, 120; w = one of 4, 6, 8, 10, 15
- [x] [[round(b/w, 3)]]
- [ ] [[round(w/b, 3)]]
- [ ] [[b - w]]
- [ ] [[round(b*w, 0)]]
Why: F = MS_between / MS_within.

### What does a chi-square test compare?
- [x] Observed counts with the counts expected if there were no association
- [ ] Two means
- [ ] Two variances only
- [ ] Ranks of two groups
Why: χ² = Σ(O − E)²/E.

### When should Fisher's exact test replace the chi-square test?
- [x] When some expected counts are below 5
- [ ] When the table is large
- [ ] When the data are normal
- [ ] When comparing means
Why: The chi-square approximation is poor for small counts.

### Why use ANOVA rather than many t-tests?
- [x] Many t-tests inflate the chance of a false positive
- [ ] ANOVA needs fewer patients
- [ ] t-tests can't compare means
- [ ] ANOVA always gives smaller p-values
Why: One test controls the Type I error.

### What does a significant ANOVA tell you?
- [x] At least one group mean differs from the others
- [ ] All group means differ
- [ ] Which group is best
- [ ] The data are normal
Why: Post-hoc tests find which groups differ.

### Which test replaces the two-sample t-test for skewed data?
- [x] Mann–Whitney U test
- [ ] Wilcoxon signed-rank test
- [ ] Kruskal–Wallis test
- [ ] Chi-square test
Why: A rank-based comparison of two independent groups.

### Which test replaces the paired t-test for skewed data?
- [x] Wilcoxon signed-rank test
- [ ] Mann–Whitney U test
- [ ] ANOVA
- [ ] Fisher's exact test
Why: Ranks the paired differences.

### Which test replaces one-way ANOVA for ordinal pain scores in three groups?
- [x] Kruskal–Wallis test
- [ ] Paired t-test
- [ ] Chi-square test
- [ ] Mann–Whitney U test
Why: The rank-based version of ANOVA.

### What is the trade-off of non-parametric tests?
- [x] Fewer assumptions, but a little less power when data are truly normal
- [ ] More assumptions and more power
- [ ] They only work for large samples
- [ ] They can't give p-values
Why: They use ranks, not values.

### What does ANOVA assume about the groups?
- [x] Roughly normal data with similar spreads
- [ ] Equal group means
- [ ] Exactly two groups
- [ ] Categorical outcomes
Why: Equal means is the null hypothesis, not an assumption.

### What kind of data does a chi-square test use?
- [x] Counts in categories
- [ ] Continuous measurements
- [ ] Paired differences
- [ ] Ranks
Why: e.g. recovered vs not, by treatment.
