---
title: Numerical integration, improper integrals and Taylor polynomials
word: Taylor polynomial
week: 14
topic: Numerical integration and series
tier: hard
minutes: 6
---
## Core idea

Many integrals have no formula answer: $\int_0^1 e^{-x^2}\,dx$ is a famous one. Computers then add up good approximations. This week: two better-than-rectangles rules, integrals that run to infinity, and polynomials that copy a function near a point.

## Trapezoidal and Simpson's rules

Split $[a, b]$ into $n$ strips of width $\Delta x = \dfrac{b - a}{n}$, with values $f_0, f_1, \dots, f_n$ at the points.

**Trapezoidal rule:** join the points with straight lines:

$$T = \frac{\Delta x}{2}\big(f_0 + 2f_1 + 2f_2 + \dots + 2f_{n-1} + f_n\big)$$

**Simpson's rule** ($n$ even): fit parabolas through each three points:

$$S = \frac{\Delta x}{3}\big(f_0 + 4f_1 + 2f_2 + 4f_3 + \dots + 4f_{n-1} + f_n\big)$$

Simpson is usually far more accurate for the same $n$. With two strips and $\Delta x = 1$: $T = \dfrac{f_0 + 2f_1 + f_2}{2}$ and $S = \dfrac{f_0 + 4f_1 + f_2}{3}$.

## Worked example

$\int_0^2 x^2\,dx$ with $\Delta x = 1$: $f_0 = 0$, $f_1 = 1$, $f_2 = 4$. Then $T = \dfrac{0 + 2 + 4}{2} = 3$ and $S = \dfrac{0 + 4 + 4}{3} = \dfrac{8}{3}$, which is exactly right (Simpson is exact for parabolas).

## Improper integrals

An integral to $\infty$ is a limit: $\int_1^\infty f\,dx = \lim_{t \to \infty}\int_1^t f\,dx$. If the limit is a number, the integral **converges**; otherwise it **diverges**.

$$\int_1^\infty \frac{1}{x^p}\,dx = \frac{1}{p - 1} \text{ if } p > 1, \qquad \text{diverges if } p \le 1$$

For example $\int_1^\infty \dfrac{dx}{x^2} = \lim_{t \to \infty}\left(1 - \dfrac{1}{t}\right) = 1$, but $\int_1^\infty \dfrac{dx}{x} = \lim \ln t = \infty$. Also $\int_0^\infty e^{-kx}\,dx = \dfrac{1}{k}$ for $k > 0$.

## Taylor polynomials

The Taylor polynomial of $f$ at $0$ matches $f$, $f'$, $f''$, ... at $0$:

$$P_n(x) = f(0) + f'(0)\,x + \frac{f''(0)}{2!}x^2 + \dots + \frac{f^{(n)}(0)}{n!}x^n$$

$P_1$ is last month's linearization; more terms follow the curve further. Key examples:

$$e^x \approx 1 + x + \frac{x^2}{2} + \frac{x^3}{6} \qquad \sin x \approx x - \frac{x^3}{6} \qquad \cos x \approx 1 - \frac{x^2}{2}$$

For $e^{kx}$ every derivative brings out a $k$, so its $x^2$ term is $\dfrac{k^2}{2}x^2$.

## In code

```python
from scipy.integrate import trapezoid, simpson
import numpy as np
x = np.linspace(0, 1, 11)                 # 10 strips
print(trapezoid(np.exp(-x**2), x=x))      # 0.74621
print(simpson(np.exp(-x**2), x=x))        # 0.74682 (true: 0.746824...)
```

## Recap

- Trapezoid: $\tfrac{\Delta x}{2}(f_0 + 2f_1 + \dots + 2f_{n-1} + f_n)$. Simpson: weights $1, 4, 2, 4, \dots, 4, 1$ times $\tfrac{\Delta x}{3}$.
- Improper integrals are limits; $\int_1^\infty x^{-p}$ converges only for $p > 1$.
- Taylor: $P_n(x) = \sum \dfrac{f^{(k)}(0)}{k!}x^k$; $e^x \approx 1 + x + \tfrac{x^2}{2}$, $\cos x \approx 1 - \tfrac{x^2}{2}$.

