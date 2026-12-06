---
title: Regular expressions
word: regular expression
week: 4
topic: Regex syntax and precedence, describing languages, regex to NFA, DFA to regex by state elimination, and practical regexes
tier: full
minutes: 6
---
## Core idea

DFAs and NFAs describe a language by a machine. **Regular expressions** describe the same languages with a compact formula, like the patterns in `grep`, text editors and form validation. **Kleene's theorem** says the two views are equivalent: a language is regular exactly when some regular expression describes it.

## Syntax

Over alphabet $\Sigma$, the regular expressions are built from:

- $a$ for any symbol $a \in \Sigma$, $\varepsilon$ (the empty string), and $\emptyset$ (no strings);
- **union** $R_1 \cup R_2$ (written `R1|R2` in practice);
- **concatenation** $R_1 R_2$;
- **star** $R^*$: zero or more repetitions.

**Precedence:** star binds tightest, then concatenation, then union. So $ab^* \cup c$ means $(a(b^*)) \cup c$. $R^+ = RR^*$ means one or more.

## Reading regexes

- $(0 \cup 1)^*$: all binary strings.
- $(0 \cup 1)^* 1$: strings ending in 1.
- $0^* 1 0^*$: exactly one 1.
- $(ab)^*$: $\varepsilon, ab, abab, \dots$; only even lengths.
- $a^* b^*$: some a's followed by some b's; for length $n$ there are $n + 1$ such strings.

## Regex to NFA

