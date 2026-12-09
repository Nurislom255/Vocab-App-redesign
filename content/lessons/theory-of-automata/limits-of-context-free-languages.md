---
title: Limits of context-free languages
word: CYK algorithm
week: 10
topic: The pumping lemma for CFLs, non-context-free languages, closure properties, and CYK parsing
tier: full
minutes: 6
---
## Core idea

A stack can match one count against another, but not three: $\{a^n b^n c^n\}$ is beyond any PDA. As with regular languages, a **pumping lemma** proves such limits. We also need to know which operations keep a language context-free, and how to decide membership for any grammar, which the **CYK algorithm** does in polynomial time.

## The pumping lemma for CFLs

If $L$ is context-free, there is a $p$ such that every $s \in L$ with $|s| \ge p$ splits as $s = uvxyz$ with:

1. $uv^ixy^iz \in L$ for every $i \ge 0$;
2. $|vy| \ge 1$;
3. $|vxy| \le p$.

**Why:** a long string has a tall parse tree, so some path repeats a variable $R$. The subtree under the upper $R$ can replace the one under the lower $R$ (pumping up) or the reverse (pumping down). For a CNF grammar with $|V|$ variables, $p = 2^{|V|+1}$ works.

**Example:** $L = \{a^n b^n c^n\}$, $s = a^p b^p c^p$. Since $|vxy| \le p$, the window $vxy$ touches at most **two** of the three blocks. Pumping changes those counts but not the third, so the counts no longer match (or the letters fall out of order). Contradiction. $\{ww\}$ is another classic non-CFL.

## Closure properties

Context-free languages are closed under **union**, **concatenation** and **star** (combine grammars), and under **intersection with a regular language** (run a PDA and a DFA together).

They are **not** closed under **intersection**: $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}$, though both are context-free. Hence not under **complement** either, since intersection could be built from union and complement.

## CYK parsing

Given a grammar in CNF and a string $w$ of length $n$, the **Cocke–Younger–Kasami** algorithm fills a triangular table: cell $(i, j)$ holds every variable that derives the substring $w_i \dots w_j$.

1. Length-1 substrings: variables $A$ with a rule $A \to w_i$.
2. Longer substrings, shortest first: for every split point $k$, if $B$ derives the left part and $C$ the right part, add every $A$ with $A \to BC$.
3. $w \in L$ iff the start variable is in the cell for the whole string.

The table has $n(n+1)/2$ cells, and the work is $O(n^3)$ times the grammar size: dynamic programming over all substrings and split points.

## Worked example

For $n = 4$, CYK fills $4 + 3 + 2 + 1 = 10$ cells. The whole-string cell checks 3 split points: after the 1st, 2nd and 3rd symbols.

## Recap

- CFL pumping: $uvxyz$, $|vy| \ge 1$, $|vxy| \le p$; from repeated variables in tall parse trees.
- $\{a^n b^n c^n\}$ and $\{ww\}$ are not context-free.
- Closed under ∪, concatenation, star, ∩ regular; not under ∩ or complement.
- CYK: CNF grammar, triangular table, $O(n^3)$.

## Check yourself

### Why is $\{a^n b^n c^n\}$ not context-free?
- [ ] It is finite
- [x] The pumped window $vxy$ can touch at most two of the three blocks, breaking equality
- [ ] It has three letters
Why: A stack can match two counts, not three.

### Are CFLs closed under intersection?
- [ ] Yes
- [x] No
- [ ] Only for finite languages
Why: $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\}$.

### What does CYK require of the grammar?
- [x] Chomsky normal form
- [ ] Greibach normal form
- [ ] No ε anywhere in the language
Why: Binary rules make the split-point recursion work.

## Final test

### A grammar in CNF has [[v]] variables. What pumping length $p = 2^{|V|+1}$ does the CFL pumping lemma guarantee?
Given: v = 2..12
- [x] [[2^(v + 1)]]
- [ ] [[2^v]]
- [ ] [[v + 1]]
- [ ] [[2*(v + 1)]]
Why: $2^{[[v]] + 1} = [[2^(v + 1)]]$: a parse tree that tall repeats a variable on some path.

### CYK runs on a string of length [[n]]. How many [[pick(t, "table cells does it fill", "split points does it check in total, over all cells", "split points does it check for the cell covering the whole string")]]?
Given: t = 0..2; n = 3..20
- [x] [[pick(t, n*(n + 1)/2, (n^3 - n)/6, n - 1)]]
- [ ] [[pick(t, n*n, n*(n + 1)/2, n)]]
- [ ] [[pick(t, n*(n - 1)/2, n^3, n*(n - 1)/2)]]
- [ ] [[pick(t, 2^n, (n^3 - n)/3, n + 1)]]
Why: [[pick(t, "One cell per substring: " + n + " + " + (n - 1) + " + … + 1.", "A substring of length l has l − 1 splits; summing (n − l + 1)(l − 1) over l gives (n³ − n)/6.", "The whole string can be split after symbols 1 to " + (n - 1) + ".")]]

