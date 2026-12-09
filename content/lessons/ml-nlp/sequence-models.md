---
title: Recurrent networks and sequence labelling
word: recurrent
week: 12
topic: RNNs, LSTMs and GRUs, sequence tasks and sequence labelling with BIO tags
tier: full
minutes: 6
---
## Core idea

Language is a sequence: the meaning of a word depends on what came before. A bag-of-words model can't tell "dog bites man" from "man bites dog". A **recurrent neural network (RNN)** reads a sequence one element at a time, carrying a **hidden state** that summarises everything seen so far.

## The simple RNN

At each step $t$, with input $x_t$ (e.g. a word embedding) and previous state $h_{t-1}$:

$$h_t = \tanh(W_h h_{t-1} + W_x x_t + b)$$

The same weights are used at every step, so the network handles sequences of any length. With hidden size $h$ and input size $x$, a simple RNN layer has $h \cdot h + h \cdot x + h$ parameters. Training **unrolls** the network over time and applies **backpropagation through time**. Gradients are multiplied by $W_h$ at every step, so over long sequences they **vanish** (or **explode**; gradient clipping helps), and plain RNNs forget distant context.

## LSTMs and GRUs

The **LSTM** (long short-term memory) adds a **cell state**, a memory lane controlled by three **gates**, each a sigmoid layer producing values between 0 and 1:

- the **forget gate** decides what to erase from the cell,
- the **input gate** decides what new information to write,
- the **output gate** decides what to expose as the hidden state.

Because the cell state is updated additively, gradients flow across many steps. An LSTM layer has four weight sets (three gates plus the candidate), so about 4 times the parameters of a simple RNN. The **GRU** merges gates into two (update and reset) and is a bit cheaper. **Bidirectional** RNNs read the sequence both ways, so each position sees left and right context.

## Sequence tasks

- **Many-to-one**: a whole sequence → one label (sentiment of a review).
- **Many-to-many, aligned**: one label per token (**part-of-speech tagging**, **named-entity recognition**).
- **Sequence-to-sequence**: an **encoder** reads the input, a **decoder** generates an output of different length (translation, summarisation).
- **One-to-many**: one input → a sequence (image captioning).

## Sequence labelling with BIO tags

Named-entity recognition marks spans like person names or places. **BIO** tags turn spans into per-token labels: **B**-TYPE begins an entity, **I**-TYPE continues it, **O** is outside any entity. "Barack Obama visited Seoul" → `B-PER I-PER O B-LOC`.

## Worked example

A scalar RNN with $h_t = \tanh(0.5\,h_{t-1} + x_t)$, $h_0 = 0$, inputs $1, 0$: $h_1 = \tanh(1) \approx 0.762$; $h_2 = \tanh(0.381) \approx 0.364$. The memory of the first input fades.

## Recap

- RNN: $h_t = \tanh(W_h h_{t-1} + W_x x_t + b)$, shared weights; BPTT; vanishing gradients.
- LSTM: cell state, forget/input/output gates, ≈4× parameters; GRU; bidirectional.
- Many-to-one, aligned many-to-many, seq2seq, one-to-many.
- BIO tags for NER.

## Check yourself

### What does an RNN's hidden state hold?
- [x] A summary of the sequence read so far
- [ ] The final answer only
- [ ] The vocabulary
Why: It is updated at every step.

### What problem do LSTMs address?
- [ ] Too few parameters
- [x] Vanishing gradients that make plain RNNs forget long-range context
- [ ] Slow tokenisation
Why: The gated cell state carries information across many steps.

### In BIO tagging, what does "I-LOC" mean?
- [ ] The first token of a location
- [x] A token inside (continuing) a location
- [ ] A token outside any entity
Why: B begins, I continues, O is outside.

## Final test

