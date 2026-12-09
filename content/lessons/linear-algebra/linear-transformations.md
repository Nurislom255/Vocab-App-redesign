---
title: Linear transformations and graphics
word: linear transformation
week: 9
topic: Linear transformations
tier: hard
minutes: 6
---
## Core idea

A matrix is not just a table of numbers: it is a **machine that moves vectors**. Multiplying every point of a picture by the same matrix rotates, stretches, flips or slants the whole picture. Every game engine and graphics card does this millions of times per second. Such maps are called **linear transformations**.

## What makes a map linear

A transformation $T$ is **linear** if it respects addition and scaling:

$$T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})$$

Consequences: $T(\mathbf{0}) = \mathbf{0}$, straight lines stay straight, and evenly spaced grid lines stay evenly spaced. A shift such as $T(\mathbf{x}) = \mathbf{x} + (1, 0)$ moves the origin, so it is **not** linear. (Graphics handles shifts with a trick called homogeneous coordinates.)

## The matrix of a transformation

Every linear map of $\mathbb{R}^n$ is multiplication by a matrix, and the matrix is easy to find: **its columns are the images of the standard basis vectors**. If $T(\mathbf{e}_1) = (a, c)$ and $T(\mathbf{e}_2) = (b, d)$, then

$$T(\mathbf{x}) = \begin{bmatrix} a & b \\ c & d \end{bmatrix}\mathbf{x}$$

because $\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2$ and $T$ keeps that combination.

## The standard moves

- **Scaling**: $\begin{bmatrix} s & 0 \\ 0 & t \end{bmatrix}$ stretches $x$ by $s$ and $y$ by $t$. A negative entry also flips.
- **Rotation** by angle $\theta$ counterclockwise: $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. By 90°: $(x, y) \mapsto (-y, x)$; by 180°: $(x, y) \mapsto (-x, -y)$; by 270°: $(x, y) \mapsto (y, -x)$.
- **Shear**: $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ slides each point sideways by $k$ times its height: $(x, y) \mapsto (x + ky, y)$. It turns a square into a slanted parallelogram, like italic text.
- **Reflection** across the $x$-axis: $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.

## Combining moves

Doing $S$ first and then $R$ is the matrix product $RS$: the **right-most matrix acts first**. Order matters: scaling then rotating usually differs from rotating then scaling. A whole chain of moves can be multiplied into one matrix once, then applied to every vertex of a 3D model.

Every transformation scales areas by $|\det A|$: a shape of area 5 becomes area $5|\det A|$. Rotations and shears keep area ($\det = 1$).

## Worked example

Scale by 2 in $x$, then rotate 90°: $(3, 1) \mapsto (6, 1) \mapsto (-1, 6)$. As one matrix, $RS = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 2 & 0 \end{bmatrix}$, which sends $(3, 1)$ to $(-1, 6)$ too.

## Recap

- Linear: $T(\mathbf{u} + \mathbf{v}) = T\mathbf{u} + T\mathbf{v}$, $T(c\mathbf{u}) = cT\mathbf{u}$; $T(\mathbf{0}) = \mathbf{0}$.
- Matrix columns = images of $\mathbf{e}_1, \mathbf{e}_2, \dots$
- Scaling, rotation, shear, reflection matrices; $RS$ means $S$ first.
- Areas scale by $|\det A|$.

## Check yourself

### Is $T(\mathbf{x}) = \mathbf{x} + (2, 0)$ linear?
- [ ] Yes
- [x] No
- [ ] Only for positive $\mathbf{x}$
Why: $T(\mathbf{0}) = (2, 0) \neq \mathbf{0}$.

### Where does a 180° rotation send $(x, y)$?
- [ ] $(y, x)$
- [x] $(-x, -y)$
- [ ] $(-y, x)$
Why: Half a turn points every vector the opposite way.

### In $RS\mathbf{x}$, which transformation acts first?
- [ ] $R$
- [x] $S$
- [ ] Both at once
Why: $S$ is next to $\mathbf{x}$: $R(S\mathbf{x})$.

## Final test

### The scaling $\begin{bmatrix} [[s]] & 0 \\ 0 & [[t]] \end{bmatrix}$ is applied to $([[x]], [[y]])$. Where does the point go?
Given: s = -3..4 not 0; t = -3..4 not 0; x = -6..6 not 0; y = -6..6 not 0
Require: s != t and x != y and abs(s) != 1
- [x] $([[s*x]], [[t*y]])$
- [ ] $([[t*x]], [[s*y]])$
- [ ] $([[s*x + t*y]], 0)$
- [ ] $([[x + s]], [[y + t]])$
Why: The first coordinate is scaled by [[s]], the second by [[t]]: $([[s]] \cdot [[x]], [[t]] \cdot [[y]])$.

### Rotate $([[x]], [[y]])$ by $[[pick(r, 90, 180, 270)]]°$ counterclockwise about the origin.
Given: r = 0..2; x = -6..6 not 0; y = -6..6 not 0
Require: abs(x) != abs(y)
- [x] $([[pick(r, -y, -x, y)]], [[pick(r, x, -y, -x)]])$
- [ ] $([[pick(r, y, -y, -y)]], [[pick(r, -x, -x, x)]])$
- [ ] $([[pick(r, -x, y, -x)]], [[pick(r, -y, x, -y)]])$
- [ ] $([[y]], [[x]])$
Why: A [[pick(r, 90, 180, 270)]]° rotation sends $(x, y)$ to [[pick(r, "$(-y, x)$", "$(-x, -y)$", "$(y, -x)$")]].

