---
title: Linear regression
word: regression
week: 13
topic: Least squares, correlation vs causation, residuals and multiple regression
tier: hard
minutes: 8
---
## Core idea

**Linear regression** fits a straight line through data to describe how one variable changes with another, and to predict it: response time from request size, price from floor area, exam score from study hours. It is the simplest predictive model, the first one to try, and the building block of much of machine learning.

## The model and least squares

Simple linear regression models

$$y = \beta_0 + \beta_1 x + \varepsilon$$

with intercept $\beta_0$, slope $\beta_1$ and random error $\varepsilon$. Given data $(x_i, y_i)$, **least squares** chooses the line $\hat{y} = a + bx$ that minimises the sum of squared **residuals** $e_i = y_i - \hat{y}_i$. The solution:

$$b = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2} = r\,\frac{s_y}{s_x}, \qquad a = \bar{y} - b\,\bar{x}$$

So the line always passes through $(\bar{x}, \bar{y})$, and its slope has the sign of the correlation $r$. The slope means: **each one-unit increase in $x$ changes the predicted $y$ by $b$**.

## Goodness of fit: $R^2$

$$R^2 = 1 - \frac{\sum e_i^2}{\sum (y_i - \bar{y})^2}$$

is the fraction of the variation in $y$ explained by the line. For simple regression, $R^2 = r^2$: a correlation of 0.8 explains 64 % of the variance.

## Residuals

Always plot the residuals against $\hat{y}$ or $x$. They should look like random scatter around 0 with constant spread. A curve means the relationship isn't linear (try transforming, e.g. $\log y$); a funnel means the spread changes with $x$. Outliers and high-leverage points (extreme $x$) can drag the line, so check them. **Extrapolating** far beyond the observed $x$ range is risky: the line may not hold there.

## Correlation is not causation

A strong fit shows association, not cause. Cities with more police have more crime; hospital visits correlate with deaths. A **confounder** (city size, illness) can drive both. Only a randomised experiment, like an A/B test, supports causal claims directly.

## Multiple regression

With several predictors,

$$\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + \dots + b_k x_k$$

Each $b_j$ is the change in predicted $y$ per unit of $x_j$ **holding the other predictors fixed**. Fitted by least squares in matrix form ($\hat\beta = (X^TX)^{-1}X^Ty$, from Linear Algebra). Adding predictors never lowers $R^2$, so compare models with adjusted $R^2$ or on held-out data to avoid **overfitting**.

```python
import numpy as np
b, a = np.polyfit(x, y, 1)          # slope, intercept
from sklearn.linear_model import LinearRegression
model = LinearRegression().fit(X, y)  # multiple regression
```

## Worked example

Points (1, 2), (2, 4), (3, 9): $\bar{x} = 2$, $\bar{y} = 5$. $\sum (x - \bar x)(y - \bar y) = (-1)(-3) + 0 + (1)(4) = 7$, $\sum (x - \bar x)^2 = 2$, so $b = 3.5$, $a = 5 - 7 = -2$. Prediction at $x = 4$: $-2 + 14 = 12$. Residual at $(3, 9)$: $9 - 8.5 = 0.5$.

## Recap

- Least squares: $b = r\,s_y/s_x$, $a = \bar y - b\bar x$; the line passes through the means.
- $R^2$ = share of variance explained; $R^2 = r^2$ for one predictor.
- Residual = observed − predicted; plot them; don't extrapolate.
- Correlation ≠ causation; multiple regression coefficients hold others fixed.

## Check yourself

### What does least squares minimise?
- [ ] The sum of the residuals
- [x] The sum of the squared residuals
- [ ] The largest residual
Why: Squaring stops positive and negative residuals from cancelling.

### Which point does the least-squares line always pass through?
- [x] $(\bar{x}, \bar{y})$
- [ ] The origin
- [ ] The first data point
Why: $a = \bar{y} - b\bar{x}$.

### A residual plot shows a clear curve. What does it suggest?
- [ ] The model is perfect
- [x] The relationship is not linear
- [ ] There are too few points
Why: Good residuals look like random scatter.

## Final test

### $\bar{x} = [[mx]]$, $\bar{y} = [[my]]$, $s_x = [[sx]]$, $s_y = [[sy]]$ and $r = [[r]]$. What is the least-squares [[pick(t, "slope", "intercept")]]?
Given: t = 0..1; mx = 2..10; my = 20..80; sx = one of 2, 4, 5; sy = one of 6, 10, 20; r = one of -0.6, 0.5, 0.8; b = r*sy/sx
- [x] [[pick(t, round(b, 3), round(my - b*mx, 3))]]
- [ ] [[pick(t, round(r*sx/sy, 3), round(mx - b*my, 3))]]
- [ ] [[pick(t, round(sy/sx, 3), round(my + b*mx, 3))]]
- [ ] [[pick(t, r, my)]]
Why: $b = r\,s_y/s_x = [[r]] \times [[sy]]/[[sx]] = [[round(b, 3)]]$; $a = \bar{y} - b\bar{x} = [[my]] - [[round(b, 3)]] \times [[mx]] = [[round(my - b*mx, 3)]]$.

