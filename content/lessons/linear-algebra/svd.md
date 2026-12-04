---
title: The singular value decomposition
word: singular value decomposition
week: 14
topic: Singular value decomposition
tier: full
minutes: 5
---
## Core idea

Eigenvectors only work for (some) square matrices. The **singular value decomposition** (SVD) works for **every** matrix, of any shape. It says each matrix is a rotation, then a stretch along perpendicular axes, then another rotation. The stretch factors, the **singular values**, rank the "directions" of the data from most to least important. Keeping only the top few is the basis of image compression and of principal component analysis (PCA).

## The decomposition

Every $m \times n$ matrix factors as

$$A = U\Sigma V^T$$

- $V$ ($n \times n$) and $U$ ($m \times m$) have orthonormal columns: they are rotations (or reflections).
- $\Sigma$ ($m \times n$) is diagonal with the **singular values** $\sigma_1 \ge \sigma_2 \ge \dots \ge 0$.

The singular values are the square roots of the eigenvalues of $A^TA$: $\sigma_i = \sqrt{\lambda_i}$. They are never negative; a diagonal matrix like $\text{diag}(3, -5)$ has singular values 5 and 3, sorted. The **rank** of $A$ is the number of nonzero singular values.

## Low-rank approximation

The SVD writes $A$ as a sum of simple pieces, most important first:

$$A = \sigma_1\mathbf{u}_1\mathbf{v}_1^T + \sigma_2\mathbf{u}_2\mathbf{v}_2^T + \cdots$$

Keeping only the first $k$ pieces gives $A_k$, the **best rank-$k$ approximation** of $A$. The share of the matrix's "energy" it keeps is $\dfrac{\sigma_1^2 + \dots + \sigma_k^2}{\sigma_1^2 + \sigma_2^2 + \cdots}$.

**Image compression**: a grayscale image is an $m \times n$ matrix of pixel values. Storing $A_k$ needs only $k$ columns $\mathbf{u}_i$ ($m$ numbers each), $k$ columns $\mathbf{v}_i$ ($n$ each) and $k$ singular values: $k(m + n + 1)$ numbers instead of $mn$. For a $1000 \times 1000$ image with $k = 50$: about 100 000 numbers instead of 1 000 000, and the picture still looks almost the same.

## PCA in one paragraph

Put data points as rows of a matrix (after subtracting the mean of each column). The first right singular vector $\mathbf{v}_1$ is the direction in which the data varies most: the **first principal component**. Projecting onto the first few components reduces hundreds of features to a handful while keeping most of the variation, which helps visualise data and speeds up machine learning.

## Worked example

$A^TA$ has eigenvalues 25 and 9, so $A$ has singular values 5 and 3. Keeping only the first piece keeps $\dfrac{25}{25 + 9} \approx 74\,\%$ of the energy.

## Recap

- $A = U\Sigma V^T$ for every matrix; $U, V$ orthonormal, $\Sigma$ diagonal.
- $\sigma_i = \sqrt{\lambda_i(A^TA)} \ge 0$, sorted; rank = number of nonzero $\sigma_i$.
- Best rank-$k$ approximation: keep the first $k$ terms; storage $k(m + n + 1)$.
- PCA: principal directions are the right singular vectors of centred data.

## Check yourself

### Which matrices have an SVD?
- [ ] Only square ones
- [ ] Only symmetric ones
- [x] Every matrix
Why: Unlike diagonalisation, the SVD always exists.

### Can a singular value be negative?
- [ ] Yes
- [x] No
- [ ] Only for non-square matrices
Why: They are square roots of eigenvalues of $A^TA$, which are never negative.

### What does keeping only the largest singular values give?
- [x] The best low-rank approximation of the matrix
- [ ] The inverse of the matrix
- [ ] The determinant
Why: The dropped pieces are the least important ones.

## Final test

### What are the singular values of $\begin{bmatrix} [[a]] & 0 \\ 0 & [[b]] \end{bmatrix}$?
Given: a = -9..9 not 0; b = -9..9 not 0
Require: abs(a) != abs(b) and (a < 0 or b < 0)
- [x] $[[max(abs(a), abs(b))]]$ and $[[min(abs(a), abs(b))]]$
- [ ] $[[max(a, b)]]$ and $[[min(a, b)]]$
- [ ] $[[a*a]]$ and $[[b*b]]$
- [ ] $[[abs(a*b)]]$ and $1$
Why: Singular values are the sizes of the stretches, never negative, sorted from largest: $[[max(abs(a), abs(b))]]$ and $[[min(abs(a), abs(b))]]$.

### $A^TA$ has eigenvalues $[[p^2]]$ and $[[q^2]]$. What are the singular values of $A$?
Given: p = 2..12; q = 1..9
Require: p > q and p*p != q
- [x] $[[p]]$ and $[[q]]$
- [ ] $[[p^2]]$ and $[[q^2]]$
- [ ] $[[p^4]]$ and $[[q^4]]$
- [ ] $[[p^2/2]]$ and $[[q^2/2]]$
Why: $\sigma_i = \sqrt{\lambda_i}$: $\sqrt{[[p^2]]} = [[p]]$ and $\sqrt{[[q^2]]} = [[q]]$.

