---
title: Reducibility and complexity
word: NP-complete
week: 14
topic: Mapping reductions, more undecidable problems and Rice's theorem, time complexity, the classes P and NP, NP-completeness and P vs NP
tier: full
minutes: 6
---
## Core idea

Once one problem is known to be undecidable, others follow by **reduction**: if solving $B$ would let us solve $A$, then $B$ is at least as hard as $A$. The same idea, with a time limit, organises the problems that *are* decidable: some are solvable efficiently, and for thousands of important ones, from scheduling to circuit design, nobody knows whether they are. That is the **P vs NP** question.

## Mapping reductions

$A \le_m B$ if a computable function $f$ maps every instance $w$ of $A$ to an instance $f(w)$ of $B$ with $w \in A \iff f(w) \in B$. Then:

- if $B$ is decidable, so is $A$ (compute $f$, then decide $B$);
- if $A$ is undecidable, so is $B$.

The direction matters: to prove $B$ hard, reduce a known hard problem **to** $B$.

From $A_{TM}$, reductions show that $E_{TM}$ (is $L(M)$ empty?), $EQ_{TM}$ and $REGULAR_{TM}$ are undecidable. **Rice's theorem** generalises: every non-trivial property of a TM's *language* is undecidable.

## Time complexity and P

A decider runs in time $t(n)$ if it halts within $t(n)$ steps on inputs of length $n$. **P** is the class of languages decidable in **polynomial time**, $O(n^k)$, on a deterministic TM. P is the usual meaning of "efficiently solvable": path finding, sorting, primality testing, CFL membership (CYK).

## NP

**NP** is the class of languages whose "yes" answers can be **verified** in polynomial time given a **certificate**. Equivalently, a nondeterministic TM decides them in polynomial time. Examples:

- **SAT:** is a Boolean formula satisfiable? Certificate: an assignment. Checking is fast; trying all $2^v$ assignments is not.
- **CLIQUE:** does a graph have $k$ mutually connected vertices? Certificate: the $k$ vertices; check their $k(k-1)/2$ edges.

$\text{P} \subseteq \text{NP}$. Whether they are equal is the famous open **P vs NP** problem.

## NP-completeness

$B$ is **NP-complete** if $B \in \text{NP}$ and every NP problem reduces to $B$ in polynomial time. The **Cook–Levin theorem** shows SAT is NP-complete; 3SAT, CLIQUE, VERTEX-COVER, HAMILTONIAN-PATH and SUBSET-SUM followed by reductions. A polynomial algorithm for any one of them would give one for all of NP. In practice, proving a problem NP-complete tells engineers to use heuristics, approximation or special cases instead of hunting for an exact fast algorithm.

## Worked example

A formula with 50 variables has $2^{50} \approx 1.1 \times 10^{15}$ assignments: about 13 days at $10^9$ checks per second. Verifying one given assignment takes a single pass over the formula.

## Recap

- $A \le_m B$: B decidable ⇒ A decidable; A undecidable ⇒ B undecidable.
- $E_{TM}$, $EQ_{TM}$, $REGULAR_{TM}$ undecidable; Rice's theorem.
- P = polynomial-time decidable; NP = polynomial-time verifiable.
- NP-complete: SAT (Cook–Levin), 3SAT, CLIQUE, …; P vs NP is open.

## Check yourself

### If $A \le_m B$ and $B$ is decidable, what follows?
- [x] $A$ is decidable
- [ ] $B$ is undecidable
- [ ] Nothing
Why: Map, then run $B$'s decider.

### What does NP stand for?
- [ ] Not polynomial
- [x] Nondeterministic polynomial time
- [ ] Next problem
Why: Equivalently, polynomial-time verifiable.

### What would a polynomial algorithm for one NP-complete problem imply?
- [ ] Nothing
- [x] P = NP: every NP problem would be solvable in polynomial time
- [ ] All problems become decidable
Why: Every NP problem reduces to it.

## Final test

### $A \le_m B$, and [[pick(t, "B is decidable", "A is undecidable", "B is undecidable", "A is decidable")]]. What can you conclude?
Given: t = 0..3
- [x] [[pick(t, "A is decidable", "B is undecidable", "Nothing about A", "Nothing about B")]]
- [ ] [[pick(t, "Nothing about A", "Nothing about B", "A is undecidable", "B is decidable")]]
- [ ] [[pick(t, "A is undecidable", "B is decidable", "A is decidable", "B is undecidable")]]
- [ ] [[pick(t, "B is undecidable", "A is decidable", "B is decidable", "A is undecidable")]]
Why: [[pick(t, "Compute f, then decide B.", "A decider for B would give one for A.", "A could be easy: reductions only bound A from above.", "B could be harder than A.")]]

### A brute-force SAT solver tries every assignment of [[v]] variables. How many assignments are there, and how long does it take at $10^9$ assignments per second?
Given: v = 30..60 step 5
- [x] $2^{[[v]]}$, about [[pick((v - 30)/5, "1.1 seconds", "34 seconds", "18 minutes", "9.5 hours", "13 days", "1.1 years", "37 years")]]
- [ ] $[[v]]^2$, about a microsecond
- [ ] $2^{[[v]]}$, about [[pick((v - 30)/5, "1.1 minutes", "34 minutes", "18 hours", "9.5 days", "13 months", "1.1 centuries", "37 centuries")]]
- [ ] $[[v]]!$, about a second
Why: Each variable is true or false: $2^{[[v]]} \approx [[round(2^v/1000000000, 1)]] \times 10^9$ assignments.

