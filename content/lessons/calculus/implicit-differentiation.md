---
title: Implicit differentiation and related rates
word: implicit differentiation
week: 6
topic: Implicit differentiation and related rates
tier: full
minutes: 5
---
## Core idea

Some curves are not written as $y = f(x)$. The circle $x^2 + y^2 = 25$ mixes $x$ and $y$ in one equation. To find its slope, **differentiate both sides with respect to $x$**, treating $y$ as a function of $x$. Every time you differentiate something with $y$ in it, the chain rule adds a factor $\dfrac{dy}{dx}$ (written $y'$):

$$\frac{d}{dx}\, y^2 = 2y\,y' \qquad \frac{d}{dx}\, y^3 = 3y^2\,y'$$

## Implicit differentiation: worked example

Slope of $x^2 + y^2 = 25$ at the point $(3, 4)$:

$$2x + 2y\,y' = 0 \;\Rightarrow\; y' = -\frac{x}{y} = -\frac{3}{4}$$

Products with $y$ use the product rule. For $xy = 6$: $\;1 \cdot y + x\,y' = 0$, so $y' = -\dfrac{y}{x}$.

**Logarithmic differentiation** uses the same idea for messy products or powers like $x^x$: take $\ln$ of both sides first, then differentiate. Since $\dfrac{d}{dx}\ln y = \dfrac{y'}{y}$, you solve for $y'$ at the end.

## Related rates

When several quantities change over time $t$ and an equation links them, their rates are linked too. The steps:

1. Write the equation that links the quantities.
2. Differentiate both sides with respect to $t$ (chain rule on every quantity).
3. Only now put in the numbers you know, and solve for the rate you want.

Circle: $A = \pi r^2$ gives $\dfrac{dA}{dt} = 2\pi r \dfrac{dr}{dt}$. A square with side $s$: $A = s^2$ gives $\dfrac{dA}{dt} = 2s\dfrac{ds}{dt}$. A sphere: $V = \tfrac{4}{3}\pi r^3$ gives $\dfrac{dV}{dt} = 4\pi r^2 \dfrac{dr}{dt}$.

## Worked example: the sliding ladder

A 10 m ladder leans on a wall. Its bottom slides away at 2 m/s. How fast does the top slide down when the bottom is 6 m from the wall?

With $x$ the bottom's distance and $y$ the top's height: $x^2 + y^2 = 100$. Differentiate in $t$: $2x\dfrac{dx}{dt} + 2y\dfrac{dy}{dt} = 0$. When $x = 6$, $y = 8$, so $6 \cdot 2 + 8\dfrac{dy}{dt} = 0$ and $\dfrac{dy}{dt} = -\dfrac{12}{8} = -1.5$. The top falls at 1.5 m/s; the minus sign means "going down".

## Recap

- Implicit: differentiate both sides in $x$; each $y$ term gets a factor $y'$; then solve for $y'$.
- Circle $x^2 + y^2 = r^2$: $y' = -\dfrac{x}{y}$.
- Related rates: equation, differentiate in $t$, then numbers.
- A negative rate means the quantity is decreasing.

## Check yourself

### What is $\dfrac{d}{dx}\, y^2$ when $y$ is a function of $x$?
- [ ] $2y$
- [x] $2y\,y'$
- [ ] $2x$
Why: Chain rule: the outside $(\ )^2$ gives $2y$, times the inside's derivative $y'$.

### On $x^2 + y^2 = 25$, what is the slope at $(3, 4)$?
- [x] $-\dfrac{3}{4}$
- [ ] $\dfrac{3}{4}$
- [ ] $-\dfrac{4}{3}$
Why: $2x + 2y\,y' = 0$ gives $y' = -\dfrac{x}{y} = -\dfrac{3}{4}$.

### In a related-rates problem, when do you put in the numbers?
- [ ] Before differentiating
- [x] After differentiating with respect to $t$
- [ ] Never; the answer is a formula
Why: Fixing a changing quantity to a number first would make its rate vanish.

## Final test

### On the circle $x^2 + y^2 = [[r^2]]$, what is $\dfrac{dy}{dx}$ at the point $([[P]], [[Q]])$?
Given: t = 0..5; p = pick(t, 3, 4, 5, 12, 6, 8); q = pick(t, 4, 3, 12, 5, 8, 6); r = pick(t, 5, 5, 13, 13, 10, 10); sx = one of 1, -1; sy = one of 1, -1; P = sx*p; Q = sy*q
- [x] $[[frac(-P, Q)]]$
- [ ] $[[frac(P, Q)]]$
- [ ] $[[frac(-Q, P)]]$
- [ ] $[[frac(Q, P)]]$
Why: $2x + 2y\,y' = 0$, so $y' = -\dfrac{x}{y} = -\dfrac{[[P]]}{[[Q]]} = [[frac(-P, Q)]]$.

### On the curve $xy = [[p*q]]$, what is $\dfrac{dy}{dx}$ at the point $([[p]], [[q]])$?
Given: p = 1..6; q = 1..6
Require: p != q
- [x] $[[frac(-q, p)]]$
- [ ] $[[frac(-p, q)]]$
- [ ] $[[frac(q, p)]]$
- [ ] $0$
Why: Product rule: $1 \cdot y + x\,y' = 0$, so $y' = -\dfrac{y}{x} = -\dfrac{[[q]]}{[[p]]} = [[frac(-q, p)]]$.

### A circle's radius grows at $[[v]]$ cm/s. How fast does its area grow when $r = [[r]]$ cm?
Given: r = 2..12; v = 1..5
- [x] $[[2*r*v]]\pi$ cm²/s
- [ ] $[[2*r]]\pi$ cm²/s
- [ ] $[[r^2*v]]\pi$ cm²/s
- [ ] $[[2*r*v]]$ cm²/s
Why: $A = \pi r^2$, so $\dfrac{dA}{dt} = 2\pi r \dfrac{dr}{dt} = 2\pi \cdot [[r]] \cdot [[v]] = [[2*r*v]]\pi$.

### A square's side grows at $[[v]]$ cm/s. How fast does its area grow when the side is $[[s]]$ cm?
Given: s = 2..12; v = 2..5
- [x] $[[2*s*v]]$ cm²/s
- [ ] $[[s*v]]$ cm²/s
- [ ] $[[2*s]]$ cm²/s
- [ ] $[[4*v]]$ cm²/s
Why: $A = s^2$, so $\dfrac{dA}{dt} = 2s\dfrac{ds}{dt} = 2 \cdot [[s]] \cdot [[v]] = [[2*s*v]]$.

### A [[L]] m ladder leans on a wall. Its bottom slides away at $[[v]]$ m/s. How fast does the top slide down when the bottom is $[[x]]$ m from the wall?
Given: t = 0..5; x = pick(t, 3, 4, 6, 8, 5, 12); y = pick(t, 4, 3, 8, 6, 12, 5); L = pick(t, 5, 5, 10, 10, 13, 13); v = 1..4
- [x] $[[frac(x*v, y)]]$ m/s
- [ ] $[[frac(y*v, x)]]$ m/s
- [ ] $[[v]]$ m/s
- [ ] $[[frac(x*v, L)]]$ m/s
Why: $x^2 + y^2 = [[L^2]]$, so $2x\dfrac{dx}{dt} + 2y\dfrac{dy}{dt} = 0$. At $x = [[x]]$ the top is at $y = [[y]]$: $[[x]] \cdot [[v]] + [[y]]\dfrac{dy}{dt} = 0$, so $\dfrac{dy}{dt} = -[[frac(x*v, y)]]$. It falls at $[[frac(x*v, y)]]$ m/s.

### A balloon is a sphere, $V = \tfrac{4}{3}\pi r^3$. Its radius grows at $[[v]]$ cm/s. How fast does its volume grow when $r = [[r]]$ cm?
Given: r = 2..8; v = 2..5
- [x] $[[4*r^2*v]]\pi$ cm³/s
- [ ] $[[4*r^2]]\pi$ cm³/s
- [ ] $[[4*r*v]]\pi$ cm³/s
- [ ] $[[r^2*v]]\pi$ cm³/s
Why: $\dfrac{dV}{dt} = 4\pi r^2 \dfrac{dr}{dt} = 4\pi \cdot [[r^2]] \cdot [[v]] = [[4*r^2*v]]\pi$.

### What does implicit differentiation do?
- [x] Differentiates both sides of an equation in $x$, treating $y$ as a function of $x$
- [ ] Solves the equation for $y$ first, then differentiates
- [ ] Differentiates only the $x$ terms
- [ ] Replaces $y$ by a constant
Why: You never need to solve for $y$: each $y$ term just picks up a factor $y'$ by the chain rule.

### What is $\dfrac{d}{dx}\, y^3$ when $y$ is a function of $x$?
- [ ] $3y^2$
- [x] $3y^2\,y'$
- [ ] $3x^2$
- [ ] $y'^3$
Why: Chain rule: $3y^2$ for the outside, times $y'$ for the inside.

### For the circle $x^2 + y^2 = r^2$, what is $y'$?
- [x] $-\dfrac{x}{y}$
- [ ] $\dfrac{x}{y}$
- [ ] $-\dfrac{y}{x}$
- [ ] $2x + 2y$
Why: $2x + 2y\,y' = 0$, then solve: $y' = -\dfrac{x}{y}$.

### What is the first step of a related-rates problem?
- [ ] Put in all the numbers
- [x] Write an equation that links the changing quantities
- [ ] Differentiate with respect to $x$
- [ ] Guess the answer's units
Why: The rates are linked only through an equation, so that comes first; then differentiate in $t$; numbers come last.

### Why must the numbers go in only after differentiating?
- [ ] They don't; the order doesn't matter
- [x] A quantity set to a fixed number has rate $0$, so its rate would be lost
- [ ] Because numbers can't be differentiated
- [ ] To make the answer negative
Why: If you write $x = 6$ before differentiating, you get $\dfrac{dx}{dt} = 0$, which is false for a moving ladder.

### A related-rates answer is $\dfrac{dy}{dt} = -2$. What does the minus sign mean?
- [x] $y$ is decreasing at 2 units per time unit
- [ ] The answer is wrong
- [ ] $y$ is negative
- [ ] Time runs backwards
Why: The sign of a rate says the direction of change: negative means getting smaller.

### When is logarithmic differentiation useful?
- [ ] For straight lines
- [x] For messy products or powers like $x^x$: take $\ln$ of both sides first
- [ ] Only for $\ln x$ itself
- [ ] Never with the chain rule
Why: $\ln$ turns products into sums and powers into products, which are easier to differentiate.

### What is $\dfrac{d}{dx}\ln y$ when $y$ is a function of $x$?
- [ ] $\dfrac{1}{y}$
- [x] $\dfrac{y'}{y}$
- [ ] $\ln y'$
- [ ] $y'\ln y$
Why: Chain rule: $\dfrac{1}{y}$ for the outside $\ln$, times $y'$ for the inside.
