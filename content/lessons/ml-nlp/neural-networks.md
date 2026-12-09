---
title: Neural networks and backpropagation
word: neural network
week: 7
topic: Perceptrons, multilayer networks, activation functions, backpropagation and PyTorch basics
tier: hard
minutes: 8
---
## Core idea

A **neural network** stacks many simple units. Each **neuron** computes a weighted sum of its inputs plus a bias and passes it through a nonlinear **activation function**. Layers of such neurons can approximate almost any function, learning their own features from raw data: edges and shapes from pixels, patterns from words. They are trained, like linear regression, by gradient descent; **backpropagation** computes the gradients efficiently.

## The perceptron

Rosenblatt's **perceptron** (1958) is one neuron with a step activation: output 1 if $w \cdot x + b > 0$, else 0. Its learning rule, for each misclassified example with target $y$ and output $\hat{y}$:

$$w \leftarrow w + \eta\,(y - \hat{y})\,x, \qquad b \leftarrow b + \eta\,(y - \hat{y})$$

It learns any linearly separable problem but famously cannot learn **XOR**, which needs a hidden layer.

## Multilayer networks

A **multilayer perceptron** (MLP) has an input layer, one or more **hidden layers** and an output layer. A fully connected layer from $n_{in}$ to $n_{out}$ units computes $h = f(Wx + b)$ and has $n_{in} \cdot n_{out} + n_{out}$ parameters (weights plus biases).

Common activations:

| Function | Formula | Use |
|---|---|---|
| ReLU | $\max(0, z)$ | default for hidden layers |
| sigmoid | $1/(1 + e^{-z})$ | binary output probability |
| tanh | $(e^z - e^{-z})/(e^z + e^{-z})$ | outputs in $(-1, 1)$ |
| softmax | $e^{z_i}/\sum_j e^{z_j}$ | multi-class output |

Without nonlinear activations, any stack of layers collapses into one linear function.

## Backpropagation

Training repeats: a **forward pass** computes the predictions and the loss; a **backward pass** applies the **chain rule** from the output back to every weight; then an optimiser (SGD, **Adam**) updates the weights. For a neuron $a = f(z)$, $z = wx + b$: $\dfrac{\partial L}{\partial w} = \dfrac{\partial L}{\partial a} \cdot f'(z) \cdot x$. One pass over the whole training set is an **epoch**. Deep networks need care: sigmoids saturate and cause **vanishing gradients** (ReLU helps), and regularisation such as dropout fights overfitting (week 8).

## PyTorch basics

```python
import torch.nn as nn
model = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
for X, y in loader:
    loss = nn.functional.cross_entropy(model(X), y)
    opt.zero_grad(); loss.backward(); opt.step()
```

**Tensors** are multi-dimensional arrays that can live on a GPU; **autograd** records operations so `loss.backward()` computes all gradients.

## Worked example

The network above: $4 \cdot 16 + 16 = 80$ and $16 \cdot 3 + 3 = 51$ parameters, 131 in total. A ReLU neuron with $w = (2, -1)$, $b = 0.5$, $x = (1, 3)$: $z = -0.5$, output $0$.

## Recap

- Neuron: $f(w \cdot x + b)$; perceptron rule $w \mathrel{+}= \eta(y - \hat{y})x$; XOR needs hidden layers.
- Dense layer parameters: $n_{in} n_{out} + n_{out}$.
- ReLU, sigmoid, tanh, softmax; nonlinearity is essential.
- Forward pass, loss, backward pass (chain rule), optimiser step; epochs.

## Check yourself

### Why do neural networks need nonlinear activation functions?
- [x] Without them, stacked layers collapse into a single linear function
- [ ] To make training faster only
- [ ] Linear functions can't be computed on GPUs
Why: Nonlinearity lets them model complex patterns.

### What does backpropagation compute?
- [ ] The predictions
- [x] The gradients of the loss with respect to every weight
- [ ] The best learning rate
Why: It applies the chain rule backwards through the layers.

