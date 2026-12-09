---
title: Predicate logic
word: quantifier
week: 2
topic: Predicate logic
tier: full
minutes: 5
---
## Core idea

Propositional logic can't say "**every** student passed" or "**some** number is prime". **Predicate logic** adds variables, **predicates** like $P(x)$: "$x$ is prime", and **quantifiers** that say how many values make a predicate true.

## Predicates and quantifiers

A predicate becomes true or false once you plug in a value from the **domain** (the set of allowed values). Then:

- **Universal**: $\forall x\, P(x)$, "for all $x$, $P(x)$". True if $P$ holds for **every** $x$ in the domain. One counterexample makes it false.
- **Existential**: $\exists x\, P(x)$, "there exists $x$ with $P(x)$". True if **at least one** $x$ works.

The domain matters: $\exists x\, (x^2 = 2)$ is false over the integers but true over the reals.

## Translating English

| English | Logic ($S$ = student, $P$ = passed) |
|---|---|
| Every student passed | $\forall x\,(S(x) \to P(x))$ |
| Some student passed | $\exists x\,(S(x) \land P(x))$ |
| No student passed | $\forall x\,(S(x) \to \neg P(x))$ |
| Not every student passed | $\exists x\,(S(x) \land \neg P(x))$ |

"All" pairs with $\to$; "some" pairs with $\land$. Writing $\exists x\,(S(x) \to P(x))$ is a classic mistake: it is true as soon as anything is not a student.

## Negating quantifiers

$$\neg \forall x\, P(x) \equiv \exists x\, \neg P(x) \qquad \neg \exists x\, P(x) \equiv \forall x\, \neg P(x)$$

To negate, flip each quantifier and push the $\neg$ inside: $\neg \forall x \exists y\, P(x, y) \equiv \exists x \forall y\, \neg P(x, y)$.

## Nested quantifiers

Order matters. Over the integers:

- $\forall x\, \exists y\, (y > x)$: every number has a bigger one. **True**.
- $\exists y\, \forall x\, (y > x)$: one number bigger than all. **False**.

## Worked example

Domain $\{1, 2, \dots, 10\}$, $P(x)$: "$x$ is divisible by 3". $\exists x\, P(x)$ is true (3 works). $\forall x\, P(x)$ is false (1 is a counterexample). $P$ holds for 3 values: 3, 6, 9.

## Recap

- $\forall$ = every, $\exists$ = at least one; the domain matters.
- "All … are …" uses $\to$; "some … are …" uses $\land$.
- Negation flips quantifiers and moves $\neg$ inside.
- Order of nested quantifiers matters.

## Check yourself

### How many counterexamples make $\forall x\, P(x)$ false?
- [x] One is enough
- [ ] At least half the domain
- [ ] All of them
Why: "For all" fails if any value fails.

### What is $\neg \exists x\, P(x)$ equivalent to?
- [ ] $\exists x\, \neg P(x)$
- [x] $\forall x\, \neg P(x)$
- [ ] $\forall x\, P(x)$
Why: "Nothing has P" = "everything lacks P".

### Does the order of $\forall$ and $\exists$ matter?
- [x] Yes
- [ ] No
- [ ] Only over the reals
Why: $\forall x \exists y$ and $\exists y \forall x$ can differ.

## Final test

### Domain $\{1, 2, \dots, [[n]]\}$. Is $[[pick(t, "\forall x\, (x < " + k + ")", "\exists x\, (x > " + k + ")", "\forall x\, (2x \le " + k + ")", "\exists x\, (x + " + k + " = 2x)")]]$ true?
Given: n = 3..12; k = 2..15; t = 0..3
- [x] [[pick(pick(t, if(n < k, 1, 0), if(n > k, 1, 0), if(2*n <= k, 1, 0), if(k <= n, 1, 0)), "False", "True")]]
- [ ] [[pick(pick(t, if(n < k, 1, 0), if(n > k, 1, 0), if(2*n <= k, 1, 0), if(k <= n, 1, 0)), "True", "False")]]
- [ ] It has no truth value, because $x$ is a variable
- [ ] It is true for some $x$ and false for others, so it has no truth value
Why: [[pick(t, "It needs the largest value, " + n + ", to be below " + k, "It needs some value above " + k + "; the largest is " + n, "It needs 2 × " + n + " ≤ " + k, "x + " + k + " = 2x means x = " + k + ", which must be in the domain")]].

### Domain $\{1, 2, \dots, [[n]]\}$, $P(x)$: "$x$ is divisible by [[a]]". For how many $x$ is $P(x)$ true?
Given: n = 10..60; a = 2..9
- [x] [[floor(n/a)]]
- [ ] [[ceil(n/a) + 1]]
- [ ] [[n - floor(n/a)]]
- [ ] [[a]]
Why: The multiples are [[a]], [[2*a]], …, up to [[a*floor(n/a)]]: $\lfloor [[n]] / [[a]] \rfloor = [[floor(n/a)]]$.

