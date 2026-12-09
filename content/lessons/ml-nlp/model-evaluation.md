---
title: Evaluating models
word: precision
week: 4
topic: Train/validation/test splits, cross-validation, confusion matrices, precision, recall and F1
tier: hard
minutes: 8
---
## Core idea

A model is only as trustworthy as its evaluation. Two mistakes are common: measuring on data the model has already seen, and using a metric that hides what matters. A cancer screen that says "healthy" to everyone is 99 % accurate if 1 % of patients are ill, and useless. Good evaluation uses honest data splits and metrics that match the cost of each kind of error.

## Honest splits

- **Training set**: fit the model's parameters.
- **Validation set**: compare models and tune **hyperparameters** (settings chosen before training, like $k$ in k-NN or the learning rate).
- **Test set**: used once, at the end, for the final estimate.

With little data, **k-fold cross-validation** splits the data into $k$ folds; each fold serves once as validation while the other $k - 1$ train, and the $k$ scores are averaged. With $n$ examples, each model trains on $n(k-1)/k$ of them. **Stratified** folds keep class proportions equal. Watch for **data leakage**: information from the validation or test data (or from the future, in time series) sneaking into training.

## The confusion matrix

For a binary classifier, with "positive" the class we're looking for:

| | predicted positive | predicted negative |
|---|---|---|
| **actually positive** | true positive (TP) | false negative (FN) |
| **actually negative** | false positive (FP) | true negative (TN) |

- **Accuracy** $= \dfrac{TP + TN}{\text{all}}$
- **Precision** $= \dfrac{TP}{TP + FP}$: of the predicted positives, how many were right?
- **Recall** (sensitivity) $= \dfrac{TP}{TP + FN}$: of the actual positives, how many did we find?
- **Specificity** $= \dfrac{TN}{TN + FP}$
- **F1** $= \dfrac{2 \cdot P \cdot R}{P + R}$, the harmonic mean of precision and recall.

## Choosing a metric

When classes are **imbalanced**, accuracy misleads; compare with the **baseline** that always predicts the majority class. Choose by the cost of errors: a spam filter needs high **precision** (losing real email is bad); disease screening needs high **recall** (missing a patient is worse than a false alarm). Moving the classifier's threshold trades one for the other; the **ROC curve** plots recall against the false-positive rate over all thresholds, and its area (**AUC**) summarises it: 0.5 is guessing, 1 is perfect. For regression, report MAE/RMSE and $R^2 = 1 - \dfrac{SS_{res}}{SS_{tot}}$.

## Worked example

A fraud model on 1,000 transactions: TP = 40, FN = 10, FP = 60, TN = 890. Accuracy $= 930/1000 = 93\%$; precision $= 40/100 = 0.4$; recall $= 40/50 = 0.8$; F1 $= 2(0.4)(0.8)/1.2 \approx 0.533$. Always predicting "not fraud" would score 95 % accuracy with zero recall.

## Recap

- Train / validation / test; k-fold and stratified cross-validation; avoid leakage.
- TP, FP, FN, TN; accuracy, precision, recall, specificity, F1.
- Imbalance: compare with the majority baseline; pick metrics by error cost.
- Thresholds, ROC and AUC; $R^2$ for regression.

## Check yourself

### What does recall measure?
- [x] The share of actual positives the model found
- [ ] The share of predicted positives that were right
- [ ] The overall share of correct predictions
Why: $TP/(TP + FN)$.

### What is the validation set for?
- [ ] The final, one-time performance estimate
- [x] Comparing models and tuning hyperparameters
- [ ] Training the weights
Why: The test set is kept for the very end.

### Why is accuracy misleading on imbalanced data?
- [ ] It is always 0
- [x] Predicting the majority class everywhere scores high while finding no positives
- [ ] It can't be computed
Why: Compare with the majority baseline.

## Final test

### A classifier's confusion matrix: TP = [[tp]], FP = [[fp]], FN = [[fn]], TN = [[tn]]. What is its [[pick(t, "precision", "recall", "accuracy", "specificity")]]?
Given: t = 0..3; tp = 10..90; fp = 3..60; fn = 3..60; tn = 50..900
Require: fp != fn
- [x] [[round(pick(t, tp/(tp + fp), tp/(tp + fn), (tp + tn)/(tp + fp + fn + tn), tn/(tn + fp)), 3)]]
- [ ] [[round(pick(t, tp/(tp + fn), tp/(tp + fp), tp/(tp + fp + fn + tn), tn/(tn + fn)), 3)]]
- [ ] [[round(pick(t, fp/(tp + fp), fn/(tp + fn), (fp + fn)/(tp + fp + fn + tn), fp/(tn + fp)), 3)]]
- [ ] [[round(pick(t, tp/(tp + fp + fn), tn/(tn + fn), tn/(tp + fp + fn + tn), tp/(tp + fn)), 3)]]
Why: [[pick(t, "Precision = TP/(TP + FP) = " + tp + "/" + (tp + fp), "Recall = TP/(TP + FN) = " + tp + "/" + (tp + fn), "Accuracy = (TP + TN)/all = " + (tp + tn) + "/" + (tp + fp + fn + tn), "Specificity = TN/(TN + FP) = " + tn + "/" + (tn + fp))]].

