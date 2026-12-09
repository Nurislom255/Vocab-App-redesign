---
title: Eigenvalues and eigenvectors
word: eigenvector
week: 3
topic: Eigenvalues and eigenvectors
tier: full
minutes: 8
---
## Core idea

Apply a matrix to most vectors and they change direction. A few special vectors only get **stretched**: these are **eigenvectors**, and the stretch factors are **eigenvalues**. They reveal the long-run behaviour of populations, disease progression models and drug kinetics, and they are the engine of PCA (week 4).

## Definition

$$A\mathbf{v} = \lambda\mathbf{v}, \qquad \mathbf{v} \ne \mathbf{0}$$
Find λ from the **characteristic equation** det(A − λI) = 0. For a 2 × 2 matrix:
$$\lambda^2 - (\text{tr}\,A)\lambda + \det A = 0$$
so the eigenvalues **sum to the trace** (a + d) and **multiply to the determinant**. Then solve (A − λI)v = 0 for each v.

Triangular or diagonal matrices: eigenvalues are the diagonal entries. Symmetric matrices (like covariance matrices) have real eigenvalues and orthogonal eigenvectors.

## Eigen-decomposition

If A has n independent eigenvectors: $A = V\Lambda V^{-1}$, so $A^k = V\Lambda^k V^{-1}$. Repeated application is dominated by the **largest |λ|**:
- |λ_max| > 1: growth; < 1: decay; = 1: steady state.

## Population models (Leslie matrices)

Divide a population into age classes; a matrix holds birth rates (first row) and survival rates (sub-diagonal). x_{t+1} = Lx_t. The dominant eigenvalue is the long-run **growth factor** per step; its eigenvector gives the **stable age distribution**. Used in ecology and epidemiology.

## Markov models

States (e.g. healthy → ill → recovered/dead), with a **transition matrix** P of probabilities (each column, or row by convention, sums to 1). The state distribution evolves as p_{t+1} = Pp_t. A Markov matrix always has eigenvalue 1; its eigenvector (normalised) is the **steady-state distribution**. Health economics uses Markov models to compare treatments over a lifetime.

## Example

A = [[2, 1], [1, 2]]: trace 4, det 3 → λ² − 4λ + 3 = 0 → λ = 3 and 1. For λ = 3: v = (1, 1); for λ = 1: v = (1, −1). Repeated application stretches everything towards (1, 1), growing ×3 per step.

## Recap

- Av = λv; det(A − λI) = 0.
- 2 × 2: λ sum = trace, product = determinant.
- Aᵏ dominated by the largest |λ|: growth, decay or steady state.
- Leslie (population growth, stable age structure); Markov (eigenvalue 1 = steady state).

## Check yourself

### What do the eigenvalues of a 2 × 2 matrix add up to?
- [x] Its trace
- [ ] Its determinant
- [ ] Zero
Why: λ₁ + λ₂ = a + d.

### What eigenvalue does every Markov transition matrix have?
- [ ] 0
- [x] 1
- [ ] −1
Why: Its eigenvector is the steady state.

## Final test

### A = [[[a]], [[b]]; 0, [[d]]] is triangular. What are its eigenvalues?
Given: a = -5..9; b = 1..9; d = -5..9
Require: a != d and a != b and d != b
- [x] [[a]] and [[d]]
- [ ] [[a]] and [[b]]
- [ ] [[a + d]] and [[a*d]]
- [ ] [[b]] and [[d]]
Why: Diagonal entries of a triangular matrix.

### A 2 × 2 matrix has trace [[t]] and determinant [[p]]. What are its eigenvalues?
Given: l1 = 1..8; l2 = -4..5; t = l1 + l2; p = l1*l2
Require: l1 > l2
- [x] [[l1]] and [[l2]]
- [ ] [[t]] and [[p]]
- [ ] [[-l1]] and [[-l2]]
- [ ] [[l1 + 1]] and [[l2 - 1]]
Why: Roots of λ² − [[t]]λ + [[p]] = 0.

