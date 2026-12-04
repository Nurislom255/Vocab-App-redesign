---
title: Continuity and asymptotes
word: continuity
week: 3
topic: Continuity
tier: full
minutes: 5
---
## Core idea

A function is **continuous** at $x = a$ when its graph has no break there: you can draw it through $a$ without lifting your pen. Using limits, three things must hold:

1. $f(a)$ is defined,
2. $\lim_{x \to a} f(x)$ exists,
3. they are equal: $\lim_{x \to a} f(x) = f(a)$.

Polynomials, $e^x$, $\sin x$ and $\cos x$ are continuous everywhere.

## Types of discontinuity

- **Removable** (a hole): the limit exists, but $f(a)$ is missing or different. Example: $\dfrac{x^2 - 9}{x - 3}$ at $x = 3$, where the limit is 6. Defining $f(3) = 6$ fills the hole.
- **Jump**: the left and right limits exist but differ.
- **Infinite**: the values grow without bound, as $\dfrac{1}{x - 2}$ does at $x = 2$.

## The Intermediate Value Theorem

If $f$ is continuous on $[a, b]$, it takes **every value between** $f(a)$ and $f(b)$. A key use: if $f(a) < 0$ and $f(b) > 0$, the graph must cross zero, so $f$ has a **root** between $a$ and $b$. Without continuity there is no such guarantee: the graph could jump over zero.

## Limits at infinity and asymptotes

- A **horizontal asymptote** $y = L$ means $f(x) \to L$ as $x \to \infty$ (or $-\infty$).
- A **vertical asymptote** $x = a$ comes from an infinite limit at $a$, typically where a denominator is zero.

For a rational function as $x \to \infty$, only the highest powers matter:

$$\lim_{x \to \infty} \frac{6x^2 + 1}{2x^2 - 5} = \frac{6}{2} = 3 \qquad \lim_{x \to \infty} \frac{4x + 1}{x^2 + 3} = 0$$

Same top and bottom degree: the ratio of the leading numbers. Higher degree at the bottom: the limit is $0$.

## Worked example

Which $k$ makes $f$ continuous at $x = 2$, if $f(x) = x^2$ for $x < 2$ and $f(x) = x + k$ for $x \ge 2$?

The left limit is $2^2 = 4$; the right side gives $f(2) = 2 + k$. They must match: $2 + k = 4$, so $k = 2$.

## Recap

- Continuous at $a$: $f(a)$ defined, the limit exists, and they are equal.
- Discontinuities: removable (hole), jump, infinite.
- IVT: a continuous function that changes sign on $[a, b]$ has a root there.
- Asymptotes: horizontal from limits at infinity, vertical from infinite limits.

## Check yourself

### What is the horizontal asymptote of $f(x) = \dfrac{6x^2 + 1}{2x^2 - 5}$?
- [ ] $y = 0$
- [x] $y = 3$
- [ ] $y = 6$
Why: Top and bottom have the same degree, so the limit at infinity is the ratio of the leading numbers: $\dfrac{6}{2} = 3$.

### $\lim_{x \to 1} f(x) = 4$ but $f(1) = 7$. What kind of discontinuity is at $x = 1$?
- [x] Removable
- [ ] Jump
- [ ] Infinite
Why: The limit exists; only the value at the point is wrong. Redefining $f(1) = 4$ removes it.

### $f$ is continuous on $[0, 2]$, $f(0) = -3$ and $f(2) = 5$. What does the IVT guarantee?
- [ ] $f(1) = 1$
- [x] $f$ has a root between $0$ and $2$
- [ ] $f$ is increasing
Why: $0$ lies between $-3$ and $5$, so a continuous $f$ must take the value $0$ somewhere in between.

## Final test

### What is the horizontal asymptote of $f(x) = \dfrac{[[co(a)]]x^2 [[+b]]}{[[c]]x^2 [[+d]]}$?
Given: a = 1..9; c = 2..7; b = -9..9 not 0; d = -9..9 not 0
Require: a != c
- [x] $y = [[frac(a, c)]]$
- [ ] $y = [[frac(c, a)]]$
- [ ] $y = 0$
- [ ] $y = [[frac(b, d)]]$
Why: Top and bottom both have degree 2, so as $x \to \infty$ only $[[a]]x^2$ and $[[c]]x^2$ matter: the limit is $\dfrac{[[a]]}{[[c]]} = [[frac(a, c)]]$.

### Where is the vertical asymptote of $f(x) = \dfrac{[[k]]}{x [[+-a]]}$?
Given: a = -9..9 not 0; k = 1..9
- [x] $x = [[a]]$
- [ ] $x = [[-a]]$
- [ ] $y = [[a]]$
- [ ] $y = 0$
Why: The denominator $x [[+-a]]$ is zero at $x = [[a]]$, where the values grow without bound. $y = 0$ is the horizontal asymptote, not the vertical one.

### $f(x) = [[a]]x [[+b]]$ for $x < [[p]]$ and $f(x) = x^2 + k$ for $x \ge [[p]]$. Which $k$ makes $f$ continuous at $x = [[p]]$?
Given: a = 2..6; b = -6..6 not 0; p = 1..5
Require: a*p + b - p^2 != 0
- [x] $k = [[a*p + b - p^2]]$
- [ ] $k = [[a*p + b]]$
- [ ] $k = [[p^2]]$
- [ ] $k = [[a*p + b + p^2]]$
Why: The left limit is $[[a]] \cdot [[p]] [[+b]] = [[a*p + b]]$ and $f([[p]]) = [[p^2]] + k$. Setting them equal: $k = [[a*p + b]] - [[p^2]] = [[a*p + b - p^2]]$.