Build an NFA by structure (Thompson's construction): a 2-state NFA for each symbol, then combine with the ε-constructions from last week: a new start state for union, ε-links for concatenation, a new accepting start state for star. With these rules the NFA has 2 states per symbol, plus one per union and one per star.

## DFA to regex

**State elimination** works the other way. Add a new start state and a single new accept state, joined by ε-arrows. Then remove the other states one at a time, relabelling arrows with regexes: a path $p \xrightarrow{R_1} q \xrightarrow{R_2} r$ through a removed state $q$ with self-loop $R_3$ becomes $p \xrightarrow{R_1 R_3^* R_2} r$. When only the two new states remain, the label on the arrow between them is the regex.

## Practical regexes

Tools add shorthand: `[a-z]`, `\d`, `+`, `?`, `{3}`. Most of it can be rewritten with the three operations. **Backreferences** like `(a+)\1` are the exception: they go beyond regular languages.

## Worked example

$(a \cup b)^* abb$: union and star around 2 symbols, then 3 more symbols. Thompson-style NFA: $2 \times 5 + 1 + 1 = 12$ states. It matches every string ending in `abb`.

## Recap

- Regexes use symbols, $\varepsilon$, $\emptyset$, union, concatenation, star.
- Precedence: star, then concatenation, then union.
- Regex → NFA by structure; DFA → regex by state elimination.
- Kleene's theorem: regexes describe exactly the regular languages.

## Check yourself

### Which operator binds most tightly?
- [x] Star
- [ ] Concatenation
- [ ] Union
Why: $ab^*$ means $a(b^*)$.

### What does $(0 \cup 1)^* 1$ describe?
- [ ] Strings starting with 1
- [x] Binary strings ending in 1
- [ ] Strings with exactly one 1
Why: Anything, then a final 1.

### What does Kleene's theorem say?
- [ ] Every language is regular
- [x] Regular expressions and finite automata describe exactly the same languages
- [ ] DFAs are faster than NFAs
Why: Conversions go both ways.

## Final test

### How many strings of length [[n]] does [[pick(t, "$(a \cup b)^* a$", "$a^* b^*$", "$(ab)^*$", "$a (a \cup b)^* a$", "$(a \cup b)^*$", "$a^* b a^*$")]] match?
Given: t = 0..5; n = 3..12
- [x] [[pick(t, 2^(n - 1), n + 1, if(n % 2 == 0, 1, 0), 2^(n - 2), 2^n, n)]]
- [ ] [[pick(t, 2^n, 2^n, n/2 + 2, 2^(n - 1), 2^(n - 1), n + 1)]]
- [ ] [[pick(t, n, 2*n, 2, 2^(n - 2) + 1, n + 1, 2^(n - 1))]]
- [ ] [[pick(t, 2^(n - 1) + 1, n, n, n - 2, 2^n - 1, 1)]]
Why: [[pick(t, "The last symbol is fixed; the other " + (n - 1) + " are free.", "Choose how many a's come first: 0 to " + n + ".", "Only even lengths match, with exactly one string each.", "The two ends are fixed as a; the middle " + (n - 2) + " are free.", "Every string matches.", "Choose the position of the single b: " + n + " ways.")]]

### Does [[pick(t, "$0^* 1^*$", "$(01)^*$", "$0^* 1 0^*$", "$(0 \cup 1)^* 00$")]] match the string `[[w]]`?
Given: t = 0..3; i = 0..3; w = pick(t, pick(i, "0011", "0101", "000111", "1100"), pick(i, "0101", "0110", "010101", "1010"), pick(i, "00100", "0110", "1", "0000"), pick(i, "1100", "0010", "100", "0001"))
- [x] [[if(i % 2 == 0, "Yes", "No")]]
- [ ] [[if(i % 2 == 0, "No", "Yes")]]
- [ ] Only if the string is empty
Why: [[pick(t, "$0^*1^*$ needs all 0s before all 1s.", "$(01)^*$ needs repeated 01 pairs.", "$0^*10^*$ needs exactly one 1.", "The string must end in 00.")]]

### $R = a^{[[k]]} (b \cup c)^{[[m]]}$, where the exponent means that many copies concatenated. How many strings does $R$ describe, and how long is each?
Given: k = 1..6; m = 2..7
- [x] [[2^m]] strings, each of length [[k + m]]
- [ ] [[2*m]] strings, each of length [[k + m]]
- [ ] [[2^m]] strings, each of length [[k + 2*m]]
- [ ] [[2^(k + m)]] strings, each of length [[k + m]]
Why: The a's are fixed; each of the [[m]] positions after them is b or c.

### Using 2 states per symbol plus 1 per union and 1 per star, how many states does the NFA built from [[pick(t, "$(a \cup b)^* abb$", "$a^* b^*$", "$(ab \cup ba)^*$", "$(0 \cup 1)^* 1 (0 \cup 1)$", "$a b^* c$", "$((a \cup b)(a \cup b))^*$")]] have?
Given: t = 0..5
- [x] [[pick(t, 12, 6, 10, 13, 7, 11)]]
- [ ] [[pick(t, 10, 4, 8, 11, 6, 9)]]
- [ ] [[pick(t, 14, 8, 12, 15, 8, 13)]]
- [ ] [[pick(t, 5, 2, 4, 5, 3, 4)]]
Why: [[pick(t, "5 symbols, 1 union, 1 star: 10 + 1 + 1.", "2 symbols, 2 stars: 4 + 2.", "4 symbols, 1 union, 1 star: 8 + 1 + 1.", "5 symbols, 2 unions, 1 star: 10 + 2 + 1.", "3 symbols, 1 star: 6 + 1.", "4 symbols, 2 unions, 1 star: 8 + 2 + 1.")]]

### In state elimination, state $q$ has an incoming arrow from $p$ labelled $[[x]]$, a self-loop labelled $[[y]]$ and an outgoing arrow to $r$ labelled $[[z]]$. What label goes on the new arrow from $p$ to $r$ when $q$ is removed?
Given: xi = 0..4; yi = 0..3; zi = 0..3; x = pick(xi, "a", "b", "0", "1", "ab"); y = pick(yi, "c", "0", "ba", "11"); z = pick(zi, "d", "1", "b", "00")
- [x] $[[x]] ([[y]])^* [[z]]$
- [ ] $[[x]] [[y]] [[z]]$
- [ ] $([[x]] \cup [[y]] \cup [[z]])^*$
- [ ] $[[x]]^* [[y]] [[z]]^*$
Why: Go in on $[[x]]$, loop zero or more times on $[[y]]$, leave on $[[z]]$.

### What does $\emptyset^*$ equal?
- [ ] $\emptyset$
- [x] $\{\varepsilon\}$
- [ ] $\Sigma^*$
- [ ] It has no meaning
Why: Zero repetitions gives $\varepsilon$, and there is nothing else to repeat.

### What does $R^+$ mean?
- [ ] Zero or more repetitions
- [x] One or more repetitions, $RR^*$
- [ ] Exactly two repetitions
- [ ] The complement of $R$
Why: It excludes $\varepsilon$ unless $R$ matches it.

### How do you read $ab^* \cup c$?
- [ ] $(ab)^* \cup c$
- [x] $(a(b^*)) \cup c$
- [ ] $a(b^* \cup c)$
- [ ] $((ab)^* \cup c)^*$
Why: Star, then concatenation, then union.

### Which practical regex feature is not regular?
- [ ] `[a-z]`
- [ ] `+`
- [x] Backreferences like `(a+)\1`
- [ ] `{3}`
Why: Matching "the same thing again" needs unbounded memory.

### Which regex describes binary strings with exactly one 1?
- [x] $0^* 1 0^*$
- [ ] $(0 \cup 1)^* 1$
- [ ] $1^*$
- [ ] $0 1 0$
Why: Any 0s, the 1, any 0s.

### What does state elimination produce?
- [ ] A DFA
- [x] A regular expression equivalent to the automaton
- [ ] A grammar
- [ ] A smaller NFA
Why: It removes states and grows the arrow labels.

### Is $(a \cup b)^*$ the same as $(a^* b^*)^*$?
- [x] Yes: both describe all strings over $\{a, b\}$
- [ ] No
- [ ] Only for even lengths
- [ ] Only for strings without b
Why: Each describes every string.

### What does $R \cup \emptyset$ equal?
- [ ] $\emptyset$
- [x] $R$
- [ ] $R^*$
- [ ] $\varepsilon$
Why: Adding no strings changes nothing.

### What does $R\emptyset$ (concatenation with $\emptyset$) equal?
- [ ] $R$
- [x] $\emptyset$
- [ ] $R^*$
- [ ] $\{\varepsilon\}$
Why: There is no string in $\emptyset$ to append.

### Why does state elimination first add a new start and a new accept state?
- [ ] To make the DFA bigger
- [x] So there is a single start with no incoming arrows and a single accept state, leaving one final arrow
- [ ] To remove ε
- [ ] It doesn't
Why: The last arrow's label is the answer.
