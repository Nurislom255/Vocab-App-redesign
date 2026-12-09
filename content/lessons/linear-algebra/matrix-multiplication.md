---
title: Matrix multiplication
word: matrix multiplication
week: 3
topic: Matrix algebra
tier: hard
minutes: 6
---
## Core idea

**Matrix multiplication** combines two matrices into one. Each entry of the product is a **dot product**: a row of the first matrix times a column of the second.

If $A$ is $m \times n$ and $B$ is $n \times p$, then $AB$ is $m \times p$, and

$$(AB)_{ij} = \text{row } i \text{ of } A \;\cdot\; \text{column } j \text{ of } B$$

## The size rule

The **inner sizes must match**: the number of columns of $A$ must equal the number of rows of $B$.

$$\underbrace{A}_{m \times \mathbf{n}} \; \underbrace{B}_{\mathbf{n} \times p} = \underbrace{AB}_{m \times p}$$

A $2 \times 3$ times a $3 \times 4$ works and gives $2 \times 4$. A $2 \times 3$ times a $2 \times 3$ is not defined.

## Worked example

$$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$$

Top-left entry: row 1 of $A$ times column 1 of $B$ is $1 \cdot 5 + 2 \cdot 7 = 19$. Doing all four:

$$AB = \begin{bmatrix} 1\cdot5 + 2\cdot7 & 1\cdot6 + 2\cdot8 \\ 3\cdot5 + 4\cdot7 & 3\cdot6 + 4\cdot8 \end{bmatrix} = \begin{bmatrix} 19 & 22 \\ 43 & 50 \end{bmatrix}$$

Now try $BA$: its top-left entry is $5 \cdot 1 + 6 \cdot 3 = 23$, not 19. So $AB \neq BA$.

## In code

```python
import numpy as np
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)   # [[19 22] [43 50]]  matrix product
print(A * B)   # [[ 5 12] [21 32]]  NOT a matrix product: entry by entry
```

In NumPy, `@` is matrix multiplication. `*` only multiplies matching entries.

## Matrix times vector: a combination of columns

A matrix times a vector has a second, very useful reading: $A\mathbf{x}$ is a **linear combination of the columns of $A$**, with the entries of $\mathbf{x}$ as the weights:

$$\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 5 \\ 6 \end{bmatrix} = 5\begin{bmatrix} 1 \\ 3 \end{bmatrix} + 6\begin{bmatrix} 2 \\ 4 \end{bmatrix} = \begin{bmatrix} 17 \\ 39 \end{bmatrix}$$

So solving $A\mathbf{x} = \mathbf{b}$ means asking which combination of the columns gives $\mathbf{b}$.

## Other operations and special matrices

- **Addition** and **scalar multiples** work entry by entry, like vectors; only same-size matrices can be added.
- The **transpose** $A^T$ turns rows into columns: $(A^T)_{ij} = A_{ji}$. A $2 \times 3$ matrix has a $3 \times 2$ transpose, and $(AB)^T = B^TA^T$.
- The **identity** $I$ has 1s on the diagonal and 0s elsewhere; $AI = IA = A$, like multiplying by 1.
- A **diagonal** matrix has zeros off the diagonal; a **symmetric** matrix equals its transpose.

## Why it works this way

Multiplying matrices means **doing one transformation after another**. If $B$ rotates a vector and $A$ stretches it, then $AB$ rotates first, then stretches. The order of actions matters, which is why the order of the matrices matters.

## Recap

- Entry $(i, j)$ of $AB$ is row $i$ of $A$ dotted with column $j$ of $B$.
- $m \times n$ times $n \times p$ gives $m \times p$; inner sizes must match.
- In general $AB \neq BA$.
- In NumPy, use `@`, not `*`.
- $A\mathbf{x}$ is a combination of the columns of $A$; $A^T$ swaps rows and columns; $AI = A$.

## Check yourself

### $A$ is $3 \times 2$ and $B$ is $2 \times 5$. What is the size of $AB$?
- [ ] $2 \times 2$
- [x] $3 \times 5$
- [ ] $5 \times 3$
- [ ] It is not defined
Why: The inner sizes (2 and 2) match, and the product takes the outer sizes: 3 rows and 5 columns.

### For $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$ and $B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$, what is the bottom-right entry of $AB$?
- [ ] $32$
- [ ] $46$
- [x] $50$
- [ ] $22$
Why: Row 2 of $A$ dotted with column 2 of $B$: $3 \cdot 6 + 4 \cdot 8 = 18 + 32 = 50$. The answer 32 is only $4 \cdot 8$, entry by entry.

### Which statement is true for most square matrices $A$ and $B$?
- [ ] $AB = BA$
- [x] $AB \neq BA$
- [ ] $AB$ is not defined
Why: Matrix multiplication is not commutative. Even when both products exist and have the same size, they are usually different, as the worked example shows.

## Final test

