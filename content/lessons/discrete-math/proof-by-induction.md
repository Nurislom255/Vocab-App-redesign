---
title: Proof by induction
word: induction
week: 4
topic: Induction
tier: full
minutes: 5
---
## Core idea

**Proof by induction** shows that a statement $P(n)$ is true for *every* natural number $n$ from some starting point, without checking them one by one.

Think of an endless line of dominoes. To know they all fall, you need two facts:

1. The **first** domino falls.
2. **Whenever** one domino falls, it knocks over the next one.

## The two steps

- **Base case**: prove $P(1)$ (or $P(n_0)$, whatever the first value is).
- **Inductive step**: assume $P(k)$ is true for some $k$, and use that to prove $P(k+1)$.

The assumption "$P(k)$ is true" is called the **inductive hypothesis**. You are not assuming what you want to prove; you are proving the link "if $P(k)$, then $P(k+1)$".

## Worked example

**Claim:** for every $n \ge 1$, $\;1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$.

**Base case** ($n = 1$): the left side is $1$, the right side is $\dfrac{1 \cdot 2}{2} = 1$. True.

**Inductive step:** assume $1 + 2 + \dots + k = \dfrac{k(k+1)}{2}$. Add the next term, $k+1$, to both sides:

$$1 + \dots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{k(k+1) + 2(k+1)}{2} = \frac{(k+1)(k+2)}{2}$$

That is the formula with $n = k+1$. So $P(k)$ implies $P(k+1)$.

**Conclusion:** by induction, the formula holds for all $n \ge 1$. $\blacksquare$

## Try it

A loop that adds `1 + 2 + ... + n` and the formula always agree. Induction is how you prove that a loop is correct for *every* `n`, not only the values you tested. The syllabus calls this a **loop invariant**.

## Common mistakes

- **Skipping the base case.** Without it the dominoes never start, and false claims can "pass" the inductive step.
- **Not using the hypothesis.** If your inductive step never uses $P(k)$, it is probably not an induction proof.
- **Checking examples instead.** Showing $n = 1, 2, 3$ work is evidence, not proof.

## Recap

- Base case: prove the first value.
- Inductive step: assume $P(k)$, prove $P(k+1)$.
- Together they prove $P(n)$ for all $n$ from the base case on.

## Check yourself

### In a proof by induction, what is the inductive hypothesis?
- [ ] The statement $P(n)$ for all $n$, assumed at the start
- [x] The assumption that $P(k)$ is true for some $k$
- [ ] The base case $P(1)$
- [ ] The final conclusion of the proof
Why: In the inductive step you assume $P(k)$ for one $k$ and use it to prove $P(k+1)$. Assuming $P(n)$ for all $n$ would assume what you are trying to prove.

### A student checks that a formula works for $n = 1$ through $n = 100$. What has the student proved?
- [ ] That it works for all $n$
- [x] Only that it works for those 100 values
- [ ] The base case and the inductive step
Why: Checking cases is not a proof for all $n$. Some claims hold for many small values and then fail. Induction needs the general step $P(k) \Rightarrow P(k+1)$.

### Which pair of facts proves $P(n)$ for all $n \ge 1$?
- [ ] $P(1)$ is true, and $P(2)$ is true
- [ ] $P(k) \Rightarrow P(k+1)$ for all $k \ge 1$, with no base case
- [x] $P(1)$ is true, and $P(k) \Rightarrow P(k+1)$ for all $k \ge 1$
Why: You need both dominoes facts: the first one falls (base case), and each one knocks over the next (inductive step).

## Final test

### You want to prove $P(n)$ for all $n \ge [[n0]]$. What is the base case?
Given: n0 = 2..9
- [x] $P([[n0]])$
- [ ] $P(1)$
- [ ] $P([[n0+1]])$
- [ ] $P(0)$
Why: The base case is the first value the claim is about, here $n = [[n0]]$.

### By the formula proved in this lesson, what is $1 + 2 + 3 + \dots + [[n]]$?
Given: n = 10..60
- [x] $[[n*(n+1)/2]]$
- [ ] $[[n^2]]$
- [ ] $[[n*(n-1)/2]]$
- [ ] $[[n*(n+1)]]$
Why: $\dfrac{n(n+1)}{2}$ with $n = [[n]]$ gives $\dfrac{[[n]] \cdot [[n+1]]}{2} = [[n*(n+1)/2]]$.

### $1 + 3 + 5 + \dots + (2n - 1) = n^2$ is true for all $n \ge 1$. What is $1 + 3 + 5 + \dots + [[2*n-1]]$?
Given: n = 5..30
- [x] $[[n^2]]$
- [ ] $[[(2*n-1)^2]]$
- [ ] $[[n*(n+1)]]$
- [ ] $[[2*n^2]]$
Why: The last term is $[[2*n-1]] = 2n - 1$ with $n = [[n]]$, so the sum has [[n]] terms and equals $[[n]]^2 = [[n^2]]$.