### A simple RNN layer has input size [[x]] and hidden size [[h]]. How many parameters does it have[[pick(t, "", " if it is an LSTM instead (4 weight sets)")]]?
Given: t = 0..1; x = 10..300; h = 16..256
- [x] [[pick(t, 1, 4)*(h*h + h*x + h)]]
- [ ] [[pick(t, 1, 4)*(h*x + h)]]
- [ ] [[pick(t, 4, 1)*(h*h + h*x + h)]]
- [ ] [[pick(t, 1, 4)*(h*h + h*x)]]
Why: $W_h$: $[[h]] \times [[h]]$, $W_x$: $[[h]] \times [[x]]$, $b$: [[h]], total [[h*h + h*x + h]][[pick(t, "", ", times 4 for the LSTM's three gates and candidate")]].

### A scalar RNN computes $h_t = \tanh([[w]]\,h_{t-1} + [[u]]\,x_t)$ with $h_0 = 0$. The inputs are $x_1 = [[x1]]$, $x_2 = [[x2]]$. What is $h_2$?
Given: w = one of 0.5, 0.8, 1, -0.5; u = one of 0.5, 1, 2; x1 = -2..2; x2 = -2..2
Require: x1 != 0 and x2 != 0
- [x] [[round((exp(2*(w*((exp(2*u*x1) - 1)/(exp(2*u*x1) + 1)) + u*x2)) - 1)/(exp(2*(w*((exp(2*u*x1) - 1)/(exp(2*u*x1) + 1)) + u*x2)) + 1), 3)]]
- [ ] [[round((exp(2*u*x2) - 1)/(exp(2*u*x2) + 1), 3)]]
- [ ] [[round(w*((exp(2*u*x1) - 1)/(exp(2*u*x1) + 1)) + u*x2, 3)]]
- [ ] [[round((exp(2*(u*x1 + u*x2)) - 1)/(exp(2*(u*x1 + u*x2)) + 1), 3)]]
Why: $h_1 = \tanh([[u*x1]]) \approx [[round((exp(2*u*x1) - 1)/(exp(2*u*x1) + 1), 3)]]$; $h_2 = \tanh([[w]] \times [[round((exp(2*u*x1) - 1)/(exp(2*u*x1) + 1), 3)]] + [[u*x2]])$.

### What are the BIO tags for “[[pick(t, "Kim Minji works at Samsung", "I flew from New York to Seoul", "Lionel Messi joined Inter Miami", "Chung-Ang University is in Seoul")]]” (entity types PER, ORG, LOC)?
Given: t = 0..3
- [x] [[pick(t, "B-PER I-PER O O B-ORG", "O O O B-LOC I-LOC O B-LOC", "B-PER I-PER O B-ORG I-ORG", "B-ORG I-ORG O O B-LOC")]]
- [ ] [[pick(t, "B-PER B-PER O O B-ORG", "O O O B-LOC B-LOC O B-LOC", "B-PER B-PER O B-ORG B-ORG", "B-ORG B-ORG O O B-LOC")]]
- [ ] [[pick(t, "I-PER I-PER O O I-ORG", "O O O I-LOC I-LOC O I-LOC", "I-PER I-PER O I-ORG I-ORG", "I-ORG I-ORG O O I-LOC")]]
- [ ] [[pick(t, "B-PER I-PER O O B-LOC", "O O O B-ORG I-ORG O B-LOC", "B-PER I-PER O B-LOC I-LOC", "B-LOC I-LOC O O B-LOC")]]
Why: Each entity starts with B-, continues with I-, and every other token is O.

### Which kind of sequence task is this: [[pick(t, "classifying a movie review as positive or negative", "tagging each word of a sentence with its part of speech", "translating a Korean sentence into English", "generating a caption for a photo", "detecting the language of a tweet", "marking each token as part of a person name or not", "summarising a long article into three sentences", "composing a melody from one chosen mood")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Many-to-one", "Many-to-many (one label per token)", "Sequence-to-sequence (encoder–decoder)", "One-to-many")]]
- [ ] [[pick((L + 1) % 4, "Many-to-one", "Many-to-many (one label per token)", "Sequence-to-sequence (encoder–decoder)", "One-to-many")]]
- [ ] [[pick((L + 2) % 4, "Many-to-one", "Many-to-many (one label per token)", "Sequence-to-sequence (encoder–decoder)", "One-to-many")]]
- [ ] [[pick((L + 3) % 4, "Many-to-one", "Many-to-many (one label per token)", "Sequence-to-sequence (encoder–decoder)", "One-to-many")]]
Why: One output for a sequence, one per token, a new sequence of different length, or a sequence from a single input.

