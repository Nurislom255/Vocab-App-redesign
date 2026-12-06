---
title: Turing machines
word: Turing machine
week: 11
topic: The Turing machine model, configurations, designing TMs, recognisers vs deciders, multitape and nondeterministic variants
tier: hard
minutes: 8
---
## Core idea

Finite automata have no memory beyond their states; PDAs add a stack. In 1936 Alan Turing proposed a model with an **unbounded tape** that the machine can read, write and move along in both directions. This **Turing machine (TM)** is simple, yet as far as anyone knows it can compute anything any computer can. It is the reference model for asking what is computable at all.

## Definition

A TM is $(Q, \Sigma, \Gamma, \delta, q_0, q_{accept}, q_{reject})$:

- an infinite tape, initially holding the input followed by **blanks** ␣; $\Sigma \subset \Gamma$, and ␣ $\in \Gamma \setminus \Sigma$;
- a head that starts on the first input symbol;
- $\delta: Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$: in state $q$ reading $a$, write $b$, move left or right, change state.

The machine halts as soon as it enters $q_{accept}$ or $q_{reject}$. Unlike a DFA, it **may run forever**.

A **configuration** records the state, the tape contents and the head position, written $u\,q\,v$: the tape is $uv$ and the head is on the first symbol of $v$.

## Recognisers and deciders

- A TM **recognises** $L$ if it accepts exactly the strings in $L$; on other strings it may reject *or loop*. Such $L$ are **Turing-recognisable**.
- A TM **decides** $L$ if it also halts on every input. Such $L$ are **decidable**.

## Designing TMs

High-level description for $\{0^n 1^n\}$: repeatedly cross off the leftmost 0 and the leftmost 1, zig-zagging across the tape. Accept if everything is crossed off together; reject if one symbol runs out first. TMs also compute functions: the output is what's left on the tape when they halt. Unary addition turns `111011` ($3 + 2$) into `11111` by changing the 0 to 1 and erasing the last 1.

## Variants, same power

- **Multitape TMs:** $k$ tapes with independent heads. A single tape can simulate one, with at most a **quadratic** slowdown: $t(n)$ steps become $O(t(n)^2)$.
- **Nondeterministic TMs:** several possible moves. A deterministic TM simulates one by breadth-first search of the computation tree, which can take exponentially longer, but recognises the same languages.
- Two-way infinite tapes, extra symbols, and "stay put" moves add nothing either.

## Worked example

A TM that flips every bit and halts at the first blank, on input `10110`: it makes 5 moves to the right, writing `01001`, then a sixth step reads ␣ and enters $q_{accept}$.

## Recap

- TM: unbounded tape, read/write head moving L or R, accept and reject states.
- Configurations $u\,q\,v$; TMs may loop forever.
- Recognisable (accepts members) vs decidable (always halts).
- Multitape and nondeterministic TMs are equally powerful (quadratic / exponential simulation).

## Check yourself

### What can a TM do that a PDA can't?
- [ ] Read input
- [x] Move both ways over an unbounded tape and overwrite any cell
- [ ] Use states
Why: Its memory is not restricted to a stack.

### What is the difference between deciding and recognising?
- [x] A decider halts on every input; a recogniser may loop on strings not in the language
- [ ] There is none
- [ ] Recognisers always halt
Why: Decidable languages are a subset of recognisable ones.

### Do nondeterministic TMs recognise more languages?
- [ ] Yes
- [x] No: a deterministic TM can simulate them by breadth-first search
- [ ] Only with two tapes
Why: Possibly much slower, but the same languages.

## Final test

### A TM flips each bit (0 ↔ 1) while moving right and accepts on the first blank. On input `[[bs]]`, what is on the tape when it halts, and how many steps does it take?
Given: x = 16..31; bs = "" + floor(x/16)%2 + floor(x/8)%2 + floor(x/4)%2 + floor(x/2)%2 + x%2; cs = "" + (1 - floor(x/16)%2) + (1 - floor(x/8)%2) + (1 - floor(x/4)%2) + (1 - floor(x/2)%2) + (1 - x%2)
- [x] `[[cs]]`, 6 steps
- [ ] `[[cs]]`, 5 steps
- [ ] `[[bs]]`, 6 steps
- [ ] `[[cs]]`, 10 steps
Why: Five writes moving right, then one step on the blank to accept.