### Which problem can't a single perceptron learn?
- [ ] AND
- [ ] OR
- [x] XOR
Why: XOR isn't linearly separable.

## Final test

### A fully connected network has layer sizes [[a]] → [[b]] → [[c]] → [[d]] (input, two hidden, output), with biases. How many trainable parameters does it have?
Given: a = 2..30; b = 4..64; c = 4..32; d = 1..10
- [x] [[a*b + b + b*c + c + c*d + d]]
- [ ] [[a*b + b*c + c*d]]
- [ ] [[a + b + c + d]]
- [ ] [[(a + 1)*b + (b + 1)*c]]
Why: Each layer has $n_{in} n_{out}$ weights plus $n_{out}$ biases: $[[a*b + b]] + [[b*c + c]] + [[c*d + d]] = [[a*b + b + b*c + c + c*d + d]]$.

### A neuron has weights $([[w1]], [[w2]])$, bias [[b]] and [[pick(t, "ReLU", "sigmoid", "step (perceptron)")]] activation. What does it output for $x = ([[x1]], [[x2]])$?
Given: t = 0..2; w1 = -3..3; w2 = -3..3; b = -4..4; x1 = -2..4; x2 = -2..4
Require: w1 != 0 and w2 != 0 and w1*x1 + w2*x2 + b != 0
- [x] [[pick(t, max(0, w1*x1 + w2*x2 + b), round(1/(1 + exp(-(w1*x1 + w2*x2 + b))), 3), if(w1*x1 + w2*x2 + b > 0, 1, 0))]]
- [ ] [[pick(t, if(w1*x1 + w2*x2 + b > 0, -(w1*x1 + w2*x2 + b), w1*x1 + w2*x2 + b), round(1/(1 + exp(w1*x1 + w2*x2 + b)), 3), if(w1*x1 + w2*x2 + b > 0, 0, 1))]]
- [ ] [[pick(t, abs(w1*x1 + w2*x2 + b) + 1, w1*x1 + w2*x2 + b, max(0, w1*x1 + w2*x2 + b) + 2)]]
- [ ] [[pick(t, max(0, w1*x1 + w2*x2), round(1/(1 + exp(-(w1*x1 + w2*x2))), 3), -1)]]
Why: $z = [[w1]] \cdot [[x1]] + [[w2]] \cdot [[x2]] + [[b]] = [[w1*x1 + w2*x2 + b]]$; then [[pick(t, "ReLU gives max(0, z)", "σ(z) = 1/(1 + e^(−z))", "the step gives 1 if z > 0, else 0")]].

### A perceptron with learning rate $\eta = [[eta]]$ has weights $([[w1]], [[w2]])$. On the example $x = ([[x1]], [[x2]])$ with target $y = [[y]]$, it outputs $\hat{y} = [[1 - y]]$. What are the new weights?
Given: eta = one of 0.1, 0.5, 1; w1 = -3..3; w2 = -3..3; x1 = 1..4; x2 = -3..3; y = 0..1
Require: x2 != 0
- [x] ([[w1 + eta*(2*y - 1)*x1]], [[w2 + eta*(2*y - 1)*x2]])
- [ ] ([[w1 - eta*(2*y - 1)*x1]], [[w2 - eta*(2*y - 1)*x2]])
- [ ] ([[w1 + eta*(2*y - 1)]], [[w2 + eta*(2*y - 1)]])
- [ ] ([[w1 + (2*y - 1)*x1]], [[w2 + (2*y - 1)*x2]])
Why: $y - \hat{y} = [[2*y - 1]]$, so $w \leftarrow w + [[eta]] \times ([[2*y - 1]]) \times x$.