### $f$ is continuous on $[[[a]], [[b]]]$, $f([[a]]) = [[fa]]$ and $f([[b]]) = [[fb]]$. Must $f$ have a root between $[[a]]$ and $[[b]]$?
Given: a = 0..4; w = 2..6; b = a + w; s = 0..1; fa = if(s == 1, -(2 + a), 2 + a); fb = 3 + w
- [x] [[if(s == 1, "Yes: f goes from negative to positive, so by the IVT it crosses 0", "Not guaranteed: both values are positive, so the IVT says nothing about 0")]]
- [ ] [[if(s == 1, "Not guaranteed: f could jump over 0", "Yes: by the IVT every continuous function has a root")]]
- [ ] Only if $f$ is a polynomial
- [ ] Yes, at exactly $x = [[(a + b) / 2]]$
Why: The IVT gives a root only when $0$ lies between $f([[a]]) = [[fa]]$ and $f([[b]]) = [[fb]]$. [[if(s == 1, "Here it does, so a root is guaranteed.", "Here both are positive, so the graph might stay above 0.")]]

### What value should $f([[a]])$ have so that $f(x) = \dfrac{x^2 - [[a^2]]}{x - [[a]]}$ becomes continuous at $x = [[a]]$?
Given: a = 2..9
- [x] $[[2*a]]$
- [ ] $0$
- [ ] $[[a]]$
- [ ] $[[a^2]]$
Why: For $x \neq [[a]]$, $f(x) = x + [[a]]$, so the limit at $[[a]]$ is $[[2*a]]$. Defining $f([[a]]) = [[2*a]]$ fills the hole: a removable discontinuity.

### What kind of discontinuity does [[pick(t, "$\dfrac{x^2 - " + n^2 + "}{x - " + n + "}$ have at $x = " + n + "$", "$f(x) = " + n + "$ for $x < " + n + "$, $f(x) = " + (n + j) + "$ for $x \ge " + n + "$ have at $x = " + n + "$", "$\dfrac{" + j + "}{x - " + n + "}$ have at $x = " + n + "$")]]?
Given: t = 0..2; n = 2..9; j = 1..5
- [x] [[pick(t, "Removable (a hole)", "A jump", "Infinite (a vertical asymptote)")]]
- [ ] [[pick(t, "A jump", "Infinite (a vertical asymptote)", "Removable (a hole)")]]
- [ ] [[pick(t, "Infinite (a vertical asymptote)", "Removable (a hole)", "A jump")]]
Why: [[pick(t, "The limit exists (it is " + 2*n + ") but the function is undefined there: a hole.", "The left limit is " + n + " and the right limit is " + (n + j) + ": they differ, so it jumps.", "The bottom is 0 at x = " + n + " and the values grow without bound.")]]

### When is $f$ continuous at $x = a$?
- [ ] When $f(a)$ is defined
- [ ] When $\lim_{x \to a} f(x)$ exists
- [x] When $f(a)$ is defined, the limit exists, and they are equal
- [ ] When $f$ is a polynomial
Why: All three conditions are needed. A hole has a limit but no matching value; a jump has values but no limit.

### Which of these functions is continuous everywhere?
- [x] $e^x$
- [ ] $\dfrac{1}{x}$
- [ ] $\dfrac{x^2 - 9}{x - 3}$
- [ ] A function that jumps at $x = 0$
Why: Exponentials, polynomials, sine and cosine are continuous everywhere. The others break at a point.

### What does the Intermediate Value Theorem say?
- [ ] Every function has a root
- [x] A continuous $f$ on $[a, b]$ takes every value between $f(a)$ and $f(b)$
- [ ] $f$ reaches its maximum in the middle of $[a, b]$
- [ ] The average of $f(a)$ and $f(b)$ is $f$ at the midpoint
Why: Continuity means no jumps, so the graph passes through every height between its end values.

### Why does the IVT need $f$ to be continuous?
- [ ] It doesn't
- [x] A function with a jump could skip over a value
- [ ] Because only polynomials have roots
- [ ] Because the interval must be closed
Why: A jump lets the graph go from negative to positive without ever being 0.

### What does a horizontal asymptote $y = L$ mean?
- [x] $f(x) \to L$ as $x \to \infty$ or $x \to -\infty$
- [ ] $f(L)$ is undefined
- [ ] $f$ has a hole at $x = L$
- [ ] The graph is a horizontal line
Why: Horizontal asymptotes describe the far left or far right of the graph, found with limits at infinity.

### Where do vertical asymptotes typically come from?
- [ ] Where the numerator is zero
- [x] Where a denominator is zero and the values grow without bound
- [ ] Where the function equals zero
- [ ] From limits at infinity
Why: An infinite limit at $x = a$ gives a vertical asymptote $x = a$. Limits at infinity give horizontal ones.

### What is $\lim_{x \to \infty} \dfrac{4x + 1}{x^2 + 3}$?
- [x] $0$
- [ ] $4$
- [ ] $\infty$
- [ ] $\dfrac{1}{3}$
Why: The bottom has the higher degree, so it grows much faster and the fraction shrinks to 0.

### $\lim_{x \to 2^-} f(x) = 1$ and $\lim_{x \to 2^+} f(x) = 3$. What kind of discontinuity is this?
- [ ] Removable
- [x] Jump
- [ ] Infinite
- [ ] None, $f$ is continuous
Why: Both one-sided limits exist but they differ, which is a jump.
