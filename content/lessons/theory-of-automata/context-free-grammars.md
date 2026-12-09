---
title: Context-free grammars
word: context-free grammar
week: 7
topic: Grammar definition, derivations, parse trees, designing CFGs, ambiguity, and grammars in compilers
tier: full
minutes: 6
---
## Core idea

$\{a^n b^n\}$ and balanced brackets are not regular, yet every programming language is full of nested structure: brackets, `begin … end`, expressions inside expressions. **Context-free grammars (CFGs)** describe such recursive structure with rewriting rules. They are the backbone of compilers: a parser checks a program against the language's grammar and builds a **parse tree** from it.

## Definition

A CFG is $G = (V, \Sigma, R, S)$:

- $V$: **variables** (non-terminals), e.g. $S$, $E$;
- $\Sigma$: **terminals**, the symbols of the strings generated;
- $R$: **rules** $A \to w$, where $w$ is a string of variables and terminals;
- $S$: the start variable.

Example: $S \to aSb \mid \varepsilon$ generates $\{a^n b^n : n \ge 0\}$.

## Derivations and parse trees

A **derivation** starts from $S$ and repeatedly replaces one variable by the right side of one of its rules, until only terminals remain:

$S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aabb$ (3 steps).

A **leftmost derivation** always replaces the leftmost variable. A **parse tree** shows the derivation as a tree: the root is $S$, each internal node a variable with its rule's symbols as children, and the leaves read left to right give the string (the **yield**). The language $L(G)$ is all terminal strings derivable from $S$; such languages are **context-free**.

## Designing grammars

- Matching counts: grow both sides at once, $S \to aSb$.
- Concatenation: $S \to AB$ with separate grammars for $A$ and $B$.
- Union: $S \to S_1 \mid S_2$.
- Balanced brackets: $S \to (S) \mid SS \mid \varepsilon$.
- Every regular language is context-free (one variable per DFA state).

## Ambiguity

A grammar is **ambiguous** if some string has two different parse trees (equivalently, two leftmost derivations). $E \to E + E \mid E \times E \mid a$ is ambiguous: $a + a \times a$ can be grouped as $(a + a) \times a$ or $a + (a \times a)$, which a compiler would evaluate differently. The fix is to encode precedence with layers:

$E \to E + T \mid T$, $T \to T \times F \mid F$, $F \to (E) \mid a$.

Some context-free languages are **inherently ambiguous**: every grammar for them is ambiguous.

## Worked example

$E \to E + E \mid a$ on $a + a + a$ has 2 parse trees: $(a+a)+a$ and $a+(a+a)$. With 3 plus signs there are 5; in general the count is the Catalan number of the number of operators.

## Recap

- CFG = variables, terminals, rules, start variable.
- Derivations, leftmost derivations, parse trees, yield.
- Design with recursion: $S \to aSb$, $S \to (S) \mid SS \mid \varepsilon$.
- Ambiguity: several parse trees; fix with precedence layers.

## Check yourself

### What language does $S \to aSb \mid \varepsilon$ generate?
- [ ] $a^* b^*$
- [x] $\{a^n b^n : n \ge 0\}$
- [ ] $(ab)^*$
Why: Each step adds one a and one b around the middle.

### When is a grammar ambiguous?
- [ ] When it has many rules
- [x] When some string has two different parse trees
- [ ] When it uses ε
Why: Equivalently, two leftmost derivations.

### Is every regular language context-free?
- [x] Yes
- [ ] No
- [ ] Only finite ones
Why: A DFA converts into a grammar with one variable per state.

## Final test

### Using the grammar [[pick(t, "$S \to aSb \mid \varepsilon$", "$S \to aSb \mid ab$", "$S \to aS \mid \varepsilon$", "$S \to aSbb \mid \varepsilon$")]], how many derivation steps produce [[pick(t, "$a^{" + n + "} b^{" + n + "}$", "$a^{" + n + "} b^{" + n + "}$", "$a^{" + n + "}$", "$a^{" + n + "} b^{" + 2*n + "}$")]]?
Given: t = 0..3; n = 2..12
- [x] [[pick(t, n + 1, n, n + 1, n + 1)]]
- [ ] [[pick(t, n, n + 1, n, n)]]
- [ ] [[pick(t, 2*n, 2*n, 2*n, 3*n)]]
- [ ] [[pick(t, n + 2, n - 1, n + 2, 2*n + 1)]]
Why: [[pick(t, n + " uses of S → aSb, then S → ε.", (n - 1) + " uses of S → aSb, then S → ab.", n + " uses of S → aS, then S → ε.", n + " uses of S → aSbb, then S → ε.")]]

### How many strings of length [[n]] does the grammar $S \to [[pick(t, "aS \mid bS \mid \varepsilon", "aS \mid \varepsilon", "aSa \mid bSb \mid \varepsilon", "aSb \mid \varepsilon")]]$ generate?
Given: t = 0..3; n = 2..12 step 2
- [x] [[pick(t, 2^n, 1, 2^(n/2), 1)]]
- [ ] [[pick(t, n, n, 2^n, 2^n)]]
- [ ] [[pick(t, 2^(n - 1), 2, n, n/2 + 2)]]
- [ ] [[pick(t, n + 1, n + 1, 2^(n/2) + 1, 0)]]
Why: [[pick(t, "Every string over {a, b}.", "Only aⁿ.", "Even-length palindromes: the first half is free.", "Only a^(n/2) b^(n/2).")]]

