---
title: Pushdown automata
word: pushdown automaton
week: 9
topic: Adding a stack to an NFA, transitions and acceptance, designing PDAs, equivalence with CFGs, and deterministic PDAs
tier: hard
minutes: 8
---
## Core idea

A finite automaton fails on $\{a^n b^n\}$ because it can't count without limit. Give it a **stack**, unbounded memory that can only be used last-in, first-out, and it can push one symbol per a and pop one per b. This machine, the **pushdown automaton (PDA)**, recognises exactly the context-free languages, just as DFAs match regular expressions. The stack is also how real parsers handle nesting.

## Definition

A PDA is $(Q, \Sigma, \Gamma, \delta, q_0, F)$ with a **stack alphabet** $\Gamma$. A transition

$$a, x \to y$$

means: read input $a$, pop $x$ from the top of the stack, push $y$. Any of $a$, $x$, $y$ may be $\varepsilon$ (read nothing, pop nothing, push nothing). PDAs are **nondeterministic** by default: several moves may apply, and the PDA accepts if some branch ends in an accept state after reading all the input.

A common trick: push a bottom marker `$` at the start, so the PDA can tell when the stack is empty.

## Designing PDAs

$\{a^n b^n : n \ge 0\}$:

1. Push `$`.
2. For each a, push `A`.
3. For each b, pop `A`.
4. When `$` is on top and the input is finished, pop it and accept.

$\{ww^R\}$ (even palindromes): push each symbol of the first half; **guess** nondeterministically where the middle is; then pop and match each symbol of the second half. The guess is essential: the PDA can't know where the middle is.

## PDAs and CFGs are equivalent

**CFG → PDA:** put $S$ on the stack. Repeatedly: if the top is a variable, replace it by the right side of one of its rules (nondeterministically, an **expand** move); if the top is a terminal, pop it while reading the same input symbol (a **match** move). The PDA simulates a leftmost derivation.

**PDA → CFG:** a variable $A_{pq}$ generates the strings that take the PDA from state $p$ to $q$ with the stack back where it started. So context-free languages are exactly the PDA languages.

## Deterministic PDAs

A **DPDA** never has a choice of move. DPDAs recognise the **deterministic context-free languages**, a strict subset: $\{wcw^R\}$, with a centre marker, is deterministic; $\{ww^R\}$ is not. Programming languages are designed to be deterministic so that parsers (LL, LR) run in linear time.

## Worked example

On `aaabb` the $\{a^n b^n\}$ PDA pushes 3 A's, pops 2, and the input ends with one A above `$`: no branch accepts.

## Recap

- PDA = NFA + stack; transitions $a, x \to y$.
- Push `$` to detect the bottom; accept in an accept state after the whole input.
- Nondeterminism lets PDAs guess, e.g. the middle of $ww^R$.
- PDAs ⇔ CFGs; DPDAs recognise a strict subset (DCFLs).

## Check yourself

### What does the transition $a, x \to y$ do?
- [x] Reads $a$, pops $x$, pushes $y$
- [ ] Pushes $a$ and $x$
- [ ] Reads $y$ and pushes $a$
Why: Any part may be ε.

### Why does the PDA for $ww^R$ need nondeterminism?
- [ ] It doesn't
- [x] It must guess where the middle of the input is
- [ ] Its stack is too small
Why: With a centre marker, $wcw^R$, it could be deterministic.

### Which languages do PDAs recognise?
- [ ] Regular languages only
- [x] Exactly the context-free languages
- [ ] All decidable languages
Why: PDAs and CFGs are equivalent.

## Final test

### The PDA for $\{a^n b^{[[c]]n}\}$ pushes [[c]] symbol(s) per a and pops one per b, above a bottom marker. After reading $a^{[[i]]} b^{[[j]]}$, how many symbols are above the marker?
Given: c = 1..3; i = 2..10; j = 0..20
Require: j <= c*i
- [x] [[c*i - j]]
- [ ] [[i - j + c]]
- [ ] [[c*i + j]]
- [ ] [[c*(i - 1) - j]]
Why: [[c]] × [[i]] pushes and [[j]] pops: $[[c*i]] - [[j]]$.

### A PDA for balanced parentheses pushes on `(` and pops on `)`. Reading `[[w]]`, what is the stack height (above the bottom marker) at the end, or does it get stuck?
Given: t = 0..5; w = pick(t, "(()(()", "(())())", "((()", "()()((", "(()))(", "((())(")
- [x] [[pick(t, "2", "Stuck: a ) arrives with an empty stack", "2", "2", "Stuck: a ) arrives with an empty stack", "2")]]
- [ ] [[pick(t, "0", "1", "0", "0", "1", "0")]]
- [ ] [[pick(t, "4", "0", "4", "4", "0", "4")]]
- [ ] [[pick(t, "Stuck: a ) arrives with an empty stack", "3", "Stuck: a ) arrives with an empty stack", "Stuck: a ) arrives with an empty stack", "2", "Stuck: a ) arrives with an empty stack")]]
Why: Count +1 for each ( and −1 for each ); [[pick(t, "4 − 2 = 2.", "after (())() the stack is empty, then another ) arrives.", "3 − 1 = 2.", "2 − 2 + 2 = 2.", "after (()) the stack is empty, then ) arrives.", "4 − 2 = 2.")]]

