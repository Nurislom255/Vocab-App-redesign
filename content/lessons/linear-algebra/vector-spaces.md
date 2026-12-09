---
title: Vector spaces, subspaces and span
word: subspace
week: 6
topic: Vector spaces
tier: full
minutes: 5
---
## Core idea

$\mathbb{R}^n$ is not the only place where you can add things and scale them. Polynomials, matrices, signals and functions can all be added and scaled too. Any collection where this works (and follows the usual rules) is a **vector space**. Inside a vector space, the most useful pieces are **subspaces**, and the simplest way to build one is the **span** of some vectors.

## Subspaces

A **subspace** is a subset $H$ of a vector space that is a vector space on its own. Check three things:

1. The zero vector is in $H$.
2. $H$ is closed under addition: $\mathbf{u}, \mathbf{v}$ in $H$ ⇒ $\mathbf{u} + \mathbf{v}$ in $H$.
3. $H$ is closed under scaling: $\mathbf{u}$ in $H$ ⇒ $c\mathbf{u}$ in $H$.

In $\mathbb{R}^2$, the subspaces are just $\{\mathbf{0}\}$, every **line through the origin**, and $\mathbb{R}^2$ itself. The line $y = 2x$ is a subspace; the line $y = 2x + 1$ is not, because it misses $(0, 0)$. The solutions of $A\mathbf{x} = \mathbf{0}$ always form a subspace; the solutions of $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \neq \mathbf{0}$ never do.

## Span

The **span** of vectors $\mathbf{v}_1, \dots, \mathbf{v}_k$ is the set of all their linear combinations $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k$. A span is always a subspace.

- The span of one nonzero vector is a line through the origin.
- The span of two vectors that don't lie on one line is a plane through the origin (all of $\mathbb{R}^2$ if you are in the plane).
- Adding a vector that is already a combination of the others does not make the span bigger.

Asking "is $\mathbf{w}$ in the span of $\mathbf{u}$ and $\mathbf{v}$?" means asking whether $c_1\mathbf{u} + c_2\mathbf{v} = \mathbf{w}$ has a solution: a linear system whose columns are $\mathbf{u}$ and $\mathbf{v}$.

## Worked example

Is $(5, 1)$ in the span of $(1, 1)$ and $(1, -1)$? Solve $c_1 + c_2 = 5$, $c_1 - c_2 = 1$: $c_1 = 3$, $c_2 = 2$. Yes: $(5, 1) = 3(1, 1) + 2(1, -1)$. In fact these two vectors span all of $\mathbb{R}^2$.

## Recap

- A vector space: you can add and scale, with the usual rules.
- Subspace test: contains $\mathbf{0}$, closed under $+$ and scaling.
- Subspaces of $\mathbb{R}^2$: $\{\mathbf{0}\}$, lines through the origin, $\mathbb{R}^2$.
- Span = all linear combinations; it is always a subspace.

## Check yourself

### Is the line $y = 3x$ a subspace of $\mathbb{R}^2$?
- [x] Yes
- [ ] No, it is a line
- [ ] Only for positive $x$
Why: It passes through the origin, and sums and multiples of its points stay on it.

### What is the span of one nonzero vector in $\mathbb{R}^3$?
- [ ] A plane
- [x] A line through the origin
- [ ] All of $\mathbb{R}^3$
Why: Its linear combinations are its multiples, which fill a line.

### Which can be a vector space?
- [ ] Only lists of numbers
- [x] Polynomials, matrices or functions, too
- [ ] Only $\mathbb{R}^2$ and $\mathbb{R}^3$
Why: Anything you can add and scale with the usual rules works.

## Final test

### Write $([[c1 + c2]], [[c1 - c2]])$ as $c_1(1, 1) + c_2(1, -1)$.
Given: c1 = -6..6 not 0; c2 = -6..6 not 0
Require: c1 != c2 and c1 != -c2
- [x] $c_1 = [[c1]],\ c_2 = [[c2]]$
- [ ] $c_1 = [[c2]],\ c_2 = [[c1]]$
- [ ] $c_1 = [[c1 + c2]],\ c_2 = [[c1 - c2]]$
- [ ] $c_1 = [[c1]],\ c_2 = [[-c2]]$
Why: $c_1 + c_2 = [[c1 + c2]]$ and $c_1 - c_2 = [[c1 - c2]]$; adding gives $2c_1 = [[2*c1]]$, so $c_1 = [[c1]]$ and $c_2 = [[c2]]$.

### Is the set of points with $y = [[m]]x [[+b]]$ a subspace of $\mathbb{R}^2$?
Given: m = -5..5 not 0; t = 0..1; b0 = -6..6 not 0; b = pick(t, 0, b0)
- [x] [[pick(t, "Yes: it is a line through the origin", "No: it does not contain the zero vector")]]
- [ ] [[pick(t, "No: it does not contain the zero vector", "Yes: it is a line through the origin")]]
- [ ] Yes: every line is a subspace
- [ ] No: no line is a subspace
Why: At $x = 0$ the line has $y = [[b]]$, so it [[pick(t, "contains", "misses")]] $(0, 0)$. A line is a subspace exactly when it passes through the origin.

