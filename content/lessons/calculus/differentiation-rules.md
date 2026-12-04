---
title: Differentiation rules
word: chain rule
week: 5
topic: Differentiation rules
tier: hard
minutes: 6
---
## Core idea

Computing every derivative from the limit definition is slow. A handful of **rules** do the same job in one line. Each one comes from the limit definition, so you can trust it.

## Basic rules

| Rule | In symbols |
|---|---|
| Constant | $\dfrac{d}{dx}\,c = 0$ |
| Power | $\dfrac{d}{dx}\,x^n = n x^{n-1}$ |
| Constant multiple | $(c f)' = c f'$ |
| Sum | $(f + g)' = f' + g'$ |

So $\dfrac{d}{dx}\left(4x^3 - 5x + 2\right) = 12x^2 - 5$. The rule $f'(x) = 2x$ for $x^2$ from last week is the power rule with $n = 2$.

## Product and quotient rules

The derivative of a product is **not** the product of the derivatives:

$$(f g)' = f' g + f g' \qquad \left(\frac{f}{g}\right)' = \frac{f' g - f g'}{g^2}$$

Example: $\dfrac{d}{dx}\left(x^2 \sin x\right) = 2x \sin x + x^2 \cos x$.

## The chain rule

For a function inside another function, $f(g(x))$: differentiate the outside, keep the inside, then multiply by the derivative of the inside:

$$\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)$$

Example: $\dfrac{d}{dx}(3x + 1)^5 = 5(3x + 1)^4 \cdot 3 = 15(3x + 1)^4$. Forgetting the "$\cdot\, 3$" is the most common mistake in this course.

## Trig, exponential and log functions

| $f(x)$ | $\sin x$ | $\cos x$ | $e^x$ | $\ln x$ |
|---|---|---|---|---|
| $f'(x)$ | $\cos x$ | $-\sin x$ | $e^x$ | $\dfrac{1}{x}$ |

$e^x$ is its own derivative. With the chain rule: $\dfrac{d}{dx} e^{kx} = k e^{kx}$ and $\dfrac{d}{dx}\sin(kx) = k\cos(kx)$.

## Worked example

$f(x) = \dfrac{x}{x + 2}$. Quotient rule with $f = x$, $g = x + 2$:

$$f'(x) = \frac{1 \cdot (x + 2) - x \cdot 1}{(x + 2)^2} = \frac{2}{(x + 2)^2}$$

## In code

```python
from sympy import symbols, diff, sin, exp
x = symbols("x")
print(diff(x**2 * sin(x), x))     # x**2*cos(x) + 2*x*sin(x)
print(diff((3*x + 1)**5, x))      # 15*(3*x + 1)**4
print(diff(exp(4*x), x))          # 4*exp(4*x)
```

## Recap

- Power rule: $x^n \to n x^{n-1}$. Constants vanish; sums split.
- Product: $f'g + fg'$. Quotient: $\dfrac{f'g - fg'}{g^2}$.
- Chain: outside derivative (inside kept) times inside derivative.
- $\sin \to \cos$, $\cos \to -\sin$, $e^x \to e^x$, $\ln x \to \dfrac{1}{x}$.

## Check yourself

### What is $\dfrac{d}{dx}\left(4x^3 - 5x + 2\right)$?
- [x] $12x^2 - 5$
- [ ] $12x^2 - 5x$
- [ ] $4x^2 - 5$
- [ ] $12x^3 - 5$
Why: Power rule on each term: $4 \cdot 3x^2 = 12x^2$, $-5x \to -5$, and the constant $2 \to 0$.

### What is $\dfrac{d}{dx}(3x + 1)^5$?
- [ ] $5(3x + 1)^4$
- [x] $15(3x + 1)^4$
- [ ] $15x^4$
Why: Chain rule: $5(3x + 1)^4$ times the inside's derivative, $3$.

