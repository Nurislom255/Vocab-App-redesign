---
title: Integration techniques
word: integration by parts
week: 12
topic: Integration techniques
tier: hard
minutes: 6
---
## Core idea

Substitution handles integrals that come from the chain rule. This week adds three more tools: **integration by parts** (the product rule backwards), **trig identities**, and **partial fractions** (splitting a fraction into simpler ones).

## Integration by parts

The product rule $(uv)' = u'v + uv'$, integrated and rearranged, gives

$$\int u\,dv = uv - \int v\,du$$

Pick $u$ as the part that gets simpler when differentiated (like $x$, or $\ln x$), and $dv$ as the part you can integrate (like $e^x$, $\cos x$).

## Worked examples

$\int x e^x\,dx$: $u = x$, $dv = e^x\,dx$, so $du = dx$, $v = e^x$:

$$\int x e^x\,dx = x e^x - \int e^x\,dx = x e^x - e^x + C$$

$\int x\cos(kx)\,dx$: $u = x$, $dv = \cos(kx)\,dx$, so $v = \dfrac{1}{k}\sin(kx)$:

$$\int x\cos(kx)\,dx = \frac{x}{k}\sin(kx) - \int \frac{1}{k}\sin(kx)\,dx = \frac{x}{k}\sin(kx) + \frac{1}{k^2}\cos(kx) + C$$

$\int \ln x\,dx$: $u = \ln x$, $dv = dx$, so $du = \dfrac{dx}{x}$, $v = x$: $\;x\ln x - \int 1\,dx = x\ln x - x + C$.

## Trig integrals

- A power of $\sin x$ times $\cos x$: substitute $u = \sin x$, $du = \cos x\,dx$. So $\int \sin^n x\cos x\,dx = \dfrac{\sin^{n+1} x}{n+1} + C$.
- Squares: use $\sin^2 x = \dfrac{1 - \cos 2x}{2}$ and $\cos^2 x = \dfrac{1 + \cos 2x}{2}$. Over a whole number of half-turns the $\cos 2x$ part integrates to $0$, so $\int_0^{k\pi} \sin^2 x\,dx = \dfrac{k\pi}{2}$.

## Partial fractions

A fraction with a factored bottom splits into simple pieces:

$$\frac{1}{(x - a)(x - b)} = \frac{A}{x - a} + \frac{B}{x - b}$$

Multiply both sides by $(x - a)(x - b)$: $1 = A(x - b) + B(x - a)$. Put $x = a$: $A = \dfrac{1}{a - b}$. Put $x = b$: $B = \dfrac{1}{b - a}$. Each piece integrates to a logarithm, because $\int \dfrac{k}{x - a}\,dx = k\ln\lvert x - a\rvert + C$ (substitution $u = x - a$).

Example: $\dfrac{1}{(x - 1)(x - 3)} = \dfrac{-\frac12}{x - 1} + \dfrac{\frac12}{x - 3}$.

## In code

```python
from sympy import symbols, integrate, apart, exp
x = symbols("x")
print(integrate(x * exp(x), x))          # (x - 1)*exp(x)
print(apart(1 / ((x - 1) * (x - 3))))    # -1/(2*(x - 1)) + 1/(2*(x - 3))
```

## Recap

- By parts: $\int u\,dv = uv - \int v\,du$; choose $u$ that gets simpler.
- $\int x e^x = x e^x - e^x + C$; $\int \ln x = x\ln x - x + C$.
- $\sin^n x\cos x$: substitute $u = \sin x$. Squares: half-angle identities.
- Partial fractions: split, find $A$ and $B$ by putting in the roots, integrate to logs.

## Check yourself

### In $\int x e^x\,dx$, which choice of $u$ works?
- [x] $u = x$
- [ ] $u = e^x$
- [ ] $u = x e^x$
Why: Differentiating $x$ gives $1$, so $\int v\,du = \int e^x\,dx$ is easy.