## Check yourself

### $f(0) = 0$, $f(1) = 1$, $f(2) = 4$. What does the trapezoidal rule with $\Delta x = 1$ give?
- [x] $3$
- [ ] $\dfrac{8}{3}$
- [ ] $5$
Why: $\dfrac{1}{2}(0 + 2 \cdot 1 + 4) = 3$.

### What is $\int_1^\infty \dfrac{1}{x^2}\,dx$?
- [x] $1$
- [ ] $\infty$
- [ ] $\dfrac{1}{2}$
Why: $\int_1^t x^{-2}\,dx = 1 - \dfrac{1}{t} \to 1$.

### What is the degree-2 Taylor polynomial of $e^x$ at $0$?
- [ ] $1 + x$
- [x] $1 + x + \dfrac{x^2}{2}$
- [ ] $x + x^2$
Why: Every derivative of $e^x$ is $1$ at $0$, so the terms are $1$, $x$, $\dfrac{x^2}{2!}$.

## Final test

### $f(0) = [[p]]$, $f(1) = [[q]]$ and $f(2) = [[r]]$. What does the trapezoidal rule with $\Delta x = 1$ give for $\int_0^2 f(x)\,dx$?
Given: p = 0..9; q = 0..9; r = 0..9
Require: p + r != 2*q
- [x] $[[(p + 2*q + r)/2]]$
- [ ] $[[round((p + 4*q + r)/3, 3)]]$
- [ ] $[[p + 2*q + r]]$
- [ ] $[[p + q + r]]$
Why: $T = \dfrac{1}{2}(f_0 + 2f_1 + f_2) = \dfrac{1}{2}([[p]] + [[2*q]] + [[r]]) = [[(p + 2*q + r)/2]]$.

### $f(0) = [[p]]$, $f(1) = [[q]]$ and $f(2) = [[r]]$. What does Simpson's rule with $\Delta x = 1$ give for $\int_0^2 f(x)\,dx$?
Given: p = 0..9; q = 0..9; r = 0..9
Require: p + r != 2*q
- [x] $[[frac(p + 4*q + r, 3)]]$
- [ ] $[[frac(p + 2*q + r, 2)]]$
- [ ] $[[frac(p + 4*q + r, 6)]]$
- [ ] $[[p + 4*q + r]]$
Why: $S = \dfrac{1}{3}(f_0 + 4f_1 + f_2) = \dfrac{1}{3}([[p]] + [[4*q]] + [[r]]) = [[frac(p + 4*q + r, 3)]]$.

### What is $\int_1^\infty \dfrac{1}{x^{[[p]]}}\,dx$?
Given: p = 2..9
- [x] $[[frac(1, p - 1)]]$
- [ ] $[[frac(1, p)]]$
- [ ] It diverges
- [ ] $[[frac(1, p + 1)]]$
Why: $p = [[p]] > 1$, so it converges to $\dfrac{1}{p - 1} = [[frac(1, p - 1)]]$.

### What is $\int_0^\infty e^{-[[k]]x}\,dx$?
Given: k = 2..9
- [x] $[[frac(1, k)]]$
- [ ] $[[k]]$
- [ ] It diverges
- [ ] $0$
Why: $\int_0^t e^{-[[k]]x}\,dx = \dfrac{1}{[[k]]}\left(1 - e^{-[[k]]t}\right) \to \dfrac{1}{[[k]]}$ as $t \to \infty$.

### In the Taylor polynomial of $e^{[[k]]x}$ at $0$, what is the coefficient of $x^2$?
Given: k = 2..9
- [x] $[[frac(k^2, 2)]]$
- [ ] $[[k^2]]$
- [ ] $[[frac(k, 2)]]$
- [ ] $[[2*k]]$
Why: The second derivative is $[[k^2]]e^{[[k]]x}$, which is $[[k^2]]$ at $0$; divide by $2! = 2$: $[[frac(k^2, 2)]]$.

