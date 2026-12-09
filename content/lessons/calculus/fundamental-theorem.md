---
title: The Fundamental Theorem of Calculus
word: fundamental theorem
week: 11
topic: The Fundamental Theorem of Calculus
tier: hard
minutes: 6
---
## Core idea

Last week the definite integral was a limit of Riemann sums: correct, but slow. The **Fundamental Theorem of Calculus** (FTC) says that integrals and derivatives undo each other, which turns area into a quick subtraction.

## Part 1: the integral as a function

Let the upper limit move: $A(x) = \int_a^x f(t)\,dt$ is the area from $a$ up to $x$. Then

$$\frac{d}{dx} \int_a^x f(t)\,dt = f(x)$$

The rate at which area grows is the height of the curve at the right edge. The lower limit $a$ doesn't matter here.

## Part 2: evaluating integrals

If $F$ is any antiderivative of $f$, then

$$\int_a^b f(x)\,dx = F(b) - F(a) = \Big[F(x)\Big]_a^b$$

Example: $\int_0^3 x^2\,dx = \left[\dfrac{x^3}{3}\right]_0^3 = 9 - 0 = 9$, the true area that the Riemann sums last week were closing in on. The $+\,C$ cancels in the subtraction, so you can leave it out.

## Net change

If $f = F'$ is a rate, its integral is the **total change**: $\int_a^b F'(x)\,dx = F(b) - F(a)$. For velocity $v(t)$, $\int_{t_1}^{t_2} v\,dt$ is the **displacement** (change in position). Example: $v(t) = 4t$ m/s from $t = 0$ to $3$: $\left[2t^2\right]_0^3 = 18$ m.

## Substitution

Substitution is the chain rule run backwards. When an integral contains a function $g(x)$ and also its derivative $g'(x)$, set $u = g(x)$, so $du = g'(x)\,dx$:

$$\int f(g(x))\,g'(x)\,dx = \int f(u)\,du$$

## Worked example

$\int 2x(x^2 + 1)^3\,dx$. Let $u = x^2 + 1$; then $du = 2x\,dx$, exactly the factor in front:

$$\int u^3\,du = \frac{u^4}{4} + C = \frac{(x^2 + 1)^4}{4} + C$$

Likewise with $u = kx$, $du = k\,dx$: $\;\int \cos(kx)\,dx = \dfrac{1}{k}\sin(kx) + C$ and $\int e^{kx}\,dx = \dfrac{1}{k}e^{kx} + C$.

## In code

```python
from sympy import symbols, integrate
x = symbols("x")
print(integrate(x**2, (x, 0, 3)))            # 9
print(integrate(2*x * (x**2 + 1)**3, x))     # (x**2 + 1)**4 / 4, expanded
```

## Recap

- FTC 1: $\dfrac{d}{dx}\int_a^x f(t)\,dt = f(x)$.
- FTC 2: $\int_a^b f = F(b) - F(a)$ for any antiderivative $F$.
- Integral of a rate = net change; of velocity = displacement.
- Substitution: spot $g(x)$ and $g'(x)$, set $u = g(x)$, $du = g'(x)\,dx$.

## Check yourself

### What is $\int_0^3 x^2\,dx$?
- [ ] $3$
- [x] $9$
- [ ] $27$
Why: $\left[\dfrac{x^3}{3}\right]_0^3 = \dfrac{27}{3} - 0 = 9$.

### What is $\dfrac{d}{dx}\int_2^x t^3\,dt$?
- [x] $x^3$
- [ ] $3x^2$
- [ ] $x^3 - 8$
Why: FTC part 1: the derivative of the area function is the integrand at $x$.

### For $\int 2x(x^2 + 1)^3\,dx$, what is a good substitution?
- [ ] $u = 2x$
- [x] $u = x^2 + 1$
- [ ] $u = (x^2 + 1)^3$
Why: Its derivative $2x$ is the other factor, so $du = 2x\,dx$ replaces it exactly.

## Final test

### What is $\int_{[[p]]}^{[[q]]} 3x^2\,dx$?
Given: p = 0..3; w = 1..4; q = p + w
- [x] $[[q^3 - p^3]]$
- [ ] $[[q^3]]$
- [ ] $[[3*(q^3 - p^3)]]$
- [ ] $[[q^2 - p^2]]$
Why: An antiderivative is $x^3$, so the integral is $[[q]]^3 - [[p]]^3 = [[q^3]] - [[p^3]] = [[q^3 - p^3]]$.

### What is $\int_{[[p]]}^{[[q]]} (2x [[+c]])\,dx$?
Given: p = 0..3; w = 1..4; q = p + w; c = -6..6 not 0
- [x] $[[q^2 - p^2 + c*w]]$
- [ ] $[[q^2 - p^2]]$
- [ ] $[[2*w + c]]$
- [ ] $[[q^2 + p^2 + c*w]]$
Why: An antiderivative is $x^2 [[+c]]x$. So $\left([[q^2]] [[+c*q]]\right) - \left([[p^2]] [[+c*p]]\right) = [[q^2 - p^2 + c*w]]$.

