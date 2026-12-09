---
title: Attention and transformers
word: attention
week: 13
topic: Self-attention, the transformer architecture, BERT, GPT and fine-tuning with Hugging Face
tier: hard
minutes: 8
---
## Core idea

RNNs read text one token at a time, which is slow to train and makes distant words hard to connect. The **transformer** (Vaswani et al., 2017, "Attention Is All You Need") drops recurrence. Every token looks directly at every other token through **attention**, all positions are processed in parallel on GPUs, and stacking many layers trained on huge corpora produced BERT, GPT and today's large language models.

## Scaled dot-product attention

Each token's vector is projected into a **query** $q$, a **key** $k$ and a **value** $v$ (learned matrices $W_Q, W_K, W_V$). A token's query is compared with every key; the scores become weights by softmax; the output is the weighted sum of the values:

$$\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V$$

Dividing by $\sqrt{d_k}$ keeps the scores from growing with the dimension and saturating the softmax. In "The animal didn't cross the street because **it** was tired", attention lets "it" put high weight on "animal". With $n$ tokens the score matrix is $n \times n$, so cost grows quadratically with the context length.

**Multi-head attention** runs $h$ attentions in parallel, each with dimension $d_k = d_{model}/h$, so different heads can track different relations (syntax, coreference), then concatenates and projects them.

## The transformer block

Each layer = multi-head self-attention + a position-wise feed-forward network, each wrapped with a **residual connection** and **layer normalisation**. Attention ignores order, so **positional encodings** (fixed sinusoids or learned vectors) are added to the token embeddings. The original model had an **encoder** stack and a **decoder** stack; in the decoder, **masked** (causal) attention stops a position from seeing later tokens.

## BERT and GPT

- **BERT** (Google, 2018): encoder-only. Pre-trained with **masked language modelling** (hide 15 % of tokens, predict them) using context from both sides. Fine-tuned for classification, NER, question answering.
- **GPT** (OpenAI): decoder-only. Pre-trained to predict the **next token** with causal attention; generates text autoregressively, one token at a time.
- **T5** and the original transformer: encoder–decoder, for translation and summarisation.

## Fine-tuning with Hugging Face

**Transfer learning**: start from a pre-trained model and **fine-tune** it on a small labelled dataset.

```python
from transformers import AutoTokenizer, AutoModelForSequenceClassification
tok = AutoTokenizer.from_pretrained("bert-base-uncased")
model = AutoModelForSequenceClassification.from_pretrained("bert-base-uncased", num_labels=2)
batch = tok(["Great course!", "Too hard."], padding=True, return_tensors="pt")
logits = model(**batch).logits
```

## Worked example

One query $q = (1, 0)$, keys $k_1 = (2, 0)$, $k_2 = (0, 2)$, $d_k = 2$. Scores $2/\sqrt{2} \approx 1.414$ and $0$. Softmax: $e^{1.414}/(e^{1.414} + 1) \approx 0.80$ and $0.20$. With values $v_1 = 10$, $v_2 = 0$, the output is $8.0$.

## Recap

- Attention: softmax$(QK^\top/\sqrt{d_k})V$; $n \times n$ scores.
- Multi-head: $d_k = d_{model}/h$; residuals, layer norm, positional encodings; causal masks.
- BERT: encoder, masked LM, understanding. GPT: decoder, next-token, generation.
- Pre-train then fine-tune; Hugging Face `AutoModel`, `AutoTokenizer`.

## Check yourself

### Why divide attention scores by $\sqrt{d_k}$?
- [x] To keep large dot products from saturating the softmax
- [ ] To make the model smaller
- [ ] To add position information
Why: Dot products grow with the dimension.

### Why do transformers need positional encodings?
- [ ] To count tokens
- [x] Self-attention itself ignores word order
- [ ] To normalise the layers
Why: Without them, a shuffled sentence would look the same.

### How is BERT pre-trained?
- [ ] Predicting the next token only
- [x] Predicting masked tokens using context on both sides
- [ ] Translating sentences
Why: It's an encoder-only model.

## Final test

### A query $q = ([[q1]], [[q2]])$ attends to keys $k_1 = ([[a1]], [[a2]])$ and $k_2 = ([[b1]], [[b2]])$ with $d_k = 2$. What attention weight does key 1 get?
Given: q1 = -2..2; q2 = -2..2; a1 = -2..2; a2 = -2..2; b1 = -2..2; b2 = -2..2
Require: q1*a1 + q2*a2 != q1*b1 + q2*b2 and abs(q1) + abs(q2) > 0
- [x] [[round(exp((q1*a1 + q2*a2)/sqrt(2))/(exp((q1*a1 + q2*a2)/sqrt(2)) + exp((q1*b1 + q2*b2)/sqrt(2))), 3)]]
- [ ] [[round(exp(q1*a1 + q2*a2)/(exp(q1*a1 + q2*a2) + exp(q1*b1 + q2*b2)), 3)]]
- [ ] [[round(exp((q1*b1 + q2*b2)/sqrt(2))/(exp((q1*a1 + q2*a2)/sqrt(2)) + exp((q1*b1 + q2*b2)/sqrt(2))), 3)]]
- [ ] [[round((q1*a1 + q2*a2)/sqrt(2), 3)]]
Why: Scores $q \cdot k/\sqrt{2}$: [[round((q1*a1 + q2*a2)/sqrt(2), 3)]] and [[round((q1*b1 + q2*b2)/sqrt(2), 3)]]; softmax gives key 1 the weight $e^{s_1}/(e^{s_1} + e^{s_2})$.

