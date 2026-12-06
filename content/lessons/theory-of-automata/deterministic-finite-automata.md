---
title: Deterministic finite automata
word: DFA
week: 2
topic: The 5-tuple definition, state diagrams, computation on a string, designing DFAs, regular languages and the product construction
tier: hard
minutes: 8
---
## Core idea

A vending machine, a turnstile and a lexer reading tokens all share one design: a fixed, finite set of **states**, and a rule for moving between them on each input. They remember nothing except which state they are in. The **deterministic finite automaton (DFA)** is the mathematical model of such machines, and the languages DFAs recognise, the **regular languages**, are the simplest class we study.

## Definition

A DFA is a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$:

- $Q$: a finite set of states;
- $\Sigma$: the input alphabet;
- $\delta: Q \times \Sigma \to Q$: the transition function, with **exactly one** next state for every state and symbol;
- $q_0 \in Q$: the start state;
- $F \subseteq Q$: the accept states.

A DFA with $|Q|$ states over $\Sigma$ has $|Q| \times |\Sigma|$ transitions. In a **state diagram**, states are circles, accept states double circles, and arrows are labelled with symbols.

## Computation

The DFA starts in $q_0$ and reads the input one symbol at a time, following $\delta$. After the last symbol it **accepts** if it is in an accept state, otherwise it **rejects**. It always halts, after exactly $|w|$ steps. The **language of $M$**, $L(M)$, is the set of strings it accepts. A language is **regular** if some DFA recognises it.

## Designing DFAs

Ask: *what must I remember about the input so far?* Each distinct thing to remember becomes a state.

- "Even number of 1s": remember the parity, so 2 states.
- "Number of 1s divisible by $k$": remember the count mod $k$, so $k$ states.
- "Binary number divisible by $m$", read most significant bit first: remember the value mod $m$. Reading bit $b$ in state $r$ moves to $(2r + b) \bmod m$.
- "Length exactly $n$": count $0, 1, \dots, n$, plus a **dead (trap) state** for anything longer: $n + 2$ states.

A dead state is a non-accepting state that loops to itself on every symbol; once there, the string can never be accepted.

## Product construction

Given DFAs with $m$ and $n$ states, a DFA for $L_1 \cap L_2$ (or $L_1 \cup L_2$) runs both at once: its states are pairs, $m \times n$ of them. It accepts when both (or either) components accept. Swapping accept and non-accept states of a DFA recognises the **complement**.

## Worked example

The mod-3 DFA reading `1011` (eleven): $0 \to 1 \to 2 \to 2 \to 2$. Indeed $11 \bmod 3 = 2$.

## Recap

- DFA = $(Q, \Sigma, \delta, q_0, F)$; one transition per state and symbol.
- Accept iff the final state is in $F$; regular languages are those DFAs recognise.
- Design by deciding what to remember; dead states catch hopeless inputs.
- Product construction for $\cap$ and $\cup$ ($m \times n$ states); swap $F$ for complement.

## Check yourself

### How many next states does $\delta$ give for each state and symbol in a DFA?
- [x] Exactly one
- [ ] Zero or more
- [ ] At most one
Why: That is what "deterministic" means.

### When does a DFA accept a string?
- [ ] When it passes through an accept state
- [x] When it is in an accept state after reading the whole string
- [ ] When it reads a 1
Why: Only the final state matters.

### How do you get a DFA for the complement of $L(M)$?
- [ ] Reverse every arrow
- [x] Swap accept and non-accept states
- [ ] Add a start state
Why: Every string ends in exactly one state.

## Final test

### A DFA has [[s]] states over an alphabet of [[k]] symbols. How many transitions does $\delta$ define?
Given: s = 2..12; k = 2..5
- [x] [[s*k]]
- [ ] [[s + k]]
- [ ] [[s^k]]
- [ ] [[s*s]]
Why: One transition for each (state, symbol) pair: $[[s]] \times [[k]]$.

### A DFA tracks a binary number's value mod [[m]], reading the most significant bit first: from state $r$, bit $b$ leads to $(2r + b) \bmod [[m]]$. It starts in state 0. Which state is it in after reading `[[bs]]`?
Given: m = 3..7; x = 32..63; bs = "" + floor(x/32)%2 + floor(x/16)%2 + floor(x/8)%2 + floor(x/4)%2 + floor(x/2)%2 + x%2
Require: x % m != floor(x/2) % m and x % m != (x + 1) % m
- [x] $q_{[[x % m]]}$
- [ ] $q_{[[floor(x/2) % m]]}$
- [ ] $q_{[[(x + 1) % m]]}$
- [ ] $q_{[[(x % m + 2) % m]]}$
Why: `[[bs]]` is [[x]] in binary, and $[[x]] \bmod [[m]] = [[x % m]]$.

