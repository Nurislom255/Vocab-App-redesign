---
title: Bag-of-words, TF-IDF, Naive Bayes and n-grams
word: n-gram
week: 10
topic: Bag-of-words, TF-IDF, Naive Bayes text classification and n-gram language models
tier: hard
minutes: 8
---
## Core idea

Before neural networks, NLP turned text into counts, and counts still make strong, fast baselines. A document becomes a vector of word counts (**bag-of-words**), weighted to highlight informative words (**TF-IDF**), and classified with a simple probabilistic model (**Naive Bayes**). Counting word sequences (**n-grams**) gives the first **language models**: models that assign probabilities to text.

## Bag-of-words

Fix a vocabulary of $V$ words. A document becomes a length-$V$ vector whose $j$-th entry counts word $j$. Word order is lost: "dog bites man" and "man bites dog" get the same vector. The vectors are huge and **sparse** (mostly zeros). Adding bigrams as features recovers some order.

## TF-IDF

Words like "the" appear everywhere and say little. **TF-IDF** weights a term $t$ in document $d$ by

$$\text{tf-idf}(t, d) = \text{tf}(t, d) \times \log\frac{N}{\text{df}(t)}$$

where tf is the count of $t$ in $d$, $N$ the number of documents, and df the number of documents containing $t$. A word in every document gets $\log 1 = 0$; a word frequent in this document but rare elsewhere scores high. (Libraries use smoothed variants.) Documents are compared by the **cosine similarity** of their TF-IDF vectors, the basis of classic search engines.

## Naive Bayes

To classify a document with words $w_1, \dots, w_n$, pick the class $c$ maximising

$$P(c) \prod_i P(w_i \mid c)$$

The "naive" assumption is that words are independent given the class, which is false but works well. The probabilities are counted from training data, with **Laplace (add-one) smoothing** so unseen words don't zero out the product:

$$P(w \mid c) = \frac{\text{count}(w, c) + 1}{\text{total words in } c + V}$$

In practice, sum logarithms instead of multiplying to avoid numerical underflow.

## n-gram language models

A language model gives $P(w_1 \dots w_n)$. The chain rule plus the **Markov assumption** (only the last $n-1$ words matter) gives the **bigram** model:

$$P(w_i \mid w_{i-1}) = \frac{\text{count}(w_{i-1}\, w_i)}{\text{count}(w_{i-1})}$$

Sentences are padded with start and end markers `<s>`, `</s>`. Models are evaluated by **perplexity**, the inverse probability of test text normalised per word: lower is better. Unseen n-grams get probability 0 unless smoothed.

## Worked example

"cat" occurs 3 times in a document and in 10 of 1,000 documents: tf-idf $= 3 \log_{10}(100) = 6$. If "the" is in all 1,000, its weight is 0. Bigram: "of the" occurs 300 times and "of" 1,000 times, so $P(\text{the} \mid \text{of}) = 0.3$.

## Recap

- Bag-of-words: sparse count vectors, order lost.
- TF-IDF $= \text{tf} \times \log(N/\text{df})$; cosine similarity for search.
- Naive Bayes: $P(c)\prod P(w_i \mid c)$, add-one smoothing, log probabilities.
- Bigrams: $\text{count}(w_{i-1} w_i)/\text{count}(w_{i-1})$; perplexity, lower is better.

## Check yourself

### What does bag-of-words ignore?
- [x] Word order
- [ ] Word counts
- [ ] The vocabulary
Why: "dog bites man" = "man bites dog".

### What IDF does a word get if it appears in every document?
- [ ] Very high
- [x] Zero
- [ ] One
Why: $\log(N/N) = 0$.

### Why use add-one smoothing in Naive Bayes?
- [ ] To speed it up
- [x] So a word never seen with a class doesn't make the whole product zero
- [ ] To remove stop words
Why: One zero factor would wipe out all other evidence.

## Final test

