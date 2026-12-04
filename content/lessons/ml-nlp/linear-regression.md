---
title: Linear regression and gradient descent
word: gradient descent
week: 2
topic: Linear models, loss functions, gradient descent and feature scaling
tier: full
minutes: 6
---
## Core idea

The simplest supervised model predicts a number as a weighted sum of the features. Training means finding the weights that make the predictions as close as possible to the true values. "As close as possible" is measured by a **loss function**, and the weights are found by **gradient descent**, the same idea that trains today's huge neural networks.

## The model

With features $x_1, \dots, x_d$, linear regression predicts

$$\hat{y} = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

with **weights** $w_j$ and **bias** (intercept) $b$. With one feature it's a straight line: $\hat{y} = wx + b$. A weight says how much the prediction changes when its feature grows by 1, all else equal.

## Loss functions

The **mean squared error** over $n$ examples is

$$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

Squaring makes all errors positive and punishes large errors heavily. The **mean absolute error** $\frac{1}{n}\sum |\hat{y}_i - y_i|$ is less sensitive to outliers. **RMSE** $= \sqrt{\text{MSE}}$ is in the target's own units.

## Gradient descent

Picture the loss as a landscape over the weights. The **gradient** points uphill, so repeatedly step the other way:

$$w \leftarrow w - \alpha \frac{\partial L}{\partial w}$$

The **learning rate** $\alpha$ sets the step size: too small and training crawls; too large and it overshoots and diverges. For one example with squared error $L = (\hat{y} - y)^2$ and $\hat{y} = wx + b$:

$$\frac{\partial L}{\partial w} = 2(\hat{y} - y)\,x, \qquad \frac{\partial L}{\partial b} = 2(\hat{y} - y)$$

**Batch** gradient descent averages over all examples per step; **stochastic** (SGD) uses one; **mini-batch** uses a few dozen. Linear regression also has an exact solution (the normal equations), but gradient descent scales to huge datasets and to models with no exact solution.

## Feature scaling

If one feature is in metres (around 100) and another in rooms (around 3), the loss landscape is a long narrow valley and gradient descent zig-zags. **Standardisation** $z = (x - \mu)/\sigma$ gives each feature mean 0 and SD 1; **min-max scaling** $(x - \min)/(\max - \min)$ maps to $[0, 1]$. Fit the scaler on the training set only.

## Worked example

$w = 2$, $b = 1$, example $x = 3$, $y = 10$, $\alpha = 0.01$. $\hat{y} = 7$, error $-3$. $\partial L/\partial w = 2(-3)(3) = -18$, so $w \leftarrow 2 + 0.18 = 2.18$: the line steepens towards the point.

## Recap

- $\hat{y} = \sum w_j x_j + b$.
- MSE, MAE, RMSE.
- $w \leftarrow w - \alpha\, \partial L/\partial w$; learning rate; batch, SGD, mini-batch.
- Standardise or min-max scale features, fitted on training data.

## Check yourself

### What does the learning rate control?
- [x] The size of each gradient-descent step
- [ ] The number of features
- [ ] The size of the test set
Why: Too large diverges; too small is slow.

### Why does MSE square the errors?
- [ ] To make them smaller
- [x] So errors are positive and large errors are punished more
- [ ] Because squares are faster to compute
Why: MAE uses absolute values instead.

### Why scale features before gradient descent?
- [ ] To change the labels
- [x] Very different feature ranges make descent zig-zag and converge slowly
- [ ] Scaling removes outliers
Why: Scaled features give a rounder loss landscape.

## Final test

### A linear model has weights $w_1 = [[w1]]$, $w_2 = [[w2]]$ and bias $b = [[b]]$. What does it predict for $x_1 = [[x1]]$, $x_2 = [[x2]]$?
Given: w1 = -5..8; w2 = -5..8; b = -20..30; x1 = 1..12; x2 = 1..12
Require: w1 != 0 and w2 != 0
- [x] [[w1*x1 + w2*x2 + b]]
- [ ] [[w1*x1 + w2*x2]]
- [ ] [[w1*x2 + w2*x1 + b]]
- [ ] [[(w1 + w2)*(x1 + x2) + b]]
Why: $\hat{y} = [[w1]] \cdot [[x1]] + [[w2]] \cdot [[x2]] + [[b]] = [[w1*x1 + w2*x2 + b]]$.

### Three predictions are [[p1]], [[p2]], [[p3]] and the true values are [[y1]], [[y2]], [[y3]]. What is the [[pick(t, "mean squared error", "mean absolute error")]]?
Given: t = 0..1; p1 = 0..20; p2 = 0..20; p3 = 0..20; y1 = 0..20; y2 = 0..20; y3 = 0..20
Require: p1 != y1 and p2 != y2 and abs(p3 - y3) > 1
- [x] [[pick(t, round(((p1 - y1)^2 + (p2 - y2)^2 + (p3 - y3)^2)/3, 2), round((abs(p1 - y1) + abs(p2 - y2) + abs(p3 - y3))/3, 2))]]
- [ ] [[pick(t, (p1 - y1)^2 + (p2 - y2)^2 + (p3 - y3)^2, abs(p1 - y1) + abs(p2 - y2) + abs(p3 - y3))]]
- [ ] [[pick(t, round((abs(p1 - y1) + abs(p2 - y2) + abs(p3 - y3))/3, 2), round(((p1 - y1)^2 + (p2 - y2)^2 + (p3 - y3)^2)/3, 2))]]
- [ ] [[round(abs(p1 + p2 + p3 - y1 - y2 - y3)/3, 2)]]
Why: Errors: [[p1 - y1]], [[p2 - y2]], [[p3 - y3]]. [[pick(t, "Square them, add, divide by 3.", "Take absolute values, add, divide by 3.")]]