### The PDA for $\{ww^R\}$ guesses the middle of the input nondeterministically. For an input of length [[n]], how many positions can it guess, and how many of them can lead to acceptance at most?
Given: n = 2..30 step 2
- [x] [[n + 1]] positions; at most 1 can accept (position [[n/2]])
- [ ] [[n]] positions; at most 1 can accept (position [[n/2]])
- [ ] [[n + 1]] positions; all of them can accept
- [ ] [[n/2]] positions; at most 2 can accept
Why: The middle can be before any of the [[n]] symbols or at the end; only the exact centre splits it into $w$ and $w^R$.

### The standard CFG-to-PDA construction runs on a CNF grammar and an accepted input of length [[n]]. How many [[pick(t, "expand moves (variable on top replaced by a rule's right side)", "match moves (terminal on top popped against the input)", "expand and match moves in total")]] does the accepting branch make?
Given: t = 0..2; n = 2..30
- [x] [[pick(t, 2*n - 1, n, 3*n - 1)]]
- [ ] [[pick(t, n, 2*n - 1, 2*n)]]
- [ ] [[pick(t, n - 1, n - 1, 3*n)]]
- [ ] [[pick(t, 2*n, 2*n, 2*n - 1)]]
Why: [[pick(t, "One expand per rule used in the derivation: 2n − 1.", "One match per input symbol.", "(2n − 1) expands plus n matches.")]]

### Is [[pick(t, "{aⁿbⁿ : n ≥ 0}", "{wwᴿ : w ∈ {a, b}*}", "{wcwᴿ : w ∈ {a, b}*}", "even-length palindromes over {a, b}", "balanced parentheses", "{aⁿbⁿ} ∪ {aⁿb²ⁿ}")]] a deterministic context-free language?
Given: t = 0..5; c = pick(t, 1, 0, 1, 0, 1, 0)
- [x] [[pick(c, "No, it needs nondeterminism", "Yes")]]
- [ ] [[pick(c, "Yes", "No, it needs nondeterminism")]]
- [ ] It is not context-free at all
Why: [[pick(t, "Push a's, pop b's: no guessing.", "The middle must be guessed.", "The c marks the middle.", "These are wwᴿ: the middle must be guessed.", "Push on (, pop on ): no guessing.", "On reading the b's it must already know whether to pop one or two per a, which needs a guess.")]]

### A PDA for $\{a^n b^n\}$ reads `[[pick(t, "a", "a", "aa", "aaa")]][[pick(u, "", "a", "aa")]]` followed by [[j]] b's. Does it accept?
Given: t = 0..3; u = 0..2; j = 1..6; na = pick(t, 1, 1, 2, 3) + u
- [x] [[if(na == j, "Yes: the stack returns to the bottom marker exactly at the end", if(j > na, "No: a b arrives with no A to pop", "No: A's remain on the stack"))]]
- [ ] [[if(na == j, "No: A's remain on the stack", "Yes: the stack returns to the bottom marker exactly at the end")]]
- [ ] [[if(na == j, "No: a b arrives with no A to pop", if(j > na, "No: A's remain on the stack", "No: a b arrives with no A to pop"))]]
Why: It pushed [[na]] A's and must pop exactly [[na]] with b's; here there are [[j]] b's.

### What is the bottom marker `$` for?
- [ ] Marking the end of the input
- [x] Letting the PDA detect when the stack is empty
- [ ] Separating w and wᴿ
- [ ] Counting states
Why: PDAs can't otherwise test for an empty stack.

### How does a PDA accept?
- [ ] When the stack is full
- [x] When some branch is in an accept state after reading all the input
- [ ] When it reads `$`
- [ ] When it pushes a symbol
Why: (Acceptance by empty stack is an equivalent variant.)

### Why are DPDAs weaker than PDAs?
- [ ] They have smaller stacks
- [x] Some context-free languages, like $\{ww^R\}$, need a guess that a deterministic machine can't make
- [ ] They can't push
- [ ] They're not weaker
Why: Unlike DFAs vs NFAs, determinism costs power here.

### Why are programming languages designed to be deterministic context-free?
- [ ] It's required by law
- [x] So parsers can run in linear time without backtracking
- [ ] So they're regular
- [ ] To avoid stacks
Why: LL and LR parsers are deterministic PDAs.

### In the CFG-to-PDA construction, what happens when a terminal is on top of the stack?
- [ ] It is expanded
- [x] It is popped if it matches the next input symbol
- [ ] The PDA rejects
- [ ] It is pushed again
Why: Match moves consume input.

### What can a PDA's stack do that a DFA's states can't?
- [ ] Store a fixed amount of information
- [x] Store an unbounded amount, accessed last-in first-out
- [ ] Access any position directly
- [ ] Nothing
Why: Unbounded but restricted memory.

### Can a PDA recognise $\{a^n b^n c^n\}$?
- [ ] Yes, easily
- [x] No: after matching a's with b's, the count is gone from the stack
- [ ] Only a DPDA can
- [ ] Only with two bottom markers
Why: It isn't context-free (week 10).

### What does the variable $A_{pq}$ generate in the PDA-to-CFG construction?
- [x] Strings that take the PDA from state $p$ to state $q$, with the stack the same at both ends
- [ ] All strings starting with $p$
- [ ] Strings of length $p + q$
- [ ] Only $\varepsilon$
Why: This builds a grammar for the PDA's language.