### Apply the shear $\begin{bmatrix} 1 & [[k]] \\ 0 & 1 \end{bmatrix}$ to $([[x]], [[y]])$.
Given: k = -4..4 not 0; x = -6..6; y = -6..6 not 0
Require: abs(k) != 1 and x != y
- [x] $([[x + k*y]], [[y]])$
- [ ] $([[x]], [[y + k*x]])$
- [ ] $([[x + k]], [[y]])$
- [ ] $([[k*x + y]], [[y]])$
Why: The shear adds [[k]] times the height to $x$: $[[x]] [[+k*y]] = [[x + k*y]]$; $y$ stays [[y]].

### A linear map sends $\mathbf{e}_1$ to $([[a]], [[c]])$ and $\mathbf{e}_2$ to $([[b]], [[d]])$. What is its matrix?
Given: a = -6..6; b = -6..6; c = -6..6; d = -6..6
Require: b != c and a != d
- [x] $\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[a]] & [[c]] \\ [[b]] & [[d]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[b]] & [[a]] \\ [[d]] & [[c]] \end{bmatrix}$
- [ ] $\begin{bmatrix} [[d]] & [[b]] \\ [[c]] & [[a]] \end{bmatrix}$
Why: The images of $\mathbf{e}_1$ and $\mathbf{e}_2$ are the **columns**: $([[a]], [[c]])$ first, $([[b]], [[d]])$ second.

### First scale $x$ by $[[s]]$ (and keep $y$), then rotate by 90° counterclockwise. Where does $([[x]], [[y]])$ end up?
Given: s = 2..4; x = -5..5 not 0; y = -5..5 not 0
Require: abs(x) != abs(y)
- [x] $([[-y]], [[s*x]])$
- [ ] $([[-s*y]], [[x]])$
- [ ] $([[s*x]], [[y]])$
- [ ] $([[-y]], [[x]])$
Why: Scaling gives $([[s*x]], [[y]])$; the 90° rotation sends $(u, v)$ to $(-v, u)$: $([[-y]], [[s*x]])$. Rotating first would give the second option.

### A shape of area $[[A]]$ is transformed by $\begin{bmatrix} [[a]] & [[b]] \\ [[c]] & [[d]] \end{bmatrix}$. What is its new area?
Given: A = 2..10; a = -5..5; b = -5..5; c = -5..5; d = -5..5
Require: a*d - b*c != 0 and abs(a*d - b*c) != 1 and abs(a*d - b*c) != abs(a + d) and abs(a*d - b*c) != abs(a*d + b*c)
- [x] $[[A*abs(a*d - b*c)]]$
- [ ] $[[A*abs(a + d)]]$
- [ ] $[[A]]$
- [ ] $[[A*abs(a*d + b*c)]]$
Why: Areas scale by $|\det| = |[[a*d]] - ([[b*c]])| = [[abs(a*d - b*c)]]$: $[[A]] \times [[abs(a*d - b*c)]] = [[A*abs(a*d - b*c)]]$.

### What two rules make a transformation linear?
- [x] $T(\mathbf{u} + \mathbf{v}) = T\mathbf{u} + T\mathbf{v}$ and $T(c\mathbf{u}) = cT\mathbf{u}$
- [ ] $T$ is one-to-one and onto
- [ ] $T$ keeps lengths and angles
- [ ] $T(\mathbf{u}) = \mathbf{u}$
Why: Respecting addition and scaling is the definition.

### How do you find the matrix of a linear map?
- [ ] Guess entries until it works
- [x] Put the images of the standard basis vectors in as columns
- [ ] Use the images as rows
- [ ] Compute its determinant
Why: $T\mathbf{x} = x_1T\mathbf{e}_1 + x_2T\mathbf{e}_2$, which is a matrix with those columns times $\mathbf{x}$.

### What does a shear do to a square?
- [ ] Rotates it
- [x] Slants it into a parallelogram with the same area
- [ ] Doubles its area
- [ ] Shrinks it to a line
Why: Points slide sideways in proportion to their height; $\det = 1$.

### Why is order important when combining transformations?
- [x] Matrix multiplication is not commutative, so $RS$ and $SR$ usually differ
- [ ] It isn't important
- [ ] Only rotations depend on order
- [ ] Because determinants change sign
Why: Stretching then rotating generally gives a different picture from rotating then stretching.

### What does every linear transformation do to the origin?
- [ ] Moves it to $(1, 1)$
- [x] Keeps it fixed
- [ ] Depends on the matrix
- [ ] Deletes it
Why: $T(\mathbf{0}) = T(0 \cdot \mathbf{0}) = 0 \cdot T(\mathbf{0}) = \mathbf{0}$.

### What is the matrix of the reflection across the $x$-axis?
- [ ] $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$
- [x] $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$
- [ ] $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
- [ ] $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$
Why: $x$ stays, $y$ changes sign.

### What is the determinant of a rotation matrix?
- [ ] 0
- [x] 1
- [ ] $-1$
- [ ] $\cos\theta$
Why: $\cos^2\theta + \sin^2\theta = 1$: rotations keep areas and orientation.

### Why do graphics programs multiply a chain of transformations into one matrix first?
- [ ] It changes the result
- [x] One matrix applied to every vertex is much faster than applying each move separately
- [ ] Matrices can't be applied one at a time
- [ ] To make the picture bigger
Why: The combined matrix does all the moves in a single multiplication per point.