### A term appears [[tf]] times in a document and in [[df]] of [[n]] documents. Using $\log_{10}$, what is its TF-IDF weight?
Given: tf = 1..8; n = one of 1000, 10000, 100000; df = one of 1, 10, 100, 1000, 50, 200, 500
Require: df < n
- [x] [[round(tf*log10(n/df), 3)]]
- [ ] [[round(tf*log10(df/n), 3)]]
- [ ] [[round(log10(n/df), 3)]]
- [ ] [[round(tf*n/df, 3)]]
Why: $\text{tf} \times \log_{10}(N/\text{df}) = [[tf]] \times \log_{10}([[n/df]]) \approx [[round(tf*log10(n/df), 3)]]$.

### In the training data, the word “[[pick(t, "free", "win", "meeting", "offer", "report", "prize")]]” occurs [[c]] times among the [[tot]] words of [[pick(u, "spam", "non-spam")]] emails. The vocabulary has [[v]] words. With add-one smoothing, what is $P(\text{word} \mid \text{class})$?
Given: t = 0..5; u = 0..1; c = 0..40; tot = one of 2000, 5000, 8000, 10000; v = one of 500, 1000, 2000, 3000
- [x] [["" + round((c + 1)/(tot + v), 6)]]
- [ ] [["" + round(c/tot, 6)]]
- [ ] [["" + round((c + 1)/(tot + 1), 6)]]
- [ ] [["" + round((c + 1)/v, 6)]]
Why: $(\text{count} + 1)/(\text{total} + V) = [[c + 1]]/[[tot + v]]$.

### A Naive Bayes spam filter sees the words “[[pick(t, "free money", "cheap prize", "win cash")]]”. $P(\text{spam}) = [[ps]]$. For spam, the two words have probabilities [[a1]] and [[a2]]; for non-spam, [[b1]] and [[b2]]. Which class wins, and what is its (unnormalised) score?
Given: t = 0..2; ps = one of 0.2, 0.3, 0.4, 0.5; a1 = one of 0.01, 0.02, 0.05; a2 = one of 0.01, 0.03, 0.04; b1 = one of 0.001, 0.005, 0.01; b2 = one of 0.002, 0.004, 0.02
Require: abs(ps*a1*a2 - (1 - ps)*b1*b2) > 0.00001
- [x] [[if(ps*a1*a2 > (1 - ps)*b1*b2, "Spam", "Non-spam")]], [[round(1000000*max(ps*a1*a2, (1 - ps)*b1*b2), 3)]] × 10⁻⁶
- [ ] [[if(ps*a1*a2 > (1 - ps)*b1*b2, "Non-spam", "Spam")]], [[round(1000000*min(ps*a1*a2, (1 - ps)*b1*b2), 3)]] × 10⁻⁶
- [ ] [[if(a1*a2 > b1*b2, "Spam", "Non-spam")]], [[round(1000000*max(a1*a2, b1*b2), 3)]] × 10⁻⁶
- [ ] [[if(ps*(a1 + a2) > (1 - ps)*(b1 + b2), "Spam", "Non-spam")]], [[round(1000000*max(ps*(a1 + a2), (1 - ps)*(b1 + b2)), 3)]] × 10⁻⁶
Why: Spam: $[[ps]] \times [[a1]] \times [[a2]]$; non-spam: $[[1 - ps]] \times [[b1]] \times [[b2]]$. The larger product wins.

### In a corpus, “[[pick(t, "of", "I", "New", "machine", "in")]]” occurs [[c1]] times and the bigram “[[pick(t, "of the", "I am", "New York", "machine learning", "in the")]]” occurs [[c2]] times. What is the bigram probability $P(\text{[[pick(t, "the", "am", "York", "learning", "the")]]} \mid \text{[[pick(t, "of", "I", "New", "machine", "in")]]})$?
Given: t = 0..4; c1 = 100..2000; q = 5..80; c2 = round(c1*q/100)
- [x] [[round(c2/c1, 4)]]
- [ ] [[round(c1/c2, 4)]]
- [ ] [[round((c2 + 1)/(c1 + 2), 4) + 0.01]]
- [ ] [[round(1 - c2/c1, 4)]]
Why: $P(w_i \mid w_{i-1}) = \text{count(bigram)} / \text{count}(w_{i-1}) = [[c2]]/[[c1]]$.