### In an RNN, a gradient is multiplied by about [[f]] at each of [[n]] steps back in time. Roughly what factor reaches the first step, and what is this called?
Given: f = one of 0.5, 0.7, 0.9, 1.5, 2; n = one of 10, 20, 30, 50
Require: f^n > 0.00001 and f^n < 10000000
- [x] [[if(f < 1, "" + round(f^n, 7), "" + round(f^n, 0))]]: [[if(f < 1, "vanishing", "exploding")]] gradients
- [ ] [[if(f < 1, "" + round(f^n, 7), "" + round(f^n, 0))]]: [[if(f < 1, "exploding", "vanishing")]] gradients
- [ ] [[round(f*n, 2)]]: [[if(f < 1, "vanishing", "exploding")]] gradients
- [ ] 1: gradients are unchanged through time
Why: $[[f]]^{[[n]]}$ [[if(f < 1, "shrinks towards 0, so early steps barely learn", "blows up, so updates become unstable; clipping helps")]].

### What does the forget gate of an LSTM do?
- [ ] Deletes the input
- [x] Decides how much of the cell state to keep or erase
- [ ] Forgets the weights after training
- [ ] Removes stop words
Why: Values near 0 erase, near 1 keep.

### Why are RNN weights shared across time steps?
- [x] So the same model handles sequences of any length and generalises across positions
- [ ] To save electricity only
- [ ] Because each step needs different rules
- [ ] To make training impossible
Why: It's like applying the same function at each step.

### What is backpropagation through time?
- [ ] Training on old data
- [x] Backpropagation applied to the RNN unrolled over the sequence's steps
- [ ] Reversing the input
- [ ] A type of tokenisation
Why: Each step becomes a layer in the unrolled graph.

### What is a bidirectional RNN?
- [ ] An RNN with two outputs
- [x] Two RNNs reading the sequence forwards and backwards, combined at each position
- [ ] An RNN that runs twice as fast
- [ ] A GRU with two gates
Why: Tagging a word benefits from words on both sides.

### How does a GRU differ from an LSTM?
- [ ] It has more gates
- [x] It uses two gates (update and reset) and no separate cell state, so it's cheaper
- [ ] It can't handle sequences
- [ ] It has no parameters
Why: It often performs about as well.

### What does gradient clipping prevent?
- [ ] Vanishing gradients
- [x] Exploding gradients causing huge, unstable updates
- [ ] Overfitting on small data
- [ ] Tokenisation errors
Why: It caps the gradient's size.

### What does the encoder do in a sequence-to-sequence model?
- [x] Reads the input sequence into a representation for the decoder
- [ ] Generates the output words
- [ ] Tokenises the text
- [ ] Computes the loss
Why: The decoder generates the output from it.

### What is named-entity recognition?
- [ ] Counting words
- [x] Finding and classifying names of people, organisations, places and so on in text
- [ ] Translating names
- [ ] Spelling correction
Why: It's usually done as BIO sequence labelling.

### Why can't bag-of-words handle "dog bites man" vs "man bites dog"?
- [ ] It has no vocabulary
- [x] It ignores word order, which RNNs keep
- [ ] It removes "bites"
- [ ] It only works on numbers
Why: Both sentences have the same counts.

### What activation does the simple RNN state update usually use?
- [ ] Softmax
- [x] tanh
- [ ] Step
- [ ] None
Why: It keeps the state between −1 and 1.
