---
title: Linear independence, basis and dimension
word: basis
week: 7
topic: Basis and dimension
tier: full
minutes: 5
---
## Core idea

A **basis** is a smallest set of building blocks for a space: every vector can be built from it, in exactly one way. The number of vectors in a basis is the **dimension** of the space. To get there you need **linear independence**: no vector in the set is a combination of the others, so none is wasted.

## Linear independence

Vectors $\mathbf{v}_1, \dots, \mathbf{v}_k$ are **linearly independent** if the only way to get

$$c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k = \mathbf{0}$$

is with all $c_i = 0$. Otherwise they are **dependent**: one of them can be written using the others.

- Two vectors are dependent exactly when one is a multiple of the other. In $\mathbb{R}^2$, test it with $ad - bc$: zero means dependent.
- More than $n$ vectors in $\mathbb{R}^n$ are **always** dependent.
- A set containing $\mathbf{0}$ is always dependent.

## Basis and dimension

A **basis** of a space $V$ is a set of vectors that is linearly independent **and** spans $V$. The **standard basis** of $\mathbb{R}^n$ is $\mathbf{e}_1 = (1, 0, \dots), \mathbf{e}_2 = (0, 1, \dots)$, and so on. Every basis of a space has the same number of vectors: the **dimension**.

- $\dim \mathbb{R}^n = n$.
- Polynomials of degree at most $n$: dimension $n + 1$ (basis $1, x, \dots, x^n$).
- $m \times n$ matrices: dimension $mn$.
- A plane through the origin: 2; a line: 1; $\{\mathbf{0}\}$: 0.

In $\mathbb{R}^n$, $k$ independent equations cut the dimension down: the solutions of $k$ independent homogeneous equations in $n$ unknowns form a subspace of dimension $n - k$.

## Coordinates

Given a basis $\mathbf{b}_1, \mathbf{b}_2$, every vector is $\mathbf{x} = c_1\mathbf{b}_1 + c_2\mathbf{b}_2$ for exactly one pair $(c_1, c_2)$: the **coordinates** of $\mathbf{x}$ in that basis. Changing the basis changes the coordinates, not the vector. JPEG images store coordinates in a basis of wave patterns instead of pixels.

## Worked example

With $\mathbf{b}_1 = (1, 0)$ and $\mathbf{b}_2 = (1, 1)$, the vector $(5, 2)$ needs $c_2 = 2$ (from the second entry) and $c_1 + c_2 = 5$, so $c_1 = 3$. Its coordinates are $(3, 2)$.

## Recap

- Independent: only the trivial combination gives $\mathbf{0}$.
- Basis = independent + spanning; dimension = number of basis vectors.
- $\dim\mathbb{R}^n = n$; polynomials of degree ≤ $n$: $n + 1$; $m \times n$ matrices: $mn$.
- Coordinates are the unique weights in a basis.

## Check yourself

### Are $(1, 2)$ and $(2, 4)$ linearly independent?
- [ ] Yes
- [x] No
- [ ] Only in $\mathbb{R}^3$
Why: $(2, 4) = 2(1, 2)$.

### What is the dimension of a plane through the origin in $\mathbb{R}^3$?
- [ ] 1
- [x] 2
- [ ] 3
Why: Two independent vectors span it.

### What two properties make a set of vectors a basis?
- [x] Linearly independent and spanning the space
- [ ] Unit length and perpendicular
- [ ] Nonzero and different
Why: Spanning gives every vector; independence makes the way to build it unique.

## Final test

### Are $([[a]], [[b]])$ and $([[pick(t, k*a, c)]], [[pick(t, k*b, d)]])$ linearly independent?
Given: t = 0..1; a = 1..6; b = -6..6 not 0; k = -3..3 not 0; c = -6..6; d = -6..6
Require: a*d - b*c != 0
- [x] [[pick(t, "No", "Yes")]]: $ad - bc = [[pick(t, 0, a*d - b*c)]]$
- [ ] [[pick(t, "Yes", "No")]]: $ad - bc = [[pick(t, 0, a*d - b*c)]]$
- [ ] Yes: any two different vectors are independent
- [ ] No: two vectors in $\mathbb{R}^2$ are always dependent
Why: Two vectors in $\mathbb{R}^2$ are independent exactly when $ad - bc \neq 0$; here it is [[pick(t, 0, a*d - b*c)]].

### What is the dimension of [[pick(t, "$\mathbb{R}^{" + n + "}$", "the polynomials of degree at most " + n, "the " + n + " × " + m + " matrices", "a line through the origin in $\mathbb{R}^{" + n + "}$")]]?
Given: t = 0..3; n = 2..6; m = 2..5
Require: n != m and n*m != n + 1
- [x] $[[pick(t, n, n + 1, n*m, 1)]]$
- [ ] $[[pick(t, n + 1, n, n + m, n)]]$
- [ ] $[[pick(t, 2*n, 2*n, n*m + 1, 2)]]$
- [ ] $0$
Why: [[pick(t, "The standard basis has " + n + " vectors", "The basis $1, x, \dots, x^{" + n + "}$ has " + (n + 1) + " polynomials", "One basis matrix per entry: " + n + " × " + m, "One nonzero vector spans it")]].

