---
title: Orthogonality, projections and Gram–Schmidt
word: orthogonal projection
week: 10
topic: Orthogonality
tier: full
minutes: 5
---
## Core idea

Perpendicular (**orthogonal**) directions are the easiest to work with: moving along one does not change your position along the other. Splitting a vector into a part along a direction and a part perpendicular to it is called **projection**. It is the key to least squares, to compression and to keeping computer calculations accurate.

## Orthogonal sets

Vectors are **orthogonal** when their dot product is 0. A set in which every pair is orthogonal (and no vector is $\mathbf{0}$) is automatically linearly independent. If all the vectors also have length 1, the set is **orthonormal**.

In an orthogonal basis $\mathbf{u}_1, \mathbf{u}_2, \dots$, coordinates need no linear system at all:

$$\mathbf{x} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + \dots \quad\text{with}\quad c_i = \frac{\mathbf{x}\cdot\mathbf{u}_i}{\mathbf{u}_i\cdot\mathbf{u}_i}$$

## Projection onto a line

The **projection** of $\mathbf{v}$ onto the line through $\mathbf{u}$ is the closest point to $\mathbf{v}$ on that line:

$$\text{proj}_{\mathbf{u}}\mathbf{v} = \frac{\mathbf{v}\cdot\mathbf{u}}{\mathbf{u}\cdot\mathbf{u}}\,\mathbf{u}$$

What is left, $\mathbf{v} - \text{proj}_{\mathbf{u}}\mathbf{v}$, is orthogonal to $\mathbf{u}$. So every vector splits into a part along $\mathbf{u}$ plus a part perpendicular to it. In $\mathbb{R}^2$, the vector $(-b, a)$ is always perpendicular to $(a, b)$.

## Gram–Schmidt

The **Gram–Schmidt process** turns any basis into an orthogonal one, one vector at a time: keep the first vector; from each next vector, subtract its projections onto the vectors already chosen.

$$\mathbf{u}_1 = \mathbf{v}_1, \qquad \mathbf{u}_2 = \mathbf{v}_2 - \frac{\mathbf{v}_2\cdot\mathbf{u}_1}{\mathbf{u}_1\cdot\mathbf{u}_1}\,\mathbf{u}_1$$

Dividing each result by its length gives an orthonormal basis. Recording these steps as a matrix factorisation gives $A = QR$, used in next week's least squares.

## Worked example

Project $\mathbf{v} = (3, 1)$ onto $\mathbf{u} = (1, 1)$: $\dfrac{3 + 1}{1 + 1}(1, 1) = (2, 2)$. The rest, $(3, 1) - (2, 2) = (1, -1)$, has dot product $1 - 1 = 0$ with $\mathbf{u}$. Gram–Schmidt on $(1, 1), (3, 1)$ gives exactly $\mathbf{u}_1 = (1, 1)$, $\mathbf{u}_2 = (1, -1)$.

## Recap

- Orthogonal: dot product 0; orthogonal nonzero vectors are independent.
- Coordinates in an orthogonal basis: $c_i = \mathbf{x}\cdot\mathbf{u}_i / \mathbf{u}_i\cdot\mathbf{u}_i$.
- $\text{proj}_{\mathbf{u}}\mathbf{v} = \dfrac{\mathbf{v}\cdot\mathbf{u}}{\mathbf{u}\cdot\mathbf{u}}\mathbf{u}$; the remainder is perpendicular to $\mathbf{u}$.
- Gram–Schmidt: subtract projections onto earlier vectors.

## Check yourself

### What is an orthonormal set?
- [ ] Vectors with equal entries
- [x] Mutually orthogonal vectors, each of length 1
- [ ] Any basis
Why: Orthogonal and normalised.

### $\mathbf{v} - \text{proj}_{\mathbf{u}}\mathbf{v}$ is...
- [ ] parallel to $\mathbf{u}$
- [x] orthogonal to $\mathbf{u}$
- [ ] equal to $\mathbf{v}$
Why: The projection removes all of $\mathbf{v}$ that points along $\mathbf{u}$.

