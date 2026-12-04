---
title: Proof methods
word: proof
week: 3
topic: Proof methods
tier: full
minutes: 5
---
## Core idea

A **proof** is a chain of logical steps showing that a statement must be true. Examples can suggest a pattern, but only a proof covers every case. A few standard methods handle most statements, and one **counterexample** is enough to show a "for all" claim is false.

## Definitions to work with

$n$ is **even** if $n = 2k$ and **odd** if $n = 2k + 1$ for some integer $k$. $a$ **divides** $b$ ($a \mid b$) if $b = ak$ for some integer $k$.

## The methods

- **Direct proof** of $p \to q$: assume $p$, reason step by step to $q$. *The product of two odd numbers is odd*: $(2a+1)(2b+1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1$.
- **Contrapositive**: prove $\neg q \to \neg p$ instead, which is equivalent. *If $n^2$ is even, then $n$ is even*: if $n$ is odd, $n = 2k + 1$, so $n^2 = 2(2k^2 + 2k) + 1$ is odd.
- **Contradiction**: assume the statement is false and derive something impossible. *There are infinitely many primes*: suppose $p_1, \dots, p_k$ were all of them. Then $N = p_1 p_2 \cdots p_k + 1$ leaves remainder 1 when divided by each, so some prime not in the list divides $N$: a contradiction. The same method shows $\sqrt{2}$ is irrational.
- **Cases**: split into cases that cover everything and prove each. *$n^2$ leaves remainder 0 or 1 when divided by 3*: check $n = 3k$, $3k + 1$, $3k + 2$.
- **Counterexample**: to disprove $\forall x\, P(x)$, give one $x$ where $P$ fails. "$n^2 + n + 41$ is always prime" fails at $n = 40$: $1681 = 41^2$.

## Choosing a method

| The statement looks like... | Try |
|---|---|
| a simple "if … then …" with usable definitions | direct |
| the conclusion is easier to negate than to prove | contrapositive |
| "there is no…", "infinitely many", "is irrational" | contradiction |
| the situation splits naturally (signs, remainders) | cases |
| "for all" and you suspect it is false | counterexample |

## Worked example

Claim: if $3 \mid n$, then $3 \mid n^2$. Direct proof: $n = 3k$, so $n^2 = 9k^2 = 3(3k^2)$, a multiple of 3. The converse, "if $3 \mid n^2$ then $3 \mid n$", is also true, but needs the contrapositive and cases: if $n$ leaves remainder 1 or 2, so does $n^2$ (remainder 1).

## Recap

- Even $2k$, odd $2k + 1$, $a \mid b$ means $b = ak$.
- Direct, contrapositive, contradiction, cases.
- One counterexample disproves a "for all"; examples never prove it.

## Check yourself

### What does a proof by contradiction start with?
- [x] Assuming the statement is false
- [ ] Assuming the statement is true
- [ ] Checking examples
Why: Then it derives something impossible.

### Can checking a million examples prove a "for all" statement about integers?
- [ ] Yes
- [x] No
- [ ] Only if they are all even
Why: The next example could fail.

### How is an odd number written?
- [ ] $2k$
- [x] $2k + 1$
- [ ] $k + 1$
Why: For some integer $k$.

## Final test

### In the direct proof that an odd number times an odd number is odd, $[[2*a + 1]] \times [[2*b + 1]]$ is written as $2k + 1$. What is $k$?
Given: a = 1..20; b = 1..20
- [x] $[[2*a*b + a + b]]$
- [ ] $[[a + b]]$
- [ ] $[[2*a*b]]$
- [ ] $[[2*a*b + a + b + 1]]$
Why: $(2 \cdot [[a]] + 1)(2 \cdot [[b]] + 1) = [[(2*a + 1)*(2*b + 1)]] = 2 \cdot [[2*a*b + a + b]] + 1$, with $k = 2ab + a + b$.

### Which method is the most natural for proving: [[pick(t, "√2 is irrational", "the sum of two even numbers is even", "|xy| = |x||y| for all real x and y", "if n² is even, then n is even", "there are infinitely many primes", "'every odd number is prime' is false")]]?
Given: t = 0..5
- [x] [[pick(t, "Contradiction", "Direct proof", "Proof by cases", "Contrapositive", "Contradiction", "A counterexample")]]
- [ ] [[pick(t, "Direct proof", "Proof by cases", "Contrapositive", "A counterexample", "Direct proof", "Contradiction")]]
- [ ] [[pick(t, "Proof by cases", "A counterexample", "A counterexample", "Direct proof", "A counterexample", "Direct proof")]]
- [ ] [[pick(t, "A counterexample", "Contradiction", "Direct proof", "Proof by cases", "Proof by cases", "Proof by cases")]]
Why: [[pick(t, "Assume √2 = a/b in lowest terms and reach a contradiction", "2a + 2b = 2(a + b) follows straight from the definitions", "Split by the signs of x and y", "Proving 'n odd → n² odd' is easier", "Assume a finite list and build a new prime", "9 is odd and not prime")]].

### What remainder does $[[n]]^2$ leave when divided by [[k]]?
Given: n = 5..40; k = one of 3, 4, 5, 6
- [x] [[(n*n) % k]]
- [ ] [[(n*n + 1) % k]]
- [ ] [[(2*n) % k + k]]
- [ ] [[k]]
Why: [[n]] leaves remainder [[n % k]], so $[[n]]^2$ leaves the remainder of $[[n % k]]^2 = [[(n % k)^2]]$, which is [[(n*n) % k]]. Proofs by cases use exactly this.

### Which $n$ is a counterexample to "if [[m]] divides $n^2$, then [[m]] divides $n$"?
Given: t = 0..4; m = pick(t, 4, 8, 9, 12, 18)
- [x] $n = [[pick(t, 2, 4, 3, 6, 6)]]$
- [ ] $n = [[pick(t, 4, 8, 9, 12, 18)]]$
- [ ] $n = [[pick(t, 3, 3, 2, 5, 5)]]$
- [ ] $n = [[pick(t, 1, 2, 1, 2, 3)]]$
Why: $[[pick(t, 2, 4, 3, 6, 6)]]^2 = [[pick(t, 4, 16, 9, 36, 36)]]$ is divisible by [[m]], but [[pick(t, 2, 4, 3, 6, 6)]] is not.

### In Euclid's proof, $N$ is the product of the primes up to [[p]], plus 1. What is $N$?
Given: t = 0..5; p = pick(t, 2, 3, 5, 7, 11, 13)
- [x] $[[pick(t, 3, 7, 31, 211, 2311, 30031)]]$
- [ ] $[[pick(t, 2, 6, 30, 210, 2310, 30030)]]$
- [ ] $[[pick(t, 1, 5, 29, 209, 2309, 30029)]]$
- [ ] $[[pick(t, 4, 9, 36, 218, 2322, 30044)]]$
Why: $[[pick(t, "2", "2 \times 3", "2 \times 3 \times 5", "2 \times 3 \times 5 \times 7", "2 \times 3 \times 5 \times 7 \times 11", "2 \times 3 \times 5 \times 7 \times 11 \times 13")]] + 1 = [[pick(t, 3, 7, 31, 211, 2311, 30031)]]$. It leaves remainder 1 when divided by each of those primes.

### "$n^2 + n + 41$ is prime for every $n \ge 0$." What happens at $n = [[pick(t, 40, 41)]]$?
Given: t = 0..1; u = 0..1
- [x] [[pick(t, "It gives 1681 = 41², a counterexample", "It gives 1763 = 41 × 43, a counterexample")]]
- [ ] It gives a prime, so the claim is proved
- [ ] [[pick(t, "It gives 1681, which is prime", "It gives 1763, which is prime")]]
- [ ] [[pick(u, "Nothing: one value can't disprove a claim", "Nothing: n must be smaller than 40")]]
Why: One counterexample is enough to disprove a "for all" claim, even though it holds for $n = 0, \dots, 39$.

### What is the contrapositive used to prove "if $n^2$ is odd, then $n$ is odd"?
- [x] If $n$ is even, then $n^2$ is even
- [ ] If $n$ is odd, then $n^2$ is odd
- [ ] If $n^2$ is even, then $n$ is even
- [ ] $n$ is odd and $n^2$ is even
Why: $\neg q \to \neg p$.

### What does $a \mid b$ mean?
- [ ] $a$ divided by $b$
- [x] $b = ak$ for some integer $k$
- [ ] $a < b$
- [ ] $a$ and $b$ are coprime
Why: "$a$ divides $b$".

### Why must proof-by-cases cases cover every possibility?
- [x] Otherwise some situation is left unproved
- [ ] Cases must be equally likely
- [ ] It makes the proof shorter
- [ ] They don't need to
Why: The cases together must be exhaustive.

### What is a counterexample?
- [ ] An example that supports a claim
- [x] A single case where a "for all" claim fails
- [ ] A proof by contradiction
- [ ] A wrong proof
Why: It disproves the claim.

### In proving $\sqrt{2}$ irrational, what is assumed at the start?
- [x] $\sqrt{2} = a/b$ with $a, b$ integers sharing no common factor
- [ ] $\sqrt{2}$ is an integer
- [ ] $\sqrt{2} > 2$
- [ ] $a$ and $b$ are both even
Why: The proof then shows both must be even: a contradiction.

### What is a direct proof?
- [ ] Assume the opposite and find a contradiction
- [x] Assume the hypothesis and derive the conclusion step by step
- [ ] Check every case on a computer
- [ ] Prove the converse
Why: The most straightforward method.

### Why is proving the contrapositive valid?
- [ ] It is a different statement
- [x] It is logically equivalent to the original implication
- [ ] It is always easier
- [ ] It proves the converse too
Why: $p \to q \equiv \neg q \to \neg p$.

### Is "$n = 2k$" a valid definition of even when $k$ may be any real number?
- [ ] Yes
- [x] No, $k$ must be an integer
- [ ] Only for positive $n$
- [ ] Only for odd $k$
Why: Otherwise $3 = 2 \times 1.5$ would be "even".
