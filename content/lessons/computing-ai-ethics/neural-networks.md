---
title: Neural networks and generative AI
word: neural network
week: 9
topic: Neural networks and generative AI
tier: full
minutes: 5
---
## Core idea

A **neural network** is a machine-learning model built from many simple units, **neurons**, arranged in **layers**. Each neuron does very little; together, with millions or billions of tuned numbers, they recognise images, translate languages and generate text.

## One neuron

A neuron multiplies each input by a **weight**, adds a **bias**, and passes the sum through an **activation function**:

$$y = f(w_1x_1 + w_2x_2 + \dots + b)$$

Common activations: **ReLU** $f(z) = \max(0, z)$, and the **sigmoid** $\sigma(z) = \dfrac{1}{1 + e^{-z}}$, which squeezes any number into 0–1.

## Layers

Inputs feed a **hidden layer**, which feeds the next layer, and so on to the **output layer**. A fully connected layer with $n$ inputs and $m$ neurons has $n \times m$ weights plus $m$ biases: these are the **parameters**. "Deep" learning simply means many layers.

## Training

1. Run examples through the network and compare its outputs with the right answers using a **loss** (error) function.
2. **Backpropagation** works out how much each weight contributed to the error: its **gradient**.
3. **Gradient descent** nudges every weight against its gradient: $w \leftarrow w - \eta \cdot g$, where $\eta$ is the **learning rate**.
4. Repeat over the whole dataset many times (each pass is an **epoch**).

## Generative AI

- **Large language models (LLMs)** are huge networks trained to predict the **next token** (a word or word piece; about 0.75 English words per token) on vast amounts of text. Answering a question is repeated next-token prediction. They can sound confident while being wrong: **hallucination**.
- **Image generators** (diffusion models) learn to remove noise from images; starting from pure noise and a text prompt, they "denoise" step by step into a new picture.

## Worked example

Inputs $x = (2, -1)$, weights $(3, 4)$, bias $1$: $z = 6 - 4 + 1 = 3$, ReLU gives $3$. With bias $-5$: $z = -3$, ReLU gives $0$.

## Recap

- Neuron: weighted sum + bias → activation (ReLU, sigmoid).
- Layer parameters: $n \times m$ weights + $m$ biases.
- Train with loss, backpropagation, gradient descent.
- LLMs predict the next token; diffusion models denoise.

## Check yourself

### What does ReLU do to a negative input?
- [x] Outputs 0
- [ ] Outputs the input unchanged
- [ ] Outputs 1
Why: $\max(0, z)$.

### What does an LLM do at each step?
- [ ] Looks up the answer in a database
- [x] Predicts the next token
- [ ] Searches the web
Why: Text is generated one token at a time.

### What is a hallucination?
- [x] A confident but false output from a generative model
- [ ] A training crash
- [ ] An image filter
Why: Always check facts an LLM gives you.

## Final test

### A ReLU neuron has inputs $([[x1]], [[x2]])$, weights $([[w1]], [[w2]])$ and bias $[[b]]$. What is its output?
Given: x1 = -3..3; x2 = -3..3; w1 = -4..4; w2 = -4..4; b = -5..5
Require: x1 != 0 and x2 != 0 and w1 != 0 and w2 != 0
- [x] $[[max(0, w1*x1 + w2*x2 + b)]]$
- [ ] $[[w1*x1 + w2*x2]]$
- [ ] $[[w1*x1 + w2*x2 + b + 1]]$
- [ ] $[[x1 + x2 + w1 + w2 + b]]$
Why: $z = [[w1*x1]] [[+w2*x2]] [[+b]] = [[w1*x1 + w2*x2 + b]]$; ReLU gives $\max(0, z) = [[max(0, w1*x1 + w2*x2 + b)]]$.

### How many parameters does a fully connected layer with [[n]] inputs and [[m]] neurons have?
Given: n = 2..50; m = 2..20
- [x] [[n*m + m]]
- [ ] [[n*m]]
- [ ] [[n + m]]
- [ ] [[(n + 1)*(m + 1)]]
Why: $[[n]] \times [[m]] = [[n*m]]$ weights plus [[m]] biases.

### A network has layers of sizes [[a]] → [[b]] → [[c]], fully connected. How many parameters in total?
Given: a = 2..10; b = 3..10; c = 1..5
- [x] [[a*b + b + b*c + c]]
- [ ] [[a*b + b*c]]
- [ ] [[a*b*c]]
- [ ] [[a + b + c]]
Why: First layer $[[a]] \times [[b]] + [[b]] = [[a*b + b]]$; second $[[b]] \times [[c]] + [[c]] = [[b*c + c]]$.

### A weight is $[[w]]$, its gradient is $[[g]]$ and the learning rate is $[[eta]]$. What is the weight after one gradient-descent step?
Given: w = -5..5; g = -10..10; eta = one of 0.1, 0.5, 0.01
Require: g != 0
- [x] $[[w - eta*g]]$
- [ ] $[[w + eta*g]]$
- [ ] $[[w - g]]$
- [ ] $[[eta*g]]$
Why: $w - \eta g = [[w]] - [[eta]] \times ([[g]]) = [[w - eta*g]]$.

### About how many tokens is an English text of [[W]] words (about 0.75 words per token)?
Given: W = 300..3000 step 300
- [x] [[W*4/3]]
- [ ] [[W*3/4]]
- [ ] [[W]]
- [ ] [[W*4]]
Why: $[[W]] / 0.75 = [[W*4/3]]$ tokens.

### What is $\sigma([[z]])$, the sigmoid of $[[z]]$ (to 3 decimals)?
Given: z = one of -3, -2, -1, 1, 2, 3
- [x] [[round(1/(1 + exp(-z)), 3)]]
- [ ] [[round(1/(1 + exp(z)), 3)]]
- [ ] [[max(0, z)]]
- [ ] [[round(exp(-z), 3)]]
Why: $1 / (1 + e^{[[-z]]}) \approx [[round(1/(1 + exp(-z)), 3)]]$.

### What is a weight in a neural network?
- [x] A number that scales one input of a neuron, adjusted during training
- [ ] The size of the network in MB
- [ ] The number of layers
- [ ] An activation function
Why: Training tunes the weights.

### What does backpropagation compute?
- [ ] The network's output
- [x] How much each weight contributed to the error (its gradient)
- [ ] The training data
- [ ] The number of layers
Why: Gradient descent then uses those gradients.

### What happens if the learning rate is far too large?
- [ ] Training is slow but stable
- [x] Weights jump around and training may never settle
- [ ] Nothing changes
- [ ] The network gets more layers
Why: Steps overshoot the minimum.

### What is an epoch?
- [x] One full pass through the training data
- [ ] One neuron
- [ ] One layer
- [ ] One prediction
Why: Training usually takes many epochs.

### What does "deep" mean in deep learning?
- [ ] Very accurate
- [x] Many layers
- [ ] Trained underground
- [ ] Very large inputs
Why: Depth lets the network build complex features from simple ones.

### How does a diffusion model create an image?
- [ ] By copying an image from its training set
- [x] By denoising random noise step by step, guided by the prompt
- [ ] By searching the web
- [ ] By drawing with rules
Why: It learned to reverse the process of adding noise.

### Why do LLMs sometimes make up facts?
- [x] They generate likely-sounding text, not verified facts
- [ ] They are programmed to lie
- [ ] Their memory is full
- [ ] They only know numbers
Why: Likely is not the same as true.

### What does the sigmoid function output?
- [ ] Any number
- [x] A number between 0 and 1
- [ ] Only 0 or 1
- [ ] Only negative numbers
Why: Useful for probabilities.
