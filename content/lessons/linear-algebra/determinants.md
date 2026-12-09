---
title: Determinants
word: determinant
week: 5
topic: Determinants
tier: full
minutes: 5
---
## Core idea

The **determinant** of a square matrix is one number that tells you how the matrix scales area (in 2D) or volume (in 3D). If $\det A = 3$, every shape's area is tripled; if $\det A = 0$, space is squashed flat and $A$ has no inverse. A negative determinant means orientation is flipped, like a mirror image.

## Computing determinants

For 2 × 2: $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$.

For larger matrices, use **cofactor expansion** along a row: each entry times the determinant of what is left when its row and column are deleted, with signs $+ - +$ alternating:

$$\det\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)$$

Expand along a row or column with many zeros to save work. For a **triangular** matrix, the determinant is simply the product of the diagonal entries.

## Properties

- Swapping two rows changes the sign; adding a multiple of one row to another changes nothing.
- $\det(AB) = \det A \cdot \det B$ and $\det(A^T) = \det A$.
- For an $n \times n$ matrix, $\det(kA) = k^n \det A$, because each of the $n$ rows is scaled by $k$.
- $A$ is invertible exactly when $\det A \neq 0$.

## Area and Cramer's rule

The parallelogram spanned by $(a, c)$ and $(b, d)$ has area $|ad - bc|$; a triangle with those sides has half that.

**Cramer's rule** solves $A\mathbf{x} = \mathbf{b}$ with determinants: $x_i = \dfrac{\det A_i}{\det A}$, where $A_i$ is $A$ with column $i$ replaced by $\mathbf{b}$. It is neat for 2 × 2 systems but far too slow for big ones.

## Worked example

$\det\begin{bmatrix} 2 & 0 & 0 \\ 1 & 3 & 4 \\ 5 & 1 & 2 \end{bmatrix}$: expanding along the first row, only the 2 survives: $2(3 \cdot 2 - 4 \cdot 1) = 4$.

## Recap

- 2 × 2: $ad - bc$. Larger: cofactor expansion; triangular: product of the diagonal.
- $\det(AB) = \det A\det B$; $\det(kA) = k^n\det A$; a row swap flips the sign.
- $|\det|$ = area or volume scale factor; $\det = 0$ ⇔ not invertible.
- Cramer: $x_i = \det A_i / \det A$.

## Check yourself

### A matrix has determinant 0. What follows?
- [x] It has no inverse
- [ ] It is the identity
- [ ] Every entry is 0
Why: It squashes space, which can't be undone.

### What happens to the determinant when two rows are swapped?
- [ ] It doubles
- [x] It changes sign
- [ ] Nothing
Why: A swap flips orientation.

### $\det A = 2$ and $\det B = 5$. What is $\det(AB)$?
- [ ] 7
- [x] 10
- [ ] 2.5
Why: Determinants multiply: the scalings happen one after the other.

## Final test

### What is $\det\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$?
Given: a = -9..9 not 0; b = -9..9 not 0; c = -9..9 not 0; d = -9..9 not 0
Require: b*c != 0 and a*d - b*c != a*d + b*c
- [x] $[[a*d - b*c]]$
- [ ] $[[a*d + b*c]]$
- [ ] $[[a*c - b*d]]$
- [ ] $[[b*c - a*d]]$
Why: $ad - bc = [[a]] \cdot [[d]] - ([[b]]) \cdot ([[c]]) = [[a*d]] - ([[b*c]]) = [[a*d - b*c]]$.

### What is $\det\begin{bmatrix} [[a]] & [[p]] & [[q]] \\ 0 & [[b]] & [[r]] \\ 0 & 0 & [[c]] \end{bmatrix}$?
Given: a = -5..5 not 0; b = -5..5 not 0; c = -5..5 not 0; p = -9..9; q = -9..9; r = -9..9
Require: a*b*c != a + b + c
- [x] $[[a*b*c]]$
- [ ] $[[a + b + c]]$
- [ ] $[[a*b*c + p*q*r]]$
- [ ] $[[-a*b*c]]$
Why: The matrix is triangular, so the determinant is the product of the diagonal: $[[a]] \cdot [[b]] \cdot [[c]] = [[a*b*c]]$.