### What is $\dfrac{d}{dx}\left(x^2 \sin x\right)$?
- [ ] $2x \cos x$
- [x] $2x \sin x + x^2 \cos x$
- [ ] $2x \sin x - x^2 \cos x$
Why: Product rule: (derivative of $x^2$)$\cdot \sin x$ + $x^2 \cdot$(derivative of $\sin x$). Multiplying the two derivatives, $2x \cos x$, is the classic mistake.

## Final test

### What is $\dfrac{d}{dx}\left([[a]]x^{[[n]]} [[+b]]x\right)$?
Given: a = 2..6; n = 3..6; b = -9..9 not 0, 1, -1
- [x] $[[a*n]]x^{[[n-1]]} [[+b]]$
- [ ] $[[a]]x^{[[n-1]]} [[+b]]$
- [ ] $[[a*n]]x^{[[n]]} [[+b]]$
- [ ] $[[a*n]]x^{[[n-1]]} [[+b]]x$
Why: Power rule: $[[a]] \cdot [[n]] x^{[[n-1]]} = [[a*n]]x^{[[n-1]]}$, and $[[b]]x$ has derivative $[[b]]$.

### For $f(x) = x^{[[n]]}$, what is $f'([[p]])$?
Given: n = 2..5; p = 2..4
Require: n != p
- [x] $[[n*p^(n-1)]]$
- [ ] $[[p^n]]$
- [ ] $[[n*p^n]]$
- [ ] $[[(n-1)*p^n]]$
Why: $f'(x) = [[n]]x^{[[n-1]]}$, so $f'([[p]]) = [[n]] \cdot [[p]]^{[[n-1]]} = [[n*p^(n-1)]]$. The value $[[p^n]]$ is $f([[p]])$.

### For $f(x) = x^2 (x [[+c]])$, what is $f'([[p]])$? Use the product rule.
Given: c = 1..6; p = 1..4
- [x] $[[2*p*(p+c) + p^2]]$
- [ ] $[[2*p]]$
- [ ] $[[2*p*(p+c)]]$
- [ ] $[[p^2]]$
Why: $f' = 2x(x [[+c]]) + x^2 \cdot 1$. At $x = [[p]]$: $[[2*p]] \cdot [[p+c]] + [[p^2]] = [[2*p*(p+c) + p^2]]$. Multiplying the derivatives ($2x \cdot 1$) gives $[[2*p]]$, which is wrong.

### What is $\dfrac{d}{dx}\left([[a]]x [[+b]]\right)^{[[n]]}$?
Given: a = 2..5; b = 1..9; n = 3..6
- [x] $[[n*a]]([[a]]x [[+b]])^{[[n-1]]}$
- [ ] $[[n]]([[a]]x [[+b]])^{[[n-1]]}$
- [ ] $[[n*a]]x^{[[n-1]]}$
- [ ] $[[n*a]]([[a]]x [[+b]])^{[[n]]}$
Why: Chain rule: $[[n]]([[a]]x [[+b]])^{[[n-1]]}$ times the inside's derivative $[[a]]$, which gives $[[n*a]]([[a]]x [[+b]])^{[[n-1]]}$.

### What is $\dfrac{d}{dx} e^{[[co(k)]]x}$?
Given: k = -9..9 not 0, 1, -1
- [x] $[[co(k)]]e^{[[co(k)]]x}$
- [ ] $e^{[[co(k)]]x}$
- [ ] $\dfrac{1}{[[k]]}e^{[[co(k)]]x}$
- [ ] $[[co(k)]]e^{x}$
Why: $e^x$ is its own derivative, and the chain rule multiplies by the inside's derivative, $[[k]]$: $[[co(k)]]e^{[[co(k)]]x}$.

