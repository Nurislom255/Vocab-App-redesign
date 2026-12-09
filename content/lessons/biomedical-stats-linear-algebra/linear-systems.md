---
title: Linear systems
word: compartment model
week: 2
topic: Linear systems
tier: full
minutes: 8
---
## Core idea

Many biomedical questions reduce to several unknowns linked by several linear equations: drug amounts in body compartments, blood flows in a vascular network, concentrations from mixed absorbance readings. Writing them as **Ax = b** and solving systematically works for 2 unknowns or 2 million (CT reconstruction).

## Matrix form

$$\begin{aligned} a_{11}x_1 + a_{12}x_2 &= b_1 \\ a_{21}x_1 + a_{22}x_2 &= b_2 \end{aligned} \quad\Longleftrightarrow\quad A\mathbf{x} = \mathbf{b}$$

## Gaussian elimination

Use row operations (swap rows, scale a row, add a multiple of one row to another) to reach **upper-triangular** form, then **back-substitute** from the last equation upwards. It is what `numpy.linalg.solve` does (as LU decomposition).

Outcomes:
- **One unique solution**: A is square and invertible.
- **No solution**: inconsistent equations (a row reads 0 = nonzero).
- **Infinitely many**: dependent equations (a row of zeros).

## Determinant and inverse

For a 2 × 2 matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$:
$$\det A = ad - bc, \qquad A^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
A is invertible only if det A ≠ 0; then x = A⁻¹b. In practice, solve directly rather than forming A⁻¹ (faster and more accurate). A tiny determinant relative to the entries signals an **ill-conditioned** system: small measurement errors give large errors in x.

## Compartment models (pharmacokinetics)

A drug distributes between **compartments** (e.g. plasma and tissue). With first-order transfer rates, the amounts obey linear differential equations, $\dot{\mathbf{x}} = K\mathbf{x} + \mathbf{u}$. At **steady state** ($\dot{\mathbf{x}} = 0$), this is a linear system: $K\mathbf{x} = -\mathbf{u}$.

One compartment with infusion rate R and elimination rate constant k: steady-state amount = R/k; concentration C_ss = R/(k V) = R / CL (clearance CL = kV).

## Example

Two dyes absorb at two wavelengths: 0.8c₁ + 0.2c₂ = 0.56 and 0.1c₁ + 0.9c₂ = 0.43. det = 0.72 − 0.02 = 0.70. c₁ = (0.9 × 0.56 − 0.2 × 0.43)/0.70 = 0.60; c₂ = (0.8 × 0.43 − 0.1 × 0.56)/0.70 = 0.41.

## Recap

- Ax = b; Gaussian elimination + back-substitution.
- Unique, none or infinitely many solutions.
- 2 × 2: det = ad − bc; inverse formula; det = 0 → singular; ill-conditioning.
- Compartment models: steady state is a linear system; C_ss = R/CL.

## Check yourself

### What does det A = 0 tell you about Ax = b?
- [x] There is no unique solution
- [ ] There is exactly one solution
- [ ] x = 0 always
Why: A is singular.

### What is the steady-state plasma concentration for infusion rate R and clearance CL?
- [x] R/CL
- [ ] R × CL
- [ ] CL/R
Why: Input equals elimination.

## Final test

### What is the determinant of [[[a]], [[b]]; [[c]], [[d]]]?
Given: a = 1..9; b = 1..9; c = 1..9; d = 1..9
Require: a*d != b*c and b*c != 0
- [x] [[a*d - b*c]]
- [ ] [[a*d + b*c]]
- [ ] [[b*c - a*d]]
Why: ad − bc = [[a]]·[[d]] − [[b]]·[[c]].

### Solve [[a]]x + [[b]]y = [[e]], [[c]]x + [[d]]y = [[f]].
Given: a = 1..5; b = 1..5; c = 1..5; d = 1..5; x0 = -3..4; y0 = -3..4; e = a*x0 + b*y0; f = c*x0 + d*y0
Require: a*d - b*c != 0 and x0 != y0 and y0 != 0
- [x] x = [[x0]], y = [[y0]]
- [ ] x = [[y0]], y = [[x0]]
- [ ] x = [[x0 + y0]], y = [[x0 - y0]]
- [ ] x = [[2*x0]], y = [[2*y0]]
Why: Cramer's rule or elimination; check by substituting.