### How many numbers does a rank-$[[k]]$ approximation of a $[[m]] \times [[n]]$ image need?
Given: k = 5..50 step 5; m = 100..600 step 100; n = 100..800 step 100
Require: k*(m + n + 1) != k*m*n and m != n
- [x] $[[k*(m + n + 1)]]$
- [ ] $[[m*n]]$
- [ ] $[[k*m*n]]$
- [ ] $[[k*(m + n)]]$
Why: $[[k]]$ vectors of length $[[m]]$, $[[k]]$ of length $[[n]]$, and $[[k]]$ singular values: $[[k]]([[m]] + [[n]] + 1) = [[k*(m + n + 1)]]$.

### A matrix has singular values $[[s1]]$, $[[s2]]$, $[[s3]]$ and $[[s4]]$. What is its rank?
Given: s1 = 5..12; t = 0..2; s2 = pick(t, 3, 4, 0); s3 = pick(t, 2, 0, 0); s4 = 0
- [x] $[[pick(t, 3, 2, 1)]]$
- [ ] $4$
- [ ] $[[s1]]$
- [ ] $[[pick(t, 2, 1, 2)]]$
Why: The rank is the number of nonzero singular values: [[pick(t, 3, 2, 1)]].

### Singular values $[[s1]]$, $[[s2]]$ and $[[s3]]$. What share of the energy does the rank-1 approximation keep?
Given: s1 = 4..10; s2 = 1..4; s3 = 1..3
Require: s2 >= s3 and s1 > s2
- [x] $[[round(100*s1^2/(s1^2 + s2^2 + s3^2), 1)]]$ %
- [ ] $[[round(100*s1/(s1 + s2 + s3), 1)]]$ %
- [ ] $[[round(100*(s1^2 + s2^2)/(s1^2 + s2^2 + s3^2), 1)]]$ %
- [ ] $[[round(100/3, 1)]]$ %
Why: $\dfrac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2 + \sigma_3^2} = \dfrac{[[s1^2]]}{[[s1^2 + s2^2 + s3^2]]} \approx [[round(100*s1^2/(s1^2 + s2^2 + s3^2), 1)]]$ %. Energy uses the squares.

### A $[[m]] \times [[n]]$ image is stored as a rank-$[[k]]$ approximation instead of all its pixels. About how many times fewer numbers is that?
Given: m = one of 200, 300, 500, 800; n = one of 400, 600, 1000; k = one of 10, 20, 40
Require: m != n
- [x] About $[[round(m*n/(k*(m + n + 1)), 1)]]$ times
- [ ] About $[[round(m*n/k)]]$ times
- [ ] About $[[round(k*(m + n + 1)/(m*n), 3)]]$ times
- [ ] About $[[round(m*n/(k*k*(m + n + 1)), 2)]]$ times
Why: All pixels: $[[m]] \times [[n]] = [[m*n]]$ numbers. Rank $[[k]]$: $[[k]]([[m]] + [[n]] + 1) = [[k*(m + n + 1)]]$. The ratio is about $[[round(m*n/(k*(m + n + 1)), 1)]]$.

### What do the matrices $U$ and $V$ in $A = U\Sigma V^T$ do geometrically?
- [x] They rotate (or reflect), keeping lengths and angles
- [ ] They stretch
- [ ] They project onto a line
- [ ] They shear
Why: Their columns are orthonormal; all the stretching is in $\Sigma$.

### How are the singular values ordered in $\Sigma$?
- [ ] Randomly
- [x] From largest to smallest
- [ ] From smallest to largest
- [ ] By the size of the matrix
Why: $\sigma_1 \ge \sigma_2 \ge \dots \ge 0$, so the most important piece comes first.

### How does the SVD differ from diagonalisation?
- [ ] They are the same
- [x] The SVD exists for every matrix and uses two orthonormal bases
- [ ] The SVD only works for square matrices
- [ ] Diagonalisation always exists
Why: $A = PDP^{-1}$ needs enough eigenvectors; $U\Sigma V^T$ always works.

### What is the first principal component in PCA?
- [x] The direction in which the centred data varies most
- [ ] The mean of the data
- [ ] The first data point
- [ ] The smallest singular value
Why: It is the first right singular vector of the centred data matrix.

### Why does an image still look good with a low-rank approximation?
- [ ] Because pixels are random
- [x] Most of its structure is in the first few singular values; the rest are small details
- [ ] Because the image is made smaller
- [ ] Because singular values are all equal
Why: Small singular values contribute little to the picture.

### What must you do to data before PCA?
- [ ] Sort it
- [x] Subtract the mean of each feature (centre it)
- [ ] Square every entry
- [ ] Nothing
Why: Otherwise the first direction mostly points toward the mean rather than along the spread.

### What does the rank-$k$ approximation $A_k$ keep?
- [ ] The first $k$ rows of $A$
- [x] The first $k$ terms $\sigma_i\mathbf{u}_i\mathbf{v}_i^T$
- [ ] The $k$ largest entries of $A$
- [ ] Every $k$-th pixel
Why: Those are the $k$ most important pieces of the matrix.

### What does NumPy's `np.linalg.svd(A)` return?
- [ ] The determinant
- [x] $U$, the singular values and $V^T$
- [ ] The inverse of $A$
- [ ] The eigenvalues of $A$
Why: Labs use it to compress images by keeping the top singular values.
