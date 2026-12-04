---
title: Propositional logic
word: proposition
week: 1
topic: Propositional logic
tier: full
minutes: 5
---
## Core idea

A **proposition** is a statement that is either true or false: "7 is prime" (true), "$2 + 2 = 5$" (false). Logic combines propositions with **connectives** and gives exact rules for the truth of the result. Every `if` condition in code and every logic gate in a chip uses these rules.

## Connectives

| Symbol | Name | True when... |
|---|---|---|
| $\neg p$ | not | $p$ is false |
| $p \land q$ | and | both are true |
| $p \lor q$ | or (inclusive) | at least one is true |
| $p \oplus q$ | exclusive or | exactly one is true |
| $p \to q$ | implies (if $p$ then $q$) | **not** ($p$ true and $q$ false) |
| $p \leftrightarrow q$ | if and only if | both have the same value |

The implication $p \to q$ is false **only** when $p$ is true and $q$ is false. "If it rains, I take an umbrella" is not broken on a dry day.

## Truth tables

A truth table lists every combination of values: $n$ variables give $2^n$ rows. Two formulas are **logically equivalent** ($\equiv$) when their columns match in every row. A **tautology** is true in every row; a **contradiction** is false in every row.

## Variations of an implication

For $p \to q$:

- **converse** $q \to p$,
- **inverse** $\neg p \to \neg q$,
- **contrapositive** $\neg q \to \neg p$, which is **equivalent** to the original.

The converse and inverse are not equivalent to it: "if $n$ is divisible by 4, $n$ is even" is true, but its converse "if $n$ is even, it is divisible by 4" is false (take 6).

## Key equivalences

- **De Morgan**: $\neg(p \land q) \equiv \neg p \lor \neg q$ and $\neg(p \lor q) \equiv \neg p \land \neg q$.
- $p \to q \equiv \neg p \lor q$.
- Double negation $\neg\neg p \equiv p$; distributive laws like $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$.

In code, `!(a && b)` is `!a || !b`, and `!(x > 3 || y == 0)` is `x <= 3 && y != 0`. In circuits, AND, OR and NOT **gates** compute the same functions on 1s and 0s.

## Worked example

With $p$ true, $q$ false, $r$ true: $(p \land q) \to r$ has $p \land q$ false, and false $\to$ anything is true.

## Recap

- $\neg, \land, \lor, \oplus, \to, \leftrightarrow$; $p \to q$ false only for T → F.
- $2^n$ rows; equivalence = same column.
- Contrapositive ≡ original; converse and inverse are not.
- De Morgan: negate each part and swap ∧ and ∨.

## Check yourself

### When is $p \to q$ false?
- [x] When $p$ is true and $q$ is false
- [ ] When $p$ is false
- [ ] When both are false
Why: That is the only false row.

### Which statement is equivalent to $p \to q$?
- [ ] Its converse
- [x] Its contrapositive
- [ ] Its inverse
Why: $\neg q \to \neg p$ has the same truth table.

### What is a tautology?
- [x] A formula that is true in every row
- [ ] A formula that is always false
- [ ] A formula with two variables
Why: Like $p \lor \neg p$.

## Final test

### Let $p$ be [[pick(p, "false", "true")]], $q$ be [[pick(q, "false", "true")]] and $r$ be [[pick(r, "false", "true")]]. What is the value of $[[pick(t, "(p \land q) \to r", "\neg p \lor (q \land r)", "(p \lor q) \land \neg r", "p \leftrightarrow (q \lor r)", "(p \to q) \land (q \to r)")]]$?
Given: p = 0..1; q = 0..1; r = 0..1; t = 0..4; v = pick(t, max(1 - p*q, r), max(1 - p, q*r), max(p, q)*(1 - r), if(p == max(q, r), 1, 0), max(1 - p, q)*max(1 - q, r))
- [x] [[pick(v, "False", "True")]]
- [ ] [[pick(v, "True", "False")]]
- [ ] It depends on the order of evaluation
- [ ] It has no value, because a part is false
Why: Work from the inside out with the truth tables of each connective.

### How many rows does the truth table of a formula with [[n]] variables have?
Given: n = 2..8
- [x] [[2^n]]
- [ ] [[2*n]]
- [ ] [[n^2 + 1]]
- [ ] [[2^(n - 1)]]
Why: Each variable doubles the number of combinations: $2^{[[n]]} = [[2^n]]$.

