---
title: Inverse matrices and LU factorisation
word: inverse matrix
week: 4
topic: Inverses and factorisation
tier: hard
minutes: 6
---
## Core idea

For numbers, dividing by 3 undoes multiplying by 3. For matrices there is no division, but many square matrices have an **inverse** $A^{-1}$ that undoes $A$: $A^{-1}A = AA^{-1} = I$. With it, $A\mathbf{x} = \mathbf{b}$ is solved by $\mathbf{x} = A^{-1}\mathbf{b}$. In practice computers rarely form $A^{-1}$; they **factorise** $A = LU$ once and then solve quickly for any $\mathbf{b}$.

## The 2 × 2 inverse

$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}, \qquad A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$$

Swap the diagonal, change the signs of the other two, divide by $ad - bc$. That number is the **determinant**; if it is 0, there is no inverse and $A$ is **singular**. For example, $\begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}$ has $ad - bc = 4 - 4 = 0$: its second column is twice the first, so it squashes the plane onto a line, and nothing can undo that.

A diagonal matrix is inverted entry by entry: the inverse of $\text{diag}(2, 5)$ is $\text{diag}(\tfrac12, \tfrac15)$. For products, the order reverses: $(AB)^{-1} = B^{-1}A^{-1}$, just as you take off your shoes before your socks.

## The invertible matrix theorem

For a square $n \times n$ matrix $A$, these statements are **all true or all false** together:

- $A$ is invertible.
- $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$.
- $A\mathbf{x} = \mathbf{0}$ has only the solution $\mathbf{x} = \mathbf{0}$.
- $A$ has $n$ pivots.
- The columns of $A$ are linearly independent.
- $\det A \neq 0$.

Checking any one of them tells you all the others.

## LU factorisation

Gaussian elimination can be recorded as $A = LU$: $U$ is the **upper triangular** echelon form, and $L$ is **lower triangular** with 1s on the diagonal, holding the multipliers used. For a 2 × 2 matrix, the step $R_2 \leftarrow R_2 - \ell R_1$ with $\ell = c/a$ gives

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ \ell & 1 \end{bmatrix}\begin{bmatrix} a & b \\ 0 & d - \ell b \end{bmatrix}$$

To solve $A\mathbf{x} = \mathbf{b}$, solve $L\mathbf{y} = \mathbf{b}$ (forward substitution), then $U\mathbf{x} = \mathbf{y}$ (back substitution). The expensive elimination is done once, and each new $\mathbf{b}$ costs only two cheap substitutions. That is what `np.linalg.solve` does inside.

## Worked example

$A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}$: $ad - bc = 10 - 6 = 4$, so $A^{-1} = \dfrac14\begin{bmatrix} 5 & -1 \\ -6 & 2 \end{bmatrix}$. Its LU factorisation uses $\ell = 6/2 = 3$: $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$.

## Recap

- $A^{-1}A = I$; then $\mathbf{x} = A^{-1}\mathbf{b}$.
- 2 × 2: swap the diagonal, negate the others, divide by $ad - bc$; no inverse if it is 0.
- $(AB)^{-1} = B^{-1}A^{-1}$.
- Invertible ⇔ $n$ pivots ⇔ independent columns ⇔ $\det A \neq 0$.
- $A = LU$: elimination recorded; solve with forward then back substitution.

## Check yourself

### What is $AA^{-1}$?
- [ ] $A$
- [x] $I$
- [ ] $0$
Why: The inverse undoes $A$, leaving the identity.

### What is $(AB)^{-1}$?
- [ ] $A^{-1}B^{-1}$
- [x] $B^{-1}A^{-1}$
- [ ] $AB$
Why: The last thing done is undone first.

### What shape is the $U$ in $A = LU$?
- [x] Upper triangular
- [ ] Lower triangular
- [ ] Diagonal
Why: $U$ is the echelon form from elimination: zeros below the diagonal.

## Final test

