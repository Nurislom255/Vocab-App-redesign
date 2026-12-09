---
title: Clustering and dimensionality reduction
word: clustering
week: 6
topic: k-means, hierarchical clustering and principal component analysis
tier: full
minutes: 6
---
## Core idea

Most data has no labels. **Unsupervised learning** still finds useful structure: **clustering** groups similar examples (customer segments, similar documents), and **dimensionality reduction** compresses many features into a few that keep most of the information, for visualisation, speed or noise removal.

## k-means

k-means splits the data into $k$ clusters, each represented by its **centroid** (mean point):

1. Choose $k$ initial centroids (e.g. random examples; **k-means++** spreads them out).
2. **Assign** each point to its nearest centroid.
3. **Update** each centroid to the mean of its assigned points.
4. Repeat 2–3 until assignments stop changing.

It minimises the **inertia**: the sum of squared distances from points to their centroids. It always converges, but possibly to a local optimum, so it's run several times. You choose $k$, for example with the **elbow method** (plot inertia against $k$ and look for the bend) or the **silhouette score**. k-means assumes round, similar-sized clusters and needs scaled features.

## Hierarchical clustering

**Agglomerative** clustering starts with every point as its own cluster and repeatedly merges the two closest clusters, recording the merges in a tree called a **dendrogram**. Cutting the dendrogram at some height gives any number of clusters. "Closest" depends on the **linkage**: single (nearest points), complete (farthest points) or average. **DBSCAN** is another option: it grows clusters from dense regions, finds arbitrary shapes and labels isolated points as noise.

## Principal component analysis

**PCA** finds new axes, the **principal components**, ordered by how much of the data's variance they capture. The first lies along the direction of greatest spread, the second is perpendicular to it with the next most, and so on. Each component's **explained variance ratio** is its eigenvalue (of the covariance matrix) divided by the sum of all eigenvalues. Keeping the first few components that together explain, say, 95 % of the variance compresses the data with little loss. Standardise features first, or the feature with the largest units dominates.

## Worked example

Points $(1, 1), (2, 1), (8, 9)$; centroids $c_1 = (1, 2)$, $c_2 = (7, 7)$. $(1,1)$ and $(2,1)$ go to $c_1$, $(8,9)$ to $c_2$. Update: $c_1 = (1.5, 1)$, $c_2 = (8, 9)$. PCA eigenvalues 5, 3, 1.5, 0.5: the first two components explain $8/10 = 80\%$.

## Recap

- k-means: assign to the nearest centroid, move centroids to means, repeat; minimises inertia; choose $k$ by elbow or silhouette.
- Agglomerative clustering, dendrograms, linkage; DBSCAN for dense shapes and noise.
- PCA: orthogonal directions of maximum variance; explained variance ratio = eigenvalue ÷ total.

## Check yourself

### What does k-means do in its update step?
- [x] Moves each centroid to the mean of the points assigned to it
- [ ] Assigns points randomly
- [ ] Removes outliers
Why: Then the points are reassigned.

### What is a dendrogram?
- [ ] A k-means plot
- [x] A tree showing the order in which clusters were merged
- [ ] A neural network
Why: Cutting it gives clusters.

### What does the first principal component capture?
- [ ] The smallest variance
- [x] The direction of greatest variance in the data
- [ ] The labels
Why: Later components capture less.

## Final test

### Centroids are $c_1 = ([[c1x]], [[c1y]])$ and $c_2 = ([[c2x]], [[c2y]])$. In the k-means assignment step, which centroid does the point $([[px]], [[py]])$ join?
Given: c1x = 0..10; c1y = 0..10; c2x = 0..10; c2y = 0..10; px = 0..10; py = 0..10
Require: (c1x - c2x)^2 + (c1y - c2y)^2 >= 8 and abs(((px - c1x)^2 + (py - c1y)^2) - ((px - c2x)^2 + (py - c2y)^2)) >= 3
- [x] [[if((px - c1x)^2 + (py - c1y)^2 < (px - c2x)^2 + (py - c2y)^2, "c₁", "c₂")]]
- [ ] [[if((px - c1x)^2 + (py - c1y)^2 < (px - c2x)^2 + (py - c2y)^2, "c₂", "c₁")]]
- [ ] Both, equally
- [ ] Neither; it becomes a new centroid
Why: Squared distances: to $c_1$ [[(px - c1x)^2 + (py - c1y)^2]], to $c_2$ [[(px - c2x)^2 + (py - c2y)^2]]. The point joins the nearer one.

