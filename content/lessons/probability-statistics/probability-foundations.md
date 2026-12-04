---
title: Probability foundations
word: sample space
week: 2
topic: Sample spaces, events, the axioms of probability and counting-based probability
tier: full
minutes: 6
---
## Core idea

Probability is the mathematics of uncertainty: packet loss on a network, the chance a hash collides, the odds a randomised algorithm fails. It starts from three ideas: the set of possible outcomes, the events we care about, and a few rules that any sensible assignment of probabilities must obey.

## Sample spaces and events

The **sample space** $S$ is the set of all possible outcomes of an experiment. Rolling one die: $S = \{1, 2, 3, 4, 5, 6\}$. Flipping two coins: $\{HH, HT, TH, TT\}$. Combining experiments multiplies sizes: $k$ coins and $d$ dice give $2^k \cdot 6^d$ outcomes.

An **event** is a subset of $S$: "the die shows an even number" is $\{2, 4, 6\}$. Events combine like sets: $A \cup B$ (A or B), $A \cap B$ (A and B), and the **complement** $A^c$ (not A). Events are **mutually exclusive** (disjoint) if $A \cap B = \emptyset$.

## The axioms

Kolmogorov's three axioms:

1. $P(A) \ge 0$ for every event $A$.
2. $P(S) = 1$.
3. If $A$ and $B$ are mutually exclusive, $P(A \cup B) = P(A) + P(B)$ (and likewise for any countable list of disjoint events).

Everything else follows, including:

- **Complement rule**: $P(A^c) = 1 - P(A)$.
- **Inclusion–exclusion**: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- $0 \le P(A) \le 1$, and $P(\emptyset) = 0$.

## Equally likely outcomes

If all $|S|$ outcomes are equally likely, then

$$P(A) = \frac{|A|}{|S|}$$

so probability becomes counting, using the rules from Discrete Mathematics. Two dice have 36 equally likely ordered outcomes; the sum is 7 in 6 of them, so $P(\text{sum} = 7) = 6/36 = 1/6$. Note that the **sums** 2 to 12 are *not* equally likely.

The complement rule makes "at least one" questions easy: $P(\text{at least one six in } n \text{ rolls}) = 1 - (5/6)^n$.

Drawing **without replacement** changes the counts after each draw: from 5 red and 3 green balls, $P(\text{two reds}) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56}$.

## Worked example

$P(A) = 0.5$ (a user opens the email), $P(B) = 0.3$ (clicks an ad), $P(A \cap B) = 0.2$. Then $P(A \cup B) = 0.5 + 0.3 - 0.2 = 0.6$, and the probability of neither is $1 - 0.6 = 0.4$.

## Recap

- Sample space = all outcomes; event = subset.
- Axioms: non-negative, $P(S) = 1$, additive for disjoint events.
- $P(A^c) = 1 - P(A)$; $P(A\cup B) = P(A) + P(B) - P(A\cap B)$.
- Equally likely: $P(A) = |A|/|S|$.

## Check yourself

### What is the sample space of one coin flip?
- [x] $\{H, T\}$
- [ ] $\{H\}$
- [ ] $\{0.5\}$
Why: It lists every possible outcome.

### What is $P(A^c)$ if $P(A) = 0.3$?
- [ ] 0.3
- [x] 0.7
- [ ] 1.3
Why: $1 - 0.3$.

### Are the sums 2 to 12 of two dice equally likely?
- [ ] Yes
- [x] No; 7 can be made in 6 ways, 2 in only 1
- [ ] Only the even sums are
Why: The 36 ordered outcomes are equally likely, the sums are not.

## Final test

### Two fair dice are rolled. What is the probability that their sum is [[s]]?
Given: s = 2..12; c = 6 - abs(s - 7)
- [x] $\dfrac{[[c]]}{36}$
- [ ] $\dfrac{1}{11}$
- [ ] $\dfrac{[[c + 1]]}{36}$
- [ ] $\dfrac{[[c]]}{12}$
Why: [[c]] of the 36 equally likely ordered pairs sum to [[s]]. The 11 possible sums are not equally likely.

### A fair die is rolled [[n]] times. What is the probability of at least one six?
Given: n = 2..5
- [x] [[round(1 - (5/6)^n, 4)]]
- [ ] [[round(n/6, 4)]]
- [ ] [[round((1/6)^n, 4)]]
- [ ] [[round((5/6)^n, 4)]]
Why: $1 - P(\text{no six}) = 1 - (5/6)^{[[n]]} \approx [[round(1 - (5/6)^n, 4)]]$. Adding $1/6$ per roll double-counts.

