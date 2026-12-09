---
title: Descriptive statistics
word: median
week: 1
topic: Data types, mean, median, variance, quartiles, histograms and box plots
tier: full
minutes: 6
---
## Core idea

Before modelling or testing anything, you look at the data. **Descriptive statistics** summarise a dataset with a few numbers (where its centre is, how spread out it is) and a few pictures (histograms, box plots). Response times of a server, exam marks, sensor readings: the first question is always "what do they look like?"

## Types of data

- **Categorical**: **nominal** (no order: blood type, programming language) or **ordinal** (ordered: grade A/B/C, survey rating 1–5).
- **Numerical**: **discrete** (counts: number of bugs) or **continuous** (measurements: time, height).

The type decides which summaries make sense: an average blood type is meaningless.

## Centre

- **Mean** $\bar{x} = \frac{1}{n}\sum x_i$: uses every value but is pulled by outliers.
- **Median**: the middle value of the sorted data (the average of the two middle ones if $n$ is even). Robust to outliers.
- **Mode**: the most frequent value.

If the mean is well above the median, a few large values are pulling it up: the data is **right-skewed** (incomes, response times). Mean below median suggests left skew.

## Spread

- **Range**: max − min.
- **Variance**: the average squared distance from the mean. For a whole population, $\sigma^2 = \frac{1}{n}\sum (x_i - \bar{x})^2$; for a **sample**, divide by $n - 1$ instead: $s^2 = \frac{1}{n-1}\sum(x_i - \bar{x})^2$, which corrects the tendency to underestimate.
- **Standard deviation**: the square root of the variance, in the data's own units.
- **Quartiles**: $Q_1$ and $Q_3$ cut off the lowest and highest quarters; the **interquartile range** IQR $= Q_3 - Q_1$ holds the middle half.

A **box plot** draws $Q_1$, the median and $Q_3$ as a box, with whiskers to the data within $1.5 \times$ IQR of the box; points beyond the **fences** $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$ are plotted as outliers. A **histogram** shows the shape: peaks, skew and gaps.

Shifting all values by $c$ shifts the mean by $c$ but leaves the spread alone; multiplying by $k$ multiplies the mean and the standard deviation by $k$ (and the variance by $k^2$).

```python
import pandas as pd
df = pd.read_csv("times.csv")
df["ms"].describe()       # count, mean, std, min, quartiles, max
df["ms"].plot.box()
```

## Worked example

Data: 2, 4, 4, 5, 10. Mean $= 25/5 = 5$; median $= 4$; mode $= 4$; range $= 8$. Squared deviations: 9, 1, 1, 0, 25, sum 36. Population variance $36/5 = 7.2$; sample variance $36/4 = 9$, so $s = 3$.

## Recap

- Nominal, ordinal, discrete, continuous.
- Mean (sensitive), median (robust), mode; mean > median → right skew.
- Variance: divide by $n$ (population) or $n-1$ (sample); SD = $\sqrt{\text{variance}}$.
- IQR $= Q_3 - Q_1$; outliers beyond $1.5\,$IQR from the box.

## Check yourself

### Which is more robust to one huge outlier?
- [ ] The mean
- [x] The median
- [ ] The range
Why: The median depends only on the middle of the sorted data.

### Why divide by $n - 1$ for a sample variance?
- [x] To correct the tendency of the sample to underestimate the spread
- [ ] Because one value is always wrong
- [ ] To make the number larger for no reason
Why: Deviations are measured from the sample's own mean, which sits closer to the data than the true mean.

### What does a box plot's box show?
- [ ] The minimum to the maximum
- [x] From $Q_1$ to $Q_3$, with a line at the median
- [ ] The mean plus or minus one SD
Why: The box holds the middle half of the data.

## Final test

### Data: [[x3]], [[x1]], [[x5]], [[x2]], [[x4]]. What is the [[pick(t, "mean", "median", "range", "maximum")]]?
Given: t = 0..3; x1 = 1..9; d1 = 1..6; d2 = 1..6; d3 = 1..6; d4 = 2..12; x2 = x1 + d1; x3 = x2 + d2; x4 = x3 + d3; x5 = x4 + d4; m = (x1 + x2 + x3 + x4 + x5)/5
Require: m != x3
- [x] [[pick(t, m, x3, x5 - x1, x5)]]
- [ ] [[pick((t + 1) % 4, m, x3, x5 - x1, x5)]]
- [ ] [[pick((t + 2) % 4, m, x3, x5 - x1, x5)]]
- [ ] [[pick((t + 3) % 4, m, x3, x5 - x1, x5)]]
Why: Sorted: [[x1]], [[x2]], [[x3]], [[x4]], [[x5]]. Mean $= [[x1 + x2 + x3 + x4 + x5]]/5 = [[m]]$; median = [[x3]]; range $= [[x5]] - [[x1]] = [[x5 - x1]]$.

### Data: [[c - a]], [[c + a]], [[c - b]], [[c + b]]. What is its [[pick(t, "population", "sample")]] variance?
Given: t = 0..1; c = 10..50; a = 1..6; b = 1..6
Require: a != b
- [x] [[pick(t, (a^2 + b^2)/2, 2*(a^2 + b^2)/3)]]
- [ ] [[pick(t, 2*(a^2 + b^2)/3, (a^2 + b^2)/2)]]
- [ ] [[round(sqrt((a^2 + b^2)/2), 2)]]
- [ ] [[(a + b)/2]]
Why: The mean is [[c]]. Squared deviations sum to $2([[a^2]] + [[b^2]]) = [[2*(a^2 + b^2)]]$; divide by [[pick(t, "n = 4", "n - 1 = 3")]].

