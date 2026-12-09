---
title: Decision trees and ensembles
word: decision tree
week: 5
topic: Decision trees, impurity, random forests and gradient boosting
tier: full
minutes: 6
---
## Core idea

A **decision tree** predicts by asking a sequence of yes/no questions about the features ("income > 3000?", "age < 25?") until it reaches a leaf with an answer. Trees are easy to explain and need no feature scaling, but one tree easily overfits. Combining many trees in an **ensemble** gives some of the most accurate models for tabular data.

## Growing a tree

Training picks, at each node, the question that best separates the classes, measured by **impurity**. With class proportions $p_i$ in a node:

$$\text{Gini} = 1 - \sum_i p_i^2, \qquad \text{Entropy} = -\sum_i p_i \log_2 p_i$$

A pure node (one class) scores 0; a 50/50 two-class node has Gini 0.5 and entropy 1 bit. A split's quality is the drop from the parent's impurity to the children's **weighted average** impurity (with entropy, this drop is the **information gain**). The tree splits greedily until the leaves are pure or a limit is reached. A fully grown tree memorises noise, so we limit **max depth** or **minimum samples per leaf**, or **prune** it afterwards. For regression, leaves predict the mean target of their examples.

## Random forests

**Bagging** (bootstrap aggregating) trains many trees, each on a **bootstrap sample**: $n$ examples drawn with replacement, so each sample contains about 63 % of the distinct examples. A **random forest** also lets each split consider only a random subset of features, so the trees differ more. Predictions are combined by **majority vote** (classification) or **averaging** (regression). Averaging many different, overfit trees cancels much of their variance.

## Gradient boosting

**Boosting** builds trees **sequentially**: each new small tree is fitted to the errors (**residuals**) of the ensemble so far, and its prediction is added with a small **learning rate** $\eta$:

$$F_{m}(x) = F_{m-1}(x) + \eta\, h_m(x)$$

Libraries like XGBoost and LightGBM implement it efficiently and often win competitions on tabular data. Boosting reduces bias; too many rounds can overfit, so the number of trees is tuned with validation data.

## Worked example

A node holds 6 "yes" and 4 "no": Gini $= 1 - 0.6^2 - 0.4^2 = 0.48$. A split sends 5 yes + 0 no left (Gini 0) and 1 yes + 4 no right (Gini $1 - 0.04 - 0.64 = 0.32$). Weighted: $0.5 \cdot 0 + 0.5 \cdot 0.32 = 0.16$. Gain $= 0.48 - 0.16 = 0.32$.

## Recap

- Trees ask feature questions; leaves give classes or means.
- Gini $1 - \sum p_i^2$; entropy $-\sum p_i \log_2 p_i$; choose the split with the largest impurity drop.
- Limit depth or prune to avoid overfitting.
- Random forest: bootstrap samples + random features, vote or average.
- Boosting: sequential trees fitted to residuals, scaled by $\eta$.

## Check yourself

### What is the Gini impurity of a pure node?
- [x] 0
- [ ] 0.5
- [ ] 1
Why: All examples belong to one class.

### How do the trees in a random forest differ?
- [ ] They use different loss functions
- [x] Each uses a bootstrap sample and random feature subsets at splits
- [ ] They are trained one after another on residuals
Why: Boosting is the sequential method.

### What is each new tree in gradient boosting fitted to?
- [ ] The original labels only
- [x] The current ensemble's residual errors
- [ ] A random subset of features only
Why: It corrects what the ensemble still gets wrong.

## Final test

### A tree node contains [[a]] examples of class A and [[b]] of class B. What is its [[pick(t, "Gini impurity", "entropy (in bits)")]]?
Given: t = 0..1; a = 1..20; b = 1..20
Require: a != b
- [x] [[round(pick(t, 1 - (a/(a + b))^2 - (b/(a + b))^2, -(a/(a + b))*ln(a/(a + b))/ln(2) - (b/(a + b))*ln(b/(a + b))/ln(2)), 3)]]
- [ ] [[round(pick(t, (a/(a + b))^2 + (b/(a + b))^2, -(a/(a + b))*ln(a/(a + b)) - (b/(a + b))*ln(b/(a + b))), 3)]]
- [ ] [[round(pick(t, 1 - max(a, b)/(a + b), 1 - (a/(a + b))^2 - (b/(a + b))^2), 3)]]
- [ ] [[round(pick(t, 2*(a/(a + b))*(b/(a + b))/2, 1 - abs(a - b)/(a + b)), 3)]]
Why: Proportions [[round(a/(a + b), 3)]] and [[round(b/(a + b), 3)]]; [[pick(t, "Gini = 1 − p₁² − p₂²", "entropy = −p₁ log₂ p₁ − p₂ log₂ p₂")]].

