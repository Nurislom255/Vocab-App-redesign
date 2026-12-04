---
title: Diagonalisation, Markov chains and PageRank
word: diagonalisation
week: 13
topic: Diagonalisation and applications
tier: full
minutes: 5
---
## Core idea

A diagonal matrix is the easiest matrix there is: it just scales each coordinate. **Diagonalisation** rewrites a matrix as a diagonal one in a better basis, the basis of its eigenvectors. Then powers like $A^{100}$, which describe a system after 100 steps, become trivial. This is how Markov chains and Google's PageRank are analysed.

## A = PDP⁻¹

If an $n \times n$ matrix has $n$ independent eigenvectors, put them as the columns of $P$ and the matching eigenvalues on the diagonal of $D$:

$$A = PDP^{-1}$$

Then $A^k = PD^kP^{-1}$, because the inner $P^{-1}P$ pairs cancel, and $D^k$ just raises each diagonal entry to the $k$-th power. Since similar matrices share eigenvalues, $\det A$ is the product of the eigenvalues and the trace is their sum.

**When is it possible?** Distinct eigenvalues always give independent eigenvectors, so an $n \times n$ matrix with $n$ different eigenvalues is diagonalisable. A repeated eigenvalue may not supply enough eigenvectors: $\begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ has only the eigenvector direction $(1, 0)$ and cannot be diagonalised.

## Markov chains

A **Markov chain** moves between states with fixed probabilities. Store them in a transition matrix $M$ whose columns add up to 1: entry $(i, j)$ is the chance of going from state $j$ to state $i$. If $\mathbf{x}_0$ holds today's proportions, tomorrow's are $\mathbf{x}_1 = M\mathbf{x}_0$, and after $k$ steps $M^k\mathbf{x}_0$.

Such a matrix always has eigenvalue 1, and (for well-behaved chains) the others are smaller in size, so their parts die out. The chain settles to the **steady state** $\mathbf{q}$ with $M\mathbf{q} = \mathbf{q}$, entries adding to 1. For two states with switching chances $a$ (1 → 2) and $b$ (2 → 1), the steady state is $\left(\dfrac{b}{a + b}, \dfrac{a}{a + b}\right)$.

## PageRank

Google's original **PageRank** treats the web as a Markov chain: a "random surfer" follows links from page to page. A page's rank is its entry in the steady-state vector, the eigenvector for eigenvalue 1. Pages that many important pages link to get high ranks. With billions of pages, it is found by repeatedly multiplying by $M$ (the **power method**) rather than by solving equations.

## Worked example

Each day, 10 % of city residents move to the suburbs and 20 % of suburb residents move to the city. Then $a = 0.1$, $b = 0.2$, and in the long run $\dfrac{0.2}{0.3} = \dfrac23$ live in the city and $\dfrac13$ in the suburbs, whatever the starting split.

## Recap

- $A = PDP^{-1}$: eigenvectors in $P$, eigenvalues in $D$; $A^k = PD^kP^{-1}$.
- $n$ distinct eigenvalues ⇒ diagonalisable; repeated ones may not be.
- Markov: columns sum to 1; $\mathbf{x}_{k+1} = M\mathbf{x}_k$; steady state is the eigenvector for 1.
- PageRank = steady state of a random surfer, found by the power method.

## Check yourself

### What goes in the columns of $P$ in $A = PDP^{-1}$?
- [ ] The eigenvalues
- [x] The eigenvectors
- [ ] The rows of $A$
Why: $D$ holds the eigenvalues; $P$ the matching eigenvectors.

### What must the columns of a Markov transition matrix add up to?
- [ ] 0
- [x] 1
- [ ] The number of states
Why: From each state, the probabilities of all next states total 1.

### Which eigenvalue does the steady state belong to?
- [x] 1
- [ ] 0
- [ ] The largest entry of $M$
Why: $M\mathbf{q} = \mathbf{q}$ means $\mathbf{q}$ is unchanged by a step.

## Final test

### What is $\begin{bmatrix} [[p]] & 0 \\ 0 & [[q]] \end{bmatrix}^{[[k]]}$?
Given: p = -3..3 not 0; q = -3..3 not 0; k = 2..4
Require: p != q and abs(p) != 1
- [x] $\begin{bmatrix} [[p^k]] & 0 \\ 0 & [[q^k]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[k*p]] & 0 \\ 0 & [[k*q]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[p^k]] & [[(p*q)^k]] \\ [[(p*q)^k]] & [[q^k]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[q^k]] & 0 \\ 0 & [[p^k]] \end{bmatrix}$
Why: Powers of a diagonal matrix act entry by entry: $[[p]]^{[[k]]} = [[p^k]]$ and $[[q]]^{[[k]]} = [[q^k]]$.

### $A = PDP^{-1}$ with $D = \begin{bmatrix} [[p]] & 0 \\ 0 & [[q]] \end{bmatrix}$. What are $\det A$ and the trace of $A$?
Given: p = -6..6 not 0; q = -6..6 not 0
Require: p != q and p*q != p + q
- [x] $\det A = [[p*q]]$, trace $= [[p + q]]$
- [ ] $\det A = [[p + q]]$, trace $= [[p*q]]$
- [ ] It depends on $P$
- [ ] $\det A = 1$, trace $= 2$
Why: $A$ has the same eigenvalues [[p]] and [[q]] as $D$: their product is the determinant and their sum the trace.

