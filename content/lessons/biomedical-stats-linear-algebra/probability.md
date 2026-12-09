---
title: Probability
word: conditional probability
week: 6
topic: Probability
tier: full
minutes: 8
---
## Core idea

Medicine is full of uncertainty: Will this patient respond? What is the chance two siblings both inherit a mutation? **Probability** gives a consistent language for such questions, and its rules underpin every statistical test in this course.

## Basics

An **experiment** has a **sample space** of outcomes; an **event** is a set of outcomes. Probabilities follow three **axioms**:
1. 0 ≤ P(A) ≤ 1.
2. P(sample space) = 1.
3. For mutually exclusive events, P(A or B) = P(A) + P(B).

Consequences:
- **Complement**: P(not A) = 1 − P(A).
- **Addition rule**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

## Conditional probability

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$
the probability of A given that B has happened. Rearranged: **multiplication rule** P(A ∩ B) = P(A | B) P(B).

Example: in a cohort, 30 % smoke, and 6 % both smoke and develop COPD. P(COPD | smoker) = 0.06/0.30 = 20 %.

**Law of total probability**: P(A) = P(A | B)P(B) + P(A | not B)P(not B). Basis of Bayes' theorem (week 7).

## Independence

A and B are **independent** if P(A ∩ B) = P(A)P(B), equivalently P(A | B) = P(A). Independent events multiply: two unrelated patients both responding to a drug with 60 % response: 0.36.

**At least one**: P(at least one of n independent events, each p) = 1 − (1 − p)ⁿ. With 20 independent tests at 5 % false-positive rate, P(≥ 1 false positive) = 1 − 0.95²⁰ ≈ 64 % (the multiple-testing problem, week 11).

Independence is an assumption to check: family members, repeated measurements on the same patient, and patients in the same hospital are often **not** independent.

## Genetics

Two carriers of a recessive allele (Aa × Aa): each child has P(aa) = 1/4, independently. P(at least one of 3 children affected) = 1 − (3/4)³ ≈ 58 %.

## Counting