### A cluster's points are $([[x1]], [[y1]])$, $([[x2]], [[y2]])$ and $([[x3]], [[y3]])$. Where does k-means move its centroid?
Given: x1 = 0..12; y1 = 0..12; x2 = 0..12; y2 = 0..12; x3 = 0..12; y3 = 0..12
Require: (x1 + x2 + x3) % 3 == 0 and (y1 + y2 + y3) % 3 == 0 and x1 != x2 and y2 != y3
- [x] ([[(x1 + x2 + x3)/3]], [[(y1 + y2 + y3)/3]])
- [ ] ([[x1 + x2 + x3]], [[y1 + y2 + y3]])
- [ ] ([[(y1 + y2 + y3)/3]], [[(x1 + x2 + x3)/3]])
- [ ] ([[(min(x1, min(x2, x3)) + max(x1, max(x2, x3)))/2]], [[(min(y1, min(y2, y3)) + max(y1, max(y2, y3)))/2 + 1]])
Why: The centroid is the mean: $x = [[x1 + x2 + x3]]/3$, $y = [[y1 + y2 + y3]]/3$.

### PCA on standardised data gives eigenvalues [[e1]], [[e2]], [[e3]] and [[e4]]. What fraction of the variance do the first [[pick(t, "one component explains", "two components explain together")]]?
Given: t = 0..1; e1 = 5..12; e2 = 2..5; e3 = 1..2; e4 = one of 0.2, 0.5, 1
Require: e2 < e1
- [x] [[round(100*pick(t, e1, e1 + e2)/(e1 + e2 + e3 + e4), 1)]] %
- [ ] [[round(100*pick(t, e1, e1 + e2)/(e1 + e2 + e3 + e4 + 4), 1)]] %
- [ ] [[round(100*pick(t, e1/(e1 + e2), (e1 + e2)/(e1 + e2 + e3)), 1)]] %
- [ ] [[round(100*pick(t, e2, e3 + e4)/(e1 + e2 + e3 + e4), 1)]] %
Why: Explained variance ratio = kept eigenvalues ÷ all eigenvalues: [[pick(t, e1, e1 + e2)]] / [[e1 + e2 + e3 + e4]].

### PCA's explained variance ratios are [[r1]] %, [[r2]] %, [[r3]] %, [[r4]] % and [[100 - r1 - r2 - r3 - r4]] %. How many components are needed to keep at least [[th]] % of the variance?
Given: r1 = 35..60; r2 = 15..25; r3 = 8..14; r4 = 4..7; th = one of 70, 80, 90
Require: 100 - r1 - r2 - r3 - r4 < r4 and r1 + r2 + r3 + r4 < 100 and r1 + r2 != th and r1 + r2 + r3 != th and r1 != th
- [x] [[if(r1 >= th, 1, if(r1 + r2 >= th, 2, if(r1 + r2 + r3 >= th, 3, if(r1 + r2 + r3 + r4 >= th, 4, 5))))]]
- [ ] [[if(r1 >= th, 2, if(r1 + r2 >= th, 3, if(r1 + r2 + r3 >= th, 4, if(r1 + r2 + r3 + r4 >= th, 5, 1))))]]
- [ ] [[if(r1 >= th, 3, if(r1 + r2 >= th, 1, if(r1 + r2 + r3 >= th, 2, if(r1 + r2 + r3 + r4 >= th, 3, 4))))]]
- [ ] [[if(r1 >= th, 4, if(r1 + r2 >= th, 4, if(r1 + r2 + r3 >= th, 5, if(r1 + r2 + r3 + r4 >= th, 2, 3))))]]
Why: Cumulative: [[r1]] %, [[r1 + r2]] %, [[r1 + r2 + r3]] %, [[r1 + r2 + r3 + r4]] %. Stop at the first that reaches [[th]] %.