### $P(A) = [[a/100]]$, $P(B) = [[b/100]]$ and $P(A \cap B) = [[c/100]]$. What is $P(A \cup B)$?
Given: a = 20..60; b = 20..40; c = 5..15
- [x] [[(a + b - c)/100]]
- [ ] [[(a + b)/100]]
- [ ] [[(a + b - 2*c)/100]]
- [ ] [[c/100]]
Why: Inclusion–exclusion: $[[a/100]] + [[b/100]] - [[c/100]] = [[(a + b - c)/100]]$.

### A bag has [[r]] red and [[g]] green balls. Two are drawn without replacement. What is the probability that both are red?
Given: r = 3..8; g = 2..7
- [x] [[round(r*(r - 1)/((r + g)*(r + g - 1)), 4)]]
- [ ] [[round((r/(r + g))^2, 4)]]
- [ ] [[round(r/(r + g), 4)]]
- [ ] [[round(2*r/((r + g)*(r + g - 1)), 4)]]
Why: $\dfrac{[[r]]}{[[r + g]]} \cdot \dfrac{[[r - 1]]}{[[r + g - 1]]} \approx [[round(r*(r - 1)/((r + g)*(r + g - 1)), 4)]]$. Squaring $r/(r+g)$ assumes replacement.

### An experiment flips [[k]] coin(s) and rolls [[d]] die/dice. How many outcomes does its sample space have?
Given: k = 1..4; d = 1..3
- [x] [[2^k*6^d]]
- [ ] [[2*k + 6*d]]
- [ ] [[2^k + 6^d]]
- [ ] [[12^(k + d)]]
Why: Multiply: $2^{[[k]]} \times 6^{[[d]]} = [[2^k*6^d]]$.

### A card is drawn from a standard 52-card deck. What is the probability that it is [[pick(t, "a heart", "a king", "a red card", "the king of hearts", "a picture card (J, Q, K)", "a heart or a king")]]?
Given: t = 0..5
- [x] $\dfrac{[[pick(t, 13, 4, 26, 1, 12, 16)]]}{52}$
- [ ] $\dfrac{[[pick(t, 4, 13, 13, 4, 3, 17)]]}{52}$
- [ ] $\dfrac{[[pick(t, 1, 1, 2, 2, 4, 13)]]}{52}$
- [ ] $\dfrac{[[pick(t, 26, 8, 39, 13, 16, 4)]]}{52}$
Why: Count the matching cards: [[pick(t, 13, 4, 26, 1, 12, 16)]] of 52. For "heart or king", 13 + 4 − 1 = 16, since the king of hearts is counted once.

### Which is one of Kolmogorov's axioms?
- [x] $P(S) = 1$
- [ ] $P(A \cap B) = P(A)P(B)$
- [ ] $P(A) > 0$ for every event
- [ ] $P(A \cup B) = P(A) + P(B)$ for any events
Why: The others are false in general; additivity needs disjoint events.

### What does "mutually exclusive" mean?
- [ ] The events are independent
- [x] The events can't happen together: $A \cap B = \emptyset$
- [ ] They have equal probability
- [ ] One causes the other
Why: Disjoint events share no outcomes.

### When does $P(A) = |A|/|S|$ apply?
- [ ] Always
- [x] When all outcomes are equally likely
- [ ] Only for coins
- [ ] When $A$ is the whole sample space
Why: Otherwise outcomes must be weighted by their probabilities.

### What is $P(\emptyset)$?
- [x] 0
- [ ] 1
- [ ] 0.5
- [ ] It depends on the experiment
Why: It follows from the axioms: $S$ and $\emptyset$ are disjoint and their union is $S$.

### Why subtract $P(A \cap B)$ in inclusion–exclusion?
- [ ] It is always zero
- [x] Outcomes in both events would otherwise be counted twice
- [ ] To make the answer smaller than 1
- [ ] Because $A$ and $B$ are independent
Why: $P(A) + P(B)$ counts the overlap twice.

### What is an event?
- [ ] A single number
- [x] A subset of the sample space
- [ ] A probability
- [ ] The experiment itself
Why: "Even number" on a die is the event $\{2, 4, 6\}$.

### What is the easiest way to find $P(\text{at least one})$?
- [ ] Add the single probabilities
- [x] Compute $1 - P(\text{none})$
- [ ] Multiply the single probabilities
- [ ] It can't be computed
Why: "None" is usually a single, simple case.

### Can a probability be 1.2?
- [ ] Yes, for very likely events
- [x] No; probabilities lie between 0 and 1
- [ ] Only for unions
- [ ] Only for continuous data
Why: This follows from the axioms.
