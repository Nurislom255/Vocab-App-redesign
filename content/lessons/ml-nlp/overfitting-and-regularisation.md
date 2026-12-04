---
title: Overfitting, regularisation and the bias–variance trade-off
word: regularisation
week: 8
topic: Bias and variance, L1 and L2 regularisation, dropout, early stopping and data augmentation
tier: full
minutes: 6
---
## Core idea

A model can fail in two opposite ways. Too simple, and it misses the pattern (**underfitting**). Too flexible, and it learns the noise of its training data along with the pattern (**overfitting**): excellent training scores, poor scores on new data. **Regularisation** is the toolbox for keeping flexible models from overfitting.

## Bias and variance

- **High bias** (underfitting): training error is high, and validation error is about as high. Fix: a more complex model, better features, less regularisation, longer training.
- **High variance** (overfitting): training error is low but validation error is much higher. Fix: more data, a simpler model, more regularisation, early stopping.

As complexity grows, bias falls and variance rises; the best model balances them. **Learning curves** (error against training-set size) show which problem you have: a persistent gap means variance; both curves high and close means bias.

## L2 and L1 regularisation

Add a penalty on large weights to the loss:

$$L_{\text{total}} = L_{\text{data}} + \lambda \sum_j w_j^2 \quad (\text{L2, ridge}) \qquad L_{\text{data}} + \lambda \sum_j |w_j| \quad (\text{L1, lasso})$$

