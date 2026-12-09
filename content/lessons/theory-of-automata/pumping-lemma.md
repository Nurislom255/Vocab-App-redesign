---
title: Non-regular languages and the pumping lemma
word: pumping lemma
week: 6
topic: Limits of finite memory, the pumping lemma for regular languages, proofs of non-regularity by contradiction, and common mistakes
tier: hard
minutes: 8
---
## Core idea

A DFA has finitely many states, so it can only remember a bounded amount about its input. Checking that brackets balance, or that a string has as many a's as b's, needs an unbounded count. Such languages are **non-regular**. The **pumping lemma** turns this intuition into a proof technique: every regular language has a repetition property, and a language without it can't be regular.

## Why repetition is forced

Take a DFA with $p$ states and any accepted string of length at least $p$. Reading its first $p$ symbols visits $p + 1$ states, so by the **pigeonhole principle** some state repeats. The input between the two visits drives a loop, and going round that loop any number of times, including zero, still ends in the same accept state.

## The pumping lemma

If $L$ is regular, there is a **pumping length** $p$ (the number of states of a DFA for $L$ works) such that every $s \in L$ with $|s| \ge p$ can be split as $s = xyz$ where:

1. $xy^iz \in L$ for every $i \ge 0$;
2. $|y| \ge 1$;
3. $|xy| \le p$.

Condition 3 is the useful one: the loop $y$ lies within the first $p$ symbols.

## Using it: proof by contradiction

To show $L = \{a^n b^n : n \ge 0\}$ is not regular:

1. Assume $L$ is regular, with pumping length $p$.
2. **Choose** $s = a^p b^p \in L$, with $|s| \ge p$.
3. For **any** split with $|xy| \le p$ and $|y| \ge 1$, $y$ consists only of a's: $y = a^k$ with $k \ge 1$.
4. Then $xy^2z = a^{p+k} b^p$ has more a's than b's, so it is not in $L$. Contradiction.

The game: the adversary picks $p$ and the split; **you** pick $s$ and $i$. You must handle every legal split, not just one.

Other classic non-regular languages: $\{ww\}$, balanced parentheses, strings with equally many 0s and 1s, $\{a^{n^2}\}$ and $\{a^n : n \text{ prime}\}$. In contrast, $\{a^n b^m\}$ is regular: $a^* b^*$.

## Common mistakes

- The lemma is **one-directional**: a language that can be pumped may still be non-regular. It proves only non-regularity.
- You may not choose the split; you must show *every* split fails.
- Pick $s$ to make the split easy to control, usually by putting $p$ copies of one symbol first.

## Worked example

$L = \{a^{n^2}\}$, $s = a^{p^2}$. Pumping up once gives length $p^2 + |y|$ with $1 \le |y| \le p$. The next square is $(p + 1)^2 = p^2 + 2p + 1 > p^2 + p$, so the new length is not a square.

## Recap

- Finite memory + pigeonhole → loops → pumping.
- $s = xyz$, $|y| \ge 1$, $|xy| \le p$, $xy^iz \in L$ for all $i \ge 0$.
- Prove non-regularity by contradiction: you choose $s$ and $i$; handle every split.
- The lemma can't prove a language regular.

## Check yourself

### What does the pumping lemma prove?
- [ ] That a language is regular
- [x] That a language is not regular, by contradiction
- [ ] That a DFA is minimal
Why: It is a necessary condition only.

### In the proof for $\{a^n b^n\}$, why is $y$ made only of a's?
- [ ] By choice of the split
- [x] Because $|xy| \le p$ and $s$ starts with $p$ a's
- [ ] Because $y$ is empty
Why: Condition 3 confines $y$ to the first $p$ symbols.

### Is $\{a^n b^m : n, m \ge 0\}$ regular?
- [x] Yes, it is $a^* b^*$
- [ ] No
- [ ] Only for $n = m$
Why: The counts don't have to match.

## Final test

### Proving $\{a^n b^n\}$ non-regular with pumping length [[p]]: $s = a^{[[p]]} b^{[[p]]}$ and the adversary chooses $y = a^{[[k]]}$. How many a's does $xy^{[[i]]}z$ have, and is it in the language?
Given: p = 3..15; k = 1..15; i = 0..4
Require: k <= p and i != 1
- [x] [[p + (i - 1)*k]] a's and [[p]] b's: not in the language
- [ ] [[p + (i - 1)*k]] a's and [[p]] b's: in the language
- [ ] [[p + i*k]] a's and [[p]] b's: not in the language
- [ ] [[p]] a's and [[p + (i - 1)*k]] b's: not in the language
Why: Pumping repeats $y$ [[i]] time(s) instead of once, changing the a's by $[[i - 1]] \times [[k]]$ while the b's stay at [[p]].

