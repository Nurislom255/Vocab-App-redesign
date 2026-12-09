---
title: PCA and dimensionality reduction
word: principal component
week: 4
topic: PCA and dimensionality reduction
tier: hard
minutes: 9
---
## Core idea

A gene-expression study may measure 20,000 genes in 100 patients; an EEG cap records 64 channels at once. Most of those variables move together. **Principal component analysis** (PCA) finds a few new axes that capture most of the variation, so you can plot, cluster and model the data in 2 or 10 dimensions instead of 20,000.

## Variance and covariance

For centred data X (m samples × n variables):
- **Variance** of a variable: average squared deviation from its mean (divide by m − 1).
- **Covariance** of two variables: $\text{cov}(x, y) = \frac{1}{m-1}\sum (x_i - \bar{x})(y_i - \bar{y})$. Positive: they rise together; negative: one rises as the other falls.
- **Covariance matrix** $S = \frac{1}{m-1}X^\top X$: variances on the diagonal, covariances off it; symmetric, n × n.
- **Correlation** $r = \text{cov}/(s_x s_y)$, between −1 and 1. PCA on standardised data uses the correlation matrix, so measurements in different units count equally.

## Principal components

PCA is the eigen-decomposition of S (week 3):
- The **eigenvectors** are the principal component directions (**loadings**), orthogonal to each other.
- The **eigenvalues** are the variances along those directions, sorted largest first.
- **Proportion of variance explained** by PC k = λ_k / Σλ. The total Σλ equals the trace of S, the sum of the original variances.
- **Scores**: each sample's coordinates on the new axes, XV.

## How many components?

- **Scree plot**: eigenvalues in order; keep components before the "elbow".
- **Cumulative variance**: keep enough for, say, 80–95 %.
- **Kaiser rule** (correlation matrix): keep components with λ > 1.

## Using PCA

- **Gene expression**: plot PC1 vs PC2 to see whether tumour and normal samples separate, or whether a **batch effect** dominates. Loadings show which genes drive each PC.
- **EEG/ECG**: remove artefacts (eye blinks often load on one component), compress channels.
- **Imaging**: eigenfaces and shape models.
- **Preprocessing** for regression or classification when variables are strongly correlated.

**Limitations**: linear only; sensitive to scaling and outliers; components can be hard to interpret; directions with the most variance are not always the ones that matter clinically. Non-linear alternatives (t-SNE, UMAP) are for visualisation, not for distances or loadings.

In Python: `sklearn.decomposition.PCA(n_components=2).fit_transform(X)`; `explained_variance_ratio_` gives the proportions.

## Example

Three standardised blood markers have correlation-matrix eigenvalues 2.1, 0.6 and 0.3 (sum = 3, the number of variables). PC1 explains 2.1/3 = 70 %; PC1 + PC2 explain 90 %. The Kaiser rule keeps one component; a 90 % target keeps two.

## Recap

- Covariance matrix S = XᵀX/(m − 1); correlation for different units.
- PCs = eigenvectors of S; variances = eigenvalues; explained proportion λ_k/Σλ.
- Choose by scree elbow, cumulative variance or Kaiser (λ > 1).
- Uses: omics, EEG artefacts, compression; limits: linear, scale- and outlier-sensitive.

## Check yourself

### What does the first principal component represent?
- [x] The direction of greatest variance in the data
- [ ] The first variable measured
- [ ] The mean of all variables
Why: The eigenvector with the largest eigenvalue.

### Why standardise before PCA when variables have different units?
- [x] Otherwise variables with large numerical ranges dominate
- [ ] PCA needs integers
- [ ] To remove the mean only
Why: Use the correlation matrix.

## Final test

### Eigenvalues of a covariance matrix are [[a]], [[b]] and [[c]]. What proportion of variance does PC1 explain?
Given: a = 5..12; b = 2..4; c = 1..1
- [x] [[round(100*a/(a + b + c), 1)]] %
- [ ] [[round(100*a/(b + c), 1)]] %
- [ ] [[round(100/3, 1)]] %
- [ ] [[round(100*(a + b)/(a + b + c), 1)]] %
Why: [[a]] / ([[a]] + [[b]] + [[c]]).

### Correlation-matrix eigenvalues of [[n]] standardised variables: PC1 = [[l1]], PC2 = [[l2]]. What cumulative variance do the first two explain?
Given: n = 4..10; l1 = one of 1.8, 2.2, 2.5, 3; l2 = one of 0.9, 1.1, 1.3
Require: l1 + l2 < n
- [x] [[round(100*(l1 + l2)/n, 1)]] %
- [ ] [[round(100*l1/n, 1)]] %
- [ ] [[round(100*(l1 + l2)/(l1 + l2 + 1), 1)]] %
- [ ] [[round(l1 + l2, 1)]] %
Why: The eigenvalues of a correlation matrix sum to the number of variables, [[n]].