### A unary-addition TM is given `[[pick(a - 1, "1", "11", "111", "1111", "11111", "111111")]]0[[pick(b - 1, "1", "11", "111", "1111", "11111", "111111")]]`. It changes the 0 to 1 and erases the last 1. How many 1s remain on the tape?
Given: a = 1..6; b = 1..6
- [x] [[a + b]]
- [ ] [[a + b + 1]]
- [ ] [[a*b]]
- [ ] [[a + b - 1]]
Why: [[a]] + [[b]] ones plus the new 1, minus the erased one: [[a + b]].

### A TM has [[q]] non-halting states and a tape alphabet of [[g]] symbols. How many entries does its transition table $\delta$ have?
Given: q = 2..15; g = 2..6
- [x] [[q*g]]
- [ ] [[q*g*2]]
- [ ] [[(q + 2)*g]]
- [ ] [[q + g]]
Why: One entry per (non-halting state, tape symbol): $[[q]] \times [[g]]$.

### A machine with [[q]] states and [[g]] tape symbols may only use the [[n]] cells holding its input. How many distinct configurations are possible?
Given: q = 2..9; g = 2..4; n = 2..6
- [x] [[q*n*g^n]]
- [ ] [[q*g^n]]
- [ ] [[q*n*g]]
- [ ] [[q*n*n^g]]
Why: State × head position × tape contents: $[[q]] \times [[n]] \times [[g]]^{[[n]]}$.

### A [[pick(t, "2-tape", "3-tape")]] TM runs in [[s]] steps. Using the standard single-tape simulation with quadratic slowdown, about how many steps does the single-tape TM take (ignoring constants)?
Given: t = 0..1; s = one of 100, 500, 1000, 2000, 5000
- [x] [[s*s]]
- [ ] [[s*pick(t, 2, 3)]]
- [ ] [[2^pick(t, 2, 3)*s]]
- [ ] [[s*s*s]]
Why: $t(n)$ steps become $O(t(n)^2)$: $[[s]]^2$.

### A nondeterministic TM has at most [[b]] choices per step. A deterministic simulation explores its computation tree breadth-first to depth [[d]]. At most how many nodes (configurations) does it visit?
Given: b = 2..4; d = 2..8
- [x] [[(b^(d + 1) - 1)/(b - 1)]]
- [ ] [[b^d]]
- [ ] [[b*d]]
- [ ] [[d^b]]
Why: $1 + [[b]] + [[b]]^2 + \dots + [[b]]^{[[d]]}$.

### What does the configuration $01\,q_3\,10$ mean?
- [x] The tape is 0110, the machine is in state $q_3$, and the head is on the third symbol
- [ ] The machine has read 01 and 10
- [ ] The tape is 01 only
- [ ] State $q_3$ will accept
Why: The head sits on the first symbol after the state.

### When does a Turing machine stop?
- [ ] After reading the whole input
- [x] When it enters the accept or reject state; otherwise it may run forever
- [ ] When it reaches a blank
- [ ] After $n$ steps
Why: Halting is not guaranteed.

### What is a blank symbol?
- [ ] An input symbol
- [x] The symbol filling every tape cell beyond the input; it is in $\Gamma$ but not $\Sigma$
- [ ] The accept state
- [ ] A space in the input
Why: It marks the end of the input.

### Which is true of multitape TMs?
- [ ] They recognise more languages
- [x] They are equivalent to single-tape TMs, with at most quadratic slowdown
- [ ] They can't be simulated
- [ ] They are weaker
Why: Store all tapes on one tape with marked head positions.

### What is a Turing-recognisable language?
- [ ] One some TM decides
- [x] One whose members some TM accepts (it may loop on non-members)
- [ ] One with a finite automaton
- [ ] One with no strings
Why: Also called recursively enumerable.

### How does the TM for $\{0^n 1^n\}$ work at a high level?
- [x] It repeatedly crosses off one 0 and one 1, accepting if they run out together
- [ ] It uses a stack
- [ ] It counts in binary only
- [ ] It guesses the middle
Why: The tape replaces the stack.

### How does a TM compute a function?
- [ ] It can only accept or reject
- [x] It halts with the output written on its tape
- [ ] By printing to a screen
- [ ] By changing its states
Why: E.g. unary addition.

### Why are "stay put" moves not needed?
- [ ] They are illegal
- [x] Moving right then left simulates staying, at the cost of one extra step
- [ ] They would make the TM more powerful
- [ ] Heads can't stay
Why: Many small variations give the same power.