### A = [[[a]], [[b]]; [[b]], [[a]]]. What are its eigenvalues?
Given: a = 1..9; b = 1..6
- [x] [[a + b]] and [[a - b]]
- [ ] [[a]] and [[b]]
- [ ] [[a*b]] and [[a - b]]
- [ ] [[2*a]] and [[2*b]]
Why: Eigenvectors (1, 1) and (1, −1).

### A model's dominant eigenvalue is [[l]] per year. What happens to the population over [[n]] years (factor)?
Given: l = one of 0.8, 0.9, 0.95, 1.05, 1.1, 1.2; n = one of 5, 10, 20
- [x] × [[round(l^n, 3)]], [[if(l > 1, "growth", "decline")]]
- [ ] × [[round(l*n, 2)]], [[if(l > 1, "growth", "decline")]]
- [ ] × [[round(l^n, 3)]], [[if(l > 1, "decline", "growth")]]
- [ ] × [[round(n^l, 3)]], [[if(l > 1, "growth", "decline")]]
Why: Long-run behaviour ≈ λⁿ.

### A two-state Markov chain: healthy stays healthy with probability [[a]], ill recovers with probability [[b]]. What is the long-run fraction healthy?
Given: a = one of 0.7, 0.8, 0.9, 0.95; b = one of 0.2, 0.3, 0.5, 0.6
- [x] [[round(b/(b + 1 - a), 3)]]
- [ ] [[round((1 - a)/(b + 1 - a), 3)]]
- [ ] [[a]]
- [ ] [[round(a*b, 3)]]
Why: Balance: (1 − a)·H = b·(1 − H).

### What is an eigenvector?
- [x] A nonzero vector whose direction is unchanged by the matrix, only scaled
- [ ] Any vector
- [ ] A row of the matrix
- [ ] The zero vector
Why: Av = λv.

### What is the characteristic equation?
- [x] det(A − λI) = 0
- [ ] Ax = b
- [ ] A = Aᵀ
- [ ] det A = 1
Why: Its roots are the eigenvalues.

### What do the eigenvalues of a 2 × 2 matrix multiply to?
- [x] The determinant
- [ ] The trace
- [ ] One
- [ ] The largest entry
Why: λ₁λ₂ = det A.

### What does the dominant eigenvector of a Leslie matrix represent?
- [x] The stable age distribution of the population
- [ ] The birth rate
- [ ] The total population
- [ ] Extinction
Why: Long-run proportions.

### What property do symmetric matrices have?
- [x] Real eigenvalues and orthogonal eigenvectors
- [ ] No eigenvalues
- [ ] Complex eigenvalues only
- [ ] Eigenvalues all equal to 1
Why: Important for covariance matrices.

### What does a dominant eigenvalue less than 1 mean?
- [x] The system decays over time
- [ ] It grows
- [ ] It oscillates forever
- [ ] It stays constant
Why: λⁿ → 0.

### Why is eigen-decomposition useful for computing Aᵏ?
- [x] Aᵏ = VΛᵏV⁻¹, and Λᵏ just raises each eigenvalue to the k
- [ ] It avoids matrices entirely
- [ ] It makes A symmetric
- [ ] It isn't useful
Why: Diagonal powers are easy.

### What is a Markov transition matrix?
- [x] A matrix of probabilities of moving between states in one step
- [ ] A covariance matrix
- [ ] A data matrix
- [ ] An identity matrix
Why: Columns (or rows) sum to 1.

### Where are Markov models used in medicine?
- [x] Health economics and disease progression modelling
- [ ] Image compression only
- [ ] DNA sequencing
- [ ] Drug synthesis
Why: Comparing treatments over a lifetime.

### What are the eigenvalues of a diagonal matrix?
- [x] Its diagonal entries
- [ ] All zero
- [ ] All one
- [ ] Its trace
Why: Each axis is an eigenvector.
