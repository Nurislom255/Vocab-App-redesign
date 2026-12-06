---
title: Chomsky normal form
word: normal form
week: 8
topic: Simplifying grammars (ε-rules, unit rules, useless symbols), conversion to Chomsky normal form, derivation length, and Greibach normal form
tier: full
minutes: 6
---
## Core idea

Grammars written by people are convenient but messy: rules of any length, ε-rules, chains like $A \to B$. Algorithms and proofs are much easier when every rule has one fixed shape. **Chomsky normal form (CNF)** is that shape. Every context-free language (without $\varepsilon$, or with one special rule for it) has a CNF grammar, and CNF powers the CYK parsing algorithm (week 10) and the pumping lemma for CFLs.

## The form

A grammar is in CNF if every rule is

- $A \to BC$, with $B$ and $C$ variables (not the start variable), or
- $A \to a$, a single terminal,

plus possibly $S \to \varepsilon$ for the start variable.

So parse trees are binary trees above the leaves. A string of length $n \ge 1$ needs exactly $n$ terminal rules and $n - 1$ binary rules: **$2n - 1$ derivation steps**.

## Converting to CNF

1. **New start variable** $S_0 \to S$, so the start never appears on a right side.
2. **Remove ε-rules** $A \to \varepsilon$: for every rule containing nullable $A$, add copies with each occurrence present or absent. $S \to AbA$ with nullable $A$ becomes $S \to AbA \mid bA \mid Ab \mid b$: one rule per subset, $2^k$ variants for $k$ occurrences. Never add a new ε-rule except possibly for the start.
3. **Remove unit rules** $A \to B$: replace by $A \to w$ for each rule $B \to w$.
4. **Shorten long rules** $A \to X_1 X_2 \dots X_k$ ($k \ge 3$) into a chain: $A \to X_1 A_1$, $A_1 \to X_2 A_2$, …, $A_{k-2} \to X_{k-1} X_k$. That is $k - 1$ rules and $k - 2$ new variables.
5. **Replace terminals** in rules of length 2: $A \to aB$ becomes $A \to U_a B$ with $U_a \to a$.

Also remove **useless symbols**: variables that can't derive any terminal string, or can't be reached from the start.

## Greibach normal form

In **Greibach normal form (GNF)** every rule is $A \to a B_1 \dots B_k$: a terminal followed by variables. Each derivation step then produces exactly one terminal, so a string of length $n$ takes $n$ steps. GNF links grammars to pushdown automata (week 9), which read one symbol per move.

## Worked example

$A \to BCDE$ becomes $A \to BA_1$, $A_1 \to CA_2$, $A_2 \to DE$: 3 rules, 2 new variables. In CNF, `abba` (length 4) takes $2 \times 4 - 1 = 7$ steps.

## Recap

- CNF: $A \to BC$ or $A \to a$ (plus $S \to \varepsilon$).
- Strings of length $n$: $2n - 1$ steps; binary parse trees.
- Convert: new start, remove ε-rules and unit rules, shorten long rules, replace terminals.
- GNF: $A \to aB_1 \dots B_k$; $n$ steps for length $n$.

## Check yourself

### Which rule is allowed in CNF?
- [x] $A \to BC$
- [ ] $A \to aBc$
- [ ] $A \to B$
Why: Only two variables or one terminal.

### How many derivation steps does a CNF grammar take for a string of length $n$?
- [ ] $n$
- [x] $2n - 1$
- [ ] $n^2$
Why: $n$ terminal rules and $n - 1$ binary rules.

### What is a unit rule?
- [ ] A rule with one terminal
- [x] A rule $A \to B$ with a single variable on the right
- [ ] The start rule
Why: CNF removes them.

## Final test

### A grammar in [[pick(t, "Chomsky normal form", "Greibach normal form", "Chomsky normal form", "Chomsky normal form")]] derives a string of length [[n]]. How many [[pick(t, "derivation steps does it take", "derivation steps does it take", "binary rules A → BC are used", "terminal rules A → a are used")]]?
Given: t = 0..3; n = 2..30
- [x] [[pick(t, 2*n - 1, n, n - 1, n)]]
- [ ] [[pick(t, n, 2*n - 1, n, n - 1)]]
- [ ] [[pick(t, 2*n, n + 1, 2*n - 1, 2*n - 1)]]
- [ ] [[pick(t, n - 1, n - 1, n + 1, 2*n)]]
Why: [[pick(t, n + " terminal rules plus " + (n - 1) + " binary rules.", "Each step produces exactly one terminal.", "A binary tree with " + n + " leaves has " + (n - 1) + " branching nodes.", "One terminal rule per symbol.")]]

### A rule $A \to X_1 X_2 \dots X_{[[k]]}$ is split into binary rules for CNF. How many [[pick(t, "rules", "new variables")]] does the chain use?
Given: t = 0..1; k = 3..12
- [x] [[pick(t, k - 1, k - 2)]]
- [ ] [[pick(t, k - 2, k - 1)]]
- [ ] [[pick(t, k, k)]]
- [ ] [[pick(t, 2*k - 1, k/2)]]
Why: $A \to X_1A_1, \dots, A_{[[k - 2]]} \to X_{[[k - 1]]}X_{[[k]]}$: [[k - 1]] rules using [[k - 2]] new variables.

