---
title: Descriptive statistics
word: median
week: 5
topic: Descriptive statistics
tier: full
minutes: 7
---
## Core idea

Before any test or model, look at the data. **Descriptive statistics** summarise where values sit, how spread out they are and what shape their distribution has. Choosing the wrong summary misleads: the mean length of hospital stay can be pulled far above what a typical patient experiences by a few very long stays.

## Types of variables

- **Categorical**: nominal (blood group) or ordinal (pain score 0–10, tumour grade).
- **Numerical**: discrete (number of seizures) or continuous (blood pressure, weight).

Summarise categorical data with counts and percentages; numerical data with centre and spread.

## Centre

- **Mean**: sum / n. Sensitive to outliers.
- **Median**: middle value of the sorted data (average of the two middle values when n is even). Robust.
- **Mode**: most frequent value.

In **right-skewed** data (income, hospital stay, many biomarker levels, CRP), mean > median. In symmetric data they are close.

## Spread

- **Range**: max − min.
- **Variance** $s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}$ and **standard deviation** s (same units as the data). Dividing by n − 1 corrects for using the sample mean.
- **Quartiles** Q1, Q3 and **interquartile range** IQR = Q3 − Q1: the middle 50 %; robust.
- **Coefficient of variation** CV = s / x̄: relative spread; used for assay precision (lab CV < 5–10 % is often required).

Report **mean ± SD** for roughly symmetric data and **median (IQR)** for skewed data. Don't confuse SD (spread of data) with SE (precision of the mean, week 10).

## Visualisation

- **Histogram**: shape (symmetry, skew, peaks).
- **Box plot**: median, IQR box, whiskers; outliers beyond 1.5 × IQR from the quartiles.
- **Scatter plot**: two numerical variables.
- **Bar chart**: categorical counts. Avoid "dynamite plots" (bar + error bar) for continuous data; show the points.

Log-transforming right-skewed data often makes it symmetric; report the **geometric mean**.

## Example

Hospital stays (days): 2, 3, 3, 4, 5, 6, 30. Mean = 53/7 = 7.6; median = 4; Q1 = 3, Q3 = 6, IQR = 3; the upper outlier fence is 6 + 4.5 = 10.5, so 30 is an outlier. Report median 4 (IQR 3–6).

## Recap

- Categorical vs numerical; counts vs centre and spread.
- Mean (outlier-sensitive), median (robust), mode; skew → mean > median.
- SD (n − 1), IQR, CV; mean ± SD vs median (IQR).
- Histograms, box plots (1.5 × IQR rule), scatter plots; log-transform skewed data.

## Check yourself

### Which summary of centre suits a heavily right-skewed variable?
- [ ] Mean
- [x] Median
- [ ] Range
Why: It isn't pulled by extreme values.

### What is a pain score from 0 to 10?
- [ ] Nominal
- [x] Ordinal
- [ ] Continuous
Why: Ordered categories.

## Final test

### Values: [[a]], [[b]], [[c]], [[d]], [[e]]. What are the mean and median?
Given: a = 1..5; b = 6..9; c = 10..14; d = 15..20; e = 25..90 step 5
Require: (a + b + c + d + e)/5 != c
- [x] Mean [[round((a + b + c + d + e)/5, 2)]], median [[c]]
- [ ] Mean [[c]], median [[round((a + b + c + d + e)/5, 2)]]
- [ ] Mean [[round((a + b + c + d + e)/4, 2)]], median [[c]]
Why: Sum / 5; middle of the sorted list.

### Q1 = [[q1]], Q3 = [[q3]]. Above what value is a point an outlier by the 1.5 × IQR rule?
Given: q1 = 2..20; w = 2..15; q3 = q1 + w
- [x] [[q3 + 1.5*w]]
- [ ] [[q3 + w]]
- [ ] [[1.5*q3]]
- [ ] [[q1 + 1.5*w]]
Why: IQR = [[w]]; fence = Q3 + 1.5 × IQR.

### An assay gives mean [[m]] with SD [[s]]. What is the coefficient of variation?
Given: m = one of 20, 50, 80, 120, 250; s = one of 1, 2, 3, 5, 8
- [x] [[round(100*s/m, 2)]] %
- [ ] [[round(100*m/s, 1)]] %
- [ ] [[round(100*s^2/m, 2)]] %
- [ ] [[s]] %
Why: CV = SD / mean.

### Values [[a]], [[b]], [[c]] (n = 3). What is the sample variance?
Given: m = 5..20; d = 2..6; a = m - d; b = m; c = m + d
- [x] [[d^2]]
- [ ] [[round(2*d^2/3, 3)]]
- [ ] [[d]]
- [ ] [[2*d^2]]
Why: Squared deviations sum to 2·[[d]]², divided by n − 1 = 2.

### Eight values sorted: [[a]], [[b]], [[c]], [[d]], [[e]], [[f]], [[g]], [[h]]. What is the median?
Given: a = 1..3; b = 4..6; c = 7..9; d = 10..14; e = 15..19; f = 20..25; g = 26..30; h = 31..60
Require: (a + b + c + d + e + f + g + h)/8 != (d + e)/2
- [x] [[(d + e)/2]]
- [ ] [[d]]
- [ ] [[e]]
- [ ] [[round((a + b + c + d + e + f + g + h)/8, 2)]]
Why: The average of the 4th and 5th values.

### What does the standard deviation measure?
- [x] How spread out the data are around the mean
- [ ] The middle value
- [ ] The precision of the mean
- [ ] The most common value
Why: Same units as the data.

### Why divide by n − 1 in the sample variance?
- [x] To correct for estimating the mean from the same sample
- [ ] Because one value is always wrong
- [ ] To make it larger for fun
- [ ] It's a typing convention
Why: Gives an unbiased estimate.

### What is the interquartile range?
- [x] Q3 − Q1, the spread of the middle 50 % of the data
- [ ] Max − min
- [ ] The median
- [ ] Twice the SD
Why: Robust to outliers.

### In right-skewed data, how do mean and median compare?
- [x] Mean > median
- [ ] Mean < median
- [ ] They are always equal
- [ ] The median is undefined
Why: The long right tail pulls the mean up.

### How should you report a skewed variable?
- [x] Median (IQR)
- [ ] Mean ± SD
- [ ] Mode only
- [ ] Range only
Why: Robust summaries.

### What does a box plot show?
- [x] Median, quartiles, whiskers and outliers
- [ ] Every data point
- [ ] Only the mean
- [ ] Correlations
Why: A compact five-number summary.

### Which variable is nominal?
- [x] Blood group
- [ ] Tumour grade
- [ ] Body temperature
- [ ] Number of children
Why: Categories without order.

### What does log-transforming right-skewed data often achieve?
- [x] A more symmetric distribution
- [ ] Removing all outliers
- [ ] Making values negative
- [ ] Doubling the mean
Why: Report the geometric mean.

### Why avoid bar charts with error bars for continuous data?
- [x] They hide the distribution; showing points or box plots is clearer
- [ ] They are too colourful
- [ ] They can't show means
- [ ] They are illegal in journals
Why: Very different data can give the same bar.

### What is the mode?
- [x] The most frequent value
- [ ] The middle value
- [ ] The average
- [ ] The largest value
Why: Useful for categorical data.