### What is $\det\begin{bmatrix} [[a]] & 0 & 0 \\ [[d]] & [[e1]] & [[f]] \\ [[g]] & [[h]] & [[i]] \end{bmatrix}$?
Given: a = 2..5; d = -5..5; e1 = -5..5 not 0; f = -5..5 not 0; g = -5..5; h = -5..5 not 0; i = -5..5 not 0
Require: e1*i - f*h != 0
- [x] $[[a*(e1*i - f*h)]]$
- [ ] $[[a*(e1*i + f*h)]]$
- [ ] $[[a*e1*i]]$
- [ ] $[[e1*i - f*h]]$
Why: Expand along the first row; only [[a]] has a nonzero entry: $[[a]]\big(([[e1]])([[i]]) - ([[f]])([[h]])\big) = [[a]] \cdot [[e1*i - f*h]] = [[a*(e1*i - f*h)]]$.

### $A$ is $[[n]] \times [[n]]$ with $\det A = [[d]]$. What is $\det([[k]]A)$?
Given: n = 2..4; k = 2..3; d = -5..5 not 0
Require: n*k != 4
- [x] $[[k^n*d]]$
- [ ] $[[k*d]]$
- [ ] $[[n*k*d]]$
- [ ] $[[d + k]]$
Why: Each of the [[n]] rows is scaled by [[k]]: $[[k]]^{[[n]]} \cdot [[d]] = [[k^n*d]]$.

### What is the area of the parallelogram spanned by $([[a]], [[c]])$ and $([[b]], [[d]])$?
Given: a = -6..6; b = -6..6; c = -6..6; d = -6..6
Require: a*d - b*c != 0 and abs(a*d - b*c) != abs(a*d + b*c)
- [x] $[[abs(a*d - b*c)]]$
- [ ] $[[abs(a*d + b*c)]]$
- [ ] $[[abs(a*d - b*c)/2]]$
- [ ] $[[abs((a + b)*(c + d))]]$
Why: Area $= |ad - bc| = |[[a*d]] - ([[b*c]])| = [[abs(a*d - b*c)]]$. Half of it would be the triangle.

### For $[[a]]x [[+b]]y = [[p]]$, $[[c]]x [[+d]]y = [[q]]$, Cramer's rule gives $x = \dfrac{\det A_1}{\det A}$. What is $\det A_1$?
Given: a = 1..6; b = -6..6 not 0; c = -6..6 not 0; d = 1..6; p = -9..9 not 0; q = -9..9 not 0
Require: a*d - b*c != 0 and p*d - b*q != a*q - c*p and p*d - b*q != p*d + b*q
- [x] $[[p*d - b*q]]$
- [ ] $[[a*q - c*p]]$
- [ ] $[[p*d + b*q]]$
- [ ] $[[a*d - b*c]]$
Why: Replace column 1 by the right-hand side: $\det\begin{bmatrix} [[p]] & [[b]] \\ [[q]] & [[d]] \end{bmatrix} = [[p*d]] - ([[b*q]]) = [[p*d - b*q]]$.

### What does $|\det A|$ measure for a 2 × 2 matrix?
- [ ] The length of the first column
- [x] How much $A$ scales areas
- [ ] The number of pivots
- [ ] The largest entry
Why: The unit square becomes a parallelogram of area $|\det A|$.

### What does a negative determinant mean geometrically?
- [x] Orientation is flipped, like a mirror image
- [ ] The area is negative
- [ ] The matrix has no inverse
- [ ] The matrix is singular
Why: The size of the scaling is $|\det A|$; the sign tells whether the orientation is kept.

### How do you find the determinant of a triangular matrix?
- [ ] Add the diagonal entries
- [x] Multiply the diagonal entries
- [ ] It is always 1
- [ ] Multiply all entries
Why: Cofactor expansion down the first column leaves only diagonal products.

### What is $\det(A^T)$?
- [ ] $-\det A$
- [x] $\det A$
- [ ] $1/\det A$
- [ ] $0$
Why: Transposing does not change the determinant.

### What happens to the determinant when you add 3 times row 1 to row 2?
- [ ] It triples
- [x] Nothing
- [ ] It changes sign
- [ ] It becomes 0
Why: Row replacement leaves the determinant unchanged, which is why elimination is a fast way to compute it.

### What is $\det(A^{-1})$ when $\det A = 4$?
- [ ] 4
- [x] $\tfrac14$
- [ ] $-4$
- [ ] 16
Why: $\det A \cdot \det A^{-1} = \det I = 1$.

### Why is Cramer's rule not used for large systems?
- [ ] It gives wrong answers
- [x] Computing many large determinants is far slower than elimination
- [ ] It only works for 3 × 3
- [ ] It needs the inverse first
Why: Cofactor expansion grows extremely quickly with the matrix size.

### When should you expand a determinant along a particular row or column?
- [x] When it has many zeros, to save work
- [ ] Always along the first row only
- [ ] When it has the largest numbers
- [ ] Never; any choice gives a different answer
Why: Every row or column gives the same determinant, and zeros remove terms.