### Variable $A$ is nullable. The rule $S \to [[pick(t, "Ab", "AbAb", "bAbAbA", "AA", "AAA", "AAAA")]]$ contains [[pick(t, 1, 2, 3, 2, 3, 4)]] occurrence(s) of $A$. Removing ε-rules, how many versions of this rule remain (no new ε-rule for $S$)?
Given: t = 0..5
- [x] [[pick(t, 2, 4, 8, 3, 7, 15)]]
- [ ] [[pick(t, 1, 3, 7, 4, 8, 16)]]
- [ ] [[pick(t, 3, 2, 3, 2, 3, 4)]]
- [ ] [[pick(t, 4, 8, 16, 1, 6, 8)]]
Why: [[pick(t, "Each occurrence of A is kept or dropped: 2¹.", "2² versions.", "2³ versions.", "2² subsets, minus the one that leaves ε.", "2³ subsets, minus the one that leaves ε.", "2⁴ subsets, minus the one that leaves ε.")]]

### A CNF parse tree has [[n]] leaves. What is the minimum height of the tree, counting the edges from the root to the deepest leaf?
Given: n = 2..200
Require: abs(ln(n)/ln(2) - round(ln(n)/ln(2))) > 0.001
- [x] [[ceil(ln(n)/ln(2)) + 1]]
- [ ] [[ceil(ln(n)/ln(2))]]
- [ ] [[n]]
- [ ] [[2*n - 1]]
Why: The binary part needs height at least $\lceil \log_2 [[n]] \rceil = [[ceil(ln(n)/ln(2))]]$ to have [[n]] leaves, and each leaf hangs below one more terminal-rule edge.

### A grammar has [[v]] variables. [[u1]] can't derive any terminal string and [[u2]] other variables can't be reached from the start. After removing useless symbols, how many variables remain?
Given: v = 6..20; u1 = 1..4; u2 = 1..4
- [x] [[v - u1 - u2]]
- [ ] [[v - u1]]
- [ ] [[v - u2]]
- [ ] [[v]]
Why: Both kinds of useless variable are removed: $[[v]] - [[u1]] - [[u2]]$.

### Why add a new start variable $S_0 \to S$ first?
- [ ] To make the grammar longer
- [x] So the start variable never appears on a right-hand side, keeping $S_0 \to \varepsilon$ safe
- [ ] CNF forbids the letter S
- [ ] To remove unit rules
Why: Later steps then can't create problems with ε.

### How is $A \to aB$ converted to CNF?
- [ ] Delete it
- [x] Introduce $U_a \to a$ and use $A \to U_a B$
- [ ] Replace it by $A \to a$
- [ ] It is already in CNF
Why: Rules of length 2 must be two variables.

### How is a unit rule $A \to B$ removed?
- [x] Replace it with $A \to w$ for every rule $B \to w$
- [ ] Delete $B$
- [ ] Add $B \to A$
- [ ] Replace it with $A \to \varepsilon$
Why: $A$ can then do directly whatever $B$ could.

### What shape do GNF rules have?
- [ ] $A \to BC$
- [x] $A \to aB_1 \dots B_k$: one terminal followed by variables
- [ ] $A \to B$
- [ ] $A \to \varepsilon$ only
Why: Each step produces one terminal.

### Why is CNF useful?
- [ ] It makes grammars shorter to write
- [x] Fixed rule shapes make algorithms (like CYK) and proofs (like the CFL pumping lemma) simpler
- [ ] It removes ambiguity
- [ ] It makes languages regular
Why: Parse trees become binary.

### Which variables are useless?
- [ ] Variables used often
- [x] Variables that can't derive a terminal string or can't be reached from the start
- [ ] The start variable
- [ ] Variables with two rules
Why: They never appear in a complete derivation.

### Does converting to CNF change the language?
- [ ] Yes, it adds strings
- [x] No; the language is preserved (with ε handled by $S_0 \to \varepsilon$)
- [ ] It removes all long strings
- [ ] It makes it regular
Why: Each step is language-preserving.

### Is $A \to a$ allowed in CNF?
- [x] Yes
- [ ] No
- [ ] Only for the start variable
- [ ] Only if $a$ is ε
Why: A single terminal is one of the two allowed shapes.

### Does CNF remove ambiguity?
- [ ] Yes, always
- [x] No: an ambiguous grammar's CNF version is usually still ambiguous
- [ ] Only for regular languages
- [ ] Only in GNF
Why: Normal forms fix shape, not ambiguity.

### What does "nullable" mean?
- [ ] The variable has no rules
- [x] The variable can derive ε
- [ ] The variable is the start
- [ ] The variable derives only terminals
Why: ε-removal starts by finding all nullable variables.
