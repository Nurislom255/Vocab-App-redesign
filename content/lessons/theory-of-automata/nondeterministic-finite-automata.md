---
title: Nondeterministic finite automata
word: NFA
week: 3
topic: Nondeterminism, ε-transitions, acceptance by some branch, ε-closure, the subset construction and closure under union, concatenation and star
tier: full
minutes: 6
---
## Core idea

Designing a DFA for "the third symbol from the end is 1" is surprisingly hard: the machine can't know which symbol is third from the end until the input finishes. A **nondeterministic finite automaton (NFA)** may *guess*: at each step it can follow several transitions at once, and it accepts if **any** branch ends in an accept state. NFAs are often far smaller and easier to design, yet, remarkably, they recognise exactly the same languages as DFAs.

## What changes

An NFA is $(Q, \Sigma, \delta, q_0, F)$ with $\delta: Q \times \Sigma_\varepsilon \to \mathcal{P}(Q)$:

- a state may have **zero, one or many** transitions on a symbol;
- **ε-transitions** move without reading input.

Think of the NFA splitting into copies at each choice; a copy with no transition dies. The string is accepted if at least one copy is in an accept state when the input ends.

For "third symbol from the end is 1": stay in $q_0$ on anything; on a 1, also guess "this is it" and move to $q_1$; then $q_1 \to q_2 \to q_3$ on any symbol, with $q_3$ accepting. That is 4 states; the smallest DFA needs $2^3 = 8$.

## Subset construction

Every NFA can be converted to an equivalent DFA. The DFA tracks the **set** of states the NFA could be in:

1. The start state is the **ε-closure** of $q_0$: $q_0$ plus everything reachable by ε-moves.
2. From a set $S$ on symbol $a$: take every state reachable from $S$ on $a$, then its ε-closure.
3. A DFA state is accepting if its set contains an NFA accept state.

With $n$ NFA states there are at most $2^n$ subsets, so the DFA has at most $2^n$ states, and for some languages it really needs about that many. Build only the reachable subsets in practice.

## Closure properties made easy

ε-transitions let us glue machines together, which proves regular languages are closed under:

- **union**: a new start state with ε-moves to both machines' starts;
- **concatenation**: ε-moves from the first machine's accept states to the second's start;
- **star**: a new accepting start state, plus ε-moves from accept states back to the old start.

## Worked example

NFA states $\{q_0, q_1, q_2\}$, ε-move $q_0 \to q_1$. The DFA start state is $\{q_0, q_1\}$. If on `a` $q_0 \to q_0$ and $q_1 \to q_2$, the next DFA state is the ε-closure of $\{q_0, q_2\}$, which is $\{q_0, q_1, q_2\}$.

## Recap

- NFAs: many or no transitions, ε-moves; accept if some branch accepts.
- Subset construction: DFA states are sets of NFA states, at most $2^n$.
- NFAs and DFAs recognise the same languages: the regular languages.
- ε-moves prove closure under union, concatenation and star.

## Check yourself

### When does an NFA accept a string?
- [ ] When every branch accepts
- [x] When at least one branch ends in an accept state
- [ ] When the first branch accepts
Why: Nondeterminism means "some way works".

### What is an ε-transition?
- [ ] A transition on the letter e
- [x] A move that reads no input
- [ ] A transition to a dead state
Why: ε is the empty string.

### Do NFAs recognise more languages than DFAs?
- [ ] Yes
- [x] No: every NFA has an equivalent DFA
- [ ] Only with ε-moves
Why: The subset construction converts them.

## Final test

### An NFA has [[n]] states. At most how many states can the DFA from the subset construction have?
Given: n = 2..12
- [x] [[2^n]]
- [ ] [[n^2]]
- [ ] [[2*n]]
- [ ] [[n + 1]]
Why: One DFA state per subset of the [[n]] NFA states: $2^{[[n]]}$.

### Consider the language of binary strings whose symbol in position [[k]] counted from the end is 1. What is the smallest number of states for [[pick(t, "an NFA", "a DFA")]] recognising it?
Given: t = 0..1; k = 2..9
- [x] [[pick(t, k + 1, 2^k)]]
- [ ] [[pick(t, 2^k, k + 1)]]
- [ ] [[pick(t, k, 2^(k + 1))]]
- [ ] [[pick(t, 2*k, k^2)]]
Why: [[pick(t, "Guess the position, then count " + k + " steps: " + (k + 1) + " states.", "The DFA must remember the last " + k + " symbols: " + 2^k + " possibilities.")]]

