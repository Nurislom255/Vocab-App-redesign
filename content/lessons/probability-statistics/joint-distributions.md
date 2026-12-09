---
title: Joint distributions, covariance and correlation
word: correlation
week: 7
topic: Joint and marginal distributions, covariance, correlation and independence
tier: full
minutes: 6
---
## Core idea

Real data has several variables at once: a request's size and its latency, study hours and exam score, CPU load and temperature. A **joint distribution** describes how two random variables behave *together*, and **covariance** and **correlation** summarise whether they tend to rise and fall together.

## Joint and marginal distributions

For discrete $X$ and $Y$, the **joint PMF** $p(x, y) = P(X = x, Y = y)$ is a table whose entries add up to 1:

| | $Y = 0$ | $Y = 1$ |
|---|---|---|
| $X = 0$ | 0.30 | 0.20 |
| $X = 1$ | 0.10 | 0.40 |

The **marginal** distribution of $X$ comes from summing across each row: $P(X = 1) = 0.10 + 0.40 = 0.50$. Summing columns gives $Y$'s: $P(Y = 1) = 0.60$. **Conditional** distributions divide by a marginal: $P(X = 1 \mid Y = 1) = 0.40/0.60 \approx 0.67$.

$X$ and $Y$ are **independent** if $p(x, y) = P(X = x)\,P(Y = y)$ for every cell. Here $P(X=1, Y=1) = 0.40 \ne 0.5 \times 0.6 = 0.30$, so they are dependent.

## Covariance