### A model has precision [[p]] and recall [[r]]. What is its F1 score?
Given: p = one of 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9; r = one of 0.2, 0.4, 0.5, 0.6, 0.75, 0.9, 0.95
Require: p != r
- [x] [[round(2*p*r/(p + r), 3)]]
- [ ] [[round((p + r)/2, 3)]]
- [ ] [[round(p*r, 3)]]
- [ ] [[round(sqrt(p*r), 3)]]
Why: $F_1 = 2PR/(P + R) = 2 \cdot [[p]] \cdot [[r]] / [[p + r]] \approx [[round(2*p*r/(p + r), 3)]]$, the harmonic mean, which stays low if either is low.

### A dataset has [[n]] examples, of which [[pos]] are positive. What accuracy does a model get that always predicts "negative", and what is its recall?
Given: n = one of 500, 1000, 2000, 5000, 10000; pc = 1..15; pos = n*pc/100
- [x] Accuracy [[round(100*(n - pos)/n, 1)]] %, recall 0
- [ ] Accuracy [[round(100*pos/n, 1)]] %, recall 0
- [ ] Accuracy [[round(100*(n - pos)/n, 1)]] %, recall 1
- [ ] Accuracy 50 %, recall 0.5
Why: All [[n - pos]] negatives are right, so accuracy is high, but none of the [[pos]] positives is found: recall $= 0/[[pos]] = 0$.

### [[k]]-fold cross-validation is run on [[n]] examples. How many examples does each model train on, and how many models are trained?
Given: k = one of 3, 4, 5, 8, 10; n = one of 400, 800, 1200, 2000, 4000
Require: n % k == 0
- [x] [[n*(k - 1)/k]] examples, [[k]] models
- [ ] [[n/k]] examples, [[k]] models
- [ ] [[n*(k - 1)/k]] examples, 1 model
- [ ] [[n]] examples, [[k]] models
Why: Each fold of [[n/k]] examples is held out once, so each model trains on the other [[k - 1]] folds: $[[n]] \times [[k - 1]]/[[k]] = [[n*(k - 1)/k]]$.

### Which metric matters most here: [[pick(t, "a spam filter, where sending a real email to spam is very costly", "a cancer screening test, where missing a sick patient is very costly", "a search engine's first results page, where irrelevant links annoy users", "an airport scanner for weapons, where missing a weapon is unacceptable", "a system that automatically blocks bank cards it thinks are stolen, angering customers when wrong", "a model flagging possible fraud for human review, where missed fraud is expensive")]]?
Given: t = 0..5; L = pick(t, 0, 1, 0, 1, 0, 1)
- [x] [[pick(L, "Precision", "Recall")]]
- [ ] [[pick(1 - L, "Precision", "Recall")]]
- [ ] Accuracy, because it's always best
- [ ] Training loss
Why: High precision avoids false positives; high recall avoids false negatives. Choose by which error costs more.

### A regression model has residual sum of squares [[rs]] and total sum of squares [[ts]]. What is $R^2$?
Given: ts = 200..1000; q = 5..95; rs = round(ts*q/100)
- [x] [[round(1 - rs/ts, 3)]]
- [ ] [[round(rs/ts, 3)]]
- [ ] [[round(1 - ts/rs, 3)]]
- [ ] [[round(sqrt(1 - rs/ts), 3)]]
Why: $R^2 = 1 - SS_{res}/SS_{tot} = 1 - [[rs]]/[[ts]] \approx [[round(1 - rs/ts, 3)]]$: the share of variance explained.

### What is a hyperparameter?
- [ ] A weight learned by gradient descent
- [x] A setting chosen before training, such as k in k-NN or the learning rate
- [ ] A very large parameter
- [ ] A test-set label
Why: It's tuned with the validation set.

### What is data leakage?
- [x] Information from validation/test data or the future entering training, inflating scores
- [ ] Losing files from disk
- [ ] A memory leak
- [ ] Using too little data
Why: E.g. scaling with statistics computed on the whole dataset.

### What does an AUC of 0.5 mean?
- [ ] A perfect classifier
- [x] No better than random guessing
- [ ] Half the data is missing
- [ ] Precision is 0.5
Why: AUC = 1 is perfect ranking.

### Why use stratified folds?
- [ ] To make folds of different sizes
- [x] To keep each fold's class proportions like the whole dataset's
- [ ] To sort the data
- [ ] To remove the test set
Why: A fold with no positives would give meaningless scores.

### What is a false negative?
- [ ] A correct negative prediction
- [x] An actual positive that the model predicted as negative
- [ ] A negative number
- [ ] A false positive
Why: The positive case was missed.

### What happens when you lower a classifier's decision threshold?
- [ ] Nothing
- [x] More examples are predicted positive: recall rises, precision usually falls
- [ ] Precision rises and recall falls
- [ ] The model retrains
Why: Thresholds trade precision for recall.

### Why use the test set only once at the end?
- [ ] It's expensive
- [x] Repeatedly tuning on it makes it part of training, so its score becomes optimistic
- [ ] It would be deleted
- [ ] Models forget it
Why: That's what the validation set is for.

### Why is F1 a harmonic mean rather than an arithmetic mean?
- [ ] It's easier to compute
- [x] So a model can't get a good score with one metric high and the other near zero
- [ ] It's always larger
- [ ] Tradition only
Why: Precision 1 and recall 0 gives F1 = 0, not 0.5.
