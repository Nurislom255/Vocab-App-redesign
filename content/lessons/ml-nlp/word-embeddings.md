---
title: Word embeddings
word: embedding
week: 11
topic: Distributional semantics, word2vec, GloVe and semantic similarity
tier: full
minutes: 6
---
## Core idea

In bag-of-words, "hotel" and "motel" are as different as "hotel" and "banana": each word is its own dimension. **Word embeddings** instead represent each word as a short dense vector (often 100–300 numbers) learned so that words used in similar contexts get similar vectors. The idea is the **distributional hypothesis**: "You shall know a word by the company it keeps" (Firth, 1957).

## From one-hot to dense vectors

A **one-hot** vector for a vocabulary of $V$ words has $V$ entries, a single 1; any two different words are orthogonal (cosine similarity 0). An **embedding matrix** $E$ of size $V \times d$ stores a $d$-dimensional vector per word, with $d \ll V$; looking up a word's row is the same as multiplying its one-hot vector by $E$.

## word2vec

**word2vec** (Mikolov et al., 2013) learns embeddings with a simple prediction task over a sliding **context window**:

- **Skip-gram**: from the centre word, predict each word within $\pm k$ positions.
- **CBOW** (continuous bag of words): from the context words, predict the centre word.

With window size $k$, each centre word produces up to $2k$ (centre, context) training pairs. Instead of a softmax over the whole vocabulary, **negative sampling** trains the model to tell real pairs from a few random "negative" pairs, which makes training fast on billions of words.

**GloVe** (Stanford, 2014) instead factorises global word co-occurrence counts; **fastText** adds subword (character n-gram) vectors, so it can embed unseen words.

## Similarity and analogies

Embeddings are compared with **cosine similarity**:

$$\cos(\mathbf{a}, \mathbf{b}) = \frac{\mathbf{a} \cdot \mathbf{b}}{\|\mathbf{a}\|\,\|\mathbf{b}\|}$$

1 means the same direction, 0 unrelated. Vector arithmetic captures relations: $\mathbf{king} - \mathbf{man} + \mathbf{woman} \approx \mathbf{queen}$, and $\mathbf{Paris} - \mathbf{France} + \mathbf{Korea} \approx \mathbf{Seoul}$.

## Limitations

A static embedding gives one vector per word, so "bank" (river) and "bank" (money) share a vector; **contextual embeddings** from transformers (week 13) fix this. Embeddings also absorb **biases** in their training text, e.g. associating professions with gender.

## Worked example

$\mathbf{a} = (1, 2, 2)$, $\mathbf{b} = (2, 1, 2)$: dot product $2 + 2 + 4 = 8$, lengths 3 and 3, cosine $8/9 \approx 0.889$. With 50,000 words and $d = 300$, the embedding matrix has $15$ million parameters.

## Recap

- Distributional hypothesis; dense $d$-dimensional vectors vs $V$-dimensional one-hot.
- word2vec: skip-gram (centre → context), CBOW (context → centre), negative sampling.
- GloVe from co-occurrence counts; fastText with subwords.
- Cosine similarity; analogies by vector arithmetic; one vector per word; bias.

## Check yourself

### What is the distributional hypothesis?
- [x] Words that occur in similar contexts have similar meanings
- [ ] Words are distributed uniformly
- [ ] Every word has one meaning
Why: Embeddings are learned from contexts.

### What does skip-gram predict?
- [ ] The centre word from its context
- [x] The context words from the centre word
- [ ] The next sentence
Why: CBOW does the reverse.

### What is the cosine similarity of two different one-hot vectors?
- [x] 0
- [ ] 1
- [ ] −1
Why: They share no nonzero position.

## Final test