### What is the [[pick(ty, "converse", "inverse", "contrapositive")]] of "If [[P]], then [[Q]]"?
Given: s = 0..3; ty = 0..2; P = pick(s, "it rains", "n is divisible by 4", "the program compiles", "x > 5"); Q = pick(s, "the ground is wet", "n is even", "it has no syntax errors", "x > 3"); nP = pick(s, "it does not rain", "n is not divisible by 4", "the program does not compile", "x ≤ 5"); nQ = pick(s, "the ground is not wet", "n is odd", "it has syntax errors", "x ≤ 3")
- [x] "If [[pick(ty, Q, nP, nQ)]], then [[pick(ty, P, nQ, nP)]]"
- [ ] "If [[pick(ty, nP, nQ, Q)]], then [[pick(ty, nQ, nP, P)]]"
- [ ] "If [[pick(ty, nQ, Q, nP)]], then [[pick(ty, nP, P, nQ)]]"
- [ ] "If [[P]], then [[nQ]]"
Why: Converse: swap. Inverse: negate both. Contrapositive: swap and negate both.

### Which is equivalent to [[pick(t, "$\neg(p \land q)$", "$\neg(p \lor q)$", "`!(a && b)`", "`!(x > 3 || y == 0)`", "$\neg(p \to q)$")]]?
Given: t = 0..4
- [x] [[pick(t, "$\neg p \lor \neg q$", "$\neg p \land \neg q$", "`!a || !b`", "`x <= 3 && y != 0`", "$p \land \neg q$")]]
- [ ] [[pick(t, "$\neg p \land \neg q$", "$\neg p \lor \neg q$", "`!a && !b`", "`x <= 3 || y != 0`", "$\neg p \to \neg q$")]]
- [ ] [[pick(t, "$p \lor q$", "$p \land q$", "`a || b`", "`x < 3 && y != 0`", "$\neg p \lor q$")]]
- [ ] [[pick(t, "$\neg p \land q$", "$\neg p \lor q$", "`!a && b`", "`x > 3 && y == 0`", "$q \to p$")]]
Why: De Morgan: negate each part and swap and/or. And $\neg(p \to q) \equiv \neg(\neg p \lor q) \equiv p \land \neg q$.

### For $x = [[a]]$, is the statement "if $x > [[b]]$ then $x > [[c]]$" true?
Given: a = 1..20; b = 1..20; c = 1..20
Require: b != c
- [x] [[pick(max(if(a > b, 0, 1), if(a > c, 1, 0)), "False", "True")]]
- [ ] [[pick(max(if(a > b, 0, 1), if(a > c, 1, 0)), "True", "False")]]
- [ ] It can't be true or false, since it contains $x$
- [ ] Only if $[[b]] < [[c]]$
Why: The hypothesis $[[a]] > [[b]]$ is [[if(a > b, "true", "false")]] and the conclusion $[[a]] > [[c]]$ is [[if(a > c, "true", "false")]]; an implication is false only for true → false.

### In how many of the 8 rows (variables $p, q, r$) is $[[pick(t, "p \land q \land r", "p \lor q \lor r", "(p \land q) \to r", "p \oplus q", "(p \lor q) \land \neg r", "\neg p \land q", "p \to (q \to r)")]]$ true?
Given: t = 0..6; c = pick(t, 1, 7, 7, 4, 3, 2, 7)
- [x] [[c]]
- [ ] [[c + 1]]
- [ ] [[c - 1]]
- [ ] [[c + 3]]
Why: Check all 8 combinations: the formula is true in [[c]] of them.

### What is $p \oplus q$ when both are true?
- [ ] True
- [x] False
- [ ] Undefined
- [ ] The same as $p \lor q$
Why: Exclusive or needs exactly one true.

### What does it mean for two formulas to be logically equivalent?
- [x] They have the same truth value in every row of the truth table
- [ ] They use the same connectives
- [ ] They have the same number of variables
- [ ] One implies the other in some row
Why: Written $A \equiv B$.

### Which formula is a contradiction?
- [ ] $p \lor \neg p$
- [x] $p \land \neg p$
- [ ] $p \to p$
- [ ] $p \lor q$
Why: It can never be true.

### Which formula is equivalent to $p \to q$?
- [ ] $p \lor \neg q$
- [x] $\neg p \lor q$
- [ ] $p \land q$
- [ ] $\neg p \land q$
Why: It fails only when $p$ is true and $q$ false.

### Is the converse of a true implication always true?
- [ ] Yes
- [x] No
- [ ] Only for numbers
- [ ] Only if it is a tautology
Why: "Divisible by 4 → even" is true; "even → divisible by 4" is false.

### What is a proposition?
- [x] A statement that is either true or false
- [ ] Any sentence
- [ ] A question
- [ ] A variable
Why: "Close the door" isn't one.

### What does an AND gate output for inputs 1 and 0?
- [ ] 1
- [x] 0
- [ ] 2
- [ ] Undefined
Why: Both inputs must be 1.

### When is $p \leftrightarrow q$ true?
- [ ] When exactly one is true
- [x] When both have the same value
- [ ] Only when both are true
- [ ] Never
Why: "If and only if".