### $A$ is $[[m]] \times [[n]]$ and $B$ is $[[n]] \times [[p]]$. What is the size of $AB$?
Given: m = 2..6; n = 2..6; p = 2..6
Require: m != n and n != p and m != p
- [x] $[[m]] \times [[p]]$
- [ ] $[[p]] \times [[m]]$
- [ ] $[[m]] \times [[n]]$
- [ ] $[[n]] \times [[n]]$
Why: The inner sizes ([[n]] and [[n]]) match, and the product takes the outer sizes: [[m]] rows and [[p]] columns.

### $A$ is $[[m]] \times [[n]]$ and $B$ is $[[n]] \times [[m]]$. What is the size of $BA$?
Given: m = 2..6; n = 2..6
Require: m != n
- [x] $[[n]] \times [[n]]$
- [ ] $[[m]] \times [[m]]$
- [ ] $[[m]] \times [[n]]$
- [ ] It is not defined
Why: $BA$ is $([[n]] \times [[m]])([[m]] \times [[n]])$: the inner sizes match, and the outer sizes give $[[n]] \times [[n]]$. Note that $AB$ would be $[[m]] \times [[m]]$.

### Compute $\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix} \begin{bmatrix} [[x]] \\ [[y]] \end{bmatrix}$.
Given: a = 1..5; b = 0..5; c = 0..5; d = 1..5; x = 1..4; y = 1..4
Require: b != c
- [x] $\begin{bmatrix} [[a*x+b*y]] \\ [[c*x+d*y]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a*x+c*y]] \\ [[b*x+d*y]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a*x]] \\ [[d*y]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a*x+b*y]] \\ [[c*x+d*y+x]] \end{bmatrix}$
Why: Row 1: $[[a]] \cdot [[x]] + [[b]] \cdot [[y]] = [[a*x+b*y]]$. Row 2: $[[c]] \cdot [[x]] + [[d]] \cdot [[y]] = [[c*x+d*y]]$. Using the columns of the matrix as rows gives the second option.

### For $A = \begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$ and $B = \begin{bmatrix} [[e]] & [[f]] \\ [[g]] & [[h]] \end{bmatrix}$, what is the top-left entry of $AB$?
Given: a = 1..6; b = 1..6; c = 1..6; d = 1..6; e = 1..6; f = 1..6; g = 1..6; h = 1..6
- [x] $[[a*e+b*g]]$
- [ ] $[[a*e]]$
- [ ] $[[a*e+b*f]]$
- [ ] $[[a*e+c*g]]$
Why: Row 1 of $A$ dotted with column 1 of $B$: $[[a]] \cdot [[e]] + [[b]] \cdot [[g]] = [[a*e+b*g]]$. $[[a*e]]$ multiplies only the matching entries.

### For $A = \begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$ and $B = \begin{bmatrix} [[e]] & [[f]] \\ [[g]] & [[h]] \end{bmatrix}$, what is the bottom-right entry of $AB$?
Given: a = 1..6; b = 1..6; c = 1..6; d = 1..6; e = 1..6; f = 1..6; g = 1..6; h = 1..6
- [x] $[[c*f+d*h]]$
- [ ] $[[d*h]]$
- [ ] $[[c*e+d*g]]$
- [ ] $[[b*f+d*h]]$
Why: Row 2 of $A$ dotted with column 2 of $B$: $[[c]] \cdot [[f]] + [[d]] \cdot [[h]] = [[c*f+d*h]]$.

### A shop sells [[x]] pens at [[p]] each and [[y]] notebooks at [[q]] each. What is $\begin{bmatrix} [[p]] & [[q]] \end{bmatrix} \begin{bmatrix} [[x]] \\ [[y]] \end{bmatrix}$, the total price?
Given: p = 2..9; q = 2..9; x = 1..6; y = 1..6
Require: p != q and x != y
- [x] $[[p*x+q*y]]$
- [ ] $[[(p+q)*(x+y)]]$
- [ ] $[[p*q+x*y]]$
- [ ] $[[p*y+q*x]]$
Why: A $1 \times 2$ row times a $2 \times 1$ column is one number: $[[p]] \cdot [[x]] + [[q]] \cdot [[y]] = [[p*x+q*y]]$.

### What is $\left(\begin{bmatrix} [[a]] & [[b]] & [[c]] \\ [[d]] & [[f]] & [[g]] \end{bmatrix}^T\right)_{[[i + 1]][[j + 1]]}$, the entry in row [[i + 1]], column [[j + 1]] of the transpose?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39; f = 40..49; g = 50..59; i = 0..2; j = 0..1
- [x] $[[pick(3*j + i, a, b, c, d, f, g)]]$
- [ ] $[[pick(3*(1 - j) + i, a, b, c, d, f, g)]]$
- [ ] $[[pick(3*j + (i + 1) % 3, a, b, c, d, f, g)]]$
- [ ] It does not exist: the transpose is $2 \times 3$
Why: $(A^T)_{[[i + 1]][[j + 1]]} = A_{[[j + 1]][[i + 1]]}$: row [[j + 1]], column [[i + 1]] of the original, which is [[pick(3*j + i, a, b, c, d, f, g)]]. The transpose is $3 \times 2$.

