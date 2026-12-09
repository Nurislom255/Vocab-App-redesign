---
title: Column space, null space and rank
word: rank
week: 8
topic: Rank
tier: full
minutes: 5
---
## Core idea

Every matrix $A$ comes with two subspaces that explain everything about $A\mathbf{x} = \mathbf{b}$. The **column space** holds every $\mathbf{b}$ you can reach; the **null space** holds every $\mathbf{x}$ that $A$ sends to zero. Their sizes are tied together by one number, the **rank**, through the **rank–nullity theorem**.

## Column space

The **column space** $\text{Col}(A)$ is the span of the columns of $A$. Since $A\mathbf{x}$ is a combination of the columns, $A\mathbf{x} = \mathbf{b}$ has a solution **exactly when $\mathbf{b}$ is in the column space**. Its dimension is the **rank** of $A$: the number of pivots. The pivot columns of $A$ itself form a basis of it. The row space has the same dimension, so rank is also the number of independent rows.

## Null space

The **null space** $\text{Nul}(A)$ is the set of all solutions of $A\mathbf{x} = \mathbf{0}$. It is a subspace of $\mathbb{R}^n$ (where $n$ is the number of columns). Its dimension, the **nullity**, is the number of free variables. To find a basis, reduce $A$, write the pivot variables in terms of the free ones, and read off one vector per free variable. For $\begin{bmatrix} 1 & 3 \\ 0 & 0 \end{bmatrix}$: $x_1 = -3x_2$, so the null space is spanned by $(-3, 1)$.

If $\mathbf{x}_p$ solves $A\mathbf{x} = \mathbf{b}$, then **all** solutions are $\mathbf{x}_p + \mathbf{x}_n$ with $\mathbf{x}_n$ in the null space. A null space of just $\{\mathbf{0}\}$ means solutions, when they exist, are unique.

## The rank–nullity theorem

For an $m \times n$ matrix:

$$\text{rank}(A) + \text{nullity}(A) = n$$

Every column either has a pivot (counted by the rank) or belongs to a free variable (counted by the nullity). A rank of 0 means $A$ is the zero matrix; a 2 × 2 matrix whose columns are parallel has rank 1; an invertible $n \times n$ matrix has rank $n$ and nullity 0.

## Worked example

A $3 \times 5$ matrix has 3 pivots. Its rank is 3, its column space is all of $\mathbb{R}^3$ (so $A\mathbf{x} = \mathbf{b}$ is solvable for every $\mathbf{b}$), and its nullity is $5 - 3 = 2$: every solution set is a plane's worth.

## Recap

- $\text{Col}(A)$: span of the columns; $A\mathbf{x} = \mathbf{b}$ solvable ⇔ $\mathbf{b}$ in it.
- $\text{Nul}(A)$: solutions of $A\mathbf{x} = \mathbf{0}$.
- Rank = pivots = dim Col = dim Row; nullity = free variables.
- Rank–nullity: $\text{rank} + \text{nullity} = n$ (number of columns).

## Check yourself

### When does $A\mathbf{x} = \mathbf{b}$ have a solution?
- [x] When $\mathbf{b}$ is in the column space of $A$
- [ ] When $\mathbf{b}$ is in the null space of $A$
- [ ] Always
Why: $A\mathbf{x}$ is a combination of the columns, so it can only reach their span.

### What is the rank of an invertible $4 \times 4$ matrix?
- [ ] 0
- [ ] 1
- [x] 4
Why: It has a pivot in every column.

### In which space does the null space of a $3 \times 7$ matrix live?
- [ ] $\mathbb{R}^3$
- [x] $\mathbb{R}^7$
- [ ] $\mathbb{R}^{21}$
Why: It holds vectors $\mathbf{x}$ that $A$ can multiply: 7 entries.

## Final test

### A $[[m]] \times [[n]]$ matrix has rank $[[r]]$. What is its nullity?
Given: m = 2..7; n = 2..8; r = 1..7
Require: r <= m and r <= n and m != n and r != n - r and n - r != m - r
- [x] $[[n - r]]$
- [ ] $[[m - r]]$
- [ ] $[[r]]$
- [ ] $[[n]]$
Why: Rank–nullity counts the columns: nullity $= [[n]] - [[r]] = [[n - r]]$.

### What is the rank of $\begin{bmatrix} [[pick(t, 0, a, a)]] & [[pick(t, 0, b, b)]] \\ [[pick(t, 0, k*a, c)]] & [[pick(t, 0, k*b, d)]] \end{bmatrix}$?
Given: t = 0..2; a = 1..6; b = -6..6 not 0; k = -3..3 not 0; c = -6..6; d = -6..6
Require: a*d - b*c != 0
- [x] $[[t]]$
- [ ] $[[pick(t, 2, 2, 1)]]$
- [ ] $[[pick(t, 1, 0, 0)]]$
- [ ] $3$
Why: [[pick(t, "The zero matrix has no pivots", "Row 2 is " + k + " times row 1, so there is one pivot", "The determinant is " + (a*d - b*c) + ", not 0, so there are two pivots")]].