### An NFA has states $q_0, \dots, q_{[[n - 1]]}$ with ε-transitions $q_i \to q_{i+1}$ for every $i < [[n - 1]]$[[pick(t, "", " and also $q_{" + (n - 1) + "} \to q_0$")]]. How many states are in the ε-closure of $q_{[[i]]}$?
Given: t = 0..1; n = 3..12; i = 0..11
Require: i < n
- [x] [[pick(t, n - i, n)]]
- [ ] [[pick(t, n - i - 1, n - i)]]
- [ ] [[pick(t, i + 1, 1)]]
- [ ] [[pick(t, n, i + 1)]]
Why: [[pick(t, "The closure includes the state itself and everything after it: $q_{" + i + "}$ to $q_{" + (n - 1) + "}$.", "The ε-moves form a cycle, so every state is reachable.")]]

### Using the standard ε-NFA constructions, NFA $A$ has [[a]] states and NFA $B$ has [[b]] states. How many states does the NFA for [[pick(t, "$A \cup B$ (new start state)", "$AB$ (concatenation)", "$A^*$ (new start state)")]] have?
Given: t = 0..2; a = 2..9; b = 2..9
Require: a != b
- [x] [[pick(t, a + b + 1, a + b, a + 1)]]
- [ ] [[pick(t, a*b, a*b, a)]]
- [ ] [[pick(t, a + b, a + b + 1, 2*a)]]
- [ ] [[pick(t, a + b + 2, a + b - 1, a + 2)]]
Why: [[pick(t, "Both machines plus one new start state.", "Both machines, joined by ε-moves; no new states.", "The machine plus one new accepting start state.")]]

### How many binary strings of length [[n]] does the NFA for "the symbol in position [[k]] counted from the end is 1" accept?
Given: n = 3..14; k = 1..4
Require: k <= n
- [x] [[2^(n - 1)]]
- [ ] [[2^n]]
- [ ] [[2^(n - k)]]
- [ ] [[n - k + 1]]
Why: That one position is fixed to 1 and the other [[n - 1]] are free.

### What does $\delta$ return in an NFA?
- [ ] A single state
- [x] A set of states, possibly empty
- [ ] A string
- [ ] Accept or reject
Why: $\delta: Q \times \Sigma_\varepsilon \to \mathcal{P}(Q)$.

### What happens to an NFA branch that has no transition on the next symbol?
- [ ] The NFA rejects immediately
- [x] That branch dies; other branches continue
- [ ] It moves to the start state
- [ ] It accepts
Why: Only some branch must accept.

### What is the ε-closure of a set of states?
- [x] The set plus every state reachable from it using only ε-transitions
- [ ] The accept states
- [ ] States reachable on any symbol
- [ ] The empty set
Why: Computed before and after each symbol.

### Why use NFAs if DFAs are just as powerful?
- [ ] NFAs run faster on hardware
- [x] They are often much smaller and easier to design, and they make closure proofs simple
- [ ] DFAs can't be drawn
- [ ] NFAs recognise more languages
Why: Then convert to a DFA if needed.

### In the subset construction, which DFA states are accepting?
- [ ] Only the start state
- [x] Those subsets containing at least one NFA accept state
- [ ] Those containing all NFA accept states
- [ ] The empty set
Why: Some branch is in an accept state.

### What does the empty subset $\emptyset$ correspond to in the DFA?
- [ ] The start state
- [x] A dead state: no NFA branch is alive
- [ ] An accept state
- [ ] Nothing
Why: It loops to itself on every symbol.

### Which operation does a new start state with ε-moves to two machines build?
- [x] Union
- [ ] Intersection
- [ ] Complement
- [ ] Reverse
Why: The NFA guesses which machine to run.

### Why does the star construction add a new accepting start state?
- [ ] For speed
- [x] So the empty string is accepted, since $L^*$ always contains $\varepsilon$
- [ ] To remove ε-moves
- [ ] To make it deterministic
Why: Looping back to the old start alone wouldn't accept ε.

### Is every DFA also an NFA?
- [x] Yes: each transition is simply a set with one state
- [ ] No
- [ ] Only without accept states
- [ ] Only over $\{0, 1\}$
Why: DFAs are a special case.

### Does the subset construction always produce $2^n$ states?
- [ ] Yes, always
- [x] No, that is the worst case; often only a few subsets are reachable
- [ ] Never more than $n$
- [ ] Exactly $n^2$
Why: Build only reachable subsets.
