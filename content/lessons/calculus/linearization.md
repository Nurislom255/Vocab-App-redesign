---
title: Linear approximation and Newton's method
word: linearization
week: 9
topic: Approximation
tier: full
minutes: 5
---
## Core idea

Zoom in far enough on a smooth curve and it looks like its tangent line. So near $x = a$ we can replace $f$ by that line, the **linearization**:

$$L(x) = f(a) + f'(a)(x - a)$$

$L$ is easy to compute, and $f(x) \approx L(x)$ when $x$ is **close to $a$**. Further away the curve bends away from the line and the estimate gets worse.

## Worked example: a square root

Estimate $\sqrt{26}$. Use $f(x) = \sqrt{x}$ at $a = 25$, where everything is easy: $f(25) = 5$ and $f'(x) = \dfrac{1}{2\sqrt{x}}$, so $f'(25) = \dfrac{1}{10}$.

$$\sqrt{26} \approx 5 + \frac{1}{10}(26 - 25) = 5.1$$

The true value is $5.0990\ldots$, very close. In general $\sqrt{a^2 + d} \approx a + \dfrac{d}{2a}$ for small $d$.

Other handy ones, all linearizations at $0$ (with $x$ small, angles in radians):

$$e^x \approx 1 + x \qquad \sin x \approx x \qquad (1 + x)^n \approx 1 + nx$$

## Differentials

If $x$ changes by a small $dx$, then $y = f(x)$ changes by about

$$dy = f'(x)\,dx$$

Example: a cube's side grows from $4$ to $4.1$ cm. $V = x^3$, so $dV = 3x^2\,dx = 3 \cdot 16 \cdot 0.1 = 4.8$ cm³. The exact change $\Delta V = 4.1^3 - 64 = 4.921$ is close.

## Newton's method

To solve $f(x) = 0$, start with a guess $x_0$, follow the tangent line down to the $x$-axis, and use where it lands as the next guess:

$$x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$$

Example: $\sqrt{2}$ is the root of $f(x) = x^2 - 2$, with $f'(x) = 2x$. From $x_0 = 1$: $x_1 = 1 - \dfrac{-1}{2} = 1.5$, then $x_2 = 1.5 - \dfrac{0.25}{3} \approx 1.4167$. Each step roughly doubles the number of correct digits. It fails if $f'(x_n) = 0$ (a flat tangent never meets the axis) or if the guess is far off.

## In code

```python
def newton(f, df, x, steps=5):
    for _ in range(steps):
        x = x - f(x) / df(x)     # one Newton step
    return x

print(newton(lambda x: x**2 - 2, lambda x: 2*x, 1.0))   # 1.4142135623...
```

## Recap

- Linearization: $L(x) = f(a) + f'(a)(x - a)$, good near $a$.
- $e^x \approx 1 + x$, $\sin x \approx x$, $(1 + x)^n \approx 1 + nx$ for small $x$.
- Differential: $dy = f'(x)\,dx$ estimates the change in $y$.
- Newton: $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$.

## Check yourself

### What is the linearization of $f$ at $x = a$?
- [x] $L(x) = f(a) + f'(a)(x - a)$
- [ ] $L(x) = f'(a)\,x$
- [ ] $L(x) = f(a) + f(x)(x - a)$
Why: It is the tangent line at $a$: it passes through $(a, f(a))$ with slope $f'(a)$.

### Using the linearization at $25$, what is $\sqrt{26}$ about?
- [ ] $5.01$
- [x] $5.1$
- [ ] $5.5$
Why: $5 + \dfrac{1}{10} \cdot 1 = 5.1$.

### One Newton step for $x^2 - 2 = 0$ from $x_0 = 1$ gives what?
- [x] $1.5$
- [ ] $2$
- [ ] $1.4$
Why: $x_1 = 1 - \dfrac{1 - 2}{2 \cdot 1} = 1 + 0.5 = 1.5$.

## Final test

### Using the linearization of $\sqrt{x}$ at $x = [[a^2]]$, estimate $\sqrt{[[a^2 + d]]}$.
Given: a = 3..10; d = 1..4
- [x] $[[a + d/(2*a)]]$
- [ ] $[[a + d/a]]$
- [ ] $[[a + d/2]]$
- [ ] $[[a]]$
Why: $f([[a^2]]) = [[a]]$ and $f'([[a^2]]) = \dfrac{1}{2 \cdot [[a]]} = \dfrac{1}{[[2*a]]}$, so $\sqrt{[[a^2 + d]]} \approx [[a]] + \dfrac{[[d]]}{[[2*a]]} = [[a + d/(2*a)]]$.

### What is the linearization of $f(x) = x^2$ at $x = [[a]]$?
Given: a = 2..7
- [x] $L(x) = [[2*a]]x - [[a^2]]$
- [ ] $L(x) = [[2*a]]x + [[a^2]]$
- [ ] $L(x) = [[a]]x - [[a^2]]$
- [ ] $L(x) = [[2*a]]x$
Why: $L(x) = f([[a]]) + f'([[a]])(x - [[a]]) = [[a^2]] + [[2*a]](x - [[a]]) = [[2*a]]x - [[a^2]]$.