### The ambiguous grammar $E \to E + E \mid a$ is used to parse $a$ followed by [[k]] copies of $+ a$. How many different parse trees are there?
Given: k = 1..8
- [x] [[pick(k - 1, 1, 2, 5, 14, 42, 132, 429, 1430)]]
- [ ] [[pick(k - 1, 2, 3, 6, 15, 43, 133, 430, 1431)]]
- [ ] [[pick(k - 1, 3, 4, 8, 24, 120, 720, 5040, 40320)]]
- [ ] [[pick(k - 1, 4, 5, 9, 16, 25, 36, 49, 64)]]
Why: The count is the Catalan number $C_{[[k]]}$, the number of ways to bracket [[k]] operators.

### How many strings of length [[2*n]] does $S \to (S) \mid SS \mid \varepsilon$ generate?
Given: n = 1..8
- [x] [[pick(n - 1, 1, 2, 5, 14, 42, 132, 429, 1430)]]
- [ ] [[2^n]]
- [ ] [[pick(n - 1, 2, 4, 6, 24, 120, 720, 5040, 40320)]]
- [ ] [[n*n + 1]]
Why: Balanced strings with [[n]] pairs are counted by the Catalan number $C_{[[n]]}$.

### Using $S \to [[pick(t, "aSbb \mid \varepsilon", "aaSb \mid \varepsilon", "aSc \mid b", "aSa \mid b")]]$, a generated string contains [[n]] a's. How long is it?
Given: t = 0..3; n = 2..12 step 2
- [x] [[pick(t, 3*n, 3*n/2, 2*n + 1, n + 1)]]
- [ ] [[pick(t, 2*n, 2*n, 2*n, 2*n + 1)]]
- [ ] [[pick(t, 3*n + 1, 3*n, n + 1, 2*n)]]
- [ ] [[pick(t, n + 2, n + 1, 2*n + 2, n)]]
Why: [[pick(t, "Each rule use adds 1 a and 2 b's.", "Each rule use adds 2 a's and 1 b.", "n a's, n c's and the middle b.", "The a's split evenly on both sides of the single b.")]]

### What is a terminal?
- [ ] A variable that can be rewritten
- [x] A symbol of the generated strings, never rewritten
- [ ] The start variable
- [ ] A rule
Why: Derivations end when only terminals remain.

### What is a leftmost derivation?
- [x] One that always rewrites the leftmost variable
- [ ] One that uses the first rule only
- [ ] One that produces the shortest string
- [ ] One read from right to left
Why: Each parse tree has exactly one leftmost derivation.

### What is the yield of a parse tree?
- [ ] Its height
- [x] The leaves read left to right: the derived string
- [ ] The number of rules
- [ ] The root variable
Why: Internal nodes are variables.

### How do compilers remove ambiguity in arithmetic grammars?
- [ ] They don't
- [x] With layered variables (E, T, F) that encode precedence and associativity
- [ ] By deleting rules
- [ ] By using regular expressions
Why: Then $\times$ binds tighter than $+$.

### What is an inherently ambiguous language?
- [ ] One with no grammar
- [x] A context-free language for which every grammar is ambiguous
- [ ] A regular language
- [ ] An empty language
Why: Ambiguity can't always be removed.

### Which grammar generates balanced parentheses?
- [x] $S \to (S) \mid SS \mid \varepsilon$
- [ ] $S \to (S \mid ) \mid \varepsilon$
- [ ] $S \to ()^*$
- [ ] $S \to S( \mid \varepsilon$
Why: Nesting and concatenation, with an empty base case.

### How is the union of two context-free languages generated?
- [ ] It can't be
- [x] Add $S \to S_1 \mid S_2$, where $S_1$ and $S_2$ start the two grammars
- [ ] By intersecting the rules
- [ ] With a DFA
Why: CFLs are closed under union.

### What does a parser do in a compiler?
- [ ] Runs the program
- [x] Checks the token sequence against the grammar and builds a parse tree
- [ ] Optimises machine code
- [ ] Reads files from disk
Why: Syntax analysis.

### Why can CFGs describe $\{a^n b^n\}$ when DFAs can't?
- [ ] They use more symbols
- [x] Recursion in rules like $S \to aSb$ matches unbounded nested counts
- [ ] They are deterministic
- [ ] They ignore the b's
Why: The matching a and b are produced in the same step.

### What does $A \to w$ mean in a grammar?
- [ ] $A$ equals $w$ forever
- [x] The variable $A$ may be replaced by the string $w$
- [ ] $w$ must be a single symbol
- [ ] $A$ is a terminal
Why: Context-free: the replacement doesn't depend on $A$'s neighbours.