### Each step, a fraction $[[a/10]]$ of state 1 moves to state 2, and $[[b/10]]$ of state 2 moves to state 1. What is the steady state?
Given: a = 1..6; b = 1..6
Require: a != b
- [x] $\left([[frac(b, a + b)]], [[frac(a, a + b)]]\right)$
- [ ] $\left([[frac(a, a + b)]], [[frac(b, a + b)]]\right)$
- [ ] $\left(\tfrac12, \tfrac12\right)$
- [ ] $\left([[frac(10 - a, 10)]], [[frac(a, 10)]]\right)$
Why: In balance, the flows are equal: $[[a/10]]\,q_1 = [[b/10]]\,q_2$ with $q_1 + q_2 = 1$, giving $q_1 = \dfrac{[[b]]}{[[a + b]]}$ and $q_2 = \dfrac{[[a]]}{[[a + b]]}$.

### $M = \begin{bmatrix} [[1 - a/10]] & [[b/10]] \\ [[a/10]] & [[1 - b/10]] \end{bmatrix}$ and today $\mathbf{x}_0 = ([[p/10]], [[1 - p/10]])$. What is $\mathbf{x}_1$?
Given: a = 1..5; b = 1..5; p = 1..9
Require: a != b and p != 5
- [x] $([[round((10 - a)*p/100 + b*(10 - p)/100, 3)]], [[round(a*p/100 + (10 - b)*(10 - p)/100, 3)]])$
- [ ] $([[round((10 - a)*p/100 + a*(10 - p)/100, 3)]], [[round(b*p/100 + (10 - b)*(10 - p)/100, 3)]])$
- [ ] $([[p/10]], [[1 - p/10]])$
- [ ] $([[round((10 - a)*p/100, 3)]], [[round((10 - b)*(10 - p)/100, 3)]])$
Why: $\mathbf{x}_1 = M\mathbf{x}_0$: row 1 gives $[[1 - a/10]] \cdot [[p/10]] + [[b/10]] \cdot [[1 - p/10]]$, row 2 gives $[[a/10]] \cdot [[p/10]] + [[1 - b/10]] \cdot [[1 - p/10]]$. The entries still add to 1.

### Can $\begin{bmatrix} [[a]] & [[pick(t, 1, b)]] \\ 0 & [[pick(t, a, d)]] \end{bmatrix}$ be diagonalised?
Given: t = 0..1; a = -5..5; b = -5..5 not 0; d = -5..5
Require: a != d
- [x] [[pick(t, "No: the eigenvalue " + a + " is repeated but has only one eigenvector direction", "Yes: its eigenvalues " + a + " and " + d + " are different")]]
- [ ] [[pick(t, "Yes: every triangular matrix can be diagonalised", "No: triangular matrices can't be diagonalised")]]
- [ ] Yes: every $2 \times 2$ matrix can be diagonalised
- [ ] No: only symmetric matrices can be diagonalised
Why: [[pick(t, "Here $A - " + a + "I$ has rank 1, so the eigenspace is only a line: not enough eigenvectors for $P$", "Distinct eigenvalues always give independent eigenvectors")]].

### Why is $A^k = PD^kP^{-1}$?
- [x] In $(PDP^{-1})(PDP^{-1})\cdots$, each inner $P^{-1}P$ cancels to $I$
- [ ] Because $P = P^{-1}$
- [ ] Because $D$ is always the identity
- [ ] It is only an approximation
Why: Only the $D$s remain in the middle.

### When is an $n \times n$ matrix sure to be diagonalisable?
- [ ] Always
- [x] When it has $n$ distinct eigenvalues
- [ ] When its determinant is 1
- [ ] When all entries are positive
Why: Distinct eigenvalues give $n$ independent eigenvectors.

### What does entry $(i, j)$ of a Markov transition matrix mean?
- [ ] The number of people in state $i$
- [x] The probability of moving from state $j$ to state $i$
- [ ] The probability of staying in state $i$ forever
- [ ] The distance between states
Why: Column $j$ lists where things in state $j$ go next.

### Why does a Markov chain usually forget its starting state?
- [ ] Because $M$ is diagonal
- [x] The parts along eigenvalues smaller than 1 in size shrink away, leaving the steady state
- [ ] Because all states are equal
- [ ] It never does
Why: $\lambda^k \to 0$ for $|\lambda| < 1$, while the eigenvalue-1 part stays.

### What is a page's PageRank?
- [ ] The number of words on it
- [x] Its entry in the steady state of a random surfer following links
- [ ] Its number of outgoing links
- [ ] Its date of creation
Why: Pages where the surfer spends more time in the long run rank higher.

### Why is PageRank computed with the power method?
- [ ] It is the only exact method
- [x] For billions of pages, repeated multiplication by $M$ is far cheaper than elimination
- [ ] Because $M$ has no eigenvalues
- [ ] Because $M$ is diagonal
Why: Each multiplication uses only the links, and the result quickly approaches the steady state.

### How do you compute $D^{10}$ for a diagonal $D$?
- [x] Raise each diagonal entry to the 10th power
- [ ] Multiply every entry by 10
- [ ] Multiply $D$ by itself with full matrix products only
- [ ] It can't be computed
Why: Diagonal matrices multiply entry by entry along the diagonal.

### What are the entries of a Markov steady-state vector?
- [ ] Any numbers
- [x] Non-negative numbers adding up to 1
- [ ] All equal to 1
- [ ] All zero
Why: They are long-run proportions or probabilities.

### What does $D$ in $A = PDP^{-1}$ represent?
- [ ] A random matrix
- [x] The same transformation as $A$, seen in the eigenvector basis
- [ ] The inverse of $A$
- [ ] The determinant of $A$
Why: In that basis, $A$ just scales each eigenvector direction.

### Does every Markov transition matrix have eigenvalue 1?
- [x] Yes
- [ ] No, only symmetric ones
- [ ] Only if it is diagonal
- [ ] Only for two states
Why: Its columns add to 1, so $M^T(1, \dots, 1) = (1, \dots, 1)$, and $M$ has the same eigenvalues as $M^T$.