### A neuron computes $a = \sigma(z)$ with $z = wx + b$. For one example $x = [[x]]$, the backward pass has reached $\partial L/\partial a = [[g]]$, and $a = [[a]]$. What is $\partial L/\partial w$? (Use $\sigma'(z) = a(1 - a)$.)
Given: x = 1..5; g = -3..3; a = one of 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8
Require: g != 0
- [x] [[round(g*a*(1 - a)*x, 4)]]
- [ ] [[round(g*a*(1 - a), 4)]]
- [ ] [[round(g*x, 4)]]
- [ ] [[round(g*a*x, 4)]]
Why: Chain rule: $[[g]] \times [[a]](1 - [[a]]) \times [[x]] = [[round(g*a*(1 - a)*x, 4)]]$.

### Which activation function fits: [[pick(t, "the default choice for hidden layers in deep networks", "the output of a binary classifier giving one probability", "the output layer choosing one of 10 digit classes", "hidden units whose outputs should lie between −1 and 1", "avoiding saturation for positive inputs in a 50-layer network", "the probability that an email is spam", "probabilities over 5 sentiment labels that sum to 1", "a zero-centred, S-shaped hidden activation used in classic RNNs")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "ReLU", "Sigmoid", "Softmax", "tanh")]]
- [ ] [[pick((L + 1) % 4, "ReLU", "Sigmoid", "Softmax", "tanh")]]
- [ ] [[pick((L + 2) % 4, "ReLU", "Sigmoid", "Softmax", "tanh")]]
- [ ] [[pick((L + 3) % 4, "ReLU", "Sigmoid", "Softmax", "tanh")]]
Why: ReLU for hidden layers; sigmoid for one probability; softmax for many classes; tanh for zero-centred outputs in (−1, 1).

### A dataset of [[n]] examples is trained with batch size [[bs]] for [[e]] epochs. How many weight updates (optimiser steps) happen?
Given: n = one of 1000, 2000, 6000, 10000, 60000; bs = one of 20, 50, 100, 250; e = 2..20
- [x] [[e*ceil(n/bs)]]
- [ ] [[ceil(n/bs)]]
- [ ] [[e*n]]
- [ ] [[e*bs]]
Why: Each epoch has $[[n]]/[[bs]] = [[ceil(n/bs)]]$ batches, one step each: $[[e]] \times [[ceil(n/bs)]] = [[e*ceil(n/bs)]]$.

### What is an epoch?
- [ ] One weight update
- [x] One full pass over the training set
- [ ] One layer of the network
- [ ] One neuron
Why: Training usually runs many epochs.

### What causes vanishing gradients?
- [x] Multiplying many small derivatives (e.g. of saturated sigmoids) through deep layers
- [ ] Too large a learning rate
- [ ] Using ReLU
- [ ] Too much data
Why: Early layers then barely learn.

### What does `loss.backward()` do in PyTorch?
- [ ] Updates the weights
- [x] Computes the gradients of the loss for all parameters with autograd
- [ ] Loads the data
- [ ] Resets the model
Why: `opt.step()` then applies the update.

### Why call `opt.zero_grad()` each step?
- [ ] To reset the weights
- [x] PyTorch accumulates gradients, so old ones must be cleared
- [ ] To speed up the GPU
- [ ] To compute the loss
Why: Otherwise gradients from earlier batches add up.

### What is a tensor?
- [ ] A type of neuron
- [x] A multi-dimensional array, which can live on a GPU and track gradients
- [ ] A loss function
- [ ] An optimiser
Why: Scalars, vectors and matrices are special cases.

### What is Adam?
- [ ] An activation function
- [x] A gradient-based optimiser with adaptive per-parameter step sizes
- [ ] A dataset
- [ ] A layer type
Why: It's a popular default.

### Why can neural networks learn useful features themselves?
- [ ] They are given the features by hand
- [x] Hidden layers learn intermediate representations from raw data during training
- [ ] They memorise the data
- [ ] They use decision trees
Why: That's the "deep" in deep learning.

### What does the universal approximation theorem say?
- [ ] Networks always generalise
- [x] A network with one large enough hidden layer can approximate any continuous function
- [ ] Training always finds the global minimum
- [ ] Every function is linear
Why: It says nothing about how easy training is.