### Gradient descent: the weight is $w = [[w]]$, the gradient is $\partial L/\partial w = [[g]]$ and the learning rate is $\alpha = [[a]]$. What is the new weight?
Given: w = -5..5; g = -20..20; a = one of 0.01, 0.05, 0.1, 0.5
Require: g != 0 and abs(a*g) >= 0.1
- [x] [[w - a*g]]
- [ ] [[w + a*g]]
- [ ] [[w - g]]
- [ ] [[a*(w - g)]]
Why: Step against the gradient: $[[w]] - [[a]] \times ([[g]]) = [[w - a*g]]$.

### The model is $\hat{y} = wx + b$ with $w = [[w]]$, $b = [[b]]$. For the example $x = [[x]]$, $y = [[y]]$ with squared-error loss, what is $\partial L / \partial [[pick(t, "w", "b")]]$?
Given: t = 0..1; w = -3..4; b = -5..5; x = 1..6; y = -10..20
Require: w*x + b != y and x > 1
- [x] [[pick(t, 2*(w*x + b - y)*x, 2*(w*x + b - y))]]
- [ ] [[pick(t, 2*(y - w*x - b)*x, 2*(y - w*x - b))]]
- [ ] [[pick(t, (w*x + b - y)*x, w*x + b - y)]]
- [ ] [[pick(t, 2*(w*x + b - y), 2*(w*x + b - y)*x)]]
Why: $\hat{y} = [[w*x + b]]$, error $\hat{y} - y = [[w*x + b - y]]$; $\partial L/\partial [[pick(t, "w", "b")]] = 2 \times [[w*x + b - y]][[pick(t, " \times " + x, "")]] = [[pick(t, 2*(w*x + b - y)*x, 2*(w*x + b - y))]]$.

### A feature has [[pick(t, "mean " + m + " and standard deviation " + s, "minimum " + lo + " and maximum " + hi)]] on the training set. What is the [[pick(t, "standardised", "min-max scaled")]] value of $x = [[x]]$?
Given: t = 0..1; m = 20..80; s = one of 2, 4, 5, 8, 10; lo = 0..40; r = 20..100; hi = lo + r; x = 10..120
Require: if(t == 0, abs(x - m) <= 3*s and x != m, x > lo and x < hi)
- [x] [[pick(t, round((x - m)/s, 3), round((x - lo)/(hi - lo), 3))]]
- [ ] [[pick(t, round((m - x)/s, 3), round((hi - x)/(hi - lo), 3))]]
- [ ] [[pick(t, round(x/s, 3), round(x/hi, 3))]]
- [ ] [[pick(t, round((x - m)/s^2, 3), round((x - lo)/hi, 3))]]
Why: [[pick(t, "z = (x − μ)/σ = (" + x + " − " + m + ")/" + s, "(x − min)/(max − min) = (" + x + " − " + lo + ")/" + (hi - lo))]].

### What happens if the learning rate is far too large?
- [ ] Training becomes very slow
- [x] Steps overshoot the minimum and the loss can grow without limit
- [ ] The model has more features
- [ ] Nothing changes
Why: The updates bounce across the valley, further each time.

### What does a weight of 3 on "rooms" mean in a house-price model?
- [x] Each extra room adds 3 to the predicted price, other features unchanged
- [ ] There are 3 rooms
- [ ] Rooms are 3 times as important as everything else
- [ ] The model is 3 % accurate
Why: Weights are slopes.

### What is stochastic gradient descent?
- [ ] Descent with random learning rates
- [x] Updating the weights using one example (or a small batch) at a time
- [ ] Gradient descent without a loss
- [ ] Solving the normal equations
Why: Cheap, noisy steps that scale to big data.

### Why is MAE less sensitive to outliers than MSE?
- [ ] It ignores errors
- [x] It doesn't square errors, so one huge error counts less
- [ ] It uses only the median
- [ ] It divides by n twice
Why: Squaring magnifies large errors.

### What is the bias term $b$?
- [ ] An unfair prejudice in the data
- [x] The intercept: the prediction when all features are 0
- [ ] The learning rate
- [ ] The loss
Why: It shifts the line up or down.

### What does RMSE measure?
- [x] The typical size of an error, in the target's own units
- [ ] The number of errors
- [ ] The slope of the line
- [ ] The proportion of correct predictions
Why: It's the square root of the MSE.

### Why fit the scaler on the training set only?
- [ ] It's faster
- [x] Using test data would leak information about it into training
- [ ] Test data can't be scaled
- [ ] The scaler forgets otherwise
Why: The test set must stay unseen.

### What does the gradient of the loss point towards?
- [ ] The minimum
- [x] The direction of steepest increase of the loss
- [ ] The data
- [ ] Zero
Why: So we step in the opposite direction.

### Where does gradient descent stop changing the weights?
- [ ] After exactly 10 steps
- [x] Where the gradient is (close to) zero, at a minimum
- [ ] When the loss is largest
- [ ] Never
Why: Zero gradient means zero step.

### What does standardisation do to a feature?
- [ ] Makes it binary
- [x] Shifts and rescales it to mean 0 and standard deviation 1
- [ ] Removes it
- [ ] Sorts it
Why: $z = (x - \mu)/\sigma$.