### What is the inverse of $\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$?
Given: a = -6..6 not 0; b = -6..6 not 0; c = -6..6 not 0; d = -6..6 not 0
Require: abs(a*d - b*c) >= 2 and a != d and b != c
- [x] $[[cofrac(1, a*d - b*c)]]\begin{bmatrix} [[d]] & [[-b]] \\ [[-c]] & [[a]] \end{bmatrix}$
- [ ] $[[cofrac(1, a*d - b*c)]]\begin{bmatrix} [[a]] & [[-b]] \\ [[-c]] & [[d]] \end{bmatrix}$
- [ ] $[[cofrac(1, a*d - b*c)]]\begin{bmatrix} [[d]] & [[b]] \\ [[c]] & [[a]] \end{bmatrix}$
- [ ] $[[co(a*d - b*c)]]\begin{bmatrix} [[d]] & [[-b]] \\ [[-c]] & [[a]] \end{bmatrix}$
Why: $ad - bc = [[a*d]] - ([[b*c]]) = [[a*d - b*c]]$. Swap the diagonal, negate the other two entries, and divide by [[a*d - b*c]].

### Is $\begin{bmatrix} [[a]] & [[b]] \\ [[pick(t, k*a, c)]] & [[pick(t, k*b, d)]] \end{bmatrix}$ invertible?
Given: t = 0..1; a = 1..6; b = -6..6 not 0; k = -3..3 not 0; c = -6..6; d = -6..6
Require: a*d - b*c != 0
- [x] [[if(t == 0, "No", "Yes")]]: its determinant is [[pick(t, 0, a*d - b*c)]]
- [ ] [[if(t == 0, "Yes", "No")]]: its determinant is [[pick(t, 0, a*d - b*c)]]
- [ ] Yes: every square matrix is invertible
- [ ] No: only diagonal matrices are invertible
Why: $ad - bc = [[a]] \cdot [[pick(t, k*b, d)]] - ([[b]]) \cdot [[pick(t, k*a, c)]] = [[pick(t, 0, a*d - b*c)]]$. A matrix is invertible exactly when this is not 0.

### $A^{-1} = \begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$. Solve $A\mathbf{x} = \begin{bmatrix} [[p]] \\ [[q]] \end{bmatrix}$.
Given: a = -4..4; b = -4..4; c = -4..4; d = -4..4; p = -5..5 not 0; q = -5..5 not 0
Require: b != c and a*d - b*c != 0
- [x] $\mathbf{x} = ([[a*p + b*q]], [[c*p + d*q]])$
- [ ] $\mathbf{x} = ([[a*p + c*q]], [[b*p + d*q]])$
- [ ] $\mathbf{x} = ([[p]], [[q]])$
- [ ] $\mathbf{x} = ([[a*p]], [[d*q]])$
Why: $\mathbf{x} = A^{-1}\mathbf{b}$: row 1 gives $[[a]] \cdot [[p]] [[+b]] \cdot [[q]] = [[a*p + b*q]]$, row 2 gives $[[c]] \cdot [[p]] [[+d]] \cdot [[q]] = [[c*p + d*q]]$.

### What is the inverse of $\begin{bmatrix} [[p]] & 0 \\ 0 & [[q]] \end{bmatrix}$?
Given: p = -9..9 not 0; q = -9..9 not 0
Require: abs(p) != 1 and abs(q) != 1 and p != q
- [x] $\begin{bmatrix} [[frac(1, p)]] & 0 \\ 0 & [[frac(1, q)]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[frac(1, q)]] & 0 \\ 0 & [[frac(1, p)]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[-p]] & 0 \\ 0 & [[-q]] \end{bmatrix}$
- [ ] $\begin{bmatrix} 0 & [[frac(1, p)]] \\ [[frac(1, q)]] & 0 \end{bmatrix}$
Why: A diagonal matrix is inverted entry by entry: $\tfrac{1}{[[p]]}$ and $\tfrac{1}{[[q]]}$ on the diagonal.

