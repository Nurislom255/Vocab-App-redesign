---
title: Linear systems and row reduction
word: Gaussian elimination
week: 2
topic: Linear systems
tier: hard
minutes: 6
---
## Core idea

A **linear system** is a set of equations in which the unknowns appear only to the first power, with no products like $xy$. Circuits, traffic flows, chemical reactions and the pixels of a blurred image all lead to such systems, sometimes with millions of unknowns. **Gaussian elimination** solves every one of them with the same simple recipe, and it also tells you whether there is one solution, none, or infinitely many.

## The augmented matrix

Write only the numbers. The system

$$\begin{aligned} x + 2y &= 5 \\ 3x + 4y &= 6 \end{aligned} \quad\text{becomes}\quad \left[\begin{array}{cc|c} 1 & 2 & 5 \\ 3 & 4 & 6 \end{array}\right]$$

Each row is an equation; the bar separates the coefficients from the right-hand side.

## Row operations

Three operations never change the solutions:

1. **Swap** two rows.
2. **Scale** a row by a nonzero number.
3. **Replace** a row by itself plus a multiple of another row: $R_2 \leftarrow R_2 - 3R_1$.

Gaussian elimination uses replacements to create zeros below each **pivot** (the first nonzero entry of a row), working left to right. In the example, $R_2 \leftarrow R_2 - 3R_1$ gives $(3 - 3,\ 4 - 6 \mid 6 - 15) = (0,\ -2 \mid -9)$. The matrix is now in **echelon form**: each pivot is to the right of the one above, with zeros below it.

## Back substitution

Solve from the bottom up. The last row says $-2y = -9$, so $y = 4.5$. Then the first row gives $x = 5 - 2(4.5) = -4$. Upper triangular systems with more unknowns work the same way: find the last unknown, then work upward.

## How many solutions?

The echelon form tells you at once:

- A row $[\,0\ \ 0\ \cdots\ 0 \mid c\,]$ with $c \neq 0$ means $0 = c$: **no solution** (inconsistent).
- Otherwise, if every column (unknown) has a pivot: **exactly one solution**.
- Otherwise there are **free variables** (columns without a pivot) that can take any value: **infinitely many** solutions.

The number of free variables is the number of unknowns minus the number of pivots. Two lines in the plane meet once, never (parallel) or everywhere (the same line); those are the only three cases, for any linear system.

## In code

```python
import numpy as np
A = np.array([[1, 2], [3, 4]]); b = np.array([5, 6])
print(np.linalg.solve(A, b))    # [-4.   4.5]
```

## Recap

- Augmented matrix: coefficients | right-hand side.
- Row operations: swap, scale, add a multiple of another row.
- Elimination makes echelon form; back substitution solves from the bottom.
- $[0 \cdots 0 \mid c \neq 0]$: none. A pivot in every column: one. Free variables: infinitely many.

## Check yourself

### Which is NOT an allowed row operation?
- [ ] Swapping two rows
- [ ] Adding 2 times row 1 to row 2
- [x] Multiplying a row by 0
Why: Scaling by 0 destroys an equation, so it can change the solutions.

### After elimination a row reads $[\,0\ \ 0 \mid 7\,]$. What does that mean?
- [x] The system has no solution
- [ ] $x = 7$
- [ ] There are infinitely many solutions
Why: The row says $0x + 0y = 7$, which is impossible.

### A system in 4 unknowns has 3 pivots and is consistent. How many solutions does it have?
- [ ] Exactly one
- [ ] None
- [x] Infinitely many
Why: One unknown has no pivot: a free variable.

## Final test

### Solve $\;[[a]]x [[+b]]y = [[a*x0 + b*y0]],\;\; [[c]]x [[+d]]y = [[c*x0 + d*y0]]$.
Given: a = 1..5; b = -5..5 not 0; c = 1..5; d = -5..5 not 0; x0 = -6..6 not 0; y0 = -6..6 not 0
Require: a*d - b*c != 0 and x0 != y0 and x0 != -y0
- [x] $x = [[x0]],\ y = [[y0]]$
- [ ] $x = [[y0]],\ y = [[x0]]$
- [ ] $x = [[x0]],\ y = [[-y0]]$
- [ ] $x = [[-x0]],\ y = [[y0]]$
Why: Eliminate $x$ and back-substitute to get $x = [[x0]]$, $y = [[y0]]$. Check: $[[a]]([[x0]]) [[+b]]([[y0]]) = [[a*x0 + b*y0]]$ and $[[c]]([[x0]]) [[+d]]([[y0]]) = [[c*x0 + d*y0]]$.

### Apply $R_2 \leftarrow R_2 - [[k]]R_1$ to $\left[\begin{array}{cc|c} [[a]] & [[b]] & [[p]] \\ [[k*a]] & [[d]] & [[q]] \end{array}\right]$. What is the new row 2?
Given: a = 1..4; b = -5..5 not 0; p = -9..9; k = 2..4; d = -9..9; q = -9..9
- [x] $\left[\begin{array}{cc|c} 0 & [[d - k*b]] & [[q - k*p]] \end{array}\right]$
- [ ] $\left[\begin{array}{cc|c} 0 & [[d + k*b]] & [[q + k*p]] \end{array}\right]$
- [ ] $\left[\begin{array}{cc|c} 0 & [[d - k*b]] & [[q]] \end{array}\right]$
- [ ] $\left[\begin{array}{cc|c} [[k*a - a]] & [[d - b]] & [[q - p]] \end{array}\right]$
Why: Subtract [[k]] times row 1 from every entry of row 2, including the right-hand side: $[[d]] - [[k]]([[b]]) = [[d - k*b]]$ and $[[q]] - [[k]]([[p]]) = [[q - k*p]]$.

