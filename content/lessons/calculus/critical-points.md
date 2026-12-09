---
title: What derivatives tell us about a graph
word: critical point
week: 7
topic: Applications of the derivative
tier: hard
minutes: 6
---
## Core idea

The derivative is the slope, so its sign tells you which way the graph goes:

- $f'(x) > 0$ on an interval: $f$ is **increasing** there.
- $f'(x) < 0$: $f$ is **decreasing**.

The turning points sit where the slope is zero. A **critical point** is an $x$ where $f'(x) = 0$ or $f'(x)$ does not exist. Every local maximum or minimum (of a function defined around it) is at a critical point, but not every critical point is one: $x^3$ has $f'(0) = 0$ and just keeps rising.

## First derivative test

At a critical point $c$, look at the sign of $f'$ just left and just right of $c$:

- $+$ then $-$: rises then falls, a **local maximum**.
- $-$ then $+$: a **local minimum**.
- no sign change: neither.

## Concavity and the second derivative

$f''$ is the derivative of $f'$: it tells how the slope changes.

- $f'' > 0$: the slope grows, the graph bends upward (**concave up**, like a cup).
- $f'' < 0$: **concave down** (like a cap).
- An **inflection point** is where the concavity changes, so $f''$ changes sign.

**Second derivative test:** if $f'(c) = 0$ and $f''(c) > 0$, $c$ is a local minimum; if $f''(c) < 0$, a local maximum. If $f''(c) = 0$ the test says nothing.

## Worked example

$f(x) = x^3 - 12x$. Then $f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$, so the critical points are $x = \pm 2$. And $f''(x) = 6x$:

- $f''(2) = 12 > 0$: local minimum at $x = 2$.
- $f''(-2) = -12 < 0$: local maximum at $x = -2$.
- $f''(x) = 0$ at $x = 0$ and changes sign there: inflection point at $x = 0$.

For $f(x) = x^2 - 6x + 1$: $f'(x) = 2x - 6 = 0$ at $x = 3$. $f' < 0$ for $x < 3$ and $f' > 0$ for $x > 3$, so $f$ decreases, then increases: a minimum at $x = 3$.

## Absolute extremes on a closed interval

On $[a, b]$ a continuous $f$ has a largest and a smallest value. To find them, compare $f$ at the critical points inside the interval **and** at the endpoints $a$ and $b$; the biggest is the absolute maximum.

## The Mean Value Theorem

If $f$ is continuous on $[a, b]$ and differentiable inside, there is some $c$ between $a$ and $b$ where

$$f'(c) = \frac{f(b) - f(a)}{b - a}$$

The tangent slope at $c$ equals the average slope over the interval. If you drove 120 km in 1.5 hours, at some moment your speed was exactly 80 km/h.

Example: $f(x) = x^2$ on $[1, 5]$. The average slope is $\dfrac{25 - 1}{4} = 6$, and $f'(c) = 2c = 6$ at $c = 3$.

## In code

```python
from sympy import symbols, diff, solve
x = symbols("x")
f = x**3 - 12*x
crit = solve(diff(f, x), x)                    # [-2, 2]
print([(c, diff(f, x, 2).subs(x, c)) for c in crit])   # [(-2, -12), (2, 12)]
```

## Recap

- $f' > 0$ increasing, $f' < 0$ decreasing; critical points: $f' = 0$ or undefined.
- First derivative test: sign change $+ \to -$ max, $- \to +$ min.
- $f'' > 0$ concave up, $f'' < 0$ concave down; inflection where $f''$ changes sign.
- Second derivative test at $f'(c) = 0$: $f''(c) > 0$ min, $f''(c) < 0$ max.
- MVT: some $c$ has $f'(c)$ equal to the average slope.

## Check yourself

### What are the critical points of $f(x) = x^3 - 12x$?
- [ ] $x = 0$
- [x] $x = 2$ and $x = -2$
- [ ] $x = 12$
Why: $f'(x) = 3x^2 - 12 = 0$ gives $x^2 = 4$, so $x = \pm 2$.

### $f'(c) = 0$ and $f''(c) = -5$. What is at $x = c$?
- [x] A local maximum
- [ ] A local minimum
- [ ] An inflection point
Why: $f'' < 0$ means concave down, a cap shape, so the flat point is a peak.

### $f'(0) = 0$ for $f(x) = x^3$. Is $x = 0$ a local extremum?
- [ ] Yes, a minimum
- [ ] Yes, a maximum
- [x] No; $f'$ does not change sign there
Why: $f'(x) = 3x^2 \ge 0$ on both sides, so $x^3$ keeps rising through $0$.

## Final test

### Where is the critical point of $f(x) = x^2 [[+-2*a]]x [[+c]]$?
Given: a = -6..6 not 0; c = -9..9 not 0
Require: c != a and c != -a and c != 2*a
- [x] $x = [[a]]$
- [ ] $x = [[-a]]$
- [ ] $x = [[2*a]]$
- [ ] $x = [[c]]$
Why: $f'(x) = 2x [[+-2*a]] = 0$ gives $x = [[a]]$.

### What are the critical points of $f(x) = x^3 - [[3*a^2]]x$?
Given: a = 2..9
- [x] $x = \pm [[a]]$
- [ ] $x = \pm [[a^2]]$
- [ ] $x = 0$
- [ ] $x = \pm [[3*a^2]]$
Why: $f'(x) = 3x^2 - [[3*a^2]] = 0$ gives $x^2 = [[a^2]]$, so $x = \pm [[a]]$.