### To prove $[[c]] + [[2*c]] + \dots + [[c]]n = \dfrac{[[c]]n(n+1)}{2}$ by induction, which term do you add to go from $k$ to $k + 1$?
Given: c = 2..9
- [x] $[[c]](k+1)$
- [ ] $[[c]]k$
- [ ] $k + 1$
- [ ] $[[c]](k+2)$
Why: The $n$-th term is $[[c]]n$, so going from $k$ terms to $k + 1$ terms adds the term $[[c]](k+1)$.

### The claim $2^n > [[c]]n$ is true from some $n$ on. Which base case should the proof use?
Given: c = 2..7; n0 = pick(c - 2, 3, 4, 5, 5, 5, 6)
- [x] $P([[n0]])$, the smallest $n$ where it is true
- [ ] $P(1)$
- [ ] $P([[n0-1]])$
- [ ] $P([[n0+1]])$
Why: Check: $2^{[[n0-1]]} = [[2^(n0-1)]]$ is not more than $[[c*(n0-1)]]$, but $2^{[[n0]]} = [[2^n0]] > [[c*n0]]$. The proof starts at the first $n$ where the claim holds, $n = [[n0]]$.

### Assume $1 + 2 + \dots + [[k]] = [[k*(k+1)/2]]$. What does adding the next term give for $1 + 2 + \dots + [[k+1]]$?
Given: k = 5..25
- [x] $[[(k+1)*(k+2)/2]]$
- [ ] $[[k*(k+1)/2]]$
- [ ] $[[(k+1)*(k+2)]]$
- [ ] $[[k*(k+1)/2 + k]]$
Why: This is the inductive step with numbers: $[[k*(k+1)/2]] + [[k+1]] = [[(k+1)*(k+2)/2]]$, which matches $\dfrac{[[k+1]] \cdot [[k+2]]}{2}$.

### What does proof by induction prove?
- [ ] That a statement is true for a few example values
- [x] That a statement $P(n)$ is true for every natural number $n$ from a starting value on
- [ ] That a statement is false
- [ ] That two sets are equal
Why: Induction proves infinitely many cases at once, from the base case on, using the base case and the inductive step.

### What are the two steps of an induction proof?
- [ ] Hypothesis and conclusion
- [x] Base case and inductive step
- [ ] Contrapositive and contradiction
- [ ] Examples and counterexamples
Why: The base case starts the chain; the inductive step shows each case leads to the next.

### In the inductive step, what must you show?
- [ ] $P(k)$ is true
- [x] If $P(k)$ is true, then $P(k+1)$ is true
- [ ] $P(k+1)$ is true without any assumption
- [ ] $P(1)$ implies $P(k)$
Why: The step proves the link $P(k) \Rightarrow P(k+1)$ for every $k$. Together with the base case, this reaches every $n$.

### Which domino fact matches the base case?
- [x] The first domino falls
- [ ] Every domino knocks over the next one
- [ ] The last domino falls
- [ ] All dominoes are the same size
Why: The base case shows the chain starts. "Each knocks over the next" is the inductive step.

### A "proof" shows $P(k) \Rightarrow P(k+1)$ for all $k$, but $P(1)$ is false. What has it proved?
- [ ] $P(n)$ for all $n$
- [x] Nothing about any particular $n$
- [ ] $P(n)$ for all $n \ge 2$
Why: Without a true starting case, the chain never starts. For example, "$n = n + 1$" passes the inductive step but is never true.

### How is induction used for a loop that sums `1 + 2 + ... + n`?
- [ ] To find the fastest loop
- [x] To prove a loop invariant holds after every iteration, so the loop is correct for every `n`
- [ ] To count the iterations
- [ ] To test the loop with random inputs
Why: You prove the invariant is true before the loop (base case) and stays true after each iteration (inductive step). Then it holds when the loop ends, for any `n`.

### Why is assuming $P(k)$ in the inductive step not circular reasoning?
- [x] You only prove the link "if $P(k)$ then $P(k+1)$"; the base case supplies a true start
- [ ] Because $P(k)$ is always true
- [ ] Because $k$ is a small number
- [ ] It is circular, but it is allowed
Why: The step proves an implication, not $P(k)$ itself. Starting from the proven base case, the implications carry the truth forward one value at a time.

### Which claim is a good fit for induction?
- [x] $1 + 2 + \dots + n = \dfrac{n(n+1)}{2}$ for all $n \ge 1$
- [ ] $\sqrt{2}$ is irrational
- [ ] There is an even prime number
- [ ] $3 + 4 = 7$
Why: Induction proves statements about every natural number $n$. The others are about one fixed object; other proof methods suit them.

### What is the inductive hypothesis?
- [ ] The statement $P(n)$ for all $n$, assumed at the start
- [x] The assumption that $P(k)$ is true for some $k$
- [ ] The base case
- [ ] The final conclusion of the proof
Why: In the inductive step you assume $P(k)$ for one $k$ and use it to prove $P(k+1)$. Assuming $P(n)$ for all $n$ would assume what you are trying to prove.
