---
title: Antiderivatives and the definite integral
word: integral
week: 10
topic: The integral
tier: hard
minutes: 6
---
## Core idea

Differentiation goes from a function to its slope. Integration goes the other way, and it also measures **area under a curve**. Next week's big theorem shows that these two jobs are the same thing.

## Antiderivatives

$F$ is an **antiderivative** of $f$ if $F' = f$. Since constants have derivative $0$, there is a whole family, written with $+\,C$:

$$\int f(x)\,dx = F(x) + C$$

Run each derivative rule backwards:

| $f(x)$ | $x^n$ $(n \ne -1)$ | $\dfrac{1}{x}$ | $e^x$ | $\cos x$ | $\sin x$ |
|---|---|---|---|---|---|
| $\int f\,dx$ | $\dfrac{x^{n+1}}{n+1} + C$ | $\ln\lvert x\rvert + C$ | $e^x + C$ | $\sin x + C$ | $-\cos x + C$ |

Constants and sums go through as before: $\int (6x^2 + 4)\,dx = 2x^3 + 4x + C$. Check any answer by differentiating it.

## Riemann sums

To find the area under $f$ from $a$ to $b$, cut $[a, b]$ into $n$ strips of width

$$\Delta x = \frac{b - a}{n}$$

and put a rectangle on each one. The rectangle's height is $f$ at the strip's **left** end (a left sum) or **right** end (a right sum). Adding them up gives a **Riemann sum**, an estimate of the area.

Example: $f(x) = x^2$ on $[0, 3]$ with $3$ strips, $\Delta x = 1$. Right sum: $1 \cdot (1 + 4 + 9) = 14$. Left sum: $1 \cdot (0 + 1 + 4) = 5$. The true area, $9$, lies in between. More strips give better estimates.

## The definite integral

The **definite integral** is the limit of the Riemann sums as the strips get thinner ($n \to \infty$):

$$\int_a^b f(x)\,dx$$

It is the **signed area**: area above the $x$-axis counts as positive, area below as negative. Simple shapes give it directly: $\int_a^b c\,dx = c(b - a)$ (a rectangle), and $\int_0^b x\,dx = \dfrac{b^2}{2}$ (a triangle with base and height $b$).

## Properties

- $\int_a^b \big(f + g\big) = \int_a^b f + \int_a^b g$, and $\int_a^b kf = k\int_a^b f$.
- $\int_a^b f + \int_b^c f = \int_a^c f$ (areas side by side add up).
- $\int_b^a f = -\int_a^b f$ (swapping the limits flips the sign), and $\int_a^a f = 0$.

## In code

```python
def right_sum(f, a, b, n):
    dx = (b - a) / n
    return sum(f(a + i * dx) for i in range(1, n + 1)) * dx

print(right_sum(lambda x: x**2, 0, 3, 3))      # 14.0
print(right_sum(lambda x: x**2, 0, 3, 1000))   # 9.0135, close to 9
```

## Recap

- Antiderivative: $F' = f$; don't forget $+\,C$. $\int x^n = \dfrac{x^{n+1}}{n+1} + C$.
- Riemann sum: $n$ rectangles of width $\Delta x = \dfrac{b - a}{n}$, heights from left or right ends.
- Definite integral: the limit of Riemann sums, the signed area.
- Swapping limits flips the sign; integrals over neighbouring intervals add.

## Check yourself

### What is $\int 6x^2\,dx$?
- [x] $2x^3 + C$
- [ ] $12x + C$
- [ ] $6x^3 + C$
Why: Raise the power and divide by the new power: $6 \cdot \dfrac{x^3}{3} = 2x^3$. Check: $(2x^3)' = 6x^2$.

### What is the right Riemann sum of $x^2$ on $[0, 3]$ with 3 strips?
- [ ] $5$
- [ ] $9$
- [x] $14$
Why: $\Delta x = 1$ and the right ends are $1, 2, 3$: $1 + 4 + 9 = 14$.

### $\int_0^4 f(x)\,dx = 7$. What is $\int_4^0 f(x)\,dx$?
- [x] $-7$
- [ ] $7$
- [ ] $0$
Why: Swapping the limits flips the sign.

## Final test

### What is $\int [[a]]x^{[[n]]}\,dx$?
Given: n = 3..6; m = 2..4; a = (n + 1)*m
- [x] $[[m]]x^{[[n+1]]} + C$
- [ ] $[[a*n]]x^{[[n-1]]} + C$
- [ ] $[[a]]x^{[[n+1]]} + C$
- [ ] $[[m]]x^{[[n]]} + C$
Why: $[[a]] \cdot \dfrac{x^{[[n+1]]}}{[[n+1]]} = [[m]]x^{[[n+1]]}$. Check: $\left([[m]]x^{[[n+1]]}\right)' = [[a]]x^{[[n]]}$. The second option is the derivative, not the integral.

### What is the [[if(s == 1, "right", "left")]] Riemann sum of $f(x) = x^2$ on $[0, [[b]]]$ with $[[b]]$ strips?
Given: b = 3..6; s = 0..1; R = b*(b + 1)*(2*b + 1)/6; Lf = (b - 1)*b*(2*b - 1)/6
- [x] $[[if(s == 1, R, Lf)]]$
- [ ] $[[if(s == 1, Lf, R)]]$
- [ ] $[[b^2]]$
- [ ] $[[b^3]]$
Why: $\Delta x = 1$, so the sum is the heights at the [[if(s == 1, "right ends 1, 2, ..., " + b, "left ends 0, 1, ..., " + (b - 1))]]: $[[if(s == 1, "1 + 4 + \\dots + " + b^2, "0 + 1 + \\dots + " + (b - 1)^2)]] = [[if(s == 1, R, Lf)]]$.