### Two variables have covariance [[c]] and standard deviations [[s1]] and [[s2]]. What is their correlation?
Given: s1 = one of 2, 4, 5, 10; s2 = one of 1, 3, 6, 8; r0 = one of -0.8, -0.5, -0.2, 0.3, 0.6, 0.9; c = round(r0*s1*s2, 2)
- [x] [[round(c/(s1*s2), 2)]]
- [ ] [[round(c/(s1 + s2), 2)]]
- [ ] [[round(c*s1*s2, 1)]]
- [ ] [[round(c/sqrt(s1*s2), 2)]]
Why: r = cov / (s₁s₂).

### A dataset has [[n]] variables with variances summing to [[t]]. PCA keeps components until [[p]] % of variance is retained. What total eigenvalue must the kept components reach?
Given: n = one of 10, 20, 50; t = one of 40, 80, 120, 200; p = one of 80, 90, 95
- [x] [[t*p/100]]
- [ ] [[n*p/100]]
- [ ] [[t]]
- [ ] [[round(t*p/100/n, 2)]]
Why: The eigenvalues sum to the total variance, [[t]].

### Eigenvalues of a correlation matrix: [[a]], [[b]], [[c]], [[d]] (sum 4). How many components does the Kaiser rule keep?
Given: a = one of 1.9, 2.2, 2.6; b = one of 0.7, 1.2; c = round(min(0.9, (4 - a - b)*0.65), 2); d = round(4 - a - b - c, 2)
Require: d > 0 and c >= d
- [x] [[if(b > 1, 2, 1)]]
- [ ] [[if(b > 1, 1, 2)]]
- [ ] 4
- [ ] 0
Why: Keep eigenvalues above 1.

### What is a covariance matrix?
- [x] A symmetric matrix of variances on the diagonal and covariances off it
- [ ] The data matrix itself
- [ ] A matrix of ones
- [ ] A list of means
Why: S = XᵀX/(m − 1) for centred X.

### What are PCA loadings?
- [x] The weights of the original variables in each principal component
- [ ] The sample coordinates
- [ ] The eigenvalues
- [ ] The means
Why: Elements of the eigenvectors.

### What are PCA scores?
- [x] Each sample's coordinates along the principal components
- [ ] The eigenvalues
- [ ] The variable weights
- [ ] p-values
Why: XV.

### What does a scree plot show?
- [x] Eigenvalues in decreasing order, to choose how many components to keep
- [ ] Raw data
- [ ] A histogram
- [ ] Residuals
Why: Look for the elbow.

### Are principal components correlated with each other?
- [x] No, they are orthogonal and uncorrelated
- [ ] Yes, strongly
- [ ] Only the first two
- [ ] It depends on units
Why: Eigenvectors of a symmetric matrix.

### What is a batch effect?
- [x] Variation caused by processing samples in different batches, not by biology
- [ ] A treatment effect
- [ ] A disease subtype
- [ ] A random error in one sample
Why: Often visible as separation on PC1.

### What is a limitation of PCA?
- [x] It only finds linear structure and is sensitive to outliers and scaling
- [ ] It needs more samples than any method
- [ ] It works only for two variables
- [ ] It always removes the useful signal
Why: Consider robust or non-linear methods.

### What does a covariance of zero mean?
- [x] No linear relationship between the two variables
- [ ] They are identical
- [ ] They are perfectly correlated
- [ ] One variable is constant
Why: They may still be related non-linearly.

### How is PCA used on EEG data?
- [x] To isolate and remove artefacts like eye blinks and reduce channels
- [ ] To amplify signals
- [ ] To sequence DNA
- [ ] To compute heart rate only
Why: Artefacts often load on one component.

### What does PCA use from the covariance matrix?
- [x] Its eigenvalues and eigenvectors
- [ ] Its determinant only
- [ ] Its inverse
- [ ] Its first row
Why: Eigen-decomposition.

### When is t-SNE or UMAP preferred over PCA?
- [x] For visualising non-linear clusters, not for measuring distances or loadings
- [ ] For computing explained variance
- [ ] For linear regression
- [ ] Never
Why: They distort global distances.

### What do the eigenvalues of a covariance matrix sum to?
- [x] The total variance (the trace)
- [ ] One
- [ ] The number of samples
- [ ] Zero
Why: Variance is redistributed, not lost.