### Two keys get attention weights [[w]] and [[round(1 - w, 2)]]. Their values are $v_1 = [[v1]]$ and $v_2 = [[v2]]$. What is the attention output?
Given: w = one of 0.1, 0.2, 0.25, 0.4, 0.6, 0.7, 0.75, 0.9; v1 = -10..20; v2 = -10..20
Require: v1 != v2
- [x] [[w*v1 + (1 - w)*v2]]
- [ ] [[(v1 + v2)/2]]
- [ ] [[(1 - w)*v1 + w*v2]]
- [ ] [[w*v1]]
Why: The output is the weighted sum: $[[w]] \times [[v1]] + [[round(1 - w, 2)]] \times [[v2]] = [[w*v1 + (1 - w)*v2]]$.

### A transformer has $d_{model} = [[d]]$ and [[h]] attention heads, and processes [[n]] tokens. What is each head's dimension $d_k$, and how many attention scores does one head compute?
Given: d = one of 256, 512, 768, 1024; h = one of 4, 8, 16; n = one of 128, 256, 512
- [x] $d_k = [[d/h]]$; [[n*n]] scores
- [ ] $d_k = [[d]]$; [[n*n]] scores
- [ ] $d_k = [[d/h]]$; [[n]] scores
- [ ] $d_k = [[d*h]]$; [[n*h]] scores
Why: $d_k = d_{model}/h = [[d]]/[[h]]$; every token's query meets every key: $[[n]]^2$.

### The context length grows from [[n]] to [[k*n]] tokens. By what factor does the size of each self-attention score matrix grow?
Given: n = one of 512, 1024, 2048, 4096; k = 2..8
- [x] [[k*k]]×
- [ ] [[k]]×
- [ ] [[2*k]]×
- [ ] [[k*k*k]]×
Why: The matrix is $n \times n$, so it grows by $[[k]]^2 = [[k*k]]$.

### Which model type fits: [[pick(t, "pre-trained by hiding 15 % of tokens and predicting them from both sides", "pre-trained to predict the next token and used to generate long text", "an encoder reads a German sentence and a decoder writes it in English", "sentiment classification of reviews by fine-tuning an encoder", "a chatbot that writes answers one token at a time with causal attention", "summarising news articles with T5", "named-entity recognition using bidirectional context", "code completion in an editor")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 0, 1, 2, 0, 1)
- [x] [[pick(L, "Encoder-only (BERT-style)", "Decoder-only (GPT-style)", "Encoder–decoder (original transformer, T5)")]]
- [ ] [[pick((L + 1) % 3, "Encoder-only (BERT-style)", "Decoder-only (GPT-style)", "Encoder–decoder (original transformer, T5)")]]
- [ ] [[pick((L + 2) % 3, "Encoder-only (BERT-style)", "Decoder-only (GPT-style)", "Encoder–decoder (original transformer, T5)")]]
- [ ] A bag-of-words Naive Bayes model
Why: Encoders understand with two-sided context; decoders generate left to right; encoder–decoders map one sequence to another.

### The $W_Q, W_K, W_V$ and output projection of one attention layer are each $[[d]] \times [[d]]$ matrices with biases. How many parameters do they have together?
Given: d = one of 64, 128, 256, 512, 768
- [x] [[4*d*d + 4*d]]
- [ ] [[3*d*d + 3*d]]
- [ ] [[4*d*d]]
- [ ] [[d*d + d]]
Why: Four matrices of $[[d]]^2 = [[d*d]]$ weights plus [[d]] biases each: $4 \times [[d*d + d]] = [[4*d*d + 4*d]]$.

### What does masked (causal) attention prevent?
- [x] A position attending to later tokens during generation
- [ ] Attending to padding only
- [ ] Training on long texts
- [ ] Using positional encodings
Why: The model must not see the word it is predicting.

### Why can transformers train faster than RNNs?
- [ ] They have fewer parameters
- [x] All positions are processed in parallel instead of step by step
- [ ] They don't use gradients
- [ ] They ignore long texts
Why: GPUs excel at the big matrix multiplications attention uses.

### What is multi-head attention for?
- [ ] Reading several documents
- [x] Letting different heads focus on different relations between tokens
- [ ] Making the model deterministic
- [ ] Removing positional encodings
Why: Heads are concatenated and projected.

### What is fine-tuning?
- [ ] Training from scratch
- [x] Continuing training a pre-trained model on a smaller task-specific dataset
- [ ] Adjusting the tokeniser by hand
- [ ] Pruning layers
Why: The model reuses what it learned in pre-training.

### What does a residual connection do in a transformer block?
- [x] Adds the block's input to its output, helping gradients flow through deep stacks
- [ ] Removes old tokens
- [ ] Normalises the vocabulary
- [ ] Masks future tokens
Why: Deep networks train better with these shortcuts.

### Why is long context expensive for standard transformers?
- [ ] Tokens are bigger
- [x] Attention cost grows with the square of the sequence length
- [ ] Positional encodings run out
- [ ] Softmax is slow for short inputs
Why: Every token attends to every token.

### What does `AutoTokenizer.from_pretrained` load?
- [ ] The model weights
- [x] The tokeniser that matches the pre-trained model
- [ ] A dataset
- [ ] A GPU driver
Why: Text must be split exactly as in pre-training.

### What does attention let the word "it" do in a sentence?
- [ ] Ignore the other words
- [x] Weight the words it refers to, such as "animal", more heavily
- [ ] Become a noun
- [ ] Move to the end
Why: Attention learns relations like coreference.
