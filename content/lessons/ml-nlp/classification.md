---
title: Classification with logistic regression and k-NN
word: classifier
week: 3
topic: Logistic regression, decision boundaries and k-nearest neighbours
tier: full
minutes: 6
---
## Core idea

Many questions have categorical answers: spam or not, tumour benign or malignant, which digit is in an image. A **classifier** maps features to a class. Two classic approaches show two ways of thinking: **logistic regression** learns a formula that outputs a probability, while **k-nearest neighbours** simply looks at the most similar known examples.

## Logistic regression

Compute a linear score $z = w \cdot x + b$ as before, then squash it into a probability with the **sigmoid** (logistic) function:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

$\sigma(0) = 0.5$; large positive $z$ gives nearly 1, large negative nearly 0. Predict class 1 if $\sigma(z) \ge 0.5$, i.e. if $z \ge 0$. The model is trained by minimising the **log loss** (cross-entropy): for one example with true label $y \in \{0, 1\}$ and predicted probability $p$,

$$L = -\big[y \ln p + (1 - y)\ln(1 - p)\big]$$

A confident wrong prediction ($p$ near 0 when $y = 1$) costs a lot. Despite its name, logistic regression is a classifier. For more than two classes, **softmax** turns a score per class into probabilities that sum to 1.

## Decision boundaries

The **decision boundary** is where the classifier switches class. For logistic regression it's where $z = 0$: a line in 2-D ($w_1 x_1 + w_2 x_2 + b = 0$), a plane in 3-D. A linear model can't separate classes arranged like a ring around a centre; that needs new features (e.g. $x_1^2 + x_2^2$) or a nonlinear model.

## k-nearest neighbours

**k-NN** stores the training data. To classify a new point, find the $k$ closest training points (usually by **Euclidean distance** $\sqrt{\sum_j (a_j - b_j)^2}$) and take a **majority vote**. There is no training step, but prediction is slow on large datasets, and features must be scaled or the largest-range feature dominates the distance. Small $k$ (like 1) follows noise; large $k$ smooths the boundary but can blur real structure. Odd $k$ avoids ties between two classes.

## Worked example

$w = (2, -1)$, $b = -1$, $x = (1.5, 1)$: $z = 3 - 1 - 1 = 1$, $\sigma(1) \approx 0.73$: class 1. If $y = 1$, the log loss is $-\ln 0.73 \approx 0.31$.

## Recap

- Logistic regression: $z = w \cdot x + b$, $p = \sigma(z)$, class 1 if $z \ge 0$.
- Log loss punishes confident mistakes; softmax for many classes.
- Linear decision boundary where $z = 0$.
- k-NN: majority of the $k$ nearest points; scale features; choose $k$.

## Check yourself

### What does the sigmoid function output?
- [x] A value between 0 and 1, read as a probability
- [ ] Any real number
- [ ] Only 0 or 1
Why: $\sigma(z) = 1/(1 + e^{-z})$.

### Is logistic regression used for regression or classification?
- [ ] Regression
- [x] Classification
- [ ] Clustering
Why: The name is historical.

### Why scale features for k-NN?
- [ ] To train faster
- [x] Otherwise the feature with the largest range dominates the distance
- [ ] k-NN can't read decimals
Why: Distances add up all features.

## Final test

### A logistic regression model computes $z = [[zz]]$ for an example. What probability of class 1 does it give, and which class does it predict?
Given: z = -40..40; zz = z/10
Require: z != 0
- [x] [[round(1/(1 + exp(-zz)), 3)]], class [[if(zz >= 0, 1, 0)]]
- [ ] [[round(1/(1 + exp(zz)), 3)]], class [[if(zz >= 0, 0, 1)]]
- [ ] [[round(1/(1 + exp(-zz)), 3)]], class [[if(zz >= 0, 0, 1)]]
- [ ] [[round(exp(-zz), 3)]], class [[if(zz >= 0, 1, 0)]]
Why: $\sigma([[zz]]) = 1/(1 + e^{[[-zz]]}) \approx [[round(1/(1 + exp(-zz)), 3)]]$, which is [[if(zz >= 0, "at least", "below")]] 0.5.

### Weights $w = ([[w1]], [[w2]])$, bias $b = [[b]]$. For $x = ([[x1]], [[x2]])$, what is the score $z$ and the predicted class?
Given: w1 = -4..4; w2 = -4..4; b = -6..6; x1 = 0..5; x2 = 0..5
Require: w1 != 0 and w2 != 0 and w1*x1 + w2*x2 + b != 0
- [x] $z = [[w1*x1 + w2*x2 + b]]$, class [[if(w1*x1 + w2*x2 + b > 0, 1, 0)]]
- [ ] $z = [[w1*x1 + w2*x2 + b]]$, class [[if(w1*x1 + w2*x2 + b > 0, 0, 1)]]
- [ ] $z = [[w1*x1 + w2*x2 - b]]$, class [[if(w1*x1 + w2*x2 - b > 0, 1, 0)]]
- [ ] $z = [[w1*x2 + w2*x1 + b]]$, class [[if(w1*x2 + w2*x1 + b > 0, 1, 0)]]
Why: $z = [[w1]] \cdot [[x1]] + [[w2]] \cdot [[x2]] + [[b]] = [[w1*x1 + w2*x2 + b]]$; class 1 exactly when $z > 0$.