### What is $\dfrac{d}{dx}\int_{[[a]]}^{x} \left(t^{[[n]]} [[+c]]\right) dt$?
Given: a = 0..5; n = 3..6; c = -9..9 not 0
- [x] $x^{[[n]]} [[+c]]$
- [ ] $[[n]]x^{[[n-1]]}$
- [ ] $\dfrac{x^{[[n+1]]}}{[[n+1]]} [[+c]]x$
- [ ] $x^{[[n]]}$
Why: FTC part 1: differentiating the area function gives back the integrand at $x$. The lower limit $[[a]]$ doesn't matter.

### An object moves with velocity $v(t) = [[a]]t$ m/s. How far does it move from $t = 0$ to $t = [[T]]$ s?
Given: a = 2..8 step 2; T = 1..6
Require: T != 2
- [x] $[[a*T^2/2]]$ m
- [ ] $[[a*T]]$ m
- [ ] $[[a*T^2]]$ m
- [ ] $[[a/2]]$ m
Why: Displacement is $\int_0^{[[T]]} [[a]]t\,dt = \left[[[a/2]]t^2\right]_0^{[[T]]} = [[a/2]] \cdot [[T^2]] = [[a*T^2/2]]$. $[[a*T]]$ m/s is the speed at the end, not the distance.

### What is $\int 2x\,(x^2 [[+c]])^{[[n]]}\,dx$?
Given: c = 1..9; n = 2..6
- [x] $\dfrac{(x^2 [[+c]])^{[[n+1]]}}{[[n+1]]} + C$
- [ ] $(x^2 [[+c]])^{[[n+1]]} + C$
- [ ] $[[n]](x^2 [[+c]])^{[[n-1]]} \cdot 2x + C$
- [ ] $x^2\,\dfrac{(x^2 [[+c]])^{[[n+1]]}}{[[n+1]]} + C$
Why: With $u = x^2 [[+c]]$, $du = 2x\,dx$, so it is $\int u^{[[n]]}\,du = \dfrac{u^{[[n+1]]}}{[[n+1]]} + C$. The third option is a derivative, not an integral.

### What is $\int \cos([[k]]x)\,dx$?
Given: k = 2..9
- [x] $\dfrac{1}{[[k]]}\sin([[k]]x) + C$
- [ ] $[[k]]\sin([[k]]x) + C$
- [ ] $-\dfrac{1}{[[k]]}\sin([[k]]x) + C$
- [ ] $\sin([[k]]x) + C$
Why: With $u = [[k]]x$, $du = [[k]]\,dx$, so $dx = \dfrac{du}{[[k]]}$ and the integral is $\dfrac{1}{[[k]]}\sin u + C$. Check: $\left(\dfrac{1}{[[k]]}\sin [[k]]x\right)' = \cos [[k]]x$.

### What does FTC part 2 say?
- [x] $\int_a^b f(x)\,dx = F(b) - F(a)$ for any antiderivative $F$ of $f$
- [ ] $\int_a^b f(x)\,dx = f(b) - f(a)$
- [ ] $\int_a^b f(x)\,dx = F(a) - F(b)$
- [ ] $\int_a^b f(x)\,dx = F'(b)$
Why: Evaluate an antiderivative at the top limit, minus at the bottom limit.

### What does FTC part 1 say?
- [ ] $\int_a^b f = F(b) - F(a)$
- [x] $\dfrac{d}{dx}\int_a^x f(t)\,dt = f(x)$
- [ ] Every function has a derivative
- [ ] $\int f' = f'$
Why: The area function grows at a rate equal to the curve's height at $x$.

### Why can you leave out $+\,C$ in a definite integral?
- [ ] Because $C = 0$ always
- [x] It cancels: $(F(b) + C) - (F(a) + C) = F(b) - F(a)$
- [ ] Definite integrals have no antiderivative
- [ ] Because $b > a$
Why: Any constant appears once with a plus and once with a minus.

### $v(t)$ is a velocity in m/s. What does $\int_0^{10} v(t)\,dt$ give?
- [ ] The speed at $t = 10$
- [x] The displacement (change in position) from $t = 0$ to $10$
- [ ] The acceleration
- [ ] The average of $v(0)$ and $v(10)$
Why: The integral of a rate is the total change: here, of position.

### Which rule does substitution undo?
- [ ] The product rule
- [ ] The quotient rule
- [x] The chain rule
- [ ] The power rule
Why: $\dfrac{d}{dx}F(g(x)) = F'(g(x))\,g'(x)$; substitution reads that backwards.

### When does $u = g(x)$ work as a substitution?
- [x] When $g'(x)$ also appears as a factor in the integrand
- [ ] Whenever $g$ is a polynomial
- [ ] Only for definite integrals
- [ ] Never with $e^x$
Why: $du = g'(x)\,dx$ must be able to replace the rest of the integrand.

### What is $\int e^{kx}\,dx$ (with $k \ne 0$)?
- [ ] $k e^{kx} + C$
- [x] $\dfrac{1}{k}e^{kx} + C$
- [ ] $e^{kx} + C$
- [ ] $\dfrac{e^{kx + 1}}{kx + 1} + C$
Why: With $u = kx$, $dx = \dfrac{du}{k}$. Check: $\left(\dfrac{1}{k}e^{kx}\right)' = e^{kx}$.

### What is $\int_a^b F'(x)\,dx$?
- [x] $F(b) - F(a)$
- [ ] $F'(b) - F'(a)$
- [ ] $F(a) - F(b)$
- [ ] $0$
Why: $F$ is an antiderivative of $F'$, so FTC 2 gives the net change of $F$.