### $y = x^3$. Use differentials: about how much does $y$ change when $x$ goes from $[[a]]$ to $[[a + h]]$?
Given: a = 2..6; h = one of 0.1, 0.2, 0.05, 0.01
- [x] $[[3*a^2*h]]$
- [ ] $[[3*a*h]]$
- [ ] $[[a^3*h]]$
- [ ] $[[3*a^2]]$
Why: $dy = 3x^2\,dx = 3 \cdot [[a^2]] \cdot [[h]] = [[3*a^2*h]]$.

### Use $e^x \approx 1 + x$ to estimate $e^{[[h]]}$.
Given: h = one of 0.1, 0.05, 0.02, 0.2, 0.03, 0.04
- [x] $[[1 + h]]$
- [ ] $[[h]]$
- [ ] $[[1 - h]]$
- [ ] $1$
Why: The linearization of $e^x$ at $0$ is $1 + x$, so $e^{[[h]]} \approx 1 + [[h]] = [[1 + h]]$.

### Use $(1 + x)^n \approx 1 + nx$ to estimate $[[1 + h]]^{[[n]]}$.
Given: n = 2..9; h = one of 0.01, 0.02, 0.03, 0.05
- [x] $[[1 + n*h]]$
- [ ] $[[1 + h]]$
- [ ] $[[n*h]]$
- [ ] $[[n + h]]$
Why: With $x = [[h]]$ and $n = [[n]]$: $1 + [[n]] \cdot [[h]] = [[1 + n*h]]$.

### Newton's method for $f(x) = x^2 - [[c]]$ starts at $x_0 = [[x0]]$. What is $x_1$?
Given: x0 = 2..6; c = 2..40
Require: x0^2 != c and abs(x0^2 - c) <= 2*x0 + 1
- [x] $[[x0 - (x0^2 - c)/(2*x0)]]$
- [ ] $[[x0 + (x0^2 - c)/(2*x0)]]$
- [ ] $[[x0 - (x0^2 - c)]]$
- [ ] $[[(x0^2 - c)/(2*x0)]]$
Why: $f([[x0]]) = [[x0^2 - c]]$ and $f'([[x0]]) = [[2*x0]]$, so $x_1 = [[x0]] - \dfrac{[[x0^2 - c]]}{[[2*x0]]} = [[x0 - (x0^2 - c)/(2*x0)]]$.

### In Newton's method, $x_n = [[x0]]$, $f(x_n) = [[F]]$ and $f'(x_n) = [[D]]$. What is $x_{n+1}$?
Given: x0 = 0..6; D = 2..5; q = -4..4 not 0; F = D*q
- [x] $[[x0 - q]]$
- [ ] $[[x0 + q]]$
- [ ] $[[x0 - F*D]]$
- [ ] $[[-q]]$
Why: $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)} = [[x0]] - \dfrac{[[F]]}{[[D]]} = [[x0 - q]]$.

### When is the linearization $L(x)$ a good estimate of $f(x)$?
- [ ] For every $x$
- [x] When $x$ is close to $a$
- [ ] Only when $x = 0$
- [ ] When $x$ is far from $a$
Why: The tangent line hugs the curve only near the point of tangency; further away the curve bends away.

### Geometrically, what is the linearization of $f$ at $a$?
- [x] The tangent line to the graph at $(a, f(a))$
- [ ] The line through $(0, 0)$ and $(a, f(a))$
- [ ] The horizontal line $y = f(a)$
- [ ] The secant line from $a$ to $a + 1$
Why: $L$ has the same value and the same slope as $f$ at $a$, which is exactly the tangent line.

### What does the differential $dy = f'(x)\,dx$ estimate?
- [ ] The exact value of $f(x)$
- [x] The change in $y$ when $x$ changes by a small $dx$
- [ ] The second derivative
- [ ] The area under $f$
Why: Along the tangent line, a step $dx$ raises $y$ by slope $\times$ step $= f'(x)\,dx$.

### What is the Newton's method step?
- [x] $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$
- [ ] $x_{n+1} = x_n + f'(x_n)$
- [ ] $x_{n+1} = \dfrac{f(x_n)}{f'(x_n)}$
- [ ] $x_{n+1} = x_n - f(x_n) f'(x_n)$
Why: It is where the tangent line at $x_n$ meets the $x$-axis.

### When does Newton's method fail?
- [ ] When $f(x_n) = 0$
- [x] When $f'(x_n) = 0$, or the starting guess is far off
- [ ] When $f$ is a polynomial
- [ ] It never fails
Why: A flat tangent ($f' = 0$) never reaches the axis, so you would divide by zero.

### For small $x$ (in radians), what is $\sin x$ about?
- [ ] $1$
- [x] $x$
- [ ] $0$
- [ ] $1 + x$
Why: The linearization of $\sin x$ at $0$ is $\sin 0 + \cos 0 \cdot x = x$.

### What does Newton's method look for?
- [ ] The maximum of $f$
- [x] A root, an $x$ with $f(x) = 0$
- [ ] The derivative of $f$
- [ ] The area under $f$
Why: Each step follows the tangent line to where it crosses zero, closing in on a root of $f$.