### Infusion at [[R]] mg/h; clearance [[CL]] L/h. What is the steady-state concentration?
Given: R = one of 5, 10, 20, 50, 100; CL = one of 2, 4, 5, 8, 10
- [x] [[round(R/CL, 3)]] mg/L
- [ ] [[R*CL]] mg/L
- [ ] [[round(CL/R, 3)]] mg/L
- [ ] [[R]] mg/L
Why: C_ss = R/CL.

### A drug has elimination rate k = [[k]] h⁻¹ and volume V = [[V]] L. What is its clearance and half-life?
Given: k = one of 0.05, 0.1, 0.2, 0.35, 0.5; V = one of 10, 20, 40, 70
- [x] [[round(k*V, 2)]] L/h, [[round(0.693/k, 2)]] h
- [ ] [[round(V/k, 1)]] L/h, [[round(0.693/k, 2)]] h
- [ ] [[round(k*V, 2)]] L/h, [[round(0.693*k, 3)]] h
- [ ] [[round(k*V, 2)]] L/h, [[round(1/k, 2)]] h
Why: CL = kV; t½ = ln 2 / k.

### What is the inverse of [[[a]], [[b]]; [[c]], [[d]]]? Give its top-left entry.
Given: a = 1..9; b = 1..9; c = 1..9; d = 1..9
Require: a*d - b*c != 0 and a != d
- [x] [[round(d/(a*d - b*c), 4)]]
- [ ] [[round(a/(a*d - b*c), 4)]]
- [ ] [[round(1/a, 4)]]
Why: Top-left of A⁻¹ = d/(ad − bc).

### What is Gaussian elimination?
- [x] Using row operations to reach triangular form, then back-substituting
- [ ] Computing the determinant only
- [ ] Guessing the solution
- [ ] Transposing the matrix
Why: The standard solving method.

### When does Ax = b have infinitely many solutions?
- [x] When the equations are dependent and consistent
- [ ] When A is invertible
- [ ] When b = 0 and A is invertible
- [ ] Never
Why: A row reduces to zeros.

### Why solve Ax = b directly rather than computing A⁻¹?
- [x] Direct solving is faster and more accurate
- [ ] A⁻¹ never exists
- [ ] It gives a different answer
- [ ] numpy can't invert matrices
Why: numpy.linalg.solve.

### What is an ill-conditioned system?
- [x] One where small changes in data cause large changes in the solution
- [ ] One with no solution
- [ ] One with integer answers
- [ ] One with many equations
Why: Near-singular A.

### What is a compartment model?
- [x] A model dividing the body into compartments with drug transfer between them
- [ ] A diagram of hospital wards
- [ ] A statistical test
- [ ] An imaging method
Why: Pharmacokinetics.

### What is clearance?
- [x] The volume of plasma cleared of drug per unit time
- [ ] The drug dose
- [ ] The half-life
- [ ] The concentration
Why: CL = kV.

### What does a row 0 = 5 after elimination mean?
- [x] The system has no solution
- [ ] Infinitely many solutions
- [ ] x = 5
- [ ] An arithmetic error only
Why: Inconsistent equations.

### What happens to a system at steady state in a compartment model?
- [x] Amounts stop changing, so the differential equations become linear algebraic equations
- [ ] All drug disappears
- [ ] Concentrations oscillate
- [ ] The model fails
Why: ẋ = 0.

### Which allowed row operation is NOT valid?
- [x] Multiplying a row by zero
- [ ] Swapping two rows
- [ ] Multiplying a row by a nonzero number
- [ ] Adding a multiple of one row to another
Why: It destroys information.

### What is the half-life of a first-order process with rate constant k?
- [x] ln 2 / k
- [ ] k / 2
- [ ] 2k
- [ ] 1/k²
Why: About 0.693/k.