### A sentence of [[n]] words is padded with `<s>` at the start and `</s>` at the end. How many [[pick(t, "bigrams", "trigrams")]] does a [[pick(t, "bigram", "trigram")]] model score? (For trigrams, pad with two `<s>`.)
Given: t = 0..1; n = 3..20
- [x] [[n + 1]]
- [ ] [[n - 1 - t]]
- [ ] [[n]]
- [ ] [[n + 2]]
Why: [[pick(t, "With one start and one end marker there are " + (n + 2) + " tokens and " + (n + 1) + " adjacent pairs.", "With two start markers and one end marker there are " + (n + 3) + " tokens and " + (n + 1) + " windows of three.")]] Each real word and the end marker are predicted once.

### Two documents have bag-of-words vectors $([[a1]], [[a2]], [[a3]])$ and $([[b1]], [[b2]], [[b3]])$. What is their cosine similarity?
Given: a1 = 0..4; a2 = 0..4; a3 = 0..4; b1 = 0..4; b2 = 0..4; b3 = 0..4
Require: a1 + a2 + a3 > 0 and b1 + b2 + b3 > 0 and a1*b1 + a2*b2 + a3*b3 > 0 and (a1 != b1 or a2 != b2 or a3 != b3)
- [x] [[round((a1*b1 + a2*b2 + a3*b3)/(sqrt(a1^2 + a2^2 + a3^2)*sqrt(b1^2 + b2^2 + b3^2)), 3)]]
- [ ] [[a1*b1 + a2*b2 + a3*b3]]
- [ ] [[round((a1*b1 + a2*b2 + a3*b3)/(a1^2 + a2^2 + a3^2 + b1^2 + b2^2 + b3^2), 3)]]
- [ ] [[round(sqrt((a1 - b1)^2 + (a2 - b2)^2 + (a3 - b3)^2), 3)]]
Why: Dot product [[a1*b1 + a2*b2 + a3*b3]] divided by the lengths $\sqrt{[[a1^2 + a2^2 + a3^2]]}$ and $\sqrt{[[b1^2 + b2^2 + b3^2]]}$.

### Why is Naive Bayes called "naive"?
- [ ] It is a simple program
- [x] It assumes words are independent of each other given the class
- [ ] It ignores the class priors
- [ ] It was invented by beginners
Why: The assumption is false, but the classifier still works well.

### Why add log-probabilities instead of multiplying probabilities?
- [ ] Logs are more accurate in theory
- [x] Multiplying many small numbers underflows to zero in floating point
- [ ] Addition is the only allowed operation
- [ ] To make scores positive
Why: The class with the largest log-sum is the same.

### What does a lower perplexity mean?
- [x] The language model predicts the test text better
- [ ] The text is shorter
- [ ] The model is more confused
- [ ] The vocabulary is larger
Why: Perplexity is the inverse probability per word.

### What is the Markov assumption in an n-gram model?
- [ ] Every word is independent
- [x] The next word depends only on the previous n − 1 words
- [ ] Sentences have fixed length
- [ ] All n-grams are equally likely
Why: It makes the counts manageable.

### Why are bag-of-words vectors sparse?
- [ ] Documents are long
- [x] Each document uses only a tiny part of a large vocabulary, so most entries are 0
- [ ] Words are rare in English
- [ ] Vectors are compressed
Why: Sparse storage keeps only the nonzero counts.

### What problem do unseen n-grams cause?
- [ ] None
- [x] They get probability 0, making the whole sentence's probability 0
- [ ] They slow down training
- [ ] They increase the vocabulary
Why: Smoothing reserves some probability for them.

### Why does TF-IDF lower the weight of common words?
- [ ] They are misspelled
- [x] Words found in almost every document don't help distinguish documents
- [ ] They are too short
- [ ] They are stop words by definition
Why: IDF rewards rarity across the collection.

### What is a strength of Naive Bayes for text?
- [ ] It models word order perfectly
- [x] It is fast, needs little data and makes a strong baseline
- [ ] It never makes mistakes
- [ ] It requires GPUs
Why: Counting is cheap.
