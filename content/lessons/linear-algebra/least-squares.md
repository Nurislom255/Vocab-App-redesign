---
title: Least squares and line fitting
word: least squares
week: 11
topic: Least squares
tier: full
minutes: 5
---
## Core idea

Real measurements never fit a model exactly. Three points almost on a line give three equations for two unknowns (slope and intercept), and no exact solution. **Least squares** finds the best compromise: the line that makes the **sum of squared errors** as small as possible. It is how calibration curves, trend lines and the simplest machine-learning models are fitted.

## The best approximate solution

When $A\mathbf{x} = \mathbf{b}$ has no solution, choose $\hat{\mathbf{x}}$ so that $A\hat{\mathbf{x}}$ is as close to $\mathbf{b}$ as possible. Geometrically, $A\hat{\mathbf{x}}$ is the **projection** of $\mathbf{b}$ onto the column space, so the error $\mathbf{b} - A\hat{\mathbf{x}}$ is orthogonal to every column. That gives the **normal equations**:

$$A^TA\,\hat{\mathbf{x}} = A^T\mathbf{b}$$

A square system you can solve as usual. Computers usually use $A = QR$ instead, which avoids accuracy problems: then $R\hat{\mathbf{x}} = Q^T\mathbf{b}$.

## Fitting a line

To fit $y = c + mx$ to points $(x_1, y_1), \dots, (x_n, y_n)$:

$$A = \begin{bmatrix} 1 & x_1 \\ \vdots & \vdots \\ 1 & x_n \end{bmatrix}, \quad \mathbf{b} = \begin{bmatrix} y_1 \\ \vdots \\ y_n \end{bmatrix}, \quad A^TA = \begin{bmatrix} n & \sum x_i \\ \sum x_i & \sum x_i^2 \end{bmatrix}, \quad A^T\mathbf{b} = \begin{bmatrix} \sum y_i \\ \sum x_iy_i \end{bmatrix}$$

When the $x$ values are centred ($\sum x_i = 0$), the equations separate: the intercept $c$ is the **mean** of the $y$ values and the slope is $m = \dfrac{\sum x_iy_i}{\sum x_i^2}$. For a line through the origin, $y = mx$, the same slope formula holds for any $x$ values.

The **residual** of a point is $y_i - (c + mx_i)$: measured minus predicted. Least squares minimises the sum of the squared residuals.

## Worked example

Points $(-1, 1)$, $(0, 2)$, $(1, 6)$: the $x$ values are centred, so $c = (1 + 2 + 6)/3 = 3$ and $m = \dfrac{-1 + 0 + 6}{1 + 0 + 1} = 2.5$. The best line is $y = 3 + 2.5x$. Residuals: $1 - 0.5 = 0.5$, $2 - 3 = -1$, $6 - 5.5 = 0.5$; squared sum $1.5$.

## Recap

- No exact solution: minimise $\|\mathbf{b} - A\mathbf{x}\|^2$.
- Normal equations $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$; or $R\hat{\mathbf{x}} = Q^T\mathbf{b}$.
- Line fit: centred $x$ gives $c = \bar{y}$, $m = \sum x_iy_i / \sum x_i^2$.
- Residual = measured − predicted; least squares minimises their squares.

## Check yourself

### What does least squares minimise?
- [ ] The number of points off the line
- [x] The sum of the squared residuals
- [ ] The largest residual
Why: Squaring makes all errors positive and punishes big ones more.

### What are the normal equations?
- [x] $A^TA\hat{\mathbf{x}} = A^T\mathbf{b}$
- [ ] $A\hat{\mathbf{x}} = \mathbf{b}$
- [ ] $AA^T\hat{\mathbf{x}} = \mathbf{b}$
Why: They say the error is orthogonal to every column of $A$.

### A point is at $y = 7$ and the line predicts 5. What is its residual?
- [x] 2
- [ ] $-2$
- [ ] 12
Why: Residual = measured − predicted.