### What is $\int \dfrac{3}{x - 2}\,dx$?
- [ ] $\dfrac{3}{(x - 2)^2} + C$
- [x] $3\ln\lvert x - 2\rvert + C$
- [ ] $3\ln\lvert x\rvert - 2 + C$
Why: With $u = x - 2$, $du = dx$: $\int \dfrac{3}{u}\,du = 3\ln\lvert u\rvert + C$.

### Which identity helps with $\int \sin^2 x\,dx$?
- [ ] $\sin^2 x = 2\sin x$
- [x] $\sin^2 x = \dfrac{1 - \cos 2x}{2}$
- [ ] $\sin^2 x = \sin(x^2)$
Why: It turns the square into terms you can integrate directly.

## Final test

### What is $\int x\,e^{[[k]]x}\,dx$?
Given: k = 2..6
- [x] $\dfrac{x}{[[k]]}e^{[[k]]x} - \dfrac{1}{[[k^2]]}e^{[[k]]x} + C$
- [ ] $\dfrac{x}{[[k]]}e^{[[k]]x} + \dfrac{1}{[[k^2]]}e^{[[k]]x} + C$
- [ ] $\dfrac{x^2}{2}\cdot\dfrac{1}{[[k]]}e^{[[k]]x} + C$
- [ ] $[[k]]x\,e^{[[k]]x} - [[k]]e^{[[k]]x} + C$
Why: By parts with $u = x$, $dv = e^{[[k]]x}\,dx$, so $v = \dfrac{1}{[[k]]}e^{[[k]]x}$: $\dfrac{x}{[[k]]}e^{[[k]]x} - \int \dfrac{1}{[[k]]}e^{[[k]]x}\,dx = \dfrac{x}{[[k]]}e^{[[k]]x} - \dfrac{1}{[[k^2]]}e^{[[k]]x} + C$.

### What is $\int x\cos([[k]]x)\,dx$?
Given: k = 2..6
- [x] $\dfrac{x}{[[k]]}\sin([[k]]x) + \dfrac{1}{[[k^2]]}\cos([[k]]x) + C$
- [ ] $\dfrac{x}{[[k]]}\sin([[k]]x) - \dfrac{1}{[[k^2]]}\cos([[k]]x) + C$
- [ ] $\dfrac{x^2}{2}\sin([[k]]x) + C$
- [ ] $[[k]]x\sin([[k]]x) + [[k]]\cos([[k]]x) + C$
Why: By parts with $u = x$, $v = \dfrac{1}{[[k]]}\sin([[k]]x)$: $\dfrac{x}{[[k]]}\sin([[k]]x) - \int \dfrac{1}{[[k]]}\sin([[k]]x)\,dx$, and $-\int \dfrac{1}{[[k]]}\sin([[k]]x)\,dx = +\dfrac{1}{[[k^2]]}\cos([[k]]x)$.

### $\dfrac{1}{(x [[+-a]])(x [[+-b]])} = \dfrac{A}{x [[+-a]]} + \dfrac{B}{x [[+-b]]}$. What is $A$?
Given: a = -5..5; b = -5..5
Require: a != b and abs(a - b) != 1
- [x] $[[frac(1, a - b)]]$
- [ ] $[[frac(1, b - a)]]$
- [ ] $1$
- [ ] $[[a - b]]$
Why: $1 = A(x [[+-b]]) + B(x [[+-a]])$. Put $x = [[a]]$: $1 = A \cdot ([[a - b]])$, so $A = [[frac(1, a - b)]]$.

### What is $\int \dfrac{[[k]]}{x [[+-a]]}\,dx$?
Given: k = 2..9; a = -9..9 not 0
- [x] $[[k]]\ln\lvert x [[+-a]]\rvert + C$
- [ ] $-\dfrac{[[k]]}{(x [[+-a]])^2} + C$
- [ ] $[[k]]\ln\lvert x\rvert [[+-a]] + C$
- [ ] $\dfrac{[[k]]}{x [[+-a]]} + C$
Why: With $u = x [[+-a]]$, $du = dx$: $\int \dfrac{[[k]]}{u}\,du = [[k]]\ln\lvert u\rvert + C$.

