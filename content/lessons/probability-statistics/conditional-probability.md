---
title: Conditional probability and Bayes' theorem
word: conditional probability
week: 3
topic: Conditional probability, independence, total probability and Bayes' theorem
tier: hard
minutes: 8
---
## Core idea

New information changes probabilities. The chance that an email is spam jumps once you see the word "lottery"; the chance a patient is ill changes after a positive test. **Conditional probability** makes this precise, and **Bayes' theorem** lets you turn "how likely is the evidence given the cause" into "how likely is the cause given the evidence", the reasoning behind spam filters, medical tests and much of machine learning.

## Conditional probability

The probability of $A$ given that $B$ happened is

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B) > 0$$

Knowing $B$ shrinks the sample space to $B$, and we ask what fraction of it is also in $A$. With a table of counts, $P(A \mid B)$ is "count of A-and-B divided by count of B". Rearranged, the **multiplication rule** is $P(A \cap B) = P(B)\,P(A \mid B)$. In general $P(A \mid B) \ne P(B \mid A)$: most programmers drink coffee, but most coffee drinkers are not programmers.

## Independence

$A$ and $B$ are **independent** if knowing one tells nothing about the other: $P(A \mid B) = P(A)$, or equivalently

$$P(A \cap B) = P(A)\,P(B)$$

Independent servers that are each up with probability $p$ are all up with probability $p^n$, and at least one is up with probability $1 - (1-p)^n$, which is why redundancy works. Don't confuse independent with mutually exclusive: disjoint events with positive probabilities are very *dependent*, since one happening rules out the other.

## Total probability

If $B_1, \dots, B_k$ split the sample space into disjoint cases,

$$P(A) = \sum_i P(A \mid B_i)\,P(B_i)$$

Example: three machines make 50 %, 30 % and 20 % of a factory's chips, with defect rates 1 %, 2 % and 3 %. Then $P(\text{defect}) = 0.5(0.01) + 0.3(0.02) + 0.2(0.03) = 0.017$.

## Bayes' theorem

$$P(B \mid A) = \frac{P(A \mid B)\,P(B)}{P(A)} = \frac{P(A \mid B)\,P(B)}{P(A \mid B)P(B) + P(A \mid B^c)P(B^c)}$$

$P(B)$ is the **prior**, $P(A \mid B)$ the **likelihood** and $P(B \mid A)$ the **posterior**.

**Medical test.** A disease affects 1 % of people. A test detects it 95 % of the time (sensitivity) but also flags 5 % of healthy people. For a positive result:

$$P(D \mid +) = \frac{0.95 \times 0.01}{0.95 \times 0.01 + 0.05 \times 0.99} = \frac{0.0095}{0.059} \approx 0.16$$

Only about 16 %! Because the disease is rare, false positives from the many healthy people outnumber the true positives. Ignoring the prior like this is the **base-rate fallacy**.

## Worked example: a spam filter

40 % of mail is spam. The word "free" appears in 30 % of spam and 5 % of normal mail. $P(\text{free}) = 0.3(0.4) + 0.05(0.6) = 0.15$, so $P(\text{spam} \mid \text{free}) = 0.12 / 0.15 = 0.8$. A **naive Bayes** filter combines many words this way, assuming they are independent given the class.

## Recap

- $P(A \mid B) = P(A \cap B)/P(B)$; generally $P(A\mid B) \ne P(B \mid A)$.
- Independent: $P(A \cap B) = P(A)P(B)$; not the same as disjoint.
- Total probability: sum over the cases.
- Bayes: posterior ∝ likelihood × prior; beware base rates.

## Check yourself

### What does $P(A \mid B)$ mean?
- [x] The probability of $A$ when we know $B$ happened
- [ ] The probability of both $A$ and $B$
- [ ] The probability of $A$ or $B$
Why: Knowing $B$ restricts attention to the outcomes in $B$.

### Are two mutually exclusive events with positive probabilities independent?
- [ ] Yes, always
- [x] No; if one happens, the other can't
- [ ] Only if they have equal probabilities
Why: $P(A \cap B) = 0 \ne P(A)P(B)$.