### What does Gram–Schmidt produce from a basis?
- [ ] The same basis
- [x] An orthogonal basis of the same space
- [ ] A smaller space
Why: It subtracts projections so the new vectors are perpendicular.

## Final test

### Project $\mathbf{v} = ([[p]], [[q]])$ onto $\mathbf{u} = ([[a]], [[b]])$.
Given: a = -4..4; b = -4..4; p = -6..6; q = -6..6
Require: a*a + b*b > 0 and a*p + b*q != 0 and a*a + b*b != p*p + q*q and abs(a) != abs(b)
- [x] $[[cofrac(a*p + b*q, a*a + b*b)]]\begin{bmatrix} [[a]] \\ [[b]] \end{bmatrix}$
- [ ] $[[cofrac(a*p + b*q, p*p + q*q)]]\begin{bmatrix} [[a]] \\ [[b]] \end{bmatrix}$
- [ ] $[[cofrac(a*a + b*b, a*p + b*q)]]\begin{bmatrix} [[a]] \\ [[b]] \end{bmatrix}$
- [ ] $[[cofrac(a*p + b*q, a*a + b*b)]]\begin{bmatrix} [[p]] \\ [[q]] \end{bmatrix}$
Why: $\mathbf{v}\cdot\mathbf{u} = [[a*p + b*q]]$ and $\mathbf{u}\cdot\mathbf{u} = [[a*a + b*b]]$, so the projection is $[[frac(a*p + b*q, a*a + b*b)]]$ times $\mathbf{u}$.

### Are $([[a]], [[b]], [[c]])$ and $([[x]], [[y]], [[z]])$ orthogonal?
Given: t = 0..1; a = -4..4 not 0; b = -4..4 not 0; c = -4..4 not 0; s = -2..2 not 0; r = -2..2 not 0; x = s*b; y = r*c - s*a; z = -r*b + t
Require: y != 0
- [x] [[pick(t, "Yes", "No")]]: the dot product is $[[a*x + b*y + c*z]]$
- [ ] [[pick(t, "No", "Yes")]]: the dot product is $[[a*x + b*y + c*z]]$
- [ ] Yes: vectors in $\mathbb{R}^3$ are always orthogonal
- [ ] No: they would need to have the same length
Why: $[[a]]([[x]]) [[+b]]([[y]]) [[+c]]([[z]]) = [[a*x + b*y + c*z]]$. Orthogonal means the dot product is 0.

### Gram–Schmidt on $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = ([[p]], [[q]])$. What is $\mathbf{u}_2$?
Given: h = -4..4; d = -4..4 not 0; p = h + d; q = h - d
Require: h != 0 and abs(h) != abs(d)
- [x] $([[d]], [[-d]])$
- [ ] $([[2*d]], [[-2*d]])$
- [ ] $([[h]], [[h]])$
- [ ] $([[p]], [[q]])$
Why: $\dfrac{\mathbf{v}_2\cdot\mathbf{v}_1}{\mathbf{v}_1\cdot\mathbf{v}_1} = \dfrac{[[p + q]]}{2} = [[h]]$, so subtract $[[h]](1, 1)$: $([[p]] - ([[h]]), [[q]] - ([[h]])) = ([[d]], [[-d]])$.

### $\mathbf{u}_1 = ([[a]], [[b]])$ and $\mathbf{u}_2 = ([[-b]], [[a]])$ form an orthogonal basis. What is the coefficient $c_1$ of $\mathbf{x} = ([[p]], [[q]])$?
Given: a = 1..4; b = -4..4 not 0; p = -6..6; q = -6..6
Require: a*p + b*q != 0 and a*q - b*p != a*p + b*q and abs(a) != abs(b)
- [x] $c_1 = [[frac(a*p + b*q, a*a + b*b)]]$
- [ ] $c_1 = [[frac(a*q - b*p, a*a + b*b)]]$
- [ ] $c_1 = [[a*p + b*q]]$
- [ ] $c_1 = [[frac(a*a + b*b, a*p + b*q)]]$
Why: $c_1 = \dfrac{\mathbf{x}\cdot\mathbf{u}_1}{\mathbf{u}_1\cdot\mathbf{u}_1} = \dfrac{[[a*p + b*q]]}{[[a*a + b*b]]}$. The second option is $c_2$.