### For $f(x) = \dfrac{x [[+a]]}{x [[+b]]}$, what is $f'(0)$?
Given: a = -6..6 not 0; b = 1..6
Require: a != b
- [x] $[[frac(b - a, b^2)]]$
- [ ] $[[frac(a - b, b^2)]]$
- [ ] $1$
- [ ] $[[frac(b - a, b)]]$
Why: Quotient rule: $f' = \dfrac{1 \cdot (x [[+b]]) - (x [[+a]]) \cdot 1}{(x [[+b]])^2} = \dfrac{[[b - a]]}{(x [[+b]])^2}$. At $x = 0$: $\dfrac{[[b - a]]}{[[b^2]]} = [[frac(b - a, b^2)]]$.

### What is $\dfrac{d}{dx}\left([[a]]\sin x [[+b]]\cos x\right)$?
Given: a = 2..9; b = -9..9 not 0, 1, -1
Require: a != abs(b)
- [x] $[[a]]\cos x [[+-b]]\sin x$
- [ ] $[[a]]\cos x [[+b]]\sin x$
- [ ] $[[a]]\sin x [[+b]]\cos x$
- [ ] $[[-a]]\cos x [[+b]]\sin x$
Why: $\sin x \to \cos x$ and $\cos x \to -\sin x$, so $[[b]]\cos x \to [[-b]]\sin x$. Forgetting the minus sign on $\cos$ is a common slip.

### What does the power rule say?
- [x] $\dfrac{d}{dx}\,x^n = n x^{n-1}$
- [ ] $\dfrac{d}{dx}\,x^n = x^{n-1}$
- [ ] $\dfrac{d}{dx}\,x^n = n x^n$
- [ ] $\dfrac{d}{dx}\,x^n = \dfrac{x^{n+1}}{n+1}$
Why: Bring the power down as a factor and lower it by one.

### What is the derivative of a constant?
- [ ] The constant itself
- [x] $0$
- [ ] $1$
- [ ] It doesn't exist
Why: A constant never changes, so its rate of change is 0.

### Which is the product rule?
- [ ] $(fg)' = f'g'$
- [x] $(fg)' = f'g + fg'$
- [ ] $(fg)' = f'g - fg'$
- [ ] $(fg)' = \dfrac{f'}{g'}$
Why: Each factor takes a turn being differentiated while the other stays.

### Which is the quotient rule?
- [x] $\left(\dfrac{f}{g}\right)' = \dfrac{f'g - fg'}{g^2}$
- [ ] $\left(\dfrac{f}{g}\right)' = \dfrac{f'}{g'}$
- [ ] $\left(\dfrac{f}{g}\right)' = \dfrac{f'g + fg'}{g^2}$
- [ ] $\left(\dfrac{f}{g}\right)' = \dfrac{fg' - f'g}{g}$
Why: "Bottom times derivative of top, minus top times derivative of bottom, over bottom squared." The order matters because of the minus.

### In the chain rule, what do you multiply by?
- [x] The derivative of the inside function
- [ ] The inside function itself
- [ ] The outside function
- [ ] Nothing; you only differentiate the outside
Why: $\dfrac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)$: outside derivative with the inside kept, times the inside's derivative.

### What is $\dfrac{d}{dx}\ln x$?
- [ ] $\ln x$
- [x] $\dfrac{1}{x}$
- [ ] $e^x$
- [ ] $x \ln x$
Why: From the table in the lesson: the derivative of $\ln x$ is $\dfrac{1}{x}$ (for $x > 0$).

### What is $\dfrac{d}{dx}\cos x$?
- [ ] $\sin x$
- [x] $-\sin x$
- [ ] $\cos x$
- [ ] $-\cos x$
Why: $\cos x$ decreases where $\sin x$ is positive, so its derivative is $-\sin x$.

### Which function is its own derivative?
- [ ] $x$
- [ ] $\ln x$
- [x] $e^x$
- [ ] $\sin x$
Why: $\dfrac{d}{dx} e^x = e^x$, which is why $e$ is used as the base of natural exponentials.