### $A$ has columns $\mathbf{a}_1 = ([[a]], [[c]])$ and $\mathbf{a}_2 = ([[b]], [[d]])$. What is $A\mathbf{x}$ for $\mathbf{x} = ([[x]], [[y]])$?
Given: a = -5..5; b = -5..5; c = -5..5; d = -5..5; x = -4..4 not 0; y = -4..4 not 0
Require: b != c and x != y
- [x] $([[a*x + b*y]], [[c*x + d*y]])$, which is $[[x]]\mathbf{a}_1 [[+y]]\mathbf{a}_2$
- [ ] $([[a*x + c*y]], [[b*x + d*y]])$
- [ ] $([[a*y + b*x]], [[c*y + d*x]])$
- [ ] $([[a*x]], [[d*y]])$
Why: $A\mathbf{x} = [[x]]([[a]], [[c]]) [[+y]]([[b]], [[d]]) = ([[a*x + b*y]], [[c*x + d*y]])$: each entry of $\mathbf{x}$ weights one column.

### Each entry of the product $AB$ is...
- [ ] an entry of $A$ times the matching entry of $B$
- [x] a row of $A$ dotted with a column of $B$
- [ ] a column of $A$ dotted with a row of $B$
- [ ] the sum of all entries of $A$ and $B$
Why: Entry $(i, j)$ of $AB$ is row $i$ of $A$ dotted with column $j$ of $B$. Multiplying matching entries is a different operation.

### When is the product $AB$ defined?
- [ ] When $A$ and $B$ have the same size
- [x] When the number of columns of $A$ equals the number of rows of $B$
- [ ] When the number of rows of $A$ equals the number of columns of $B$
- [ ] Only when both are square
Why: The inner sizes must match: $m \times \mathbf{n}$ times $\mathbf{n} \times p$.

### In NumPy, `A` and `B` are $2 \times 2$ arrays. What does `A * B` compute?
- [ ] The matrix product
- [x] The entry-by-entry product
- [ ] The dot product of the first rows
- [ ] An error
Why: `*` multiplies matching entries. The matrix product is `A @ B`.

### Why is $AB$ usually different from $BA$?
- [ ] Because matrices can't be multiplied twice
- [x] Because $AB$ means "apply $B$, then $A$", and the order of transformations matters
- [ ] Because $BA$ is always the transpose of $AB$
- [ ] Because only one of them is ever defined
Why: Matrix multiplication composes transformations. Rotating then stretching is generally not the same as stretching then rotating.

### What is the size of a $1 \times n$ row times an $n \times 1$ column?
- [x] $1 \times 1$, a single number
- [ ] $n \times n$
- [ ] $1 \times n$
- [ ] It is not defined
Why: The outer sizes are $1$ and $1$, so the result is one number: the dot product of the two vectors.

### What is the size of an $n \times 1$ column times a $1 \times n$ row?
- [ ] $1 \times 1$
- [x] $n \times n$
- [ ] $n \times 1$
- [ ] It is not defined
Why: The inner sizes (1 and 1) match and the outer sizes give $n \times n$. Swapping the order changes the result completely.

### $A$ and $B$ are both $2 \times 3$. Is $AB$ defined?
- [ ] Yes, because they have the same size
- [x] No, because $A$ has 3 columns but $B$ has 2 rows
- [ ] Yes, and it is $2 \times 3$
- [ ] Yes, and it is $3 \times 3$
Why: The inner sizes must match: $(2 \times \mathbf{3})(\mathbf{2} \times 3)$ has 3 ≠ 2. Same size is not enough.

### Which entry of $AB$ is row 2 of $A$ dotted with column 1 of $B$?
- [x] $(AB)_{21}$, row 2, column 1
- [ ] $(AB)_{12}$, row 1, column 2
- [ ] $(AB)_{22}$, row 2, column 2
- [ ] $(AB)_{11}$, row 1, column 1
Why: Entry $(i, j)$ comes from row $i$ of $A$ and column $j$ of $B$, so row 2 and column 1 give entry $(2, 1)$.

### What is $AI$ for the identity matrix $I$ of the right size?
- [ ] $I$
- [x] $A$
- [ ] $A^T$
- [ ] The zero matrix
Why: The identity acts like the number 1: $AI = IA = A$.

### What is $(AB)^T$?
- [ ] $A^TB^T$
- [x] $B^TA^T$
- [ ] $AB$
- [ ] $BA$
Why: Transposing a product reverses the order.

### In NumPy, what does `A @ B` compute?
- [x] The matrix product $AB$
- [ ] The entry-by-entry product
- [ ] $BA$
- [ ] The sum $A + B$
Why: `@` is matrix multiplication; `*` would multiply matching entries.