### $f'([[c]]) = 0$ and $f''([[c]]) = [[d]]$. What does $f$ have at $x = [[c]]$?
Given: c = -5..5; d = -9..9 not 0
- [x] [[if(d > 0, "A local minimum", "A local maximum")]]
- [ ] [[if(d > 0, "A local maximum", "A local minimum")]]
- [ ] An inflection point
- [ ] Nothing can be said
Why: Second derivative test: $f''([[c]]) = [[d]]$ is [[if(d > 0, "positive, so the graph is concave up (a cup) and the flat point is a minimum.", "negative, so the graph is concave down (a cap) and the flat point is a maximum.")]]

### $f'(x) = [[co(k)]](x [[+-a]])$. Where is $f$ increasing?
Given: k = -4..4 not 0; a = -6..6 not 0
- [x] [[if(k > 0, "$x > " + a + "$", "$x < " + a + "$")]]
- [ ] [[if(k > 0, "$x < " + a + "$", "$x > " + a + "$")]]
- [ ] [[if(k > 0, "$x > " + (-a) + "$", "$x < " + (-a) + "$")]]
- [ ] Everywhere
Why: $f$ increases where $f'(x) > 0$. $x [[+-a]]$ is positive for $x > [[a]]$, and the factor $[[k]]$ is [[if(k > 0, "positive, so the sign stays: $x > " + a + "$.", "negative, so the sign flips: $x < " + a + "$.")]]

### For $f(x) = x^2$ on $[[[p]], [[q]]]$, which $c$ does the Mean Value Theorem give?
Given: p = 0..5; w = 2..6; q = p + w
- [x] $c = [[(p + q)/2]]$
- [ ] $c = [[p + q]]$
- [ ] $c = [[w/2]]$
- [ ] $c = [[q]]$
Why: The average slope is $\dfrac{[[q^2]] - [[p^2]]}{[[w]]} = [[p + q]]$, and $f'(c) = 2c = [[p + q]]$ gives $c = [[(p + q)/2]]$.

### Where is the inflection point of $f(x) = x^3 [[+-3*b]]x^2 [[+c]]$?
Given: b = -5..5 not 0; c = -9..9 not 0
Require: c != b and c != 2*b and c != 3*b
- [x] $x = [[b]]$
- [ ] $x = 0$
- [ ] $x = [[2*b]]$
- [ ] $x = [[c]]$
Why: $f'(x) = 3x^2 [[+-6*b]]x$ and $f''(x) = 6x [[+-6*b]]$, which is $0$ at $x = [[b]]$ and changes sign there. $x = 0$ and $x = [[2*b]]$ are the critical points, not the inflection point.

### Is $f(x) = x^3 [[+a]]x^2$ concave up or concave down at $x = [[p]]$?
Given: a = -9..9 not 0, 1, -1; p = -4..4
Require: 6*p + 2*a != 0
- [x] [[if(6*p + 2*a > 0, "Concave up", "Concave down")]]
- [ ] [[if(6*p + 2*a > 0, "Concave down", "Concave up")]]
- [ ] Neither, it is an inflection point
- [ ] It can't be told from $f$
Why: $f''(x) = 6x [[+2*a]]$, so $f''([[p]]) = [[6*p + 2*a]]$, which is [[if(6*p + 2*a > 0, "positive: concave up.", "negative: concave down.")]]

### What is a critical point of $f$?
- [x] An $x$ where $f'(x) = 0$ or $f'(x)$ does not exist
- [ ] An $x$ where $f(x) = 0$
- [ ] The highest point of the graph
- [ ] An $x$ where $f''(x) = 0$
Why: Critical points are the candidates for local maxima and minima: flat or sharp spots of the graph.

### What does $f'(x) > 0$ on an interval tell you?
- [ ] $f$ is positive there
- [x] $f$ is increasing there
- [ ] $f$ is concave up there
- [ ] $f$ has a maximum there
Why: A positive slope means the graph rises from left to right.

### In the first derivative test, $f'$ changes from $+$ to $-$ at $c$. What is at $c$?
- [x] A local maximum
- [ ] A local minimum
- [ ] An inflection point
- [ ] Nothing
Why: The graph rises up to $c$, then falls: a peak.

### What does $f''(x) > 0$ mean for the graph?
- [ ] It is increasing
- [x] It is concave up (bends upward like a cup)
- [ ] It is concave down
- [ ] It crosses the $x$-axis
Why: $f''$ is the rate of change of the slope; positive means the slope grows, so the graph bends up.

### What is an inflection point?
- [ ] Where $f' = 0$
- [x] Where the concavity changes, so $f''$ changes sign
- [ ] Where $f$ has its maximum
- [ ] Where $f = 0$
Why: At an inflection point the graph switches between bending up and bending down.

### How do you find the absolute maximum of a continuous $f$ on $[a, b]$?
- [ ] Only check where $f' = 0$
- [x] Compare $f$ at the critical points inside and at both endpoints
- [ ] Take $f(b)$
- [ ] Take the average of $f(a)$ and $f(b)$
Why: The largest value can be at a turning point or at an end of the interval, so all of them must be compared.

### What does the Mean Value Theorem say?
- [x] Some $c$ in $(a, b)$ has $f'(c) = \dfrac{f(b) - f(a)}{b - a}$
- [ ] $f$ reaches its average value at the midpoint
- [ ] $f'(c) = 0$ for every $c$
- [ ] $f(a) = f(b)$
Why: Somewhere the tangent slope equals the average slope over the interval.

### $f'(c) = 0$ and $f''(c) = 0$. What does the second derivative test say?
- [ ] A local minimum
- [ ] A local maximum
- [x] Nothing; use another method such as the first derivative test
- [ ] An inflection point for sure
Why: With $f''(c) = 0$ the test gives no answer: $x^4$, $-x^4$ and $x^3$ all have this at $0$ but behave differently.