### A Riemann sum on $[[[a]], [[b]]]$ uses $[[n]]$ strips. What is $\Delta x$?
Given: a = -4..4; n = 2..8; k = 1..3; b = a + n*k
Require: k != n
- [x] $[[k]]$
- [ ] $[[n]]$
- [ ] $[[frac(b - a, n + 1)]]$
- [ ] $[[b - a]]$
Why: $\Delta x = \dfrac{b - a}{n} = \dfrac{[[b - a]]}{[[n]]} = [[k]]$.

### What is $\int_{[[a]]}^{[[b]]} [[c]]\,dx$?
Given: c = 2..9; a = -3..3; w = 1..6; b = a + w
Require: a != 0
- [x] $[[c*w]]$
- [ ] $[[c*b]]$
- [ ] $[[w]]$
- [ ] $[[c*(a + b)]]$
Why: The region is a rectangle of height $[[c]]$ and width $[[b]] - ([[a]]) = [[w]]$, so the area is $[[c*w]]$.

### What is $\int_0^{[[b]]} x\,dx$?
Given: b = 2..12
- [x] $[[b^2/2]]$
- [ ] $[[b^2]]$
- [ ] $[[b]]$
- [ ] $1$
Why: Under $y = x$ from $0$ to $[[b]]$ is a triangle with base and height $[[b]]$: $\dfrac{1}{2} \cdot [[b]] \cdot [[b]] = [[b^2/2]]$.

### $\int_0^{[[p]]} f(x)\,dx = [[A]]$ and $\int_{[[p]]}^{[[q]]} f(x)\,dx = [[B]]$. What is $\int_0^{[[q]]} f(x)\,dx$?
Given: p = 1..5; w = 1..5; q = p + w; A = -9..9 not 0; B = -9..9 not 0
Require: A != B and A + B != 0
- [x] $[[A + B]]$
- [ ] $[[A - B]]$
- [ ] $[[B - A]]$
- [ ] $[[A*B]]$
Why: Neighbouring intervals add: $\int_0^{[[q]]} = \int_0^{[[p]]} + \int_{[[p]]}^{[[q]]} = [[A]] [[+B]] = [[A + B]]$.

### $\int_{[[a]]}^{[[b]]} f(x)\,dx = [[A]]$. What is $\int_{[[b]]}^{[[a]]} [[k]]f(x)\,dx$?
Given: a = 0..3; b = 4..8; A = -9..9 not 0; k = 2..5
- [x] $[[-k*A]]$
- [ ] $[[k*A]]$
- [ ] $[[-A]]$
- [ ] $0$
Why: Swapping the limits flips the sign, and the constant comes out: $[[k]] \cdot ([[-A]]) = [[-k*A]]$.

### What is an antiderivative of $f$?
- [ ] The derivative of $f$
- [x] A function $F$ with $F' = f$
- [ ] The value $f(0)$
- [ ] $\dfrac{1}{f}$
Why: Integration undoes differentiation: differentiate $F$ and you get $f$ back.

### Why does an indefinite integral have $+\,C$?
- [x] Every constant has derivative 0, so all $F + C$ are antiderivatives
- [ ] $C$ stands for the curve
- [ ] To make the answer positive
- [ ] It is only needed for $e^x$
Why: $F$ and $F + 5$ have the same derivative, so the antiderivative is known only up to a constant.

### What is $\int x^n\,dx$ for $n \ne -1$?
- [ ] $n x^{n-1} + C$
- [x] $\dfrac{x^{n+1}}{n+1} + C$
- [ ] $x^{n+1} + C$
- [ ] $\dfrac{x^n}{n} + C$
Why: Raise the power by one and divide by the new power; differentiating gives $x^n$ back.

### What is $\int \dfrac{1}{x}\,dx$?
- [ ] $\dfrac{x^0}{0} + C$
- [x] $\ln\lvert x\rvert + C$
- [ ] $-\dfrac{1}{x^2} + C$
- [ ] $e^x + C$
Why: The power rule fails for $n = -1$ (division by 0); instead, $(\ln x)' = \dfrac{1}{x}$.

### What is $\int \sin x\,dx$?
- [ ] $\cos x + C$
- [x] $-\cos x + C$
- [ ] $\sin x + C$
- [ ] $-\sin x + C$
Why: $(-\cos x)' = \sin x$.

### What is a Riemann sum?
- [x] A sum of rectangle areas that estimates the area under a curve
- [ ] The exact area under a curve
- [ ] The sum of a function's derivatives
- [ ] The average of $f(a)$ and $f(b)$
Why: Each strip becomes a rectangle; adding them estimates the area, and thinner strips estimate it better.

### What is the definite integral $\int_a^b f(x)\,dx$?
- [ ] The derivative of $f$ from $a$ to $b$
- [x] The limit of Riemann sums: the signed area between $f$ and the $x$-axis
- [ ] $f(b) - f(a)$
- [ ] Always a positive number
Why: It counts area above the axis as positive and area below as negative.

### $f(x) < 0$ on all of $[a, b]$. What is the sign of $\int_a^b f(x)\,dx$?
- [ ] Positive
- [x] Negative
- [ ] Zero
- [ ] It can't be told
Why: The region lies below the $x$-axis, and signed area counts that as negative.