### What is $\int \sin^{[[n]]} x\,\cos x\,dx$?
Given: n = 2..7
- [x] $\dfrac{\sin^{[[n+1]]} x}{[[n+1]]} + C$
- [ ] $\dfrac{\cos^{[[n+1]]} x}{[[n+1]]} + C$
- [ ] $[[n]]\sin^{[[n-1]]} x\,\cos x + C$
- [ ] $\sin^{[[n+1]]} x + C$
Why: With $u = \sin x$, $du = \cos x\,dx$: $\int u^{[[n]]}\,du = \dfrac{u^{[[n+1]]}}{[[n+1]]} + C$.

### What is $\int_0^{[[co(k)]]\pi} \sin^2 x\,dx$?
Given: k = 1..8
- [x] $[[cofrac(k, 2)]]\pi$
- [ ] $[[co(k)]]\pi$
- [ ] $0$
- [ ] $[[frac(k, 2)]]$
Why: $\sin^2 x = \dfrac{1 - \cos 2x}{2}$. The $\dfrac12$ gives $\dfrac{1}{2} \cdot [[co(k)]]\pi$, and the $\cos 2x$ part integrates to $0$ over whole half-turns: $[[cofrac(k, 2)]]\pi$.

### What is the integration by parts formula?
- [x] $\int u\,dv = uv - \int v\,du$
- [ ] $\int u\,dv = uv + \int v\,du$
- [ ] $\int uv\,dx = \int u\,dx \cdot \int v\,dx$
- [ ] $\int u\,dv = u'v'$
Why: It comes from integrating the product rule $(uv)' = u'v + uv'$ and moving one term across.

### Which rule does integration by parts come from?
- [ ] The chain rule
- [x] The product rule
- [ ] The quotient rule
- [ ] L'Hôpital's rule
Why: Integrate $(uv)' = u'v + uv'$ on both sides, then rearrange.

### In integration by parts, how should you choose $u$?
- [x] As the part that gets simpler when differentiated
- [ ] As the part that is hardest to integrate twice
- [ ] Always as the exponential
- [ ] It doesn't matter
Why: Then $\int v\,du$ is easier than what you started with. A bad choice makes it harder.

### What is $\int \ln x\,dx$?
- [ ] $\dfrac{1}{x} + C$
- [x] $x\ln x - x + C$
- [ ] $\dfrac{(\ln x)^2}{2} + C$
- [ ] $x\ln x + C$
Why: By parts with $u = \ln x$, $dv = dx$: $x\ln x - \int x \cdot \dfrac{1}{x}\,dx = x\ln x - x + C$.

### What is $\int x e^x\,dx$?
- [x] $x e^x - e^x + C$
- [ ] $\dfrac{x^2}{2}e^x + C$
- [ ] $x e^x + C$
- [ ] $e^x + C$
Why: $u = x$, $v = e^x$: $x e^x - \int e^x\,dx = x e^x - e^x + C$.

### What do partial fractions do?
- [ ] Multiply two fractions together
- [x] Split a fraction with a factored bottom into simpler fractions
- [ ] Remove the bottom of a fraction
- [ ] Turn a fraction into a decimal
Why: Each simple piece, like $\dfrac{A}{x - a}$, integrates to a logarithm.

### How do you find $A$ in $\dfrac{1}{(x - a)(x - b)} = \dfrac{A}{x - a} + \dfrac{B}{x - b}$ quickly?
- [x] Multiply out to $1 = A(x - b) + B(x - a)$ and put $x = a$
- [ ] Put $x = 0$
- [ ] Set $A = B$
- [ ] Differentiate both sides
Why: At $x = a$ the $B$ term vanishes, leaving $1 = A(a - b)$.

### What is $\int \sin^n x\cos x\,dx$ (for $n \ne -1$)?
- [ ] $\dfrac{\cos^{n+1} x}{n+1} + C$
- [x] $\dfrac{\sin^{n+1} x}{n+1} + C$
- [ ] $n\sin^{n-1} x + C$
- [ ] $\sin^n x + C$
Why: $u = \sin x$ gives $du = \cos x\,dx$, leaving $\int u^n\,du$.