### Is this language regular: [[pick(t, "{aⁿbⁿ : n ≥ 0}", "{aⁿbᵐ : n, m ≥ 0}", "binary strings with equally many 0s and 1s", "binary strings with an even number of 0s and an odd number of 1s", "{ww : w ∈ {a, b}*}", "{a²ⁿ : n ≥ 0} (even-length strings of a's)")]]?
Given: t = 0..5; c = pick(t, 0, 1, 0, 1, 0, 1)
- [x] [[pick(c, "No", "Yes")]]
- [ ] [[pick(c, "Yes", "No")]]
- [ ] Only for finite alphabets
Why: [[pick(t, "Matching counts need unbounded memory.", "It is a*b*.", "An unbounded difference must be tracked.", "A 4-state DFA tracks both parities.", "The machine would have to remember all of w.", "A 2-state DFA tracks the parity of the length.")]]

### A DFA for $L$ has [[n]] states. For which string lengths does the pumping lemma guarantee a split $s = xyz$?
Given: n = 2..30
- [x] Every $s \in L$ with $|s| \ge [[n]]$
- [ ] Every $s \in L$ with $|s| \ge [[n + 1]]$
- [ ] Every $s \in L$ with $|s| \ge [[2*n]]$
- [ ] Only $|s| = [[n]]$
Why: Reading [[n]] symbols visits [[n + 1]] states, so one repeats.

### With pumping length [[p]], how many ways can a string be split into $x$, $y$, $z$ satisfying $|xy| \le [[p]]$ and $|y| \ge 1$ (for a string of length at least [[p]])?
Given: p = 2..20
- [x] [[p*(p + 1)/2]]
- [ ] [[p*p]]
- [ ] [[p]]
- [ ] [[2^p]]
Why: Choose $1 \le$ end of $y$ $\le [[p]]$ and a start before it: $1 + 2 + \dots + [[p]]$.

### Proving $\{a^{n^2}\}$ non-regular with pumping length [[p]]: $s = a^{[[p*p]]}$ and $|y| = [[k]]$. What is the length of $xy^2z$, and what is the next perfect square after [[p*p]]?
Given: p = 3..20; k = 1..20
Require: k <= p
- [x] Length [[p*p + k]]; next square [[(p + 1)^2]]
- [ ] Length [[p*p + 2*k]]; next square [[(p + 1)^2]]
- [ ] Length [[p*p + k]]; next square [[p*p + p]]
- [ ] Length [[(p + k)^2]]; next square [[(p + 1)^2]]
Why: [[p*p]] < [[p*p + k]] < [[(p + 1)^2]], so the pumped length is not a square.

### For $L = \{a^n b^m : n > m\}$, choose $s = a^{[[p + 1]]} b^{[[p]]}$ with pumping length [[p]]. The split gives $y = a^{[[k]]}$. Pumping down ($i = 0$), how many a's remain, and is the result in $L$?
Given: p = 3..15; k = 1..15
Require: k <= p
- [x] [[p + 1 - k]] a's: not in $L$
- [ ] [[p + 1 - k]] a's: in $L$
- [ ] [[p + 1 + k]] a's: not in $L$
- [ ] [[p + 1]] a's: in $L$
Why: [[p + 1 - k]] ≤ [[p]] b's, so there are no longer more a's than b's.

### Why does every long enough accepted string make a DFA repeat a state?
- [x] Reading $p$ symbols visits $p + 1$ states, more than the DFA has (pigeonhole)
- [ ] DFAs always loop on the start state
- [ ] Because of ε-moves
- [ ] It doesn't
Why: The repeated state gives the loop $y$.

### What is wrong with "I choose $x = \varepsilon$, $y = ab$" in a pumping proof?
- [ ] Nothing
- [x] You must show every legal split fails; you don't get to choose it
- [ ] $x$ can't be empty
- [ ] $y$ must be one symbol
Why: The adversary chooses the split.

### Can the pumping lemma prove a language is regular?
- [ ] Yes
- [x] No: some non-regular languages also satisfy the pumping condition
- [ ] Only for finite languages
- [ ] Only with $i = 0$
Why: Build a DFA, NFA or regex to prove regularity.

### What does condition $|y| \ge 1$ ensure?
- [ ] $y$ is the whole string
- [x] Pumping really changes the string
- [ ] $x$ is non-empty
- [ ] The string is accepted
Why: Pumping an empty $y$ would prove nothing.

### Which $i$ values must keep $xy^iz$ in $L$?
- [ ] Only $i = 1$
- [ ] Only $i \ge 1$
- [x] Every $i \ge 0$, including 0 (pumping down)
- [ ] Only even $i$
Why: Going round the loop zero times also ends in the accept state.

### Are all finite languages regular?
- [x] Yes
- [ ] No
- [ ] Only if they contain $\varepsilon$
- [ ] Only if small
Why: List the strings as a regex union; the pumping lemma holds vacuously with $p$ longer than every string.

### Which language is not regular?
- [ ] Strings ending in 01
- [x] Balanced parentheses
- [ ] Strings of even length
- [ ] $a^* b^*$
Why: Nesting depth is unbounded.

### What strategy makes pumping proofs easier?
- [ ] Choose the shortest string in $L$
- [x] Choose $s$ so that its first $p$ symbols are all the same, pinning down what $y$ can be
- [ ] Choose $p = 1$
- [ ] Always use $i = 1$
Why: Then $y$ is a block of one symbol.
