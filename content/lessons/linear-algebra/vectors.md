---
title: Vectors, dot products and length
word: vector
week: 1
topic: Vectors
tier: hard
minutes: 6
---
## Core idea

A **vector** is an ordered list of numbers. In the plane, $\mathbf{v} = (3, 4)$ is an arrow 3 steps right and 4 up; in data science, a vector can just as well hold the pixel values of an image or a student's marks in five subjects. The set of all vectors with $n$ numbers is called $\mathbb{R}^n$. Linear algebra is the study of what you can do with such lists: add them, scale them, measure them and compare their directions.

## Adding and scaling

Both work **entry by entry**:

$$\begin{bmatrix} 1 \\ 2 \end{bmatrix} + \begin{bmatrix} 3 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ 1 \end{bmatrix} \qquad 3\begin{bmatrix} 1 \\ 2 \end{bmatrix} = \begin{bmatrix} 3 \\ 6 \end{bmatrix}$$

Geometrically, $\mathbf{u} + \mathbf{v}$ puts the arrows head to tail; $c\mathbf{v}$ stretches the arrow by $c$ (and flips it if $c < 0$). Only vectors of the **same size** can be added. A sum of scaled vectors such as $2\mathbf{u} - 3\mathbf{v}$ is a **linear combination**, the most important idea of the whole course.

## The dot product

The **dot product** multiplies matching entries and adds the results. It gives a **number**, not a vector:

$$\mathbf{u} \cdot \mathbf{v} = u_1v_1 + u_2v_2 + \dots + u_nv_n$$

For $\mathbf{u} = (1, 2, 3)$ and $\mathbf{v} = (4, -5, 6)$: $\mathbf{u}\cdot\mathbf{v} = 4 - 10 + 18 = 12$.

## Length (norm)

The **length** or **norm** of a vector comes from Pythagoras:

$$\|\mathbf{v}\| = \sqrt{\mathbf{v}\cdot\mathbf{v}} = \sqrt{v_1^2 + v_2^2 + \dots + v_n^2}$$

So $\|(3, 4)\| = \sqrt{9 + 16} = 5$. A vector of length 1 is a **unit vector**. Dividing any nonzero vector by its length gives the unit vector in its direction: $(3, 4)/5 = (\tfrac35, \tfrac45)$.

## Angles

The dot product also measures how much two vectors point the same way:

$$\cos\theta = \frac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\,\|\mathbf{v}\|}$$

- $\mathbf{u}\cdot\mathbf{v} > 0$: the angle is less than 90°.
- $\mathbf{u}\cdot\mathbf{v} = 0$: the vectors are **perpendicular** (orthogonal).
- $\mathbf{u}\cdot\mathbf{v} < 0$: the angle is more than 90°.

Search engines and recommenders use exactly this "cosine similarity" to compare documents stored as long vectors of word counts.

## In code

```python
import numpy as np
u = np.array([1, 2, 3]); v = np.array([4, -5, 6])
print(u + v, 2*u)            # [5 -3 9] [2 4 6]
print(u @ v)                 # 12, the dot product
print(np.linalg.norm(u))     # 3.741..., the length
```

## Recap

- Vectors in $\mathbb{R}^n$ add and scale entry by entry; $a\mathbf{u} + b\mathbf{v}$ is a linear combination.
- Dot product: multiply matching entries, add; the result is a number.
- Length $\|\mathbf{v}\| = \sqrt{\mathbf{v}\cdot\mathbf{v}}$; unit vector $\mathbf{v}/\|\mathbf{v}\|$.
- $\cos\theta = \dfrac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$; a zero dot product means perpendicular.

## Check yourself

### What kind of object is $\mathbf{u}\cdot\mathbf{v}$?
- [x] A number
- [ ] A vector
- [ ] A matrix
Why: Matching entries are multiplied and the products are added into one number.

### What is the length of $(6, 8)$?
- [ ] 14
- [x] 10
- [ ] 100
Why: $\sqrt{36 + 64} = \sqrt{100} = 10$.