### What is the negation of $[[pick(t, "\forall x\, P(x)", "\exists x\, P(x)", "\forall x\, \exists y\, P(x, y)", "\exists x\, \forall y\, P(x, y)")]]$?
Given: t = 0..3
- [x] $[[pick(t, "\exists x\, \neg P(x)", "\forall x\, \neg P(x)", "\exists x\, \forall y\, \neg P(x, y)", "\forall x\, \exists y\, \neg P(x, y)")]]$
- [ ] $[[pick(t, "\forall x\, \neg P(x)", "\exists x\, \neg P(x)", "\forall x\, \exists y\, \neg P(x, y)", "\exists x\, \forall y\, \neg P(x, y)")]]$
- [ ] $[[pick(t, "\exists x\, P(x)", "\forall x\, P(x)", "\exists x\, \forall y\, P(x, y)", "\forall x\, \exists y\, P(x, y)")]]$
- [ ] $[[pick(t, "\neg \exists x\, \neg P(x)", "\neg \forall x\, \neg P(x)", "\neg \exists x\, \neg \forall y\, P(x, y)", "\neg \forall x\, \neg \exists y\, P(x, y)")]]$
Why: Flip each quantifier and move the $\neg$ all the way inside.

### With $S(x)$: "$x$ is a student" and $P(x)$: "$x$ passed", which formula means "[[pick(t, "Every student passed", "Some student passed", "No student passed", "Not every student passed")]]"?
Given: t = 0..3
- [x] $[[pick(t, "\forall x\,(S(x) \to P(x))", "\exists x\,(S(x) \land P(x))", "\forall x\,(S(x) \to \neg P(x))", "\exists x\,(S(x) \land \neg P(x))")]]$
- [ ] $[[pick(t, "\exists x\,(S(x) \land P(x))", "\forall x\,(S(x) \to \neg P(x))", "\exists x\,(S(x) \land \neg P(x))", "\forall x\,(S(x) \to P(x))")]]$
- [ ] $[[pick(t, "\forall x\,(S(x) \land P(x))", "\exists x\,(S(x) \to P(x))", "\exists x\,(S(x) \to \neg P(x))", "\forall x\,(S(x) \land \neg P(x))")]]$
- [ ] $[[pick(t, "\exists x\,(S(x) \land \neg P(x))", "\forall x\,(S(x) \to P(x))", "\exists x\,(S(x) \land P(x))", "\forall x\,(S(x) \to \neg P(x))")]]$
Why: "All" uses $\to$ inside $\forall$; "some" uses $\land$ inside $\exists$.

### Over the [[pick(d, "integers", "natural numbers 0, 1, 2, …")]], is $[[pick(t, "\forall x\, \exists y\, (y > x)", "\exists y\, \forall x\, (y > x)", "\forall x\, \exists y\, (x + y = 0)", "\exists x\, \forall y\, (x \le y)")]]$ true?
Given: d = 0..1; t = 0..3
- [x] [[pick(pick(t, 1, 0, 1 - d, d), "False", "True")]]
- [ ] [[pick(pick(t, 1, 0, 1 - d, d), "True", "False")]]
- [ ] It can't be decided
- [ ] It is true for some $x$ only
Why: [[pick(t, "For any x, take y = x + 1", "No single number exceeds every number, including itself", pick(d, "Take y = −x", "For x = 1, y = −1 is not a natural number"), pick(d, "The integers have no smallest element", "x = 0 is at most every natural number"))]].

### Domain $\{1, …, [[n]]\}$. How many pairs $(x, y)$ make $x + y = [[s]]$ true?
Given: n = 4..10; s = 3..19
Require: s <= 2*n - 1
- [x] [[min(n, s - 1) - max(1, s - n) + 1]]
- [ ] [[min(n, s - 1) - max(1, s - n) + 2]]
- [ ] [[n]]
- [ ] [[s]]
Why: $x$ runs from [[max(1, s - n)]] to [[min(n, s - 1)]] (so that $y = [[s]] - x$ stays in the domain): [[min(n, s - 1) - max(1, s - n) + 1]] pairs.

### What is a predicate?
- [x] A statement with variables that becomes true or false when values are plugged in
- [ ] A quantifier
- [ ] A proof
- [ ] A set of numbers
Why: Like $P(x)$: "$x$ is prime".

### What is the domain of a quantifier?
- [ ] The answer
- [x] The set of values the variable can take
- [ ] The number of variables
- [ ] The truth table
Why: Truth can change with the domain.

### Why is $\exists x\,(S(x) \to P(x))$ a bad translation of "some student passed"?
- [ ] It is too long
- [x] It is true as soon as any $x$ is not a student
- [ ] It means "every student passed"
- [ ] It is never true
Why: An implication with a false hypothesis is true.

### What does $\exists! x\, P(x)$ mean?
- [ ] For all $x$
- [x] There is exactly one $x$ with $P(x)$
- [ ] There is no $x$
- [ ] At least two
Why: "There exists a unique".

### How do you prove $\exists x\, P(x)$?
- [x] Give one value that makes $P$ true
- [ ] Check every value
- [ ] Find a counterexample
- [ ] Use a truth table
Why: One example is enough.

### How do you disprove $\forall x\, P(x)$?
- [ ] Prove $\forall x\, \neg P(x)$
- [x] Give one counterexample
- [ ] Show $P$ for one value
- [ ] It can't be disproved
Why: Its negation is $\exists x\, \neg P(x)$.

### In $\forall x\, \exists y\, (y > x)$, can $y$ depend on $x$?
- [x] Yes, a different $y$ can be chosen for each $x$
- [ ] No, $y$ is fixed first
- [ ] Only for even $x$
- [ ] There is no $y$
Why: That's why it differs from $\exists y \forall x$.

### Which statement is true over the real numbers but false over the integers?
- [ ] $\exists x\,(x > 0)$
- [x] $\exists x\,(2x = 1)$
- [ ] $\forall x\,(x + 0 = x)$
- [ ] $\exists x\,(x < 0)$
Why: $x = 1/2$ is real but not an integer.