### Which method fits best: [[pick(t, "split customers into exactly 4 segments of round, similar-sized groups", "build a tree of nested groups of species and decide later how many groups to keep", "find irregularly shaped dense regions of GPS points and flag isolated points as noise", "compress 300 correlated sensor features into 10 while keeping 95 % of the variance", "group news articles into 10 topics, with k chosen by the elbow method", "show how documents merge into larger and larger groups in a dendrogram", "detect clusters of crime locations of any shape, ignoring scattered single incidents", "plot 50-dimensional data in 2-D along its directions of greatest spread")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "k-means", "Agglomerative (hierarchical) clustering", "DBSCAN", "PCA")]]
- [ ] [[pick((L + 1) % 4, "k-means", "Agglomerative (hierarchical) clustering", "DBSCAN", "PCA")]]
- [ ] [[pick((L + 2) % 4, "k-means", "Agglomerative (hierarchical) clustering", "DBSCAN", "PCA")]]
- [ ] [[pick((L + 3) % 4, "k-means", "Agglomerative (hierarchical) clustering", "DBSCAN", "PCA")]]
Why: k-means for a fixed number of round clusters; hierarchical for a dendrogram; DBSCAN for dense shapes and noise; PCA reduces dimensions.

### What does k-means minimise?
- [ ] The number of clusters
- [x] Inertia: the sum of squared distances from points to their centroids
- [ ] The number of features
- [ ] Accuracy
Why: Each step can only lower it.

### Why run k-means several times with different starts?
- [ ] It's random and never converges
- [x] It can converge to a poor local optimum, so the best run is kept
- [ ] To find more clusters
- [ ] To compute PCA
Why: k-means++ initialisation also helps.

### How does the elbow method choose k?
- [x] Plot inertia against k and pick the point where improvement slows sharply
- [ ] Choose the k with zero inertia
- [ ] Always pick k = 2
- [ ] Choose k equal to the number of features
Why: Inertia always falls as k grows, so look for the bend.

### Why standardise features before PCA?
- [ ] PCA needs integers
- [x] Otherwise the feature with the largest units dominates the variance
- [ ] It removes labels
- [ ] It makes PCA supervised
Why: Variance depends on the measurement scale.

### What does single linkage measure between two clusters?
- [ ] The distance between their farthest points
- [x] The distance between their closest points
- [ ] The distance between their centroids' squares
- [ ] The number of points
Why: Complete linkage uses the farthest points.

### What can DBSCAN do that k-means can't?
- [ ] Use labels
- [x] Find clusters of arbitrary shape and mark noise points
- [ ] Run without any parameters
- [ ] Compute principal components
Why: It grows clusters from dense regions.

### Are principal components correlated with each other?
- [ ] Yes, strongly
- [x] No; they are orthogonal and uncorrelated
- [ ] Only the first two
- [ ] It depends on k
Why: Each new component is perpendicular to the previous ones.

### What is a use of dimensionality reduction?
- [ ] Adding more features
- [x] Visualising data in 2-D, speeding up models and removing noise
- [ ] Labelling data
- [ ] Making clusters larger
Why: Fewer features keep most of the information.

### Why is clustering called unsupervised?
- [ ] Nobody supervises the computer
- [x] It uses no labels; groups come from similarity alone
- [ ] It has no parameters
- [ ] It doesn't use data
Why: There's no "right answer" column.

### What does a high silhouette score mean?
- [x] Points are close to their own cluster and far from others
- [ ] There are many clusters
- [ ] The clusters overlap heavily
- [ ] k is too large
Why: It ranges from −1 to 1.
