---
title: Eigenvalues and eigenvectors
word: eigenvalue
week: 12
topic: Eigenvalues and eigenvectors
tier: hard
minutes: 6
---
## Core idea

Most vectors change direction when a matrix acts on them. A few special ones don't: the matrix only stretches them. These are the **eigenvectors**, and the stretch factors are the **eigenvalues**:

$$A\mathbf{v} = \lambda\mathbf{v}, \qquad \mathbf{v} \neq \mathbf{0}$$

Eigenvalues tell you how a system behaves in the long run: whether a population grows or dies out, how a bridge vibrates, which web page is most important, which directions in data matter most.

## Finding eigenvalues

$A\mathbf{v} = \lambda\mathbf{v}$ means $(A - \lambda I)\mathbf{v} = \mathbf{0}$ with $\mathbf{v} \neq \mathbf{0}$, so $A - \lambda I$ must be singular:

$$\det(A - \lambda I) = 0$$

This is the **characteristic equation**. For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$:

$$\lambda^2 - (a + d)\lambda + (ad - bc) = 0$$

The sum $a + d$ is the **trace** and $ad - bc$ the determinant, so the two eigenvalues add up to the trace and multiply to the determinant. For a **triangular** matrix the eigenvalues are simply the diagonal entries.

## Finding eigenvectors

For each eigenvalue, solve $(A - \lambda I)\mathbf{v} = \mathbf{0}$. The solutions (plus $\mathbf{0}$) form the **eigenspace** of $\lambda$, a subspace; any nonzero multiple of an eigenvector is again one. For $\begin{bmatrix} a & b \\ 0 & d \end{bmatrix}$ and $\lambda = d$, the first row gives $(a - d)x + by = 0$, so $(b, d - a)$ is an eigenvector. For $\lambda = a$, it is $(1, 0)$.

A quick check: if every row of $A$ adds up to the same number $s$, then $A(1, 1, \dots, 1) = s(1, 1, \dots, 1)$, so $s$ is an eigenvalue with eigenvector $(1, \dots, 1)$.

## Eigenvalues of related matrices

If $A\mathbf{v} = \lambda\mathbf{v}$, then with the same eigenvector:

- $A^2\mathbf{v} = \lambda^2\mathbf{v}$, and in general $A^k\mathbf{v} = \lambda^k\mathbf{v}$.
- $A^{-1}\mathbf{v} = \tfrac{1}{\lambda}\mathbf{v}$ (if $A$ is invertible, no eigenvalue is 0).
- $(A + kI)\mathbf{v} = (\lambda + k)\mathbf{v}$.

## Geometric meaning

An eigenvector marks a direction the matrix keeps. $\lambda > 1$ stretches along it, $0 < \lambda < 1$ shrinks, $\lambda < 0$ flips. A 90° rotation keeps no real direction, so its eigenvalues are not real numbers. A matrix has eigenvalue 0 exactly when it is singular.

## Worked example

$A = \begin{bmatrix} 4 & 1 \\ 2 & 3 \end{bmatrix}$: trace 7, determinant 10, so $\lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0$. Both rows add to 5, so $(1, 1)$ is the eigenvector for 5. For $\lambda = 2$: $(4 - 2)x + y = 0$, giving $(1, -2)$.

## Recap

- $A\mathbf{v} = \lambda\mathbf{v}$; eigenvalues solve $\det(A - \lambda I) = 0$.
- 2 × 2: $\lambda^2 - (\text{trace})\lambda + \det = 0$; eigenvalues sum to the trace, multiply to the determinant.
- Triangular: eigenvalues on the diagonal.
- $A^k$: $\lambda^k$; $A^{-1}$: $1/\lambda$; $A + kI$: $\lambda + k$.

## Check yourself

### What are the eigenvalues of $\begin{bmatrix} 3 & 7 \\ 0 & -2 \end{bmatrix}$?
- [x] $3$ and $-2$
- [ ] $3$ and $7$
- [ ] $1$ and $-6$
Why: It is triangular, so the eigenvalues are the diagonal entries.

### A matrix has eigenvalue 0. What follows?
- [ ] It is the identity
- [x] It is singular (not invertible)
- [ ] All its entries are 0
Why: $A\mathbf{v} = \mathbf{0}$ for a nonzero $\mathbf{v}$, so $A$ can't be inverted.

