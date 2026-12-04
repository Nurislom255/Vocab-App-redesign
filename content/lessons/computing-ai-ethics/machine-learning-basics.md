---
title: Machine learning basics
word: machine learning
week: 8
topic: Machine learning basics
tier: full
minutes: 5
---
## Core idea

In **machine learning** a program improves at a task by learning from **data** instead of following rules written by people. You show it examples, it adjusts a **model**, and the model then makes predictions about new cases.

## Kinds of learning

- **Supervised learning**: every example has a correct answer (a **label**).
  - **Classification** predicts a category: spam or not, cat or dog.
  - **Regression** predicts a number: a house price.
- **Unsupervised learning**: no labels; find structure, such as **clusters** of similar customers.
- **Reinforcement learning**: an agent learns from **rewards** by trying actions, as in game playing.

The inputs are **features** (area, rooms, district); the output is the **label** (price).

## Training and testing

Split the data: train the model on, say, 80 %, then measure it on the 20 % it has **never seen**. Only the test score tells you how it will do on new data.

- **Overfitting**: the model memorises the training data, noise included. High training score, much lower test score.
- **Underfitting**: the model is too simple. Both scores are low.
- A good fit scores well on both, with only a small gap.

## Measuring a classifier

A **confusion matrix** counts true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN).

| | Accuracy | Precision | Recall |
|---|---|---|---|
| Formula | $\dfrac{TP + TN}{\text{all}}$ | $\dfrac{TP}{TP + FP}$ | $\dfrac{TP}{TP + FN}$ |
| Question | how often right? | when it says yes, is it right? | of the real yeses, how many found? |

Accuracy can mislead: if 1 % of emails are spam, a model that never flags spam is 99 % accurate and useless.

## Worked example

A model learned $\text{price} = 2 \times \text{area} + 10$ (thousand dollars). A 60 m² flat: $2 \times 60 + 10 = 130$ thousand.

## Recap

- Supervised (classification, regression), unsupervised (clustering), reinforcement (rewards).
- Train on one part, test on unseen data.
- Overfitting: train ≫ test. Underfitting: both low.
- Accuracy, precision, recall.

## Check yourself

### Predicting tomorrow's temperature is:
- [ ] Classification
- [x] Regression
- [ ] Clustering
Why: The output is a number.

### Why must test data be kept separate from training data?
- [x] To measure how the model does on data it has never seen
- [ ] To save memory
- [ ] Because the model can only read it once
Why: Testing on training data hides overfitting.

### What is a label?
- [ ] A feature
- [x] The correct answer for an example
- [ ] The model's name
Why: Supervised learning needs labels.

## Final test

### A dataset has [[N]] examples, and [[p]] % are held out for testing. How many are used for training?
Given: N = 500..5000 step 500; p = one of 10, 20, 25, 30
- [x] [[N*(100 - p)/100]]
- [ ] [[N*p/100]]
- [ ] [[N]]
- [ ] [[N - p]]
Why: $[[100 - p]]\% \times [[N]] = [[N*(100 - p)/100]]$.

### A classifier has TP = [[tp]], FP = [[fp]], FN = [[fn]], TN = [[tn]]. What is its accuracy?
Given: tp = 20..90; fp = 1..20; fn = 1..20; tn = 20..90
- [x] [[round(100*(tp + tn)/(tp + fp + fn + tn), 1)]] %
- [ ] [[round(100*tp/(tp + fp), 1)]] %
- [ ] [[round(100*tp/(tp + fn), 1)]] %
- [ ] [[round(100*tp/(tp + fp + fn + tn), 1)]] %
Why: $(TP + TN) / \text{all} = [[tp + tn]] / [[tp + fp + fn + tn]] \approx [[round(100*(tp + tn)/(tp + fp + fn + tn), 1)]]\%$.

### A classifier has TP = [[tp]], FP = [[fp]], FN = [[fn]]. What is its [[pick(t, "precision", "recall")]]?
Given: tp = 20..90; fp = 1..30; fn = 1..30; t = 0..1
Require: fp != fn
- [x] [[pick(t, round(100*tp/(tp + fp), 1), round(100*tp/(tp + fn), 1))]] %
- [ ] [[pick(t, round(100*tp/(tp + fn), 1), round(100*tp/(tp + fp), 1))]] %
- [ ] [[round(100*tp/(tp + fp + fn), 1)]] %
- [ ] [[pick(t, round(100*fp/(tp + fp), 1), round(100*fn/(tp + fn), 1))]] %
Why: [[pick(t, "Precision = TP / (TP + FP)", "Recall = TP / (TP + FN)")]] = [[pick(t, round(100*tp/(tp + fp), 1), round(100*tp/(tp + fn), 1))]] %.