### A certificate for CLIQUE lists [[k]] vertices of a graph with [[n]] vertices. How many [[pick(t, "vertex pairs must the verifier check for an edge", "subsets of " + k + " vertices would brute force have to try")]]?
Given: t = 0..1; k = 2..4; n = 6..30
- [x] [[pick(t, k*(k - 1)/2, pick(k - 2, n*(n - 1)/2, n*(n - 1)*(n - 2)/6, n*(n - 1)*(n - 2)*(n - 3)/24))]]
- [ ] [[pick(t, k*k, n^k)]]
- [ ] [[pick(t, k, n*k)]]
- [ ] [[pick(t, k*(k - 1), 2^n)]]
Why: [[pick(t, "Every pair of the " + k + " vertices: k(k − 1)/2.", "C(" + n + ", " + k + ") subsets.")]]

### At $10^9$ steps per second, how long does an algorithm taking [[pick(t, "$n^3$", "$n^2$", "$2^n$", "$n^3$")]] steps need for $n = [[pick(t, n1, n2, n3, n4)]]$?
Given: t = 0..3; n1 = 1000..9000 step 1000; n2 = 100000..900000 step 100000; n3 = 30..40; n4 = 10000..20000 step 10000
- [x] [[round(pick(t, n1^3, n2^2, 2^n3, n4^3)/1000000000, 2)]] seconds
- [ ] [["" + round(pick(t, n1^2, n2, n3^3, n4^2)/1000000000, 6)]] seconds
- [ ] [[round(pick(t, n1^3, n2^2, 2^n3, n4^3)/1000000, 2)]] seconds
- [ ] [[round(pick(t, n1^3, n2^2, 2^n3, n4^3)/1000000000000, 4)]] seconds
Why: Steps divided by $10^9$ per second.

### At $n = [[n]]$, [[pick(t, "is $2^n$ smaller than $n^" + k + "$", "is $n^" + k + "$ smaller than $2^n$")]]?
Given: t = 0..1; k = 2..4; n = 2..30
Require: 2^n != n^k
- [x] [[if((2^n < n^k) == (t == 0), "Yes", "No")]]: $2^{[[n]]} = [[2^n]]$ and $[[n]]^{[[k]]} = [[n^k]]$
- [ ] [[if((2^n < n^k) == (t == 0), "No", "Yes")]]: $2^{[[n]]} = [[2^n]]$ and $[[n]]^{[[k]]} = [[n^k]]$
- [ ] [[if((2^n < n^k) == (t == 0), "No", "Yes")]]: $2^{[[n]]} = [[2*n]]$ and $[[n]]^{[[k]]} = [[n*k]]$
Why: For small $n$ the polynomial can be larger, but $2^n$ eventually overtakes every $n^k$.

### What does Rice's theorem say?
- [ ] Every property of TMs is decidable
- [x] Every non-trivial property of the language a TM recognises is undecidable
- [ ] Rice is NP-complete
- [ ] Only finite languages are decidable
Why: "Is L(M) regular? empty? infinite?" are all undecidable.

### To prove a new problem $B$ undecidable, which reduction do you build?
- [ ] From $B$ to $A_{TM}$
- [x] From a known undecidable problem, like $A_{TM}$, to $B$
- [ ] From $B$ to a decidable problem
- [ ] No reduction is needed
Why: Then a decider for $B$ would decide $A_{TM}$.

### Which problem is in P?
- [x] Finding the shortest path in a graph
- [ ] SAT, as far as anyone knows
- [ ] The halting problem
- [ ] CLIQUE, as far as anyone knows
Why: Dijkstra's algorithm runs in polynomial time.

### What makes a problem NP-complete?
- [ ] It has no algorithm
- [x] It is in NP, and every NP problem reduces to it in polynomial time
- [ ] It takes exactly $2^n$ steps
- [ ] It is undecidable
Why: It is among the hardest problems in NP.

### What did the Cook–Levin theorem prove?
- [ ] P = NP
- [x] SAT is NP-complete
- [ ] The halting problem is undecidable
- [ ] Every CFL is in P
Why: It was the first NP-complete problem.

### Is $\text{P} \subseteq \text{NP}$?
- [x] Yes: if you can solve it quickly, you can verify a "yes" quickly too
- [ ] No
- [ ] Unknown
- [ ] Only for graphs
Why: Whether NP ⊆ P is the open question.

### What should an engineer do after proving their problem NP-complete?
- [ ] Give up
- [x] Use heuristics, approximation algorithms or special cases instead of seeking a fast exact algorithm
- [ ] Buy a faster computer only
- [ ] Use a DFA
Why: A fast exact algorithm would settle P vs NP.

### What is a certificate in NP?
- [ ] A licence to run code
- [x] Extra information, like a satisfying assignment, that lets a "yes" answer be checked in polynomial time
- [ ] A proof that the answer is "no"
- [ ] The input itself
Why: NP is defined by efficient verification.

### Why is $E_{TM}$ undecidable?
- [ ] TMs have too many states
- [x] $A_{TM}$ reduces to it: from $\langle M, w \rangle$, build a machine whose language is non-empty iff $M$ accepts $w$
- [ ] Empty languages are infinite
- [ ] It is decidable
Why: The built machine ignores its input and runs $M$ on $w$.

### Is the P vs NP question solved?
- [ ] Yes, P = NP
- [ ] Yes, P ≠ NP
- [x] No, it is one of the major open problems in mathematics
- [ ] It is undecidable
Why: Most researchers believe P ≠ NP.