### An augmented matrix in echelon form is $\left[\begin{array}{cc|c} 1 & [[a]] & [[p]] \\ 0 & [[pick(t, b, 0, 0)]] & [[pick(t, q, q, 0)]] \end{array}\right]$. How many solutions does the system have?
Given: t = 0..2; a = -6..6; p = -9..9; b = -6..6 not 0; q = -9..9 not 0
- [x] [[pick(t, "Exactly one", "None", "Infinitely many")]]
- [ ] [[pick(t, "None", "Exactly one", "Exactly one")]]
- [ ] [[pick(t, "Infinitely many", "Infinitely many", "None")]]
- [ ] Exactly two
Why: [[pick(t, "Both columns have a pivot and no row says 0 = c", "The last row says 0 = " + q + ", which is impossible", "The last row is all zeros, so y is a free variable")]].

### Solve by back substitution: $x [[+a]]y [[+b]]z = [[x0 + a*y0 + b*z0]],\;\; y [[+c]]z = [[y0 + c*z0]],\;\; [[d]]z = [[d*z0]]$. What is $x$?
Given: a = -3..3 not 0; b = -3..3 not 0; c = -3..3 not 0; d = 2..5; x0 = -5..5; y0 = -5..5; z0 = -5..5
Require: x0 != y0 and y0 != z0 and x0 != z0 and x0 != x0 + a*y0 + b*z0
- [x] $[[x0]]$
- [ ] $[[y0]]$
- [ ] $[[z0]]$
- [ ] $[[x0 + a*y0 + b*z0]]$
Why: $z = [[d*z0]]/[[d]] = [[z0]]$, then $y = [[y0 + c*z0]] - ([[c]])([[z0]]) = [[y0]]$, then $x = [[x0 + a*y0 + b*z0]] - ([[a]])([[y0]]) - ([[b]])([[z0]]) = [[x0]]$.

### A consistent system has $[[n]]$ unknowns and $[[m]]$ equations, and its echelon form has $[[r]]$ pivots. How many free variables are there?
Given: n = 3..7; m = 2..6; r = 1..6
Require: r <= m and r <= n and m != n and r != n - r
- [x] $[[n - r]]$
- [ ] $[[r]]$
- [ ] $[[m - r]]$
- [ ] $[[n]]$
Why: Free variables are the unknowns without a pivot: $[[n]] - [[r]] = [[n - r]]$.

### How many solutions has $\;[[a]]x [[+b]]y = [[p]],\;\; [[k*a]]x [[+k*b]]y = [[pick(t, k*p, k*p + s)]]$?
Given: t = 0..1; a = 1..5; b = -5..5 not 0; p = -9..9; k = 2..4; s = one of -3, -2, -1, 1, 2, 3
- [x] [[pick(t, "Infinitely many: the second equation is " + k + " times the first", "None: the left sides are proportional but the right sides are not")]]
- [ ] [[pick(t, "None: the left sides are proportional but the right sides are not", "Infinitely many: the second equation is " + k + " times the first")]]
- [ ] Exactly one
- [ ] Exactly two
Why: $R_2 \leftarrow R_2 - [[k]]R_1$ gives $0 = [[pick(t, 0, s)]]$, so [[pick(t, "one equation is redundant and y is free", "the system is inconsistent")]].

### What is a pivot?
- [x] The first nonzero entry of a row in echelon form
- [ ] The largest entry of the matrix
- [ ] The right-hand side of an equation
- [ ] The last entry of each row
Why: Elimination creates zeros below each pivot.

### What makes a matrix be in echelon form?
- [ ] All entries are positive
- [x] Each pivot is to the right of the pivot above it, with zeros below the pivots
- [ ] It is square
- [ ] Its diagonal is all ones
Why: That staircase shape is what back substitution needs.

### What is a free variable?
- [ ] A variable equal to zero
- [x] An unknown whose column has no pivot, so it can take any value
- [ ] The first unknown
- [ ] An unknown that appears in no equation
Why: The other unknowns are then expressed in terms of the free ones.

### Why do row operations not change the solutions?
- [x] Each one can be undone, and anything solving the old equations solves the new ones
- [ ] They change the solutions slightly
- [ ] Because the matrix stays square
- [ ] Because they only touch the right-hand side
Why: Swaps, nonzero scalings and replacements are reversible, so the solution set stays the same.

### Can a linear system have exactly two solutions?
- [ ] Yes, often
- [x] No: it has none, one or infinitely many
- [ ] Only if it has two unknowns
- [ ] Only if it has two equations
Why: If two solutions exist, every point on the line through them is also a solution.

### In which direction does back substitution solve?
- [ ] Top to bottom
- [x] Bottom to top
- [ ] Left to right
- [ ] In any order
Why: The last row has the fewest unknowns; each solved value feeds the row above.

### What does the vertical bar in an augmented matrix separate?
- [x] The coefficients from the right-hand side
- [ ] Positive from negative numbers
- [ ] Rows from columns
- [ ] Pivots from free variables
Why: Left of the bar are the numbers multiplying the unknowns; right of it, what each equation equals.

### What does `np.linalg.solve(A, b)` return?
- [ ] The determinant of A
- [x] The solution $\mathbf{x}$ of $A\mathbf{x} = \mathbf{b}$
- [ ] The echelon form of A
- [ ] The inverse of A
Why: It performs the elimination for you (for a square, invertible A).