## Final test

### Fit $y = c + mx$ to the points $(-1, [[y1]])$, $(0, [[y2]])$, $(1, [[y3]])$ by least squares.
Given: y1 = -5..8; y2 = -5..8; y3 = -5..8
Require: y3 != y1 and (y1 + y2 + y3) * 2 != 3*(y3 - y1) and y1 + y2 + y3 != 0
- [x] $y = [[frac(y1 + y2 + y3, 3)]] [[if(y3 - y1 < 0, "-", "+")]] [[cofrac(abs(y3 - y1), 2)]]x$
- [ ] $y = [[frac(y3 - y1, 2)]] [[if(y1 + y2 + y3 < 0, "-", "+")]] [[cofrac(abs(y1 + y2 + y3), 3)]]x$
- [ ] $y = [[y2]] [[if(y3 - y1 < 0, "-", "+")]] [[cofrac(abs(y3 - y1), 2)]]x$
- [ ] $y = [[frac(y1 + y2 + y3, 3)]] [[if(y3 - y1 < 0, "-", "+")]] [[co(abs(y3 - y1))]]x$
Why: The $x$ values are centred, so $c = \dfrac{[[y1]] [[+y2]] [[+y3]]}{3} = [[frac(y1 + y2 + y3, 3)]]$ and $m = \dfrac{-([[y1]]) + [[y3]]}{1 + 1} = [[frac(y3 - y1, 2)]]$.

### For points with $x$ values $[[a]]$, $[[b]]$ and $[[c]]$, what is $A^TA$ for fitting $y = c_0 + mx$?
Given: a = -3..5; b = -3..5; c = -3..5
Require: a != b and b != c and a != c and a + b + c != 0 and a + b + c != 3
- [x] $\begin{bmatrix} 3 & [[a + b + c]] \\ [[a + b + c]] & [[a*a + b*b + c*c]] \end{bmatrix}$
- [ ] $\begin{bmatrix} 3 & [[a + b + c]] \\ [[a + b + c]] & [[(a + b + c)^2]] \end{bmatrix}$
- [ ] $\begin{bmatrix} 1 & [[a + b + c]] \\ [[a + b + c]] & [[a*a + b*b + c*c]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a*a + b*b + c*c]] & [[a + b + c]] \\ [[a + b + c]] & 3 \end{bmatrix}$
Why: $A^TA = \begin{bmatrix} n & \sum x \\ \sum x & \sum x^2 \end{bmatrix}$ with $n = 3$, $\sum x = [[a + b + c]]$ and $\sum x^2 = [[a*a + b*b + c*c]]$.

### The fitted line is $y = [[c]] [[+m]]x$. What is the residual of the point $([[x]], [[y]])$?
Given: c = -5..5; m = -3..3 not 0; x = -4..4 not 0; y = -9..9
Require: y - (c + m*x) != 0 and y - (c + m*x) != c + m*x - y
- [x] $[[y - (c + m*x)]]$
- [ ] $[[c + m*x - y]]$
- [ ] $[[c + m*x]]$
- [ ] $[[y - c]]$
Why: The line predicts $[[c]] [[+m]] \cdot [[x]] = [[c + m*x]]$; residual = measured − predicted = $[[y]] - ([[c + m*x]]) = [[y - (c + m*x)]]$.

### A fit has residuals $[[r1]]$, $[[r2]]$ and $[[r3]]$. What is the sum of squared residuals?
Given: r1 = -5..5 not 0; r2 = -5..5 not 0; r3 = -5..5 not 0
Require: r1*r1 + r2*r2 + r3*r3 != abs(r1) + abs(r2) + abs(r3)
- [x] $[[r1*r1 + r2*r2 + r3*r3]]$
- [ ] $[[r1 + r2 + r3]]$
- [ ] $[[(r1 + r2 + r3)^2]]$
- [ ] $[[abs(r1) + abs(r2) + abs(r3)]]$
Why: Square each residual, then add: $[[r1*r1]] + [[r2*r2]] + [[r3*r3]] = [[r1*r1 + r2*r2 + r3*r3]]$.