### Which vector is orthogonal to $([[a]], [[b]])$?
Given: a = -6..6 not 0; b = -6..6 not 0
Require: abs(a) != abs(b)
- [x] $([[-b]], [[a]])$
- [ ] $([[b]], [[a]])$
- [ ] $([[-a]], [[b]])$
- [ ] $([[a]], [[-b]])$
Why: $[[a]]([[-b]]) [[+b]]([[a]]) = 0$.

### Why is an orthogonal set of nonzero vectors linearly independent?
- [x] Dotting a zero combination with each vector forces each coefficient to be 0
- [ ] Because the vectors have length 1
- [ ] Because there are only two of them
- [ ] It isn't always
Why: All the cross terms vanish, leaving $c_i\,\mathbf{u}_i\cdot\mathbf{u}_i = 0$.

### What makes an orthogonal basis convenient?
- [ ] It has fewer vectors
- [x] Coordinates come from dot products, with no system to solve
- [ ] All its vectors are equal
- [ ] It has no zero vector
Why: $c_i = \mathbf{x}\cdot\mathbf{u}_i / \mathbf{u}_i\cdot\mathbf{u}_i$.

### What is $\text{proj}_{\mathbf{u}}\mathbf{v}$ geometrically?
- [ ] The longest vector on the line
- [x] The point on the line through $\mathbf{u}$ closest to $\mathbf{v}$
- [ ] $\mathbf{v}$ rotated onto $\mathbf{u}$
- [ ] The vector $\mathbf{u}$ itself
Why: The leftover $\mathbf{v} - \text{proj}$ is perpendicular to the line, the shortest route.

### What is $\text{proj}_{\mathbf{u}}\mathbf{v}$ when $\mathbf{v}$ is orthogonal to $\mathbf{u}$?
- [x] $\mathbf{0}$
- [ ] $\mathbf{v}$
- [ ] $\mathbf{u}$
- [ ] It is undefined
Why: The dot product $\mathbf{v}\cdot\mathbf{u}$ is 0.

### What is the projection of $\mathbf{v}$ onto $\mathbf{u}$ when $\mathbf{v}$ is a multiple of $\mathbf{u}$?
- [ ] $\mathbf{0}$
- [x] $\mathbf{v}$ itself
- [ ] $\mathbf{u}$
- [ ] $-\mathbf{v}$
Why: $\mathbf{v}$ already lies on the line.

### How do you turn an orthogonal basis into an orthonormal one?
- [ ] Add the vectors
- [x] Divide each vector by its length
- [ ] Use Gram–Schmidt again
- [ ] Multiply by the identity
Why: Orthogonality is kept; each vector gets length 1.

### What factorisation records the Gram–Schmidt process?
- [ ] $A = LU$
- [x] $A = QR$
- [ ] $A = PDP^{-1}$
- [ ] $A = A^T$
Why: $Q$ has orthonormal columns and $R$ is upper triangular.

### In Gram–Schmidt, what is subtracted from each new vector?
- [x] Its projections onto the vectors already chosen
- [ ] The previous vector
- [ ] Its length
- [ ] The zero vector
Why: That removes every direction already covered, leaving a perpendicular part.

### Two vectors have dot product 0 and both are nonzero. What is the angle between them?
- [ ] 0°
- [x] 90°
- [ ] 45°
- [ ] 180°
Why: Orthogonal means perpendicular.

### Is the zero vector allowed in an orthogonal basis?
- [ ] Yes, it is orthogonal to everything
- [x] No: a basis must be independent, and a set with $\mathbf{0}$ is dependent
- [ ] Only in $\mathbb{R}^2$
- [ ] Only if it comes first
Why: Although $\mathbf{0}$ has dot product 0 with every vector, it adds nothing to the span.