### The embeddings of “[[pick(t, "cat", "car", "happy", "king")]]” and “[[pick(t, "dog", "truck", "glad", "queen")]]” are $([[a1]], [[a2]], [[a3]])$ and $([[b1]], [[b2]], [[b3]])$. What is their cosine similarity?
Given: t = 0..3; a1 = -3..4; a2 = -3..4; a3 = -3..4; b1 = -3..4; b2 = -3..4; b3 = -3..4
Require: a1^2 + a2^2 + a3^2 > 0 and b1^2 + b2^2 + b3^2 > 0 and a1*b1 + a2*b2 + a3*b3 != 0 and (a1 != b1 or a2 != b2 or a3 != b3)
- [x] [[round((a1*b1 + a2*b2 + a3*b3)/(sqrt(a1^2 + a2^2 + a3^2)*sqrt(b1^2 + b2^2 + b3^2)), 3)]]
- [ ] [[a1*b1 + a2*b2 + a3*b3]]
- [ ] [[round(sqrt((a1 - b1)^2 + (a2 - b2)^2 + (a3 - b3)^2), 3)]]
- [ ] [[round(-(a1*b1 + a2*b2 + a3*b3)/(sqrt(a1^2 + a2^2 + a3^2)*sqrt(b1^2 + b2^2 + b3^2)), 3)]]
Why: Dot product [[a1*b1 + a2*b2 + a3*b3]] over lengths $\sqrt{[[a1^2 + a2^2 + a3^2]]} \cdot \sqrt{[[b1^2 + b2^2 + b3^2]]}$.

### Toy 2-D embeddings: [[pick(t, "king", "Paris", "walked", "big")]] = $([[p1]], [[p2]])$, [[pick(t, "man", "France", "walk", "bigger")]] = $([[q1]], [[q2]])$, [[pick(t, "woman", "Korea", "swim", "small")]] = $([[r1]], [[r2]])$. What vector does “[[pick(t, "king − man + woman", "Paris − France + Korea", "walked − walk + swim", "bigger − big + small")]]” give?
Given: t = 0..3; p1 = -5..5; p2 = -5..5; q1 = -5..5; q2 = -5..5; r1 = -5..5; r2 = -5..5
Require: p1 != q1 and p2 != q2 and r1 != q1 and r1 != p1
- [x] $([[pick(t, p1 - q1 + r1, p1 - q1 + r1, p1 - q1 + r1, q1 - p1 + r1)]], [[pick(t, p2 - q2 + r2, p2 - q2 + r2, p2 - q2 + r2, q2 - p2 + r2)]])$
- [ ] $([[pick(t, q1 - p1 + r1, q1 - p1 + r1, q1 - p1 + r1, p1 - q1 + r1)]], [[pick(t, q2 - p2 + r2, q2 - p2 + r2, q2 - p2 + r2, p2 - q2 + r2)]])$
- [ ] $([[p1 + q1 + r1]], [[p2 + q2 + r2]])$
- [ ] $([[pick(t, p1 - q1 - r1, p1 - q1 - r1, p1 - q1 - r1, q1 - p1 - r1)]], [[pick(t, p2 - q2 - r2, p2 - q2 - r2, p2 - q2 - r2, q2 - p2 - r2)]])$
Why: Add and subtract component-wise as written; the nearest word to the result should be the analogy's answer.

### A vocabulary of [[v]] words is embedded in $d = [[d]]$ dimensions. How many numbers does the embedding matrix hold, and how long is each word's one-hot vector?
Given: v = one of 10000, 30000, 50000, 100000; d = one of 50, 100, 200, 300
- [x] [[v*d]] numbers; one-hot length [[v]]
- [ ] [[v + d]] numbers; one-hot length [[v]]
- [ ] [[v*d]] numbers; one-hot length [[d]]
- [ ] [[d*d]] numbers; one-hot length [[d]]
Why: $V \times d = [[v]] \times [[d]]$; a one-hot vector has one entry per vocabulary word.

### Skip-gram with window size [[k]] slides over a sentence of [[n]] words. How many (centre, context) training pairs does it produce?
Given: k = 1..3; n = 5..12
- [x] [[2*k*n - k*(k + 1)]]
- [ ] [[2*k*n]]
- [ ] [[k*n]]
- [ ] [[n - 1]]
Why: Each word pairs with up to [[2*k]] neighbours, but words near the two ends have fewer: [[2*k]] × [[n]] − [[k*(k + 1)]] = [[2*k*n - k*(k + 1)]].