### Why can a positive test for a rare disease still mean you're probably healthy?
- [ ] Tests never work
- [x] False positives among the many healthy people can outnumber true positives
- [ ] Rare diseases can't be detected
Why: The prior (base rate) matters as much as the test's accuracy.

## Final test

### Of [[N]] emails: [[a]] are spam and contain a link, [[b]] are spam without a link, [[c]] are not spam but contain a link, and the rest are neither. What is [[pick(t, "P(spam | link)", "P(link | spam)")]]?
Given: t = 0..1; a = 20..60; b = 10..40; c = 10..50; d = 50..150; N = a + b + c + d
Require: b != c
- [x] [[pick(t, round(a/(a + c), 3), round(a/(a + b), 3))]]
- [ ] [[pick(t, round(a/(a + b), 3), round(a/(a + c), 3))]]
- [ ] [[round(a/N, 3)]]
- [ ] [[pick(t, round((a + c)/N, 3), round((a + b)/N, 3))]]
Why: Condition on the given group: [[pick(t, "of the " + (a + c) + " emails with a link, " + a + " are spam", "of the " + (a + b) + " spam emails, " + a + " have a link")]].

### A disease affects [[p*100]] % of people. A test detects it [[se*100]] % of the time and wrongly flags [[f*100]] % of healthy people. What is the probability that someone who tests positive has the disease?
Given: p = one of 0.01, 0.02, 0.05; se = one of 0.9, 0.95, 0.99; f = one of 0.05, 0.1
- [x] [[round(p*se/(p*se + (1 - p)*f), 3)]]
- [ ] [[se]]
- [ ] [[round(p*se, 3)]]
- [ ] [[1 - f]]
Why: $\dfrac{[[se]] \times [[p]]}{[[se]] \times [[p]] + [[f]] \times [[1 - p]]} \approx [[round(p*se/(p*se + (1 - p)*f), 3)]]$. The sensitivity [[se]] is $P(+ \mid D)$, not $P(D \mid +)$.

### [[s*100]] % of mail is spam. A word appears in [[w1*100]] % of spam and [[w2*100]] % of normal mail. What is [[pick(t, "the probability that a random email contains the word", "P(spam | the email contains the word)")]]?
Given: t = 0..1; s = one of 0.2, 0.3, 0.4, 0.5; w1 = one of 0.2, 0.3, 0.4; w2 = one of 0.01, 0.02, 0.05
- [x] [[pick(t, round(s*w1 + (1 - s)*w2, 4), round(s*w1/(s*w1 + (1 - s)*w2), 4))]]
- [ ] [[pick(t, round(s*w1/(s*w1 + (1 - s)*w2), 4), round(s*w1 + (1 - s)*w2, 4))]]
- [ ] [[round(s*w1, 4)]]
- [ ] [[round((w1 + w2)/2, 4)]]
Why: Total probability: $P(w) = [[s]] \times [[w1]] + [[1 - s]] \times [[w2]] = [[round(s*w1 + (1 - s)*w2, 4)]]$. Bayes: $P(\text{spam} \mid w) = [[round(s*w1, 4)]] / [[round(s*w1 + (1 - s)*w2, 4)]]$.

### $P(A) = [[i/10]]$, $P(B) = [[j/10]]$ and $P(A \cap B) = [[c]]$. Are $A$ and $B$ independent?
Given: i = 2..8; j = 2..8; u = 0..1; c = i*j/100 + u*0.05
- [x] [[pick(u, "Yes: P(A ∩ B) = P(A) P(B)", "No: P(A ∩ B) ≠ P(A) P(B)")]]
- [ ] [[pick(1 - u, "Yes: P(A ∩ B) = P(A) P(B)", "No: P(A ∩ B) ≠ P(A) P(B)")]]
- [ ] No: they are mutually exclusive
- [ ] It can't be decided without more data
Why: $P(A)P(B) = [[i/10]] \times [[j/10]] = [[i*j/100]]$, which [[pick(u, "equals", "differs from")]] $P(A \cap B) = [[c]]$. They aren't exclusive since $P(A \cap B) > 0$.