The strength $\lambda$ is a hyperparameter: $\lambda = 0$ means no regularisation; very large $\lambda$ forces weights towards 0 and underfits. L2 shrinks all weights smoothly (in neural networks it's called **weight decay**); L1 drives many weights exactly to 0, performing **feature selection**.

## Regularising neural networks

- **Dropout**: during training, each unit is switched off with probability $p$, so the network can't rely on any single unit. With "inverted" dropout the kept activations are scaled by $1/(1-p)$; at test time all units are used, unscaled.
- **Early stopping**: track validation loss each epoch and keep the weights from the epoch where it was lowest, stopping after it has failed to improve for a set number of epochs (the **patience**).
- **Data augmentation**: create new training examples by transforming existing ones (flipping or cropping images, replacing words with synonyms).
- **Batch normalisation** and smaller architectures also help.

## Worked example

Weights $(3, -2, 0.5)$, $\lambda = 0.1$: L2 penalty $= 0.1(9 + 4 + 0.25) = 1.325$; L1 penalty $= 0.1(3 + 2 + 0.5) = 0.55$. Training error 2 %, validation 15 %: high variance, so regularise or add data.

## Recap

- Underfitting = high bias; overfitting = high variance; learning curves diagnose.
- L2 $\lambda\sum w^2$ shrinks; L1 $\lambda\sum|w|$ zeroes weights; tune $\lambda$.
- Dropout, early stopping with patience, data augmentation.

## Check yourself

### Training error 1 %, validation error 20 %. What is the problem?
- [x] Overfitting (high variance)
- [ ] Underfitting (high bias)
- [ ] The model is perfect
Why: The large gap shows poor generalisation.

### What does L1 regularisation tend to do?
- [ ] Make all weights equal
- [x] Set many weights exactly to zero
- [ ] Increase every weight
Why: It performs feature selection.

### What happens if λ is far too large?
- [ ] The model overfits
- [x] Weights are pushed to zero and the model underfits
- [ ] Nothing changes
Why: The penalty dominates the data loss.

## Final test

### A model has weights $([[w1]], [[w2]], [[w3]])$ and $\lambda = [[lam]]$. What is the [[pick(t, "L2 (ridge)", "L1 (lasso)")]] penalty?
Given: t = 0..1; w1 = -5..5; w2 = -5..5; w3 = -5..5; lam = one of 0.01, 0.1, 0.5, 1, 2
Require: w1 != 0 and w2 != 0 and w3 != 0 and abs(w1) + abs(w2) + abs(w3) != w1^2 + w2^2 + w3^2
- [x] [[pick(t, lam*(w1^2 + w2^2 + w3^2), lam*(abs(w1) + abs(w2) + abs(w3)))]]
- [ ] [[pick(t, lam*(abs(w1) + abs(w2) + abs(w3)), lam*(w1^2 + w2^2 + w3^2))]]
- [ ] [[pick(t, lam*(w1 + w2 + w3)^2, lam*abs(w1 + w2 + w3))]]
- [ ] [[pick(t, w1^2 + w2^2 + w3^2, abs(w1) + abs(w2) + abs(w3))]]
Why: [[pick(t, "L2 = λ Σ w² = " + lam + " × " + (w1^2 + w2^2 + w3^2), "L1 = λ Σ |w| = " + lam + " × " + (abs(w1) + abs(w2) + abs(w3)))]].

### Training error is [[tr]] % and validation error is [[va]] %; a human expert makes about [[hu]] % errors. What is the main problem and a sensible fix?
Given: s = 0..1; hu = 1..5; tr = if(s == 0, hu + 10 + floor(hu*3), hu + 1); va = if(s == 0, tr + 2, tr + 12 + hu*2)
- [x] [[pick(s, "High bias (underfitting): use a bigger model or better features", "High variance (overfitting): add data or regularise more")]]
- [ ] [[pick(1 - s, "High bias (underfitting): use a bigger model or better features", "High variance (overfitting): add data or regularise more")]]
- [ ] No problem: the model is as good as it can be
- [ ] The validation set is too large: shrink it
Why: [[pick(s, "Training error is already far above the expert level, and validation is close to training: the model can't fit the pattern.", "Training error is near the expert level but validation is much worse: the model doesn't generalise.")]]

### With dropout rate $p = [[p]]$ in a layer of [[n]] units, about how many units are active per training step, and by what factor does inverted dropout scale them?
Given: p = one of 0.1, 0.2, 0.25, 0.5; n = one of 100, 200, 400, 512, 1000
- [x] [[n*(1 - p)]] units, scaled by [[round(1/(1 - p), 3)]]
- [ ] [[n*p]] units, scaled by [[round(1/p, 3)]]
- [ ] [[n*(1 - p)]] units, scaled by [[1 - p]]
- [ ] [[n]] units, scaled by 1
Why: Each unit survives with probability $1 - p = [[1 - p]]$, so about [[n*(1 - p)]] stay on; scaling by $1/(1 - p)$ keeps the expected activation the same.

### Validation loss per epoch is: [[v1]], [[v2]], [[v3]], [[v4]], [[v5]], [[v6]], [[v7]]. With early stopping, which epoch's weights are kept?
Given: v1 = one of 0.9, 0.95; v2 = one of 0.7, 0.75; v3 = one of 0.6, 0.62; k = 0..2; v4 = if(k == 0, 0.58, if(k == 1, 0.55, 0.61)); v5 = if(k == 2, 0.57, 0.61); v6 = if(k == 1, 0.59, 0.66); v7 = if(k == 2, 0.6, 0.7)
- [x] Epoch [[if(k == 2, 5, 4)]]
- [ ] Epoch 7
- [ ] Epoch [[if(k == 2, 4, 3)]]
- [ ] Epoch 1
Why: Keep the weights from the epoch with the lowest validation loss ([[if(k == 2, v5, v4)]]); later epochs are overfitting.

### Which technique is described: [[pick(t, "adding λ times the sum of squared weights to the loss", "randomly switching off half the hidden units during each training step", "stopping training when validation loss hasn't improved for 5 epochs", "training on randomly flipped and cropped copies of each photo", "a penalty on absolute weight values that leaves many weights exactly 0", "weight decay in a neural network optimiser", "keeping the checkpoint with the best validation score", "replacing words with synonyms to create extra training sentences")]]?
Given: t = 0..7; L = pick(t, 0, 2, 3, 4, 1, 0, 3, 4)
- [x] [[pick(L, "L2 regularisation", "L1 regularisation", "Dropout", "Early stopping", "Data augmentation")]]
- [ ] [[pick((L + 1) % 5, "L2 regularisation", "L1 regularisation", "Dropout", "Early stopping", "Data augmentation")]]
- [ ] [[pick((L + 2) % 5, "L2 regularisation", "L1 regularisation", "Dropout", "Early stopping", "Data augmentation")]]
- [ ] [[pick((L + 4) % 5, "L2 regularisation", "L1 regularisation", "Dropout", "Early stopping", "Data augmentation")]]
Why: Each technique limits how closely the model can fit noise in the training data.

### What is overfitting?
- [ ] Training for too short a time
- [x] Learning noise in the training data, so performance on new data is poor
- [ ] Using too few features
- [ ] A model that is too simple
Why: Training scores look great; validation scores don't.

### What usually helps most against high variance?
- [x] More training data
- [ ] A more complex model
- [ ] Less regularisation
- [ ] Removing the validation set
Why: Noise averages out with more examples.

### What does a learning curve plot?
- [ ] Learning rate against time
- [x] Training and validation error against training-set size
- [ ] Weights against features
- [ ] The number of layers
Why: The gap and level reveal bias or variance.

### Is dropout used at test time?
- [ ] Yes, with the same rate
- [x] No; all units are used at test time
- [ ] Only for the output layer
- [ ] Only on GPUs
Why: Inverted dropout scales during training so no change is needed later.

### What is the patience in early stopping?
- [ ] The learning rate
- [x] How many epochs without improvement to wait before stopping
- [ ] The batch size
- [ ] The number of layers
Why: Validation loss is noisy, so one bad epoch shouldn't stop training.

### What is the bias–variance trade-off?
- [ ] Bias and variance always fall together
- [x] More complex models lower bias but raise variance, so the best model balances them
- [ ] Variance doesn't depend on the model
- [ ] Only bias matters
Why: Total error includes both.

### What is weight decay?
- [ ] Deleting old models
- [x] L2 regularisation applied through the optimiser, shrinking weights each step
- [ ] Lowering the learning rate
- [ ] Removing layers
Why: It's the deep-learning name for ridge's penalty.

### Why does L1 perform feature selection?
- [ ] It adds features
- [x] It pushes the weights of unhelpful features exactly to zero
- [ ] It sorts features by name
- [ ] It squares the weights
Why: The absolute-value penalty has a corner at 0.

### When is data augmentation appropriate?
- [ ] When transformations change the correct label
- [x] When transformations keep the label valid, like flipping a photo of a cat
- [ ] Only for tabular data
- [ ] Never for images
Why: Flipping a "6" into a "9" would break the label.

### Training and validation errors are both high and close together. What should you try?
- [ ] More regularisation
- [x] A more complex model or better features
- [ ] Less data
- [ ] Early stopping sooner
Why: That's high bias.