### Two nonzero vectors have a dot product of 0. What is the angle between them?
- [ ] 0°
- [x] 90°
- [ ] 180°
Why: $\cos\theta = 0$, so the vectors are perpendicular.

## Final test

### $\mathbf{u} = ([[a]], [[b]], [[c]])$ and $\mathbf{v} = ([[d]], [[f]], [[g]])$. What is $[[k]]\mathbf{u} + \mathbf{v}$?
Given: a = -5..5; b = -5..5; c = -5..5; d = -5..5; f = -5..5; g = -5..5; k = 2..4
- [x] $([[k*a + d]], [[k*b + f]], [[k*c + g]])$
- [ ] $([[k*(a + d)]], [[k*(b + f)]], [[k*(c + g)]])$
- [ ] $([[a + k*d]], [[b + k*f]], [[c + k*g]])$
- [ ] $([[k*a - d]], [[k*b - f]], [[k*c - g]])$
Why: Scale $\mathbf{u}$ by [[k]] first, then add $\mathbf{v}$ entry by entry: $([[k*a]] [[+d]], [[k*b]] [[+f]], [[k*c]] [[+g]])$.

### What is $([[a]], [[b]], [[c]]) \cdot ([[d]], [[f]], [[g]])$?
Given: a = -6..6; b = -6..6; c = -6..6; d = -6..6; f = -6..6; g = -6..6
- [x] $[[a*d + b*f + c*g]]$
- [ ] $[[a*d + b*f]]$
- [ ] $([[a*d]], [[b*f]], [[c*g]])$
- [ ] $[[a + b + c + d + f + g]]$
Why: Multiply matching entries and add: $[[a*d]] [[+b*f]] [[+c*g]] = [[a*d + b*f + c*g]]$. The result is a number, not a vector.

### What is the length of $\mathbf{v} = ([[x]], [[y]])$?
Given: t = 0..4; s = one of 1, -1; r = one of 1, -1; x = s*pick(t, 3, 5, 6, 8, 7); y = r*pick(t, 4, 12, 8, 15, 24)
- [x] $[[pick(t, 5, 13, 10, 17, 25)]]$
- [ ] $[[abs(x) + abs(y)]]$
- [ ] $[[x^2 + y^2]]$
- [ ] $\sqrt{[[abs(x) + abs(y)]]}$
Why: $\|\mathbf{v}\| = \sqrt{[[x^2]] + [[y^2]]} = \sqrt{[[x^2 + y^2]]} = [[pick(t, 5, 13, 10, 17, 25)]]$.

### What is the cosine of the angle between $\mathbf{u} = ([[a]], [[b]])$ and $\mathbf{v} = ([[c]], [[d]])$?
Given: a = -4..4; b = -4..4; c = -4..4; d = -4..4
Require: a*c + b*d != 0 and a*a + b*b > 0 and c*c + d*d > 0
- [x] $[[round((a*c + b*d)/(sqrt(a*a + b*b)*sqrt(c*c + d*d)), 3)]]$
- [ ] $[[a*c + b*d]]$
- [ ] $[[round((a*c + b*d)/(a*a + b*b + c*c + d*d), 3)]]$
- [ ] $[[round((a*c + b*d)/(sqrt(a*a + b*b) + sqrt(c*c + d*d)), 3)]]$
Why: $\mathbf{u}\cdot\mathbf{v} = [[a*c + b*d]]$, $\|\mathbf{u}\| = \sqrt{[[a*a + b*b]]}$, $\|\mathbf{v}\| = \sqrt{[[c*c + d*d]]}$, so $\cos\theta = \dfrac{[[a*c + b*d]]}{\sqrt{[[a*a + b*b]]}\sqrt{[[c*c + d*d]]}} \approx [[round((a*c + b*d)/(sqrt(a*a + b*b)*sqrt(c*c + d*d)), 3)]]$.

