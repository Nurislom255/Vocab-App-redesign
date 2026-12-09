---
title: Vectors and matrices
word: matrix
week: 1
topic: Vectors and matrices
tier: full
minutes: 7
---
## Core idea

A clinical dataset is a table: one row per patient, one column per measurement. That table is a **matrix**, and each patient is a **vector**. Linear algebra gives you the tools to combine, compare and transform such data, and it underlies imaging, signal processing and machine learning.

## Vectors

A vector is an ordered list of numbers, e.g. a patient's (age, BMI, systolic BP) = (54, 27.1, 138).
- **Addition** and **scalar multiplication** work element by element.
- **Dot product**: $\mathbf{a}\cdot\mathbf{b} = \sum a_i b_i$. Used for weighted scores (risk score = weights · measurements).
- **Length (norm)**: $\|\mathbf{a}\| = \sqrt{\mathbf{a}\cdot\mathbf{a}}$.
- **Distance** between patients: $\|\mathbf{a} - \mathbf{b}\|$ (scale variables first, or the largest-unit column dominates).
- **Cosine similarity**: $\cos\theta = \frac{\mathbf{a}\cdot\mathbf{b}}{\|\mathbf{a}\|\|\mathbf{b}\|}$; 0 means orthogonal (unrelated).

## Matrices

An m × n matrix has m rows and n columns: e.g. 200 patients × 12 measurements.
- **Transpose** Aᵀ swaps rows and columns.
- **Matrix product** AB (A is m × n, B is n × p → result m × p): entry (i, j) is row i of A dotted with column j of B. Inner dimensions must match. In general **AB ≠ BA**.
- **Identity** I: AI = A.
- Matrix–vector product Ax: applies the same weights to every patient at once.

## Data matrices in practice

- **Centring**: subtract each column's mean. **Standardising**: also divide by the standard deviation (z-scores), so units don't matter.
- **XᵀX** (n × n) collects column products; after centring, XᵀX/(m − 1) is the **covariance matrix** (week 4).
- In Python: `numpy` arrays, `A @ B` for products, `A.T` for transpose; `pandas` for labelled tables.

## Example

Weights w = (0.02, 0.05, 0.01) for (age, BMI, SBP) and a patient x = (54, 27.1, 138): score = 1.08 + 1.355 + 1.38 = 3.815. For 200 patients, X (200 × 3) times w (3 × 1) gives all 200 scores in one product.

## Recap

- Patients × measurements = data matrix; each patient a vector.
- Dot product, norm, distance, cosine similarity.
- Matrix product rules: (m × n)(n × p) = m × p; AB ≠ BA; transpose; identity.
- Centre and standardise before comparing; numpy `@`.

## Check yourself

### A is 5 × 3 and B is 3 × 4. What is the size of AB?
- [ ] 3 × 3
- [x] 5 × 4
- [ ] 4 × 5
Why: Outer dimensions remain.

### Why standardise columns before computing distances between patients?
- [x] So variables with large units don't dominate
- [ ] To make the matrix square
- [ ] To remove patients
Why: z-scores put all columns on the same scale.

## Final test

### What is the dot product of ([[a]], [[b]], [[c]]) and ([[d]], [[e]], [[f]])?
Given: a = 1..6; b = 1..6; c = 1..6; d = 1..6; e = 1..6; f = 1..6
- [x] [[a*d + b*e + c*f]]
- [ ] [[a*d + b*e]]
- [ ] [[(a + b + c)*(d + e + f)]]
- [ ] [[a*d + b*e - c*f]]
Why: [[a]]·[[d]] + [[b]]·[[e]] + [[c]]·[[f]].

### What is the length of the vector ([[a]], [[b]])?
Given: a = 1..12; b = 1..12
- [x] [[round(sqrt(a^2 + b^2), 3)]]
- [ ] [[a + b]]
- [ ] [[a^2 + b^2]]
- [ ] [[round(sqrt(a + b), 3)]]
Why: $\sqrt{[[a]]^2 + [[b]]^2}$.

### A is [[m]] × [[n]] and B is [[n]] × [[p]]. What size is AB, and how many multiplications does it take?
Given: m = 2..9; n = 2..9; p = 2..9
- [x] [[m]] × [[p]], [[m*n*p]] multiplications
- [ ] [[p]] × [[m]], [[m*n*p]] multiplications
- [ ] [[m]] × [[p]], [[m*p]] multiplications
- [ ] [[n]] × [[n]], [[m*n*p]] multiplications
Why: Each of the [[m*p]] entries needs [[n]] products.

### Weights ([[w1]], [[w2]]) score a patient with values ([[x1]], [[x2]]). What is the score?
Given: w1 = one of 0.1, 0.2, 0.5, 1.5; w2 = one of 0.01, 0.03, 0.05; x1 = 20..80 step 5; x2 = 100..180 step 10
- [x] [[round(w1*x1 + w2*x2, 3)]]
- [ ] [[round(w1*x2 + w2*x1, 3)]]
- [ ] [[round((w1 + w2)*(x1 + x2), 2)]]
- [ ] [[round(w1*x1*w2*x2, 3)]]
Why: Dot product of weights and values.

### A dataset of [[m]] patients × [[n]] measurements. What size is XᵀX?
Given: m = 50..500 step 50; n = 3..20
- [x] [[n]] × [[n]]
- [ ] [[m]] × [[m]]
- [ ] [[m]] × [[n]]
- [ ] [[n]] × [[m]]
Why: (n × m)(m × n) = n × n.

### What is a data matrix?
- [x] A table with one row per sample and one column per variable
- [ ] A square matrix of ones
- [ ] A list of patient names
- [ ] A plot
Why: Patients × measurements.

### What is the transpose of a matrix?
- [x] The matrix with rows and columns swapped
- [ ] The inverse
- [ ] The negative
- [ ] The diagonal only
Why: Aᵀ.

### Is matrix multiplication commutative?
- [ ] Yes, AB = BA always
- [x] No, in general AB ≠ BA
- [ ] Only for vectors
- [ ] Only for diagonal matrices of different size
Why: Order matters.

### What does cosine similarity of 0 mean?
- [x] The vectors are orthogonal (no linear association)
- [ ] They are identical
- [ ] They point in opposite directions
- [ ] One is zero length
Why: cos 90° = 0.

### What is a z-score?
- [x] (value − mean) / standard deviation
- [ ] The value squared
- [ ] The value divided by the maximum
- [ ] The rank
Why: Standardising.

### What does centring a column mean?
- [x] Subtracting its mean so it averages zero
- [ ] Dividing by its maximum
- [ ] Sorting it
- [ ] Removing outliers
Why: Needed for covariance and PCA.

### What does the identity matrix do?
- [x] Leaves a matrix unchanged when multiplied
- [ ] Sets all entries to zero
- [ ] Inverts a matrix
- [ ] Transposes it
Why: AI = A.

### How do you multiply matrices in numpy?
- [x] A @ B
- [ ] A * B always
- [ ] A + B
- [ ] A ** B
Why: `*` is element-wise.

### When can two matrices be multiplied?
- [x] When the columns of the first equal the rows of the second
- [ ] Only when both are square
- [ ] Always
- [ ] When they have the same size
Why: Inner dimensions must match.

### What does Xw compute for a data matrix X and weight vector w?
- [x] A weighted score for every patient at once
- [ ] The mean of each column
- [ ] The covariance matrix
- [ ] The inverse of X
Why: Each row dotted with w.