### What is $[[co(a)]]\mathbf{u} [[if(b < 0, "-", "+")]] [[co(abs(b))]]\mathbf{v}$ for $\mathbf{u} = ([[p]], [[q]], [[r]])$ and $\mathbf{v} = ([[x]], [[y]], [[z]])$?
Given: a = -3..3 not 0; b = -3..3 not 0; p = -4..4; q = -4..4; r = -4..4; x = -4..4; y = -4..4; z = -4..4
Require: a != b
- [x] $([[a*p + b*x]], [[a*q + b*y]], [[a*r + b*z]])$
- [ ] $([[b*p + a*x]], [[b*q + a*y]], [[b*r + a*z]])$
- [ ] $([[(a + b)*(p + x)]], [[(a + b)*(q + y)]], [[(a + b)*(r + z)]])$
- [ ] $[[a*p*x + b*q*y + a*r*z]]$
Why: Scale each vector, then add entry by entry: $([[a*p]] [[+b*x]], [[a*q]] [[+b*y]], [[a*r]] [[+b*z]])$.

### Does the span of $([[a]], [[b]])$ and $([[pick(t, k*a, c)]], [[pick(t, k*b, d)]])$ fill all of $\mathbb{R}^2$?
Given: t = 0..1; a = 1..6; b = -6..6 not 0; k = -3..3 not 0; c = -6..6; d = -6..6
Require: a*d - b*c != 0 and k != 1
- [x] [[pick(t, "No: the second vector is " + k + " times the first, so they span only a line", "Yes: the vectors don't lie on one line")]]
- [ ] [[pick(t, "Yes: the vectors don't lie on one line", "No: the second vector is a multiple of the first, so they span only a line")]]
- [ ] Yes: any two vectors span $\mathbb{R}^2$
- [ ] No: two vectors can never span $\mathbb{R}^2$
Why: Two vectors in $\mathbb{R}^2$ span the plane exactly when neither is a multiple of the other. [[pick(t, "Here they are parallel.", "Their determinant is " + (a*d - b*c) + ", not 0.")]]

### For which $k$ is $(k, [[b*s]])$ in the span of $([[a]], [[b]])$?
Given: a = -6..6 not 0; b = -6..6 not 0; s = -4..4 not 0
Require: abs(s) != 1 and a != b and a != b*s
- [x] $k = [[a*s]]$
- [ ] $k = [[b*s]]$
- [ ] $k = [[a + s]]$
- [ ] $k = [[frac(a, s)]]$
Why: The span of one vector is its multiples: $(k, [[b*s]]) = c([[a]], [[b]])$ needs $c = [[s]]$, so $k = [[a]] \cdot [[s]] = [[a*s]]$.

### Which three conditions make a subset a subspace?
- [x] It contains $\mathbf{0}$, and it is closed under addition and under scaling
- [ ] It is finite, nonempty and bounded
- [ ] It contains $\mathbf{0}$ and one other vector
- [ ] It is a line or a plane anywhere in space
Why: These make sure every linear combination of its vectors stays inside.

### What is the span of a set of vectors?
- [ ] The longest vector among them
- [x] The set of all their linear combinations
- [ ] Their sum
- [ ] The angle between them
Why: Every $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k$ belongs to it.

### Why can a subspace never miss the zero vector?
- [x] Scaling any of its vectors by 0 must stay inside it
- [ ] Because 0 is the smallest number
- [ ] It can miss it sometimes
- [ ] Because subspaces are finite
Why: Closure under scaling with $c = 0$ forces $\mathbf{0}$ in.

### Is the solution set of $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} \neq \mathbf{0}$ a subspace?
- [ ] Always
- [x] Never
- [ ] Only for square $A$
- [ ] Only if $A$ is invertible
Why: $\mathbf{x} = \mathbf{0}$ gives $A\mathbf{0} = \mathbf{0} \neq \mathbf{b}$, so the zero vector is missing.

### What are all the subspaces of $\mathbb{R}^2$?
- [ ] Every line and every point
- [x] $\{\mathbf{0}\}$, the lines through the origin, and $\mathbb{R}^2$ itself
- [ ] Only $\mathbb{R}^2$
- [ ] The four quadrants
Why: Anything else fails to contain $\mathbf{0}$ or is not closed.

### Adding a vector that is already in the span of others to the set...
- [ ] doubles the span
- [x] leaves the span the same
- [ ] makes the span smaller
- [ ] makes the span all of $\mathbb{R}^n$
Why: Its combinations could already be made without it.

### Is the set of all 2 × 2 matrices a vector space?
- [x] Yes: matrices can be added and scaled with the usual rules
- [ ] No: vectors must be lists
- [ ] Only the invertible ones
- [ ] Only the diagonal ones
Why: The "vectors" of a vector space can be any objects that add and scale properly.

### How do you check whether $\mathbf{w}$ is in the span of $\mathbf{u}$ and $\mathbf{v}$?
- [ ] Compare their lengths
- [x] Solve $c_1\mathbf{u} + c_2\mathbf{v} = \mathbf{w}$; it is in the span if a solution exists
- [ ] Check that $\mathbf{w}\cdot\mathbf{u} = 0$
- [ ] Add $\mathbf{u}$ and $\mathbf{v}$
Why: Being in the span means being some linear combination.

### Is the first quadrant $\{(x, y): x \ge 0, y \ge 0\}$ a subspace?
- [ ] Yes
- [x] No: scaling by $-1$ leaves it
- [ ] Yes, because it contains $\mathbf{0}$
- [ ] Only its boundary is
Why: $-1 \cdot (1, 1) = (-1, -1)$ is not in the first quadrant.

### Is the span of a set of vectors always a subspace?
- [x] Yes
- [ ] Only if the vectors are independent
- [ ] Only in $\mathbb{R}^2$
- [ ] No, never
Why: Sums and multiples of linear combinations are again linear combinations, and $\mathbf{0}$ is the combination with all weights 0.