### Which vector spans the null space of $\begin{bmatrix} 1 & [[a]] \\ 0 & 0 \end{bmatrix}$?
Given: a = -6..6 not 0
Require: abs(a) >= 2
- [x] $([[-a]], 1)$
- [ ] $([[a]], 1)$
- [ ] $(1, [[-a]])$
- [ ] $(1, [[a]])$
Why: The equation is $x_1 [[+a]]x_2 = 0$; with $x_2$ free, $x_1 = [[-a]]x_2$. Take $x_2 = 1$.

### Is $\mathbf{x} = ([[p]], [[q]])$ in the null space of $A = \begin{bmatrix} [[a]] & [[b]] \end{bmatrix}$?
Given: t = 0..1; a = 1..6; b = -6..6 not 0; s = -3..3 not 0; p0 = -6..6; q0 = -6..6; p = pick(t, -b*s, p0); q = pick(t, a*s, q0)
Require: a*p + b*q != 0 or t == 0
- [x] [[pick(t, "Yes", "No")]]: $A\mathbf{x} = [[a*p + b*q]]$
- [ ] [[pick(t, "No", "Yes")]]: $A\mathbf{x} = [[a*p + b*q]]$
- [ ] Yes: every vector is in the null space
- [ ] No: the null space is only $\mathbf{0}$
Why: $A\mathbf{x} = [[a]]([[p]]) [[+b]]([[q]]) = [[a*p + b*q]]$. The null space holds exactly the vectors with $A\mathbf{x} = \mathbf{0}$.

### A $[[m]] \times [[n]]$ matrix has rank $[[r]]$. What are the dimensions of its column space and its row space?
Given: m = 3..6; n = 3..7; r = 1..5
Require: r <= m and r <= n and m != n and r != n - r
- [x] $[[r]]$ and $[[r]]$
- [ ] $[[r]]$ and $[[n - r]]$
- [ ] $[[m]]$ and $[[n]]$
- [ ] $[[n - r]]$ and $[[r]]$
Why: Both equal the number of pivots, the rank: [[r]].

### What is the null space of $A$?
- [ ] The set of all $A\mathbf{x}$
- [x] The set of all $\mathbf{x}$ with $A\mathbf{x} = \mathbf{0}$
- [ ] The zero vector only
- [ ] The rows of $A$
Why: It collects every input that $A$ sends to zero.

### What is the column space of $A$?
- [x] The span of the columns of $A$
- [ ] The solutions of $A\mathbf{x} = \mathbf{0}$
- [ ] The pivots
- [ ] The first column
Why: It is every vector $A\mathbf{x}$ can produce.

### What does the rank–nullity theorem say for an $m \times n$ matrix?
- [ ] rank + nullity = $m$
- [x] rank + nullity = $n$
- [ ] rank = nullity
- [ ] rank × nullity = $mn$
Why: Each of the $n$ columns is either a pivot column or a free variable.

### If $\mathbf{x}_p$ solves $A\mathbf{x} = \mathbf{b}$, what are all the solutions?
- [ ] Only $\mathbf{x}_p$
- [x] $\mathbf{x}_p + \mathbf{x}_n$ for every $\mathbf{x}_n$ in the null space
- [ ] All multiples of $\mathbf{x}_p$
- [ ] The column space
Why: $A(\mathbf{x}_p + \mathbf{x}_n) = \mathbf{b} + \mathbf{0} = \mathbf{b}$.

### Which columns form a basis of the column space?
- [ ] The columns of the echelon form
- [x] The pivot columns of the original matrix $A$
- [ ] All columns
- [ ] The free columns
Why: Row operations change the columns, so take the original columns in the pivot positions.

### The null space of $A$ is just $\{\mathbf{0}\}$. What does that say about $A\mathbf{x} = \mathbf{b}$?
- [x] When a solution exists, it is unique
- [ ] It has no solutions
- [ ] It has infinitely many solutions
- [ ] Nothing
Why: Two solutions would differ by a nonzero null-space vector.

### What does a rank of 0 mean?
- [ ] The matrix is invertible
- [x] The matrix is the zero matrix
- [ ] The matrix is square
- [ ] The matrix has one pivot
Why: Any nonzero entry would give at least one pivot.

### A $5 \times 3$ matrix: what is the largest possible rank?
- [ ] 5
- [x] 3
- [ ] 15
- [ ] 8
Why: The rank can't exceed the number of rows or of columns.

### A $3 \times 5$ matrix has rank 3. Is $A\mathbf{x} = \mathbf{b}$ solvable for every $\mathbf{b}$ in $\mathbb{R}^3$?
- [x] Yes: the column space is all of $\mathbb{R}^3$
- [ ] No: there are more columns than rows
- [ ] Only for $\mathbf{b} = \mathbf{0}$
- [ ] Only if the matrix is square
Why: A 3-dimensional subspace of $\mathbb{R}^3$ is the whole space.

### What is the nullity of an invertible $n \times n$ matrix?
- [x] 0
- [ ] $n$
- [ ] 1
- [ ] It has no null space
Why: Only $\mathbf{x} = \mathbf{0}$ solves $A\mathbf{x} = \mathbf{0}$, so the null space is $\{\mathbf{0}\}$.