- **Permutations** (order matters): n!/(n − k)!.
- **Combinations** (order doesn't): C(n, k) = n!/(k!(n − k)!).

## Example

A screening programme tests 1000 people; P(abnormal ECG) = 0.12, P(hypertension) = 0.25, P(both) = 0.06. P(either) = 0.12 + 0.25 − 0.06 = 0.31. Independent? 0.12 × 0.25 = 0.03 ≠ 0.06, so no: they are associated.

## Recap

- Axioms; complement; addition rule (subtract the overlap).
- P(A | B) = P(A ∩ B)/P(B); multiplication rule; total probability.
- Independence: P(A ∩ B) = P(A)P(B); at least one = 1 − (1 − p)ⁿ.
- Permutations and combinations; check independence assumptions.

## Check yourself

### What is P(A or B) when A and B overlap?
- [x] P(A) + P(B) − P(A and B)
- [ ] P(A) + P(B)
- [ ] P(A) × P(B)
Why: Don't count the overlap twice.

### When are A and B independent?
- [ ] When they are mutually exclusive
- [x] When P(A and B) = P(A)P(B)
- [ ] When P(A) = P(B)
Why: Knowing B doesn't change P(A).

## Final test

### P(A) = [[a]], P(B) = [[b]], P(A ∩ B) = [[c]]. What is P(A ∪ B)?
Given: a = one of 0.2, 0.3, 0.4, 0.5; b = one of 0.15, 0.25, 0.35; c = one of 0.05, 0.08, 0.1
- [x] [[round(a + b - c, 3)]]
- [ ] [[round(a + b, 3)]]
- [ ] [[round(a*b, 4)]]
- [ ] [[round(a + b - 2*c, 3)]]
Why: Addition rule.

### [[s]] % smoke and [[j]] % both smoke and have the disease. What is P(disease | smoker)?
Given: s = one of 20, 25, 30, 40; j = one of 2, 3, 4, 5, 6
- [x] [[round(100*j/s, 2)]] %
- [ ] [[j]] %
- [ ] [[round(j*s/100, 2)]] %
- [ ] [[round(100*(s - j)/s, 2)]] %
Why: P(A ∩ B)/P(B).

### Each of [[n]] independent tests has a [[p]] % false-positive rate. What is the chance of at least one false positive?
Given: n = one of 3, 5, 10, 20, 50; p = one of 1, 5, 10
- [x] [[round(100*(1 - (1 - p/100)^n), 2)]] %
- [ ] [[round(100*(p/100)^n, 6)]] %
- [ ] [[p]] %
Why: 1 − (1 − [[p/100]])^[[n]].

### Two carrier parents (Aa × Aa) have [[n]] children. What is the probability at least one is affected (aa)?
Given: n = 2..6
- [x] [[round(1 - 0.75^n, 4)]]
- [ ] [[round(0.25*n, 4)]]
- [ ] [[round(0.25^n, 5)]]
- [ ] 0.25
Why: 1 − (3/4)^[[n]].

### How many ways can [[k]] patients be chosen from [[n]] for a panel (order doesn't matter)?
Given: n = 6..12; k = 2..4
- [x] [[pick(k - 2, n*(n - 1)/2, n*(n - 1)*(n - 2)/6, n*(n - 1)*(n - 2)*(n - 3)/24)]]
- [ ] [[pick(k - 2, n*(n - 1), n*(n - 1)*(n - 2), n*(n - 1)*(n - 2)*(n - 3))]]
- [ ] [[n*k]]
- [ ] [[n^k]]
Why: C([[n]], [[k]]).

### What is a sample space?
- [x] The set of all possible outcomes
- [ ] A random sample of patients
- [ ] The probability of an event
- [ ] A graph
Why: e.g. {heads, tails}.

### What is the complement rule?
- [x] P(not A) = 1 − P(A)
- [ ] P(not A) = P(A)
- [ ] P(not A) = 0
- [ ] P(not A) = 1 + P(A)
Why: Probabilities sum to 1.

### What does P(A | B) mean?
- [x] The probability of A given that B has occurred
- [ ] The probability of A and B
- [ ] The probability of A or B
- [ ] The probability of B given A
Why: Conditional probability.

### Can mutually exclusive events with non-zero probability be independent?
- [x] No, because one occurring makes the other impossible
- [ ] Yes, always
- [ ] Only if P = 0.5
- [ ] Only in genetics
Why: P(A ∩ B) = 0 ≠ P(A)P(B).

### What is the law of total probability?
- [x] P(A) = P(A | B)P(B) + P(A | not B)P(not B)
- [ ] P(A) = P(A)P(B)
- [ ] P(A) = 1
- [ ] P(A | B) = P(B | A)
Why: Splitting by cases.

### Why are repeated measurements on the same patient often not independent?
- [x] They share the patient's characteristics, so they are correlated
- [ ] They are always identical
- [ ] They are mutually exclusive
- [ ] Independence never applies to people
Why: Needs paired or mixed-effects analyses.

### What is the multiplication rule?
- [x] P(A ∩ B) = P(A | B)P(B)
- [ ] P(A ∪ B) = P(A) + P(B)
- [ ] P(A) = 1 − P(B)
- [ ] P(A | B) = P(A)P(B)
Why: Rearranged conditional probability.

### What is the difference between permutations and combinations?
- [x] Permutations count orderings; combinations ignore order
- [ ] They are the same
- [ ] Combinations count orderings
- [ ] Permutations only apply to numbers
Why: n!/(n − k)! vs n!/(k!(n − k)!).

### What is P(any event) bounded by?
- [x] Between 0 and 1
- [ ] Between −1 and 1
- [ ] Between 0 and 100
- [ ] It has no bounds
Why: The first axiom.

### Is P(A | B) equal to P(B | A) in general?
- [x] No; confusing them is a common error
- [ ] Yes, always
- [ ] Only for diseases
- [ ] Only when A is rare
Why: Bayes' theorem links them.