### Machines X, Y and Z make 50 %, 30 % and 20 % of all parts, with defect rates [[d1]] %, [[d2]] % and [[d3]] %. What is the probability that a random part is defective?
Given: d1 = 1..5; d2 = 1..5; d3 = 1..5
Require: d1 != d3
- [x] [[(50*d1 + 30*d2 + 20*d3)/10000]]
- [ ] [[round((d1 + d2 + d3)/300, 4)]]
- [ ] [[max(max(d1, d2), d3)/100]]
- [ ] [[(d1 + d2 + d3)/100]]
Why: Total probability: $0.5 \times [[d1/100]] + 0.3 \times [[d2/100]] + 0.2 \times [[d3/100]] = [[(50*d1 + 30*d2 + 20*d3)/10000]]$. A plain average ignores how many parts each machine makes.

### [[n]] independent servers are each up with probability [[p]]. What is the probability that [[pick(t, "all of them are up", "at least one is up")]]?
Given: t = 0..1; p = one of 0.7, 0.8, 0.9; n = 2..3
- [x] [[pick(t, round(p^n, 4), round(1 - (1 - p)^n, 4))]]
- [ ] [[pick(t, round(1 - (1 - p)^n, 4), round(p^n, 4))]]
- [ ] [[round((1 - p)^n, 4)]]
- [ ] [[round(1 - p^n, 4)]]
Why: All up: $[[p]]^{[[n]]}$. At least one up: $1 - P(\text{all down}) = 1 - [[round(1 - p, 2)]]^{[[n]]}$.

### What is the base-rate fallacy?
- [x] Ignoring how rare or common something is when judging evidence
- [ ] Using too many samples
- [ ] Assuming events are disjoint
- [ ] Rounding probabilities
Why: The prior can dominate even an accurate test.

### In Bayes' theorem, what is the prior?
- [ ] $P(A \mid B)$
- [x] $P(B)$, the probability of the hypothesis before seeing the evidence
- [ ] $P(B \mid A)$
- [ ] $P(A)$
Why: The posterior is $P(B \mid A)$.

### What is the multiplication rule?
- [x] $P(A \cap B) = P(B)\,P(A \mid B)$
- [ ] $P(A \cap B) = P(A) + P(B)$
- [ ] $P(A \mid B) = P(B \mid A)$
- [ ] $P(A \cup B) = P(A)P(B)$
Why: It follows directly from the definition of conditional probability.

### Is $P(A \mid B)$ equal to $P(B \mid A)$ in general?
- [ ] Yes, always
- [x] No; they are linked by Bayes' theorem but usually differ
- [ ] Only for independent events
- [ ] Only for disjoint events
Why: Most programmers drink coffee; most coffee drinkers aren't programmers.

### What does "naive" mean in a naive Bayes classifier?
- [ ] It ignores the prior
- [x] It assumes features are independent given the class
- [ ] It uses only one feature
- [ ] It never learns
Why: This makes the likelihood a simple product.

### Why does redundancy make systems reliable?
- [ ] Each copy is more reliable
- [x] With independent failures, the chance all copies fail, $(1-p)^n$, is tiny
- [ ] Copies never fail
- [ ] It makes failures dependent
Why: Independence is the key assumption.

### When can you use the law of total probability?
- [ ] Only for two events
- [x] When the cases $B_i$ are disjoint and cover the whole sample space
- [ ] Only for independent events
- [ ] When $P(A) = 0$
Why: Then every outcome is in exactly one case.

### If $P(A \mid B) = P(A)$, what can you conclude?
- [x] $A$ and $B$ are independent
- [ ] $A$ and $B$ are mutually exclusive
- [ ] $B$ is impossible
- [ ] $A$ causes $B$
Why: Knowing $B$ doesn't change the probability of $A$.