### A model scores [[tr]] % on training data and [[te]] % on test data. What is the most likely diagnosis?
Given: t = 0..2; j = 0..4; tr = pick(t, 95 + j, 55 + 2*j, 90 + j); te = pick(t, 60 + 3*j, 52 + 2*j, 87 + j)
- [x] [[pick(t, "Overfitting: it memorised the training data", "Underfitting: the model is too simple", "A good fit")]]
- [ ] [[pick(t, "Underfitting: the model is too simple", "A good fit", "Overfitting: it memorised the training data")]]
- [ ] [[pick(t, "A good fit", "Overfitting: it memorised the training data", "Underfitting: the model is too simple")]]
- [ ] The test set is too large
Why: [[pick(t, "A big gap between training and test", "Both scores are low", "Both scores are high and close")]].

### Which kind of learning fits: [[pick(t, "predicting a flat's price from its area", "deciding whether an email is spam", "grouping shoppers by behaviour with no labels", "a robot learning to walk from rewards and penalties", "predicting tomorrow's electricity demand in MW", "recognising handwritten digits 0–9")]]?
Given: t = 0..5
- [x] [[pick(t, "Supervised: regression", "Supervised: classification", "Unsupervised: clustering", "Reinforcement learning", "Supervised: regression", "Supervised: classification")]]
- [ ] [[pick(t, "Supervised: classification", "Unsupervised: clustering", "Reinforcement learning", "Supervised: regression", "Unsupervised: clustering", "Supervised: regression")]]
- [ ] [[pick(t, "Unsupervised: clustering", "Reinforcement learning", "Supervised: regression", "Supervised: classification", "Reinforcement learning", "Unsupervised: clustering")]]
- [ ] [[pick(t, "Reinforcement learning", "Supervised: regression", "Supervised: classification", "Unsupervised: clustering", "Supervised: classification", "Reinforcement learning")]]
Why: Numbers → regression; categories → classification; no labels → clustering; rewards → reinforcement.

### A model learned price = [[w]] × area + [[b]] (thousand dollars). What does it predict for [[x]] m²?
Given: w = 1..5; b = 5..50 step 5; x = 30..120 step 10
- [x] [[w*x + b]] thousand
- [ ] [[w*x]] thousand
- [ ] [[(w + b)*x]] thousand
- [ ] [[w + b*x]] thousand
Why: $[[w]] \times [[x]] + [[b]] = [[w*x + b]]$.

### What is a feature?
- [x] An input variable the model uses, like a flat's area
- [ ] The correct answer
- [ ] The model's accuracy
- [ ] A bug
Why: Features in, label out.

### What is overfitting?
- [ ] The model is too simple
- [x] The model memorises training data, including noise, and fails on new data
- [ ] The training set is too small to load
- [ ] The test score is higher than the training score
Why: Big gap between training and test.

### Why can accuracy be misleading?
- [ ] It is always too low
- [x] With rare positives, a model that always says "no" can still score highly
- [ ] It ignores true negatives
- [ ] It can't be computed
Why: Check precision and recall too.

### What does unsupervised learning do?
- [x] Finds structure in data without labels
- [ ] Learns without any data
- [ ] Learns from rewards
- [ ] Predicts labels
Why: Clustering is the classic example.

### Which matters more for a cancer screening test, where missing a case is dangerous?
- [ ] Precision
- [x] Recall
- [ ] Training speed
- [ ] Model size
Why: Recall is the share of real cases found.

### What is a model in machine learning?
- [ ] The dataset
- [x] The learned function that maps inputs to predictions
- [ ] The computer it runs on
- [ ] The programmer
Why: Training adjusts its parameters.

### How can you reduce overfitting?
- [x] Use more training data or a simpler model
- [ ] Test on the training data
- [ ] Train for much longer
- [ ] Remove the test set
Why: The model then can't just memorise.

### What is a false positive?
- [ ] A real case the model missed
- [x] A case the model flagged that is actually negative
- [ ] A correct "yes"
- [ ] A correct "no"
Why: Like a real email sent to spam.