### The true label is $y = [[y]]$ and the model predicts $P(y = 1) = [[p]]$. What is the log loss for this example?
Given: y = 0..1; p = one of 0.05, 0.1, 0.2, 0.3, 0.6, 0.7, 0.8, 0.9, 0.95
- [x] [[round(-ln(if(y == 1, p, 1 - p)), 3)]]
- [ ] [[round(-ln(if(y == 1, 1 - p, p)), 3)]]
- [ ] [[round(if(y == 1, 1 - p, p), 3)]]
- [ ] [[round(-ln(p) - ln(1 - p), 3)]]
Why: The loss is $-\ln$ of the probability given to the true class: $-\ln [[if(y == 1, p, round(1 - p, 2))]] \approx [[round(-ln(if(y == 1, p, 1 - p)), 3)]]$.

### A new point is classified with k-NN. Its [[k]] nearest neighbours have labels: [[na]] × A and [[k - na]] × B[[pick(t, "", "; the single nearest one is " + if(na > k - na, "B", "A"))]]. What does k-NN predict?
Given: t = 0..1; k = one of 3, 5, 7, 9; na = 0..9
Require: na <= k and na != k - na
- [x] [[if(na > k - na, "A", "B")]]
- [ ] [[if(na > k - na, "B", "A")]]
- [ ] It can't decide: k-NN needs labelled distances
- [ ] Both classes equally
Why: Plain k-NN takes the majority of the [[k]] neighbours: [[max(na, k - na)]] of [[k]] are [[if(na > k - na, "A", "B")]][[pick(t, ".", ", even though the closest point disagrees.")]]

### What is the Euclidean distance between $([[a1]], [[a2]])$ and $([[b1]], [[b2]])$?
Given: a1 = 0..10; a2 = 0..10; b1 = 0..10; b2 = 0..10
Require: a1 != b1 and a2 != b2
- [x] [[round(sqrt((a1 - b1)^2 + (a2 - b2)^2), 3)]]
- [ ] [[abs(a1 - b1) + abs(a2 - b2)]]
- [ ] [[(a1 - b1)^2 + (a2 - b2)^2]]
- [ ] [[round(sqrt(abs(a1 - b1) + abs(a2 - b2)), 3)]]
Why: $\sqrt{([[a1 - b1]])^2 + ([[a2 - b2]])^2} = \sqrt{[[(a1 - b1)^2 + (a2 - b2)^2]]} \approx [[round(sqrt((a1 - b1)^2 + (a2 - b2)^2), 3)]]$.

### Where is logistic regression's decision boundary?
- [ ] Where the probability is 1
- [x] Where $z = 0$, i.e. where the predicted probability is 0.5
- [ ] At the origin
- [ ] At the largest feature
Why: On one side $z > 0$ (class 1), on the other $z < 0$.

### What does softmax do?
- [x] Turns one score per class into probabilities that sum to 1
- [ ] Picks the smallest score
- [ ] Squares the scores
- [ ] Removes a class
Why: It generalises the sigmoid to many classes.

### What happens with k = 1 in k-NN?
- [ ] The boundary is very smooth
- [x] Every prediction copies the single nearest point, so noise is followed closely
- [ ] Prediction is impossible
- [ ] All points get the same class
Why: Small k means high variance.

### Why is an odd k often chosen for two classes?
- [ ] It's faster
- [x] It avoids ties in the vote
- [ ] Even k is not allowed
- [ ] It improves scaling
Why: With 4 neighbours a 2–2 split can happen.

### Why can't a linear classifier separate points inside a circle from points outside it?
- [ ] It needs more data
- [x] Its decision boundary is a straight line (or plane), not a curve
- [ ] Circles have no features
- [ ] Logistic regression only works in 1-D
Why: Adding a feature like $x_1^2 + x_2^2$ makes it separable.

### What does log loss punish most?
- [ ] Correct, confident predictions
- [x] Confident wrong predictions
- [ ] Predictions of exactly 0.5
- [ ] Large weights
Why: $-\ln p$ grows without bound as $p \to 0$.

### What is the "training" step of k-NN?
- [ ] Gradient descent
- [x] Just storing the training data
- [ ] Computing a tree
- [ ] Choosing weights
Why: The work happens at prediction time ("lazy learning").

### What is a decision boundary?
- [ ] The edge of the dataset
- [x] The surface in feature space where the predicted class changes
- [ ] The maximum number of classes
- [ ] The test set's border
Why: It shows how the model divides the space.

### What is $\sigma(0)$?
- [ ] 0
- [x] 0.5
- [ ] 1
- [ ] It has no value
Why: $1/(1 + e^0) = 1/2$.

### What is a weakness of k-NN on very large datasets?
- [ ] It can't be trained
- [x] Each prediction must compare against many stored points, which is slow
- [ ] It only works with two features
- [ ] It ignores the labels
Why: Indexing structures can help.