### Fit a line through the origin, $y = mx$, to $(1, [[y1]])$ and $(2, [[y2]])$. What is $m$?
Given: y1 = -6..9; y2 = -6..9
Require: y1 + 2*y2 != 0 and y1 != 2*y2 and 2*y1 != y2 and y1 != y2
- [x] $m = [[frac(y1 + 2*y2, 5)]]$
- [ ] $m = [[frac(y1 + y2, 3)]]$
- [ ] $m = [[frac(y2, 2)]]$
- [ ] $m = [[frac(y1 + 2*y2, 3)]]$
Why: $m = \dfrac{\sum x_iy_i}{\sum x_i^2} = \dfrac{1 \cdot [[y1]] + 2 \cdot [[y2]]}{1 + 4} = [[frac(y1 + 2*y2, 5)]]$.

### Why is a fitted line usually not exactly through every point?
- [x] There are more equations (points) than unknowns, and measurements contain noise
- [ ] The computer makes rounding errors
- [ ] Lines can't pass through points
- [ ] Least squares avoids the points on purpose
Why: An overdetermined noisy system has no exact solution, only a best one.

### In least squares, $A\hat{\mathbf{x}}$ is...
- [ ] equal to $\mathbf{b}$
- [x] the projection of $\mathbf{b}$ onto the column space of $A$
- [ ] the null space of $A$
- [ ] always zero
Why: The closest reachable vector to $\mathbf{b}$ is its projection.

### What is true of the least-squares error vector $\mathbf{b} - A\hat{\mathbf{x}}$?
- [x] It is orthogonal to every column of $A$
- [ ] It is zero
- [ ] It is parallel to $\mathbf{b}$
- [ ] It is in the column space
Why: That orthogonality is exactly what the normal equations state.

### Why are errors squared instead of just added?
- [ ] To make the numbers bigger
- [x] So positive and negative errors don't cancel, and the math leads to linear equations
- [ ] Squaring is required by NumPy
- [ ] To ignore large errors
Why: Plain sums of residuals can be 0 for a terrible line.

### With centred $x$ values, what is the fitted intercept?
- [ ] 0
- [x] The mean of the $y$ values
- [ ] The first $y$ value
- [ ] The slope
Why: $\sum x_i = 0$ separates the normal equations, leaving $nc = \sum y_i$.

### Why do programs often prefer $A = QR$ over the normal equations?
- [ ] It gives a different line
- [x] Forming $A^TA$ can lose accuracy; $QR$ is more stable
- [ ] Normal equations only work for lines
- [ ] $QR$ needs no computer
Why: $A^TA$ squares the sensitivity of the problem to rounding errors.

### What size is $A^TA$ when fitting $y = c + mx$ to 100 points?
- [ ] $100 \times 100$
- [x] $2 \times 2$
- [ ] $100 \times 2$
- [ ] $2 \times 100$
Why: $A$ is $100 \times 2$, so $A^TA$ is $2 \times 2$: one row per unknown.

### What is a residual?
- [ ] The slope of the line
- [x] Measured value minus the value the model predicts
- [ ] The number of points
- [ ] The intercept
Why: It is the vertical gap between a point and the fitted line.

### Is least squares a kind of machine learning?
- [x] Yes: linear regression fits model parameters to data this way
- [ ] No, it is only for physics
- [ ] Only when there are more than 1000 points
- [ ] No, it needs exact data
Why: Fitting a line is the simplest supervised learning model.

### When does least squares give an exact solution of $A\mathbf{x} = \mathbf{b}$?
- [x] When $\mathbf{b}$ is already in the column space of $A$
- [ ] Never
- [ ] Always
- [ ] Only for square matrices
Why: Then the projection of $\mathbf{b}$ is $\mathbf{b}$ itself and the error is zero.