### Use $e^x \approx 1 + x + \dfrac{x^2}{2}$ to estimate $e^{[[h]]}$.
Given: h = one of 0.1, 0.2, 0.3, 0.4, 0.5
- [x] $[[1 + h + h^2/2]]$
- [ ] $[[1 + h]]$
- [ ] $[[1 + h + h^2]]$
- [ ] $[[h + h^2/2]]$
Why: $1 + [[h]] + \dfrac{[[h^2]]}{2} = [[1 + h + h^2/2]]$.

### Use $\cos x \approx 1 - \dfrac{x^2}{2}$ to estimate $\cos [[h]]$ ($[[h]]$ in radians).
Given: h = one of 0.1, 0.2, 0.3, 0.4, 0.5, 0.6
- [x] $[[1 - h^2/2]]$
- [ ] $[[1 - h^2]]$
- [ ] $[[1 - h]]$
- [ ] $1$
Why: $1 - \dfrac{[[h^2]]}{2} = [[1 - h^2/2]]$.

### Why use numerical integration?
- [ ] It is always exact
- [x] Many integrals have no formula answer, so we approximate them
- [ ] It avoids using a computer
- [ ] Only for negative functions
Why: Functions like $e^{-x^2}$ have no elementary antiderivative, but sums of values approximate the integral well.

### What do the trapezoidal rule's shapes look like?
- [x] Straight lines join neighbouring points, making trapezoids
- [ ] Parabolas through each three points
- [ ] Rectangles at the left ends
- [ ] Circles
Why: Each strip becomes a trapezoid with area $\tfrac{\Delta x}{2}(f_i + f_{i+1})$.

### What does Simpson's rule need about $n$, the number of strips?
- [ ] $n$ must be odd
- [x] $n$ must be even
- [ ] $n$ must be 1
- [ ] Nothing
Why: It fits a parabola to each pair of strips (three points), so the strips must come in pairs.

### What makes an integral improper?
- [ ] It has no answer
- [x] A limit is infinite (or the function blows up), so it is defined as a limit
- [ ] Its answer is negative
- [ ] It uses substitution
Why: $\int_1^\infty f = \lim_{t \to \infty}\int_1^t f$; it converges if that limit is a number.

### For which $p$ does $\int_1^\infty \dfrac{1}{x^p}\,dx$ converge?
- [ ] $p \ge 1$
- [x] $p > 1$
- [ ] $p < 1$
- [ ] Every $p$
Why: For $p = 1$ it is $\ln t \to \infty$; the area only stays finite when the curve falls faster than $\dfrac{1}{x}$.

### What does a Taylor polynomial at $0$ do?
- [x] Matches $f$ and its first $n$ derivatives at $0$, copying $f$ near $0$
- [ ] Gives the exact value of $f$ everywhere
- [ ] Finds the roots of $f$
- [ ] Integrates $f$
Why: Matching more derivatives makes the polynomial follow the curve further away from $0$.

### What is the degree-1 Taylor polynomial of $f$ at $0$?
- [ ] $f(0)$
- [x] The linearization $f(0) + f'(0)x$
- [ ] $f'(0)x^2$
- [ ] $\dfrac{f''(0)}{2}x^2$
Why: It is the tangent line at $0$, the same as the linearization from week 9.

### What is the degree-3 Taylor polynomial of $\sin x$ at $0$?
- [ ] $1 - \dfrac{x^2}{2}$
- [x] $x - \dfrac{x^3}{6}$
- [ ] $x + \dfrac{x^3}{6}$
- [ ] $1 + x + \dfrac{x^2}{2}$
Why: $\sin 0 = 0$, $\cos 0 = 1$, $-\sin 0 = 0$, $-\cos 0 = -1$, so the terms are $x$ and $-\dfrac{x^3}{3!}$.