### What is the minimum number of states of a DFA over $\{0, 1\}$ accepting [[pick(t, "strings whose number of 1s is divisible by " + n, "strings of length exactly " + n, "strings of length at most " + n, "strings of length at least " + n)]]?
Given: t = 0..3; n = 2..9
- [x] [[pick(t, n, n + 2, n + 2, n + 1)]]
- [ ] [[pick(t, n + 1, n + 1, n + 1, n)]]
- [ ] [[pick(t, 2*n, n, n, n + 2)]]
- [ ] [[pick(t, 2, 2^n, 2^n, 2)]]
Why: [[pick(t, "Remember the count of 1s mod " + n + ".", "Count 0 to " + n + ", plus a dead state.", "Count 0 to " + n + " (all accepting), plus a dead state.", "Count 0 to " + n + "; the last state accepts and loops.")]]

### DFA $A$ has [[a]] states and DFA $B$ has [[b]] states. How many states does the product construction for [[pick(t, "$L(A) \cap L(B)$", "$L(A) \cup L(B)$", "the complement of $L(A)$")]] use?
Given: t = 0..2; a = 2..9; b = 2..9
Require: a != b
- [x] [[pick(t, a*b, a*b, a)]]
- [ ] [[pick(t, a + b, a + b, a + 1)]]
- [ ] [[pick(t, max(a, b), a*b + 1, 2*a)]]
- [ ] [[pick(t, 2^(a + b), 2^a*2^b, a*b)]]
Why: [[pick(t, "One state per pair of states.", "One state per pair; it accepts when either accepts.", "Same DFA, with accept and non-accept states swapped.")]]

### Over the alphabet $\{a, b\}$, how many strings of length [[n]] are in the language of strings that [[pick(t, "end with a", "have an even number of a's", "contain no b", "start and end with the same symbol")]]?
Given: t = 0..3; n = 2..12
- [x] [[pick(t, 2^(n - 1), 2^(n - 1), 1, 2^(n - 1))]]
- [ ] [[pick(t, 2^n, 2^n, 2^n, 2^n)]]
- [ ] [[pick(t, n, n/2, n, 2)]]
- [ ] [[pick(t, 2^(n - 1) - 1, 2^(n - 1) + 1, 2, 2^(n - 2))]]
Why: [[pick(t, "The first " + (n - 1) + " symbols are free; the last is fixed.", "Exactly half of all " + 2^n + " strings have an even number of a's.", "Only the all-a string.", "The first " + (n - 1) + " symbols are free; the last must match the first.")]]

### A DFA over $\{0, 1\}$ accepts strings in which the number of 0s is divisible by [[p]] and the number of 1s is divisible by [[q]]. How many states does the product DFA have, and does it accept a string with [[z]] zeros and [[o]] ones?
Given: p = 2..4; q = 2..5; z = 0..12; o = 0..12
Require: p != q
- [x] [[p*q]] states; [[if(z % p == 0 and o % q == 0, "accepts", "rejects")]]
- [ ] [[p + q]] states; [[if(z % p == 0 and o % q == 0, "accepts", "rejects")]]
- [ ] [[p*q]] states; [[if(z % p == 0 and o % q == 0, "rejects", "accepts")]]
- [ ] [[p + q]] states; [[if(z % p == 0 and o % q == 0, "rejects", "accepts")]]
Why: States are pairs (zeros mod [[p]], ones mod [[q]]). Here [[z]] mod [[p]] = [[z % p]] and [[o]] mod [[q]] = [[o % q]].

### What is a dead (trap) state?
- [ ] The start state
- [x] A non-accepting state that loops to itself on every symbol
- [ ] An accept state with no exits
- [ ] A state that halts the machine early
Why: Once entered, acceptance is impossible.

### How many steps does a DFA take on a string of length $n$?
- [ ] It may loop forever
- [x] Exactly $n$
- [ ] $2^n$
- [ ] It depends on the number of states
Why: One transition per input symbol, then it stops.

### What does a DFA "remember" about the input?
- [ ] All of it
- [x] Only its current state, one of finitely many
- [ ] The last symbol only
- [ ] Nothing
Why: Finite memory is what limits DFAs.

### When is a language regular?
- [x] When some DFA recognises it
- [ ] When it is finite
- [ ] When it contains $\varepsilon$
- [ ] When a computer can decide it
Why: Every finite language is regular, but many infinite ones are too.

### Which part of the 5-tuple lists the accepting states?
- [ ] $Q$
- [ ] $\delta$
- [ ] $q_0$
- [x] $F$
Why: $F \subseteq Q$.

### In a DFA's state diagram, how is an accept state drawn?
- [ ] With an arrow from nowhere
- [x] As a double circle
- [ ] Shaded black
- [ ] As a square
Why: The arrow from nowhere marks the start state.

### Are regular languages closed under complement?
- [x] Yes: swap the accept and non-accept states
- [ ] No
- [ ] Only finite ones
- [ ] Only over $\{0, 1\}$
Why: The DFA must be complete (a transition for every symbol).

### What must a DFA designer decide first?
- [ ] The number of symbols
- [x] What information about the input read so far must be remembered
- [ ] The final state's name
- [ ] The string length
Why: Each distinct piece of information becomes a state.