### $\mathbf{v}$ is an eigenvector of $A$. Is $5\mathbf{v}$ one too?
- [x] Yes, with the same eigenvalue
- [ ] No
- [ ] Yes, with eigenvalue multiplied by 5
Why: $A(5\mathbf{v}) = 5A\mathbf{v} = \lambda(5\mathbf{v})$.

## Final test

### What are the eigenvalues of $\begin{bmatrix} [[a]] & [[b]] \\ 0 & [[d]] \end{bmatrix}$?
Given: a = -6..6 not 0; b = -6..6 not 0; d = -6..6 not 0
Require: a != d and b != a and b != d and a + d != 0
- [x] $[[a]]$ and $[[d]]$
- [ ] $[[a]]$ and $[[b]]$
- [ ] $[[a + d]]$ and $[[a*d]]$
- [ ] $[[b]]$ and $[[d]]$
Why: For a triangular matrix, $\det(A - \lambda I) = ([[a]] - \lambda)([[d]] - \lambda)$, so the eigenvalues are the diagonal entries.

### What is the characteristic equation of $\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$?
Given: a = -5..6; b = -5..5 not 0; c = -5..5 not 0; d = -5..6
Require: a + d != 0 and a*d - b*c != 0 and a*d + b*c != a*d - b*c and a*d - b*c != a + d
- [x] $\lambda^2 [[+(-(a + d))]]\lambda [[+(a*d - b*c)]] = 0$
- [ ] $\lambda^2 [[+(a + d)]]\lambda [[+(a*d - b*c)]] = 0$
- [ ] $\lambda^2 [[+(-(a + d))]]\lambda [[+(a*d + b*c)]] = 0$
- [ ] $\lambda^2 [[+(-(a*d - b*c))]]\lambda [[+(a + d)]] = 0$
Why: $\lambda^2 - (\text{trace})\lambda + \det = 0$ with trace $[[a + d]]$ and $\det = [[a*d]] - ([[b*c]]) = [[a*d - b*c]]$.

### A $2 \times 2$ matrix has trace $[[l1 + l2]]$ and determinant $[[l1*l2]]$. What are its eigenvalues?
Given: l1 = -6..7; l2 = -6..7
Require: l1 != l2 and l1 != -l2 and l1 != 0 and l2 != 0 and l1*l2 != l1 + l2
- [x] $[[l1]]$ and $[[l2]]$
- [ ] $[[-l1]]$ and $[[-l2]]$
- [ ] $[[l1 + l2]]$ and $[[l1*l2]]$
- [ ] $[[l1 + 1]]$ and $[[l2 - 1]]$
Why: The eigenvalues add to the trace and multiply to the determinant: $[[l1]] + ([[l2]]) = [[l1 + l2]]$ and $[[l1]] \cdot ([[l2]]) = [[l1*l2]]$.

### Every row of $\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[a + b - c]] \end{bmatrix}$ adds to the same number. Which eigenvalue does $(1, 1)$ belong to?
Given: a = -5..6; b = -5..6; c = -5..6
Require: c != a and a + b != 0 and a + b != a + (a + b - c) and a + b != a*(a + b - c) - b*c and a + b != 1
- [x] $[[a + b]]$
- [ ] $[[a + (a + b - c)]]$
- [ ] $[[a*(a + b - c) - b*c]]$
- [ ] $1$
Why: $A\begin{bmatrix}1\\1\end{bmatrix} = \begin{bmatrix} [[a + b]] \\ [[a + b]] \end{bmatrix} = [[a + b]]\begin{bmatrix}1\\1\end{bmatrix}$.

### $A$ is invertible and has eigenvalue $[[l]]$. What is the matching eigenvalue of [[pick(t, "$A^2$", "$A^{-1}$", "$A + " + k + "I$", "$A^3$")]]?
Given: t = 0..3; l = -5..5 not 0; k = 2..5
Require: abs(l) >= 2
- [x] $[[pick(t, l^2, frac(1, l), l + k, l^3)]]$
- [ ] $[[pick(t, 2*l, -l, k*l, 3*l)]]$
- [ ] $[[l]]$
- [ ] $[[pick(t, frac(1, l^2), l^2, l - k, l^2)]]$
Why: With the same eigenvector, [[pick(t, "applying A twice multiplies by λ twice", "the inverse undoes the stretch", "adding kI adds k to every eigenvalue", "applying A three times multiplies by λ three times")]]: [[pick(t, "$" + l + "^2 = " + l^2 + "$", "$1/(" + l + ")$", "$" + l + " + " + k + " = " + (l + k) + "$", "$(" + l + ")^3 = " + l^3 + "$")]].