$$\text{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - E[X]\,E[Y]$$

Positive covariance: large $X$ tends to go with large $Y$; negative: large with small. In the table, $E[XY] = P(X=1, Y=1) = 0.40$ (only that cell has $xy \ne 0$), so $\text{Cov} = 0.40 - 0.5 \times 0.6 = 0.10$. Covariance also fixes the variance of sums:

$$\text{Var}(X \pm Y) = \text{Var}(X) + \text{Var}(Y) \pm 2\,\text{Cov}(X, Y)$$

## Correlation

Covariance depends on units (metres vs centimetres), so we normalise:

$$\rho = \frac{\text{Cov}(X, Y)}{\sigma_X\,\sigma_Y}, \qquad -1 \le \rho \le 1$$

$\rho = 1$ or $-1$ means a perfect straight-line relationship; $\rho$ near 0 means no *linear* relationship. Independent variables have $\rho = 0$, but $\rho = 0$ does **not** imply independence: if $X$ is uniform on $[-1, 1]$ and $Y = X^2$, $\rho = 0$ although $Y$ is completely determined by $X$. And correlation is not causation: ice-cream sales and drownings are correlated because both rise in summer.

```python
import numpy as np
np.corrcoef(hours, score)[0, 1]    # sample correlation
```

## Worked example

$\text{Var}(X) = 4$, $\text{Var}(Y) = 9$, $\text{Cov}(X, Y) = 3$. Then $\rho = 3/(2 \times 3) = 0.5$, $\text{Var}(X + Y) = 4 + 9 + 6 = 19$ and $\text{Var}(X - Y) = 4 + 9 - 6 = 7$.

## Recap

- Joint PMF table; marginals by summing rows or columns.
- Independent: every cell = product of marginals.
- $\text{Cov} = E[XY] - E[X]E[Y]$; $\text{Var}(X\pm Y) = \text{Var}X + \text{Var}Y \pm 2\text{Cov}$.
- $\rho = \text{Cov}/(\sigma_X\sigma_Y) \in [-1, 1]$; $\rho = 0 \not\Rightarrow$ independent.

## Check yourself

### How do you get the marginal distribution of $X$ from a joint table?
- [x] Sum each row (over all values of $Y$)
- [ ] Take the diagonal
- [ ] Multiply the rows
Why: $P(X = x) = \sum_y p(x, y)$.

### What does $\rho = -0.9$ mean?
- [ ] No relationship
- [x] A strong negative linear relationship
- [ ] $X$ causes $Y$ to fall
Why: Correlation says nothing about cause.

### If $\rho = 0$, are $X$ and $Y$ independent?
- [ ] Always
- [x] Not necessarily; there may be a non-linear relationship
- [ ] Never
Why: $Y = X^2$ with symmetric $X$ is the classic example.

## Final test

### Joint PMF: $p(0,0) = [[a/100]]$, $p(0,1) = [[b/100]]$, $p(1,0) = [[c/100]]$, $p(1,1) = [[d/100]]$. What is [[pick(t, "P(X = 1)", "P(Y = 1)", "P(X = 1 | Y = 1)")]]?
Given: t = 0..2; i = 1..6; j = 1..6; k = 1..6; a = 5*i; b = 5*j; c = 5*k; d = 100 - a - b - c
- [x] [[pick(t, (c + d)/100, (b + d)/100, round(d/(b + d), 3))]]
- [ ] [[pick(t, (b + d)/100, (c + d)/100, round(d/(c + d), 3))]]
- [ ] [[d/100]]
- [ ] [[pick(t, (a + b)/100, (a + c)/100, round((b + d)/100, 3))]]
Why: Marginals sum a row or column: $P(X = 1) = [[(c + d)/100]]$, $P(Y = 1) = [[(b + d)/100]]$. Conditional: $[[d/100]] / [[(b + d)/100]]$.

### Joint PMF of two 0/1 variables: $p(0,0) = [[a/100]]$, $p(0,1) = [[b/100]]$, $p(1,0) = [[c/100]]$, $p(1,1) = [[d/100]]$. What is $\text{Cov}(X, Y)$?
Given: i = 1..6; j = 1..6; k = 1..6; a = 5*i; b = 5*j; c = 5*k; d = 100 - a - b - c
Require: d*100 != (c + d)*(b + d)
- [x] [[round(d/100 - (c + d)*(b + d)/10000, 4)]]
- [ ] [[d/100]]
- [ ] [[round((c + d)*(b + d)/10000, 4)]]
- [ ] [[round((c + d)*(b + d)/10000 - d/100, 4)]]
Why: $E[XY] = p(1,1) = [[d/100]]$, $E[X] = [[(c + d)/100]]$, $E[Y] = [[(b + d)/100]]$: $\text{Cov} = [[d/100]] - [[(c + d)/100]] \times [[(b + d)/100]]$.

### $\text{Var}(X) = [[vx]]$, $\text{Var}(Y) = [[vy]]$ and $\text{Cov}(X, Y) = [[cv]]$. What is $\text{Var}(X [[pick(t, "+", "−")]] Y)$?
Given: t = 0..1; vx = 2..12; vy = 2..12; cv = -3..3
Require: cv != 0
- [x] [[pick(t, vx + vy + 2*cv, vx + vy - 2*cv)]]
- [ ] [[pick(t, vx + vy - 2*cv, vx + vy + 2*cv)]]
- [ ] [[vx + vy]]
- [ ] [[pick(t, vx + vy + cv, vx - vy)]]
Why: $\text{Var}(X \pm Y) = [[vx]] + [[vy]] \pm 2([[cv]])$. Variances add only when the covariance is 0.

### $\text{Cov}(X, Y) = [[cv]]$, $\sigma_X = [[sx]]$ and $\sigma_Y = [[sy]]$. What is the correlation $\rho$?
Given: r = one of -0.8, -0.5, -0.25, 0.25, 0.5, 0.75; sx = 2..6; sy = 2..6; cv = r*sx*sy
- [x] [[r]]
- [ ] [[cv]]
- [ ] [[round(cv/(sx + sy), 3)]]
- [ ] [[-r]]
Why: $\rho = \dfrac{[[cv]]}{[[sx]] \times [[sy]]} = [[r]]$.

### Two variables have correlation [[pick(t, "0.92", "−0.88", "0.03", "0.41", "−0.95", "−0.02", "0.97", "0.38")]]. Which description fits?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 1, 2, 0, 3)
- [x] [[pick(L, "Strong positive linear relationship", "Strong negative linear relationship", "Almost no linear relationship", "Weak to moderate positive linear relationship")]]
- [ ] [[pick((L + 1) % 4, "Strong positive linear relationship", "Strong negative linear relationship", "Almost no linear relationship", "Weak to moderate positive linear relationship")]]
- [ ] [[pick((L + 2) % 4, "Strong positive linear relationship", "Strong negative linear relationship", "Almost no linear relationship", "Weak to moderate positive linear relationship")]]
- [ ] [[pick((L + 3) % 4, "Strong positive linear relationship", "Strong negative linear relationship", "Almost no linear relationship", "Weak to moderate positive linear relationship")]]
Why: The sign gives the direction; the size (closer to 1) gives the strength of the straight-line relationship.

### $P(X = 1) = [[px/10]]$ and $P(Y = 1) = [[py/10]]$ for two 0/1 variables. If they are independent, what is $P(X = 1, Y = 1)$?
Given: px = 1..9; py = 1..9
Require: px != py
- [x] [[px*py/100]]
- [ ] [[(px + py)/10]]
- [ ] [[min(px, py)/10]]
- [ ] [[(px + py)/20]]
Why: Independence means the joint probability is the product of the marginals: $[[px/10]] \times [[py/10]] = [[px*py/100]]$.

### Why is correlation preferred to covariance for comparing relationships?
- [ ] It is easier to compute
- [x] It has no units and always lies between −1 and 1
- [ ] Covariance is always zero
- [ ] Correlation measures causation
Why: Covariance changes if you change units.

### What does $\text{Cov}(X, X)$ equal?
- [x] $\text{Var}(X)$
- [ ] 0
- [ ] 1
- [ ] $E[X]^2$
Why: $E[X \cdot X] - E[X]^2$.

### Ice-cream sales and drownings are positively correlated. What is the best explanation?
- [ ] Ice cream causes drowning
- [x] A third factor, hot weather, raises both
- [ ] Drowning causes ice-cream sales
- [ ] The data must be wrong
Why: Correlation is not causation; look for confounders.

### What is a marginal distribution?
- [ ] The tails of a distribution
- [x] The distribution of one variable alone, obtained from the joint distribution
- [ ] A distribution with small probabilities
- [ ] The conditional distribution
Why: It is written in the "margins" of the table.

### If $X$ and $Y$ are independent, what is $\text{Cov}(X, Y)$?
- [x] 0
- [ ] 1
- [ ] $\text{Var}(X)\text{Var}(Y)$
- [ ] It can be anything
Why: $E[XY] = E[X]E[Y]$ for independent variables.

### What does $\rho = 1$ mean?
- [ ] $X = Y$ exactly
- [x] The points lie exactly on a rising straight line
- [ ] $X$ and $Y$ are independent
- [ ] The variances are equal
Why: $Y = aX + b$ with $a > 0$.

### What must the entries of a joint PMF table add up to?
- [ ] The number of cells
- [x] 1
- [ ] 0
- [ ] 2, one for each variable
Why: Some pair of values must occur.

### Which NumPy call gives the sample correlation of `x` and `y`?
- [ ] `np.cov(x)`
- [x] `np.corrcoef(x, y)[0, 1]`
- [ ] `np.mean(x * y)`
- [ ] `np.var(x + y)`
Why: `corrcoef` returns the 2 × 2 correlation matrix.