### The fitted line is $\hat{y} = [[a]] + [[b]]x$. What is [[pick(t, "the prediction at x = " + x, "the residual of the point (" + x + ", " + y + ")")]]?
Given: t = 0..1; a = 2..20; b = 2..9; x = 3..12; e = one of -4, -3, -2, 2, 3, 5; y = a + b*x + e
- [x] [[pick(t, a + b*x, e)]]
- [ ] [[pick(t, b + a*x, -e)]]
- [ ] [[pick(t, a*b*x, y)]]
- [ ] [[pick(t, a + b, a + b*x)]]
Why: $\hat{y} = [[a]] + [[b]] \times [[x]] = [[a + b*x]]$. Residual = observed − predicted $= [[y]] - [[a + b*x]] = [[e]]$.

### Points: (1, [[y1]]), (2, [[y2]]), (3, [[y3]]). What is the least-squares [[pick(t, "slope", "intercept")]]?
Given: t = 0..1; y1 = 1..9; y2 = 3..12; y3 = 6..20; my = (y1 + y2 + y3)/3; b = (y3 - y1)/2
Require: y3 != y1
- [x] [[pick(t, b, round(my - 2*b, 3))]]
- [ ] [[pick(t, y3 - y1, round(my - b, 3))]]
- [ ] [[pick(t, y2 - y1, round(my, 3))]]
- [ ] [[pick(t, round(my/2, 3), y1)]]
Why: $\bar{x} = 2$; $\sum(x - \bar x)(y - \bar y) = [[y3]] - [[y1]]$ and $\sum (x - \bar x)^2 = 2$, so $b = [[b]]$ and $a = \bar y - 2b = [[round(my - 2*b, 3)]]$.

### A simple regression has correlation $r = [[r]]$. What fraction of the variance of $y$ does the line explain?
Given: r = one of -0.9, -0.7, -0.5, 0.3, 0.6, 0.8, 0.95
- [x] [[round(r^2, 4)]]
- [ ] [[abs(r)]]
- [ ] [[round(1 - r^2, 4)]]
- [ ] [[round(sqrt(abs(r)), 4)]]
Why: $R^2 = r^2 = [[round(r^2, 4)]]$, whatever the sign of $r$.

### A model predicts price = [[c0]] + [[c1]] × area (m²) + [[c2]] × rooms. What does [[c1]] mean?
Given: c0 = 10..90; c1 = 2..9; c2 = 10..40
- [x] Each extra m² adds [[c1]] to the predicted price, holding the number of rooms fixed
- [ ] Each extra m² adds [[c1]] to the predicted price, whatever happens to the rooms
- [ ] Each extra room adds [[c1]] to the predicted price
- [ ] A flat with 0 m² costs [[c1]]
Why: A coefficient in multiple regression is the effect of its variable with the other predictors held constant. [[c0]] is the intercept.

### A study finds [[pick(t, "cities with more police officers have more crime", "students who use the library more get better grades", "people who carry lighters get lung cancer more often", "countries that eat more chocolate win more Nobel prizes")]]. What is the right conclusion?
Given: t = 0..3
- [x] It shows association; a confounder such as [[pick(t, "city size", "motivation", "smoking", "national wealth")]] may explain it
- [ ] It proves that [[pick(t, "police cause crime", "the library causes good grades", "lighters cause cancer", "chocolate causes Nobel prizes")]]
- [ ] It proves there is no relationship at all
- [ ] The correlation must be a calculation error
Why: Correlation is not causation; only a randomised experiment supports a causal claim directly.

### What does the slope $b$ of a regression line mean?
- [x] The change in predicted $y$ for each one-unit increase in $x$
- [ ] The value of $y$ when $x = 0$
- [ ] The correlation
- [ ] The average residual
Why: The intercept is the value at $x = 0$.

### Why is extrapolation risky?
- [ ] The formula changes outside the data
- [x] The linear relationship may not hold beyond the range of observed $x$
- [ ] Residuals become zero
- [ ] $R^2$ becomes negative
Why: There's no data there to check the model.

### What is the sum of the least-squares residuals?
- [x] 0
- [ ] 1
- [ ] $R^2$
- [ ] The slope
Why: The fitted line passes through the means, balancing positive and negative residuals.

### Why compare models on held-out data or adjusted $R^2$?
- [ ] Plain $R^2$ is always 0
- [x] Adding predictors never lowers plain $R^2$, which rewards overfitting
- [ ] Held-out data is easier to get
- [ ] It makes coefficients positive
Why: A model should predict new data, not just memorise old.

### What does a funnel-shaped residual plot indicate?
- [ ] A perfect fit
- [x] The spread of the errors changes with $x$
- [ ] A negative slope
- [ ] Too many predictors
Why: Least squares assumes constant error variance.

### How is a multiple regression model usually fitted?
- [ ] By guessing
- [x] By least squares in matrix form, $\hat\beta = (X^TX)^{-1}X^Ty$
- [ ] By sorting the data
- [ ] By a chi-square test
Why: The normal equations from Linear Algebra.

### What does `np.polyfit(x, y, 1)` return?
- [ ] The correlation
- [x] The slope and intercept of the least-squares line
- [ ] $R^2$
- [ ] The residuals
Why: Degree 1 means a straight line.

### Can a regression slope be negative while $R^2$ is high?
- [x] Yes; $R^2$ measures fit, not direction
- [ ] No, never
- [ ] Only if the intercept is 0
- [ ] Only with multiple predictors
Why: $r = -0.9$ gives $R^2 = 0.81$.
