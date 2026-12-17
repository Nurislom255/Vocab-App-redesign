---
title: Correlation and regression
word: regression
week: 13
topic: Regression
tier: full
minutes: 9
---
## Core idea

**Correlation** measures how strongly two measurements move together. **Regression** goes further: it predicts one outcome from one or more predictors and says by how much the outcome changes per unit of each predictor. **Linear** regression is for continuous outcomes (blood pressure); **logistic** regression is for yes/no outcomes (disease or not).

## Correlation

Pearson's r runs from −1 to +1: the sign gives the direction, the size the strength of a **straight-line** relationship. r = 0 means no linear relation (there may still be a curved one). r² is the share of the variation in one variable explained by the other.

Correlation is not causation: a third variable (a **confounder**, week 14) can drive both.

## Linear regression

The fitted line is $\hat{y} = b_0 + b_1 x$.
- **Slope** b₁: the change in y for each one-unit increase in x.
- **Intercept** b₀: the predicted y when x = 0 (may be meaningless if x = 0 is impossible).
- **Residual**: observed y − predicted ŷ. Least squares chooses the line that makes the sum of squared residuals smallest.
- With one predictor, $b_1 = r \cdot s_y / s_x$.
- **Multiple** regression adds predictors (age, sex, BMI); each slope is then the effect of that predictor with the others held fixed ("adjusted").

## Logistic regression

For a yes/no outcome, model the log-odds: $\ln\frac{p}{1-p} = b_0 + b_1 x$. The **odds ratio** for a one-unit increase in x is $e^{b_1}$. OR > 1: higher odds of the outcome; OR = 1: no effect.

## Example

Systolic BP against age in 200 adults: $\hat{y} = 98 + 0.6x$. A 50-year-old is predicted 98 + 30 = 128 mmHg; each extra decade adds 6 mmHg.

Logistic model for diabetes with b₁ = 0.08 per kg/m² of BMI: OR = e^0.08 = 1.08, so each BMI unit raises the odds by 8%.

## Recap

- r: direction and strength of a linear relation, −1 to 1; r² = share explained.
- Correlation ≠ causation.
- Linear: ŷ = b₀ + b₁x; slope = change per unit; residual = y − ŷ; b₁ = r·s_y/s_x.
- Multiple regression adjusts for other predictors.
- Logistic: yes/no outcome; OR = e^{b₁}.

## Check yourself

### r = −0.9 between exercise and resting heart rate means:
- [x] A strong relationship: more exercise, lower heart rate
- [ ] No relationship
- [ ] Exercise causes a higher heart rate
Why: Large size, negative direction.

### Which model predicts whether a patient has a disease (yes/no)?
- [x] Logistic regression
- [ ] Linear regression
- [ ] Chi-square test
Why: The outcome is binary.

## Final test

### A model is ŷ = [[b0]] + [[b1]]x. What is the prediction for x = [[x]]?
Given: b0 = one of 50, 80, 98, 110; b1 = one of 0.4, 0.6, 1.2, 2, 2.5; x = one of 20, 30, 45, 60, 70
- [x] [[b0 + b1*x]]
- [ ] [[b1*x]]
- [ ] [[b0*b1 + x]]
- [ ] [[b0 + x]]
Why: [[b0]] + [[b1]] × [[x]].

### Weight increases by [[b1]] kg per cm of height. How much heavier is someone [[d]] cm taller, on average?
Given: b1 = one of 0.5, 0.6, 0.8, 0.9, 1.1; d = one of 5, 10, 15, 20
- [x] [[b1*d]] kg
- [ ] [[b1]] kg
- [ ] [[d]] kg
- [ ] [[round(d/b1, 2)]] kg
Why: Slope × change in x.

### A patient's observed value is [[y]] and the model predicts [[p]]. What is the residual?
Given: p = one of 110, 120, 130, 140; d = one of -12, -7, -3, 4, 9, 15; y = p + d
- [x] [[d]]
- [ ] [[-d]]
- [ ] [[d^2]]
- [ ] [[y + p]]
Why: Residual = observed − predicted.

### r = [[r]], SD of y = [[sy]], SD of x = [[sx]]. What is the regression slope of y on x?
Given: r = one of -0.8, -0.5, 0.3, 0.6, 0.9; sy = one of 4, 10, 15, 20; sx = one of 2, 5, 8, 10
Require: sy != sx
- [x] [[round(r*sy/sx, 3)]]
- [ ] [[round(r*sx/sy, 3)]]
- [ ] [[r]]
- [ ] [[round(sy/sx, 3)]]
Why: b₁ = r·s_y/s_x.

### Two variables have correlation r = [[r]]. What share of the variation does one explain in the other?
Given: r = one of -0.9, -0.7, -0.4, 0.3, 0.5, 0.8
- [x] [[round(r^2*100, 1)]]%
- [ ] [[round(abs(r)*100, 1)]]%
- [ ] [[round(sqrt(abs(r))*100, 1)]]%
- [ ] [[round((1 - r^2)*100, 1)]]%
Why: r² = [[round(r^2, 3)]].

### A logistic model has b₁ = [[b]] for a risk factor. What is the odds ratio per unit increase?
Given: b = one of -0.5, -0.2, 0.1, 0.3, 0.7, 1.2
- [x] [[round(exp(b), 3)]]
- [ ] [[b]]
- [ ] [[round(1 + b, 3)]]
- [ ] [[round(exp(-b), 3)]]
Why: OR = e^{b₁}.

### What does a correlation of 0 mean?
- [x] No straight-line relationship (there may be a curved one)
- [ ] The variables are unrelated in every way
- [ ] A perfect relationship
- [ ] One variable is always 0
Why: r measures only linear association.

### Why doesn't correlation prove causation?
- [x] A confounder may drive both variables
- [ ] Correlation is always weak
- [ ] r can't be negative
- [ ] Regression is needed for any relationship
Why: e.g. ice cream sales and sunburn both rise with sunshine.

### What does the slope in linear regression mean?
- [x] The change in the outcome for each one-unit increase in the predictor
- [ ] The outcome when the predictor is 0
- [ ] The correlation
- [ ] The residual
Why: ŷ = b₀ + b₁x.

### What does least squares minimise?
- [x] The sum of squared residuals
- [ ] The slope
- [ ] The number of outliers
- [ ] The correlation
Why: The best-fitting line.

### What does "adjusted for age" mean in a multiple regression?
- [x] The effect is estimated with age held fixed
- [ ] Age was removed from the data
- [ ] Only one age group was studied
- [ ] Age was multiplied by the slope
Why: Each slope is the effect with other predictors fixed.

### What kind of outcome does logistic regression model?
- [x] A yes/no outcome
- [ ] A continuous outcome
- [ ] A count in a fixed interval only
- [ ] Survival time
Why: It models the log-odds of the outcome.

### An odds ratio of 1 means:
- [x] The predictor has no effect on the odds
- [ ] The outcome always happens
- [ ] Doubled odds
- [ ] A perfect model
Why: OR = e⁰ = 1.

### When can the intercept be meaningless?
- [x] When x = 0 is impossible or far outside the data
- [ ] Always
- [ ] When the slope is positive
- [ ] When r is large
Why: e.g. predicted BP at age 0.

### What range can Pearson's r take?
- [x] −1 to +1
- [ ] 0 to 1
- [ ] 0 to 100
- [ ] Any number
Why: Its sign gives the direction.