### For which $k$ are $([[a]], [[b]])$ and $([[c]], k)$ perpendicular?
Given: a = -6..6 not 0; b = -6..6 not 0; c = -6..6 not 0
Require: abs(a) != abs(b)
- [x] $k = [[frac(-a*c, b)]]$
- [ ] $k = [[frac(a*c, b)]]$
- [ ] $k = [[frac(-b*c, a)]]$
- [ ] $k = [[frac(-a, b*c)]]$
Why: Perpendicular means a zero dot product: $[[a]] \cdot [[c]] + [[b]]k = 0$, so $k = [[frac(-a*c, b)]]$.

### What is the unit vector in the direction of $([[x]], [[y]])$?
Given: t = 0..3; s = one of 1, -1; x = s*pick(t, 3, 5, 8, 6); y = pick(t, 4, 12, 15, 8)
- [x] $\left([[frac(x, pick(t, 5, 13, 17, 10))]], [[frac(y, pick(t, 5, 13, 17, 10))]]\right)$
- [ ] $\left([[frac(x, abs(x) + y)]], [[frac(y, abs(x) + y)]]\right)$
- [ ] $\left([[frac(x, pick(t, 25, 169, 289, 100))]], [[frac(y, pick(t, 25, 169, 289, 100))]]\right)$
- [ ] $([[x*pick(t, 5, 13, 17, 10)]], [[y*pick(t, 5, 13, 17, 10)]])$
Why: The length is $\sqrt{[[x^2]] + [[y^2]]} = [[pick(t, 5, 13, 17, 10)]]$; divide each entry by it.

### What is a linear combination of $\mathbf{u}$ and $\mathbf{v}$?
- [ ] $\mathbf{u}\cdot\mathbf{v}$
- [x] A sum $a\mathbf{u} + b\mathbf{v}$ with numbers $a$ and $b$
- [ ] The angle between them
- [ ] Only $\mathbf{u} + \mathbf{v}$
Why: Scaling and adding are the two basic operations; combining them gives linear combinations.

### What does multiplying a vector by $-1$ do?
- [x] Reverses its direction and keeps its length
- [ ] Makes it perpendicular
- [ ] Sets it to zero
- [ ] Doubles its length
Why: Every entry changes sign, so the arrow points the opposite way.

### Can $(1, 2)$ and $(1, 2, 3)$ be added?
- [ ] Yes, giving $(2, 4, 3)$
- [x] No, they have different sizes
- [ ] Yes, giving $(2, 4)$
- [ ] Only with a dot product
Why: Addition is entry by entry, so both vectors must be in the same $\mathbb{R}^n$.

### What is a unit vector?
- [ ] A vector with all entries 1
- [x] A vector of length 1
- [ ] The zero vector
- [ ] A vector with one entry
Why: $(1, 1)$ has length $\sqrt{2}$, so it is not a unit vector.

### The dot product of two vectors is negative. What does that say about the angle between them?
- [ ] It is less than 90°
- [ ] It is exactly 90°
- [x] It is more than 90°
- [ ] Nothing
Why: The dot product has the sign of $\cos\theta$, which is negative between 90° and 180°.

### How is a vector's length related to the dot product?
- [x] $\|\mathbf{v}\| = \sqrt{\mathbf{v}\cdot\mathbf{v}}$
- [ ] $\|\mathbf{v}\| = \mathbf{v}\cdot\mathbf{v}$
- [ ] $\|\mathbf{v}\| = 2\,\mathbf{v}\cdot\mathbf{v}$
- [ ] They are unrelated
Why: $\mathbf{v}\cdot\mathbf{v}$ is the sum of the squares of the entries: Pythagoras without the square root.

### In NumPy, what does `u @ v` compute for two 1-D arrays?
- [ ] The entry-by-entry product
- [x] The dot product
- [ ] The length of `u`
- [ ] The sum `u + v`
Why: For vectors, `@` gives the dot product; `u * v` multiplies entry by entry.

### Why is cosine similarity useful for comparing documents?
- [ ] It counts the words in a document
- [x] It compares the directions of their word-count vectors, ignoring their lengths
- [ ] It sorts documents by length
- [ ] It adds the documents together
Why: A long and a short text about the same topic point in a similar direction.