### Which method or model fits: [[pick(t, "predicts each nearby word from the centre word, trained with negative sampling", "learns vectors by factorising a global matrix of word co-occurrence counts", "builds word vectors from character n-grams, so it can embed misspelled or new words", "gives “bank” different vectors in “river bank” and “bank account”", "predicts the centre word from the average of its context words", "Stanford's count-based embeddings trained on co-occurrence statistics", "Facebook's embeddings that handle unseen words through subword pieces", "a transformer producing a separate vector for each occurrence of a word in its sentence")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, if(t == 4, "word2vec (CBOW)", "word2vec (skip-gram)"), "GloVe", "fastText", "Contextual embeddings (e.g. BERT)")]]
- [ ] [[pick((L + 1) % 4, if(t == 4, "word2vec (CBOW)", "word2vec (skip-gram)"), "GloVe", "fastText", "Contextual embeddings (e.g. BERT)")]]
- [ ] [[pick((L + 2) % 4, if(t == 4, "word2vec (CBOW)", "word2vec (skip-gram)"), "GloVe", "fastText", "Contextual embeddings (e.g. BERT)")]]
- [ ] [[pick((L + 3) % 4, if(t == 4, "word2vec (CBOW)", "word2vec (skip-gram)"), "GloVe", "fastText", "Contextual embeddings (e.g. BERT)")]]
Why: word2vec predicts within a window; GloVe uses global counts; fastText adds subwords; contextual models give one vector per occurrence.

### Why are embeddings better than one-hot vectors for meaning?
- [ ] They are longer
- [x] Similar words get similar vectors, so models can generalise between them
- [ ] They contain the word's spelling
- [ ] They are always binary
Why: One-hot vectors make every pair of words equally different.

### What does negative sampling do?
- [x] Trains the model to tell real (word, context) pairs from random ones, avoiding a full softmax
- [ ] Removes negative numbers from vectors
- [ ] Deletes rare words
- [ ] Samples negative sentiment
Why: It makes word2vec fast on huge corpora.

### What is a weakness of static embeddings like word2vec?
- [ ] They can't be computed
- [x] Each word has one vector, regardless of its meaning in context
- [ ] They are too sparse
- [ ] They ignore frequent words
Why: "bank" gets one vector for both senses.

### What does a cosine similarity near 1 mean?
- [ ] The words are opposites
- [x] The vectors point in nearly the same direction: very similar usage
- [ ] The vectors have the same length
- [ ] The words are unrelated
Why: Cosine ignores vector length.

### How can embeddings show social bias?
- [ ] They can't
- [x] They learn associations in the training text, e.g. linking professions to one gender
- [ ] Only if the programmer adds it
- [ ] Only in small vocabularies
Why: Biased text in, biased vectors out.

### What is an embedding matrix lookup equivalent to?
- [ ] Sorting the vocabulary
- [x] Multiplying the word's one-hot vector by the matrix
- [ ] Computing TF-IDF
- [ ] A softmax
Why: The one-hot vector selects one row.

### Who said "You shall know a word by the company it keeps"?
- [ ] Turing
- [x] J. R. Firth
- [ ] Chomsky
- [ ] Mikolov
Why: Linguist, 1957.

### What is the typical size of a word embedding?
- [ ] One number
- [x] A few hundred dimensions
- [ ] The vocabulary size
- [ ] Millions of dimensions
Why: Much smaller than the vocabulary.

### Why can fastText embed words it never saw in training?
- [ ] It looks them up online
- [x] It builds vectors from character n-grams shared with known words
- [ ] It uses one-hot vectors
- [ ] It ignores unknown words
Why: "unhappiest" shares pieces with "unhappy".

### What does the analogy king − man + woman ≈ queen show?
- [x] Relations like gender are encoded as consistent directions in the vector space
- [ ] Embeddings store dictionary definitions
- [ ] Words are sorted alphabetically
- [ ] The model memorised the analogy
Why: The "male → female" offset is similar across word pairs.