### A node with [[a1 + a2]] class-A and [[b1 + b2]] class-B examples is split. Left child: [[a1]] A, [[b1]] B. Right child: [[a2]] A, [[b2]] B. What is the Gini gain of the split?
Given: a1 = 0..8; b1 = 0..8; a2 = 0..8; b2 = 0..8
Require: a1 + b1 >= 2 and a2 + b2 >= 2 and a1*b2 != a2*b1
- [x] [[round((1 - ((a1 + a2)/(a1 + a2 + b1 + b2))^2 - ((b1 + b2)/(a1 + a2 + b1 + b2))^2) - ((a1 + b1)*(1 - (a1/(a1 + b1))^2 - (b1/(a1 + b1))^2) + (a2 + b2)*(1 - (a2/(a2 + b2))^2 - (b2/(a2 + b2))^2))/(a1 + a2 + b1 + b2), 3)]]
- [ ] [[round((1 - ((a1 + a2)/(a1 + a2 + b1 + b2))^2 - ((b1 + b2)/(a1 + a2 + b1 + b2))^2) - ((1 - (a1/(a1 + b1))^2 - (b1/(a1 + b1))^2) + (1 - (a2/(a2 + b2))^2 - (b2/(a2 + b2))^2)), 3)]]
- [ ] [[round(((a1 + b1)*(1 - (a1/(a1 + b1))^2 - (b1/(a1 + b1))^2) + (a2 + b2)*(1 - (a2/(a2 + b2))^2 - (b2/(a2 + b2))^2))/(a1 + a2 + b1 + b2), 3)]]
- [ ] [[round(1 - ((a1 + a2)/(a1 + a2 + b1 + b2))^2 - ((b1 + b2)/(a1 + a2 + b1 + b2))^2, 3)]]
Why: Parent Gini [[round(1 - ((a1 + a2)/(a1 + a2 + b1 + b2))^2 - ((b1 + b2)/(a1 + a2 + b1 + b2))^2, 3)]] minus the children's size-weighted Gini [[round(((a1 + b1)*(1 - (a1/(a1 + b1))^2 - (b1/(a1 + b1))^2) + (a2 + b2)*(1 - (a2/(a2 + b2))^2 - (b2/(a2 + b2))^2))/(a1 + a2 + b1 + b2), 3)]].

### A random forest of [[n]] trees classifies an email: [[s]] trees say spam, the rest say not spam. [[pick(t, "What does the forest predict?", "What fraction of the votes does the winning class get?")]]
Given: t = 0..1; n = one of 51, 101, 201, 501; s = 10..490
Require: s < n and abs(2*s - n) > 4
- [x] [[pick(t, if(2*s > n, "Spam", "Not spam"), round(max(s, n - s)/n, 3))]]
- [ ] [[pick(t, if(2*s > n, "Not spam", "Spam"), round(min(s, n - s)/n, 3))]]
- [ ] [[pick(t, "Undecided until all trees agree", round(s/(n - s), 3))]]
- [ ] [[pick(t, "The first tree's answer", 0.5)]]
Why: Majority vote: [[s]] spam vs [[n - s]] not spam.

### In gradient boosting with learning rate $\eta = [[eta]]$, the current prediction for an example is [[f]] and the new tree predicts a residual of [[h]]. What is the updated prediction?
Given: eta = one of 0.05, 0.1, 0.2, 0.3, 0.5; f = 10..80; h = -20..20
Require: h != 0
- [x] [[f + eta*h]]
- [ ] [[f + h]]
- [ ] [[f - eta*h]]
- [ ] [[eta*(f + h)]]
Why: $F_m = F_{m-1} + \eta h_m = [[f]] + [[eta]] \times ([[h]]) = [[f + eta*h]]$.

### Which method is described: [[pick(t, "many deep trees trained independently on bootstrap samples with random feature subsets, then voting", "shallow trees trained one after another, each correcting the previous ensemble's errors", "a single tree grown until every leaf is pure", "XGBoost adds small trees fitted to residuals with a learning rate", "hundreds of decorrelated trees whose predictions are averaged", "one interpretable model of nested if/else questions")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 1, 0, 2)
- [x] [[pick(L, "Random forest", "Gradient boosting", "A single decision tree")]]
- [ ] [[pick((L + 1) % 3, "Random forest", "Gradient boosting", "A single decision tree")]]
- [ ] [[pick((L + 2) % 3, "Random forest", "Gradient boosting", "A single decision tree")]]
- [ ] k-nearest neighbours
Why: Forests average independent trees; boosting adds trees sequentially on residuals; a single tree is one model.

### Why does a fully grown decision tree overfit?
- [ ] It has too few leaves
- [x] It can create a leaf for almost every training example, memorising noise
- [ ] It ignores the features
- [ ] It uses gradient descent
Why: Limit depth or prune.

### What is a bootstrap sample?
- [x] n examples drawn with replacement from the n training examples
- [ ] The first half of the data
- [ ] The test set
- [ ] A sample without any duplicates
Why: About 63 % of distinct examples appear in each.

### Why do decision trees not need feature scaling?
- [ ] They normalise automatically
- [x] Splits compare one feature with a threshold, so the scale doesn't matter
- [ ] They only use binary features
- [ ] They ignore numbers
Why: Multiplying a feature by 1000 just moves the threshold.

### What does a regression tree's leaf predict?
- [ ] The majority class
- [x] The mean target value of its training examples
- [ ] Zero
- [ ] A probability
Why: It's the best constant under squared error.

### Why do random forests usually beat a single tree?
- [ ] They are simpler
- [x] Averaging many different trees reduces variance
- [ ] They train faster than one tree
- [ ] They never overfit at all
Why: Individual errors partly cancel.

### What is the entropy of a 50/50 two-class node?
- [ ] 0
- [ ] 0.5
- [x] 1 bit
- [ ] 2 bits
Why: $-2 \times 0.5 \log_2 0.5 = 1$.

### What is information gain?
- [ ] The accuracy of a tree
- [x] The drop in entropy from a parent node to its children's weighted average
- [ ] The number of leaves
- [ ] The depth of the tree
Why: The split with the largest gain is chosen.

### What is a main advantage of decision trees?
- [ ] They are always the most accurate
- [x] They are easy to interpret and explain
- [ ] They need huge datasets
- [ ] They can't overfit
Why: You can follow the questions to the answer.

### What does boosting mainly reduce?
- [ ] The dataset size
- [x] Bias, by adding models that fix remaining errors
- [ ] The number of features
- [ ] Training time
Why: Bagging mainly reduces variance.

### How is the number of boosting rounds usually chosen?
- [ ] As large as possible
- [x] By watching validation performance and stopping when it no longer improves
- [ ] Always 10
- [ ] Equal to the number of features
Why: Too many rounds overfit.