### Is the result always context-free: [[pick(t, "the union of two CFLs", "the intersection of two CFLs", "the intersection of a CFL with a regular language", "the complement of a CFL", "the concatenation of two CFLs", "the difference of two CFLs")]]?
Given: t = 0..5; L = t % 2
- [x] [[pick(L, "Yes, always", "Not necessarily")]]
- [ ] [[pick(L, "Not necessarily", "Yes, always")]]
- [ ] Never
Why: [[pick(t, "S → S₁ | S₂.", "{aⁿbⁿcᵐ} ∩ {aᵐbⁿcⁿ} = {aⁿbⁿcⁿ}.", "Run the PDA and the DFA together.", "Otherwise intersection would be closed too, by De Morgan.", "S → S₁S₂.", "Complement is a special case: Σ* minus L.")]]

### Pumping $s = a^{[[p]]} b^{[[p]]} c^{[[p]]}$ with $v = a^{[[r]]}$ and $y = b^{[[q]]}$, take $i = [[i]]$. How many a's, b's and c's does $uv^ixy^iz$ have?
Given: p = 4..12; r = 0..6; q = 0..6; i = 0..3
Require: r + q >= 1 and r + q <= p and i != 1
- [x] [[p + (i - 1)*r]], [[p + (i - 1)*q]], [[p]]
- [ ] [[p + i*r]], [[p + i*q]], [[p]]
- [ ] [[p + (i - 1)*r]], [[p + (i - 1)*q]], [[p + (i - 1)*(r + q)]]
- [ ] [[p]], [[p]], [[p + (i - 1)*(r + q)]]
Why: Only the a's and b's change; the c's stay at [[p]], so the three counts can't all be equal.

### A CYK cell for the length-2 substring `[[pick(t, "xy", "xy", "xy", "yx")]]` needs every variable $A$ with a rule $A \to BC$ where $B$ derives the first symbol and $C$ the second. The grammar has rules $A \to BC$, $D \to CB$, $B \to [[pick(t, "x", "x", "y", "x")]]$, $C \to [[pick(t, "y", "x", "x", "y")]]$. Which variables go in the cell?
Given: t = 0..3
- [x] [[pick(t, "{A}", "None", "{D}", "{D}")]]
- [ ] [[pick(t, "{D}", "{A}", "{A}", "{A}")]]
- [ ] [[pick(t, "{A, D}", "{A, D}", "{A, D}", "{A, D}")]]
- [ ] [[pick(t, "None", "{D}", "None", "None")]]
Why: [[pick(t, "B derives x and C derives y, so A → BC applies.", "Both B and C derive x, but nothing derives y, so no rule applies.", "C derives x and B derives y, so D → CB applies.", "C derives y and B derives x, so D → CB applies.")]]

### Why do compilers check "every variable is declared before use" outside the parser?
- [ ] Parsers are too slow
- [x] The rule is not context-free (it resembles $\{ww\}$), so a later semantic phase checks it with a symbol table
- [ ] The rule is regular
- [ ] Grammars can't contain variables
Why: The parser checks syntax; symbol tables check declarations.

### What does the CFL pumping lemma split a string into?
- [ ] $xyz$
- [x] $uvxyz$
- [ ] $uv$
- [ ] $wxyz$
Why: Two pieces, $v$ and $y$, are pumped together.

### Why does the CFL pumping lemma hold?
- [ ] DFAs have loops
- [x] Long strings have tall parse trees, and a tall path must repeat a variable
- [ ] Stacks are finite
- [ ] Grammars are ambiguous
Why: Pigeonhole on variables along a path.

### Is $\{ww : w \in \{a, b\}^*\}$ context-free?
- [ ] Yes
- [x] No
- [ ] Only for even lengths
- [ ] Only over one letter
Why: Unlike $ww^R$, the copy isn't reversed, so a stack can't match it.

### Why are CFLs not closed under complement?
- [x] If they were, closure under union would give closure under intersection, which fails
- [ ] Complements are always regular
- [ ] PDAs can't reject
- [ ] They are closed
Why: $L_1 \cap L_2 = \overline{\overline{L_1} \cup \overline{L_2}}$.

### What is the running time of CYK?
- [ ] $O(n)$
- [ ] $O(2^n)$
- [x] $O(n^3)$ times the grammar size
- [ ] $O(\log n)$
Why: $O(n^2)$ cells, each with $O(n)$ split points.

### Why is CFL ∩ regular always context-free?
- [ ] Regular languages are finite
- [x] A PDA and a DFA can run in parallel, with the product of their states and the PDA's stack
- [ ] CFLs are closed under all intersections
- [ ] By CYK
Why: The DFA needs no stack.

### In CYK, when does the string belong to the language?
- [ ] When any cell is non-empty
- [x] When the start variable appears in the cell for the whole string
- [ ] When the diagonal is full
- [ ] When the table has $n$ cells
Why: That cell holds variables deriving all of $w$.

### What does condition $|vxy| \le p$ give a proof?
- [ ] Nothing useful
- [x] The pumped part is a short window, so it can't reach far-apart parts of the string
- [ ] It makes $v$ empty
- [ ] It fixes $i$
Why: Key for $a^p b^p c^p$: the window can't span all three blocks.

### Which language is context-free?
- [ ] $\{a^n b^n c^n\}$
- [x] $\{a^n b^n c^m : n, m \ge 0\}$
- [ ] $\{ww\}$
- [ ] $\{a^{n^2}\}$
Why: Match a's with b's; the c's are free.