### In the LU factorisation of $\begin{bmatrix} [[a]] & [[b]] \\ [[l*a]] & [[d]] \end{bmatrix}$, what is $L$?
Given: a = 1..5; b = -6..6 not 0; l = -4..4 not 0; d = -9..9
Require: abs(l) != 1
- [x] $\begin{bmatrix} 1 & 0 \\ [[l]] & 1 \end{bmatrix}$
- [ ] $\begin{bmatrix} 1 & 0 \\ [[-l]] & 1 \end{bmatrix}$
- [ ] $\begin{bmatrix} 1 & [[l]] \\ 0 & 1 \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a]] & 0 \\ [[l*a]] & 1 \end{bmatrix}$
Why: The multiplier is $\ell = [[l*a]] / [[a]] = [[l]]$ (we did $R_2 \leftarrow R_2 - ([[l]])R_1$), and $L$ stores it below the diagonal.

### In the LU factorisation of $\begin{bmatrix} [[a]] & [[b]] \\ [[l*a]] & [[d]] \end{bmatrix}$, what is $U$?
Given: a = 1..5; b = -6..6 not 0; l = -4..4 not 0; d = -9..9
- [x] $\begin{bmatrix} [[a]] & [[b]] \\ 0 & [[d - l*b]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a]] & [[b]] \\ 0 & [[d + l*b]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a]] & [[b]] \\ 0 & [[d]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a]] & 0 \\ [[l*a]] & [[d - l*b]] \end{bmatrix}$
Why: $R_2 \leftarrow R_2 - ([[l]])R_1$ turns [[l*a]] into 0 and [[d]] into $[[d]] - ([[l]])([[b]]) = [[d - l*b]]$.

### What does it mean for a matrix to be singular?
- [x] It has no inverse
- [ ] It has exactly one entry
- [ ] It equals its inverse
- [ ] It is diagonal
Why: Its determinant is 0, so it squashes space and cannot be undone.

### Which matrices can have an inverse?
- [ ] Any matrix
- [x] Only square matrices (and not all of them)
- [ ] Only diagonal matrices
- [ ] Only matrices with positive entries
Why: $A^{-1}A = AA^{-1} = I$ needs $A$ to be square; even then the determinant must be nonzero.

### By the invertible matrix theorem, a square $A$ with $A\mathbf{x} = \mathbf{0}$ having only the solution $\mathbf{x} = \mathbf{0}$ is...
- [x] Invertible
- [ ] Singular
- [ ] Always diagonal
- [ ] Not enough information
Why: All the statements of the theorem stand or fall together.

### Why do programs use $A = LU$ instead of computing $A^{-1}$?
- [ ] $A^{-1}$ never exists
- [x] Factorising once makes each new right-hand side cheap, and it is faster and more accurate
- [ ] LU gives a different answer
- [ ] LU works only for 2 × 2 matrices
Why: Two triangular substitutions per $\mathbf{b}$ cost much less than a full elimination.

### What does $L$ in $A = LU$ contain?
- [ ] The echelon form
- [x] The elimination multipliers below a diagonal of 1s
- [ ] The inverse of $A$
- [ ] The pivots
Why: $L$ records the row operations, so $LU$ rebuilds $A$.

### How do you solve $A\mathbf{x} = \mathbf{b}$ with $A = LU$?
- [ ] Invert $L$ and $U$ by hand
- [x] Solve $L\mathbf{y} = \mathbf{b}$ forwards, then $U\mathbf{x} = \mathbf{y}$ backwards
- [ ] Multiply $\mathbf{b}$ by $LU$
- [ ] Solve $U\mathbf{y} = \mathbf{b}$ only
Why: Both are triangular systems, solved by substitution.

### A 3 × 3 matrix has only 2 pivots. Is it invertible?
- [ ] Yes
- [x] No
- [ ] Only if its entries are positive
- [ ] Only if it is symmetric
Why: An invertible $n \times n$ matrix needs $n$ pivots.

### Why does $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ have no inverse?
- [x] Its second column is a multiple of the first, so its determinant is 0
- [ ] It has a 4 in it
- [ ] It is symmetric
- [ ] It is not square
Why: $1 \cdot 4 - 2 \cdot 2 = 0$: it squashes the plane onto a line.