### Which vector is an eigenvector of $\begin{bmatrix} [[a]] & [[b]] \\ 0 & [[d]] \end{bmatrix}$ for $\lambda = [[d]]$?
Given: a = -5..5; b = -5..5 not 0; d = -5..5
Require: a != d and abs(b) != abs(d - a)
- [x] $([[b]], [[d - a]])$
- [ ] $([[d - a]], [[b]])$
- [ ] $(1, 0)$
- [ ] $([[b]], [[a - d]])$
Why: $(A - [[d]]I)\mathbf{v} = \mathbf{0}$: the first row is $[[a - d]]x [[+b]]y = 0$, solved by $x = [[b]]$, $y = [[d - a]]$. $(1, 0)$ is the eigenvector for $\lambda = [[a]]$.

### What does $A\mathbf{v} = \lambda\mathbf{v}$ say about $\mathbf{v}$?
- [x] $A$ only stretches (or flips) $\mathbf{v}$, without turning it
- [ ] $\mathbf{v}$ is the zero vector
- [ ] $A$ rotates $\mathbf{v}$ by $\lambda$ degrees
- [ ] $\mathbf{v}$ is perpendicular to $A\mathbf{v}$
Why: $A\mathbf{v}$ points along $\mathbf{v}$, scaled by $\lambda$.

### Why is the zero vector not counted as an eigenvector?
- [ ] It is, always
- [x] $A\mathbf{0} = \lambda\mathbf{0}$ holds for every $\lambda$, so it says nothing
- [ ] Because $\mathbf{0}$ is not a vector
- [ ] Because $\lambda$ would be 0
Why: Eigenvectors must be nonzero to pin down an eigenvalue.

### What equation do the eigenvalues solve?
- [ ] $A\lambda = 0$
- [x] $\det(A - \lambda I) = 0$
- [ ] $A - \lambda = 0$
- [ ] $\det A = \lambda$
Why: $(A - \lambda I)\mathbf{v} = \mathbf{0}$ has a nonzero solution only when $A - \lambda I$ is singular.

### What do the two eigenvalues of a $2 \times 2$ matrix add up to?
- [x] The trace $a + d$
- [ ] The determinant
- [ ] 0
- [ ] The largest entry
Why: Compare $\lambda^2 - (a + d)\lambda + \det$ with $(\lambda - \lambda_1)(\lambda - \lambda_2)$.

### What is an eigenspace?
- [ ] The set of all eigenvalues
- [x] All eigenvectors for one eigenvalue, together with $\mathbf{0}$
- [ ] The column space
- [ ] The space spanned by the rows
Why: It is the null space of $A - \lambda I$, a subspace.

### Why does a 90° rotation in the plane have no real eigenvalues?
- [ ] Its determinant is 0
- [x] It turns every nonzero vector, so no direction is kept
- [ ] It has too many eigenvectors
- [ ] Rotations are not linear
Why: Its characteristic equation $\lambda^2 + 1 = 0$ has no real solution.

### What does a negative eigenvalue do along its eigenvector?
- [ ] Nothing
- [x] Flips the direction (and scales by $|\lambda|$)
- [ ] Rotates by 90°
- [ ] Sets it to zero
Why: $A\mathbf{v} = \lambda\mathbf{v}$ with $\lambda < 0$ points the opposite way.

### An eigenvalue has $|\lambda| < 1$. What happens to $A^k\mathbf{v}$ for its eigenvector as $k$ grows?
- [x] It shrinks toward $\mathbf{0}$
- [ ] It grows without bound
- [ ] It stays the same
- [ ] It rotates
Why: $A^k\mathbf{v} = \lambda^k\mathbf{v}$, and $\lambda^k \to 0$.