### $\mathbf{b}_1 = (1, 0)$ and $\mathbf{b}_2 = (1, 1)$ form a basis. What are the coordinates of $([[p]], [[q]])$ in this basis?
Given: p = -8..8; q = -8..8 not 0
Require: p != q and p != 0 and p != 2*q
- [x] $([[p - q]], [[q]])$
- [ ] $([[p]], [[q]])$
- [ ] $([[q]], [[p - q]])$
- [ ] $([[p + q]], [[q]])$
Why: $c_1(1, 0) + c_2(1, 1) = (c_1 + c_2, c_2)$, so $c_2 = [[q]]$ and $c_1 = [[p]] - [[q]] = [[p - q]]$.

### You have $[[k]]$ vectors in $\mathbb{R}^{[[n]]}$. What can you say for sure?
Given: n = 2..5; k = 3..8
Require: k > n
- [x] They are linearly dependent
- [ ] They are linearly independent
- [ ] They form a basis of $\mathbb{R}^{[[n]]}$
- [ ] They span exactly a $[[k]]$-dimensional space
Why: At most [[n]] vectors in $\mathbb{R}^{[[n]]}$ can be independent, and [[k]] > [[n]].

### $[[k]]$ independent homogeneous equations in $[[n]]$ unknowns. What is the dimension of the solution space?
Given: n = 3..7; k = 1..4
Require: k < n and k != n - k
- [x] $[[n - k]]$
- [ ] $[[k]]$
- [ ] $[[n]]$
- [ ] $[[n + k]]$
Why: Each independent equation removes one dimension: $[[n]] - [[k]] = [[n - k]]$.

### When are vectors linearly dependent?
- [ ] When they are all different
- [x] When some nontrivial combination of them equals $\mathbf{0}$
- [ ] When they have the same length
- [ ] When they are perpendicular
Why: Then one of them can be written using the others.

### Is a set containing the zero vector independent?
- [ ] Yes, always
- [x] No, never
- [ ] Only if it has one other vector
- [ ] Only in $\mathbb{R}^2$
Why: $1 \cdot \mathbf{0} = \mathbf{0}$ is a nontrivial combination giving zero.

### Why are coordinates in a basis unique?
- [x] Because the basis vectors are independent
- [ ] Because the basis vectors are unit vectors
- [ ] Because the space is finite
- [ ] They are not unique
Why: Two different combinations giving the same vector would give a nontrivial combination equal to $\mathbf{0}$.

### What is the standard basis of $\mathbb{R}^3$?
- [ ] $(1, 1, 1)$
- [x] $(1, 0, 0), (0, 1, 0), (0, 0, 1)$
- [ ] $(1, 2, 3), (4, 5, 6), (7, 8, 9)$
- [ ] Any three vectors
Why: Each vector has a single 1 in a different position.

### Do all bases of a space have the same number of vectors?
- [x] Yes; that number is the dimension
- [ ] No, it depends on the basis
- [ ] Only for $\mathbb{R}^2$
- [ ] Only for orthogonal bases
Why: That is why dimension is well defined.

### Three vectors in $\mathbb{R}^3$ are independent. Do they form a basis?
- [x] Yes
- [ ] No, they need to be perpendicular
- [ ] No, a basis of $\mathbb{R}^3$ needs 4 vectors
- [ ] Only if they are unit vectors
Why: $n$ independent vectors in an $n$-dimensional space automatically span it.

### What does changing the basis change?
- [ ] The vector itself
- [x] The coordinates used to describe the vector
- [ ] The dimension
- [ ] Nothing at all
Why: The same arrow gets different weights in a different set of building blocks.

### Can 2 vectors span $\mathbb{R}^3$?
- [ ] Yes, if they are long
- [x] No: they span at most a plane
- [ ] Yes, if they are independent
- [ ] Only if they are perpendicular
Why: Spanning $\mathbb{R}^3$ needs at least 3 vectors.

### Why do image formats like JPEG change the basis?
- [ ] To make images bigger
- [x] In a basis of wave patterns, most coordinates are tiny and can be dropped
- [ ] Because pixels are not vectors
- [ ] To add colour
Why: The same image is described with fewer important numbers.

### What is the dimension of $\{\mathbf{0}\}$?
- [x] 0
- [ ] 1
- [ ] It has no dimension
- [ ] Infinite
Why: Its basis is the empty set: no vectors are needed to build $\mathbf{0}$.