### A box plot has $Q_1 = [[q1]]$ and $Q_3 = [[q1 + w]]$. Where is the upper fence for outliers?
Given: q1 = 10..30; w = 4..20
- [x] [[q1 + w + 1.5*w]]
- [ ] [[q1 + w + w]]
- [ ] [[q1 + w + 3*w]]
- [ ] [[q1 + 1.5*w]]
Why: IQR $= [[w]]$; the upper fence is $Q_3 + 1.5 \times \text{IQR} = [[q1 + w]] + [[1.5*w]] = [[q1 + w + 1.5*w]]$.

### What type of data is [[pick(t, "a student's blood type", "a satisfaction rating from 1 (poor) to 5 (excellent)", "the number of bugs found in a file", "a web page's load time in milliseconds", "a phone's operating system (Android, iOS)", "a T-shirt size (S, M, L, XL)", "the number of students in a class", "a person's height")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Nominal", "Ordinal", "Discrete numerical", "Continuous numerical")]]
- [ ] [[pick((L + 1) % 4, "Nominal", "Ordinal", "Discrete numerical", "Continuous numerical")]]
- [ ] [[pick((L + 2) % 4, "Nominal", "Ordinal", "Discrete numerical", "Continuous numerical")]]
- [ ] [[pick((L + 3) % 4, "Nominal", "Ordinal", "Discrete numerical", "Continuous numerical")]]
Why: Nominal = unordered categories, ordinal = ordered categories, discrete = counts, continuous = measurements.

### A dataset has mean [[mn]] and median [[md]]. What does that suggest about its shape?
Given: mn = 40..90; md = 40..90
- [x] [[pick(if(mn > md, 0, if(mn < md, 1, 2)), "Right-skewed: a tail of large values", "Left-skewed: a tail of small values", "Roughly symmetric", "Certainly bimodal")]]
- [ ] [[pick((if(mn > md, 0, if(mn < md, 1, 2)) + 1) % 4, "Right-skewed: a tail of large values", "Left-skewed: a tail of small values", "Roughly symmetric", "Certainly bimodal")]]
- [ ] [[pick((if(mn > md, 0, if(mn < md, 1, 2)) + 2) % 4, "Right-skewed: a tail of large values", "Left-skewed: a tail of small values", "Roughly symmetric", "Certainly bimodal")]]
- [ ] [[pick((if(mn > md, 0, if(mn < md, 1, 2)) + 3) % 4, "Right-skewed: a tail of large values", "Left-skewed: a tail of small values", "Roughly symmetric", "Certainly bimodal")]]
Why: Extreme values pull the mean toward their side of the median; when the two are equal, the data may well be symmetric.

### Data has mean [[m]] and standard deviation [[s]]. Each value is multiplied by [[k]] and then [[c]] is added. What is the new [[pick(t, "mean", "standard deviation")]]?
Given: t = 0..1; m = 10..40; s = 2..9; k = 2..5; c = 3..20
- [x] [[pick(t, k*m + c, k*s)]]
- [ ] [[pick(t, k*m, k*s + c)]]
- [ ] [[pick(t, m + c, k^2*s)]]
- [ ] [[pick(t, k*(m + c), s)]]
Why: The mean follows every change: $[[k]] \times [[m]] + [[c]] = [[k*m + c]]$. Adding a constant doesn't change the spread, so the SD only scales: $[[k]] \times [[s]] = [[k*s]]$.

### Which summary fits nominal data?
- [ ] The mean
- [ ] The median
- [x] The mode
- [ ] The standard deviation
Why: Nominal categories have no order or arithmetic, only counts.

### What does the interquartile range measure?
- [ ] The whole spread from min to max
- [x] The spread of the middle half of the data
- [ ] The average value
- [ ] The number of outliers
Why: IQR $= Q_3 - Q_1$.

### Why report the median for incomes rather than the mean?
- [x] A few very high incomes pull the mean far above a typical income
- [ ] The median is always larger
- [ ] Incomes are nominal
- [ ] The mean can't be computed
Why: Income data is strongly right-skewed.

### What are the units of the standard deviation?
- [x] The same as the data
- [ ] The data's units squared
- [ ] It has no units
- [ ] Percent
Why: It is the square root of the variance, whose units are squared.

### What does a histogram show?
- [ ] Each individual value in order
- [x] How many values fall in each range of values (bin)
- [ ] Only the mean and median
- [ ] The correlation of two variables
Why: It reveals the shape: peaks, skew and gaps.

### Adding the same constant to every value changes which of these?
- [x] The mean
- [ ] The variance
- [ ] The standard deviation
- [ ] The IQR
Why: The whole dataset shifts, but its spread stays the same.

### What does `df["col"].describe()` give in pandas?
- [ ] A plot
- [x] Count, mean, standard deviation, minimum, quartiles and maximum
- [ ] Only the median
- [ ] The column's data type only
Why: It is a quick numerical summary.

### What is the median of 3, 8, 1, 6?
- [ ] 6
- [x] 4.5
- [ ] 4
- [ ] 8
Why: Sorted: 1, 3, 6, 8; the average of the two middle values is $(3 + 6)/2 = 4.5$.
