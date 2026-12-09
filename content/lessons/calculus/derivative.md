---
title: The derivative
word: derivative
week: 4
topic: The derivative
tier: full
minutes: 4
---
## Core idea

The **derivative** of a function tells you how fast its output changes when its input changes, *at one exact point*. It is the instantaneous **rate of change**, and on a graph it is the **slope of the tangent line** at that point.

You already know average rate of change: change in output divided by change in input. The derivative takes that average over a smaller and smaller interval, until the interval shrinks to zero. That "shrinks to zero" is a **limit**.

## Notation

For a function $f$, the derivative is written $f'(x)$ ("f prime of x") or $\dfrac{df}{dx}$ ("d f by d x"). It is defined as

$$f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$$

- $h$ is a small step in the input.
- $f(x+h) - f(x)$ is how much the output changed over that step.
- The fraction is the slope of a line through two nearby points (a **secant line**).
- As $h \to 0$, the secant line turns into the tangent line.

## Worked example

Find the derivative of $f(x) = x^2$ at $x = 3$.

$$\frac{f(3+h) - f(3)}{h} = \frac{(9 + 6h + h^2) - 9}{h} = \frac{6h + h^2}{h} = 6 + h$$

As $h \to 0$, this becomes $6$. So $f'(3) = 6$: near $x = 3$, the output grows about 6 times as fast as the input. If you nudge $x$ from $3$ to $3.01$, then $x^2$ goes from $9$ to about $9.06$.

Doing the same steps for any $x$ gives the rule $f'(x) = 2x$.

> **Engineering view.** If $s(t)$ is the position of a car at time $t$, then $s'(t)$ is its velocity, the reading on the speedometer at that instant, not the average speed over the trip. A derivative's units are output units per input unit: metres per second here.

## Tangent line and differentiability

The **tangent line** at $x = a$ passes through $(a, f(a))$ with slope $f'(a)$:

$$y = f(a) + f'(a)(x - a)$$

For $x^2$ at $x = 3$: $y = 9 + 6(x - 3)$.

$f$ is **differentiable** at $a$ when $f'(a)$ exists. That needs $f$ to be continuous there, but continuity is not enough: $|x|$ is continuous at $0$, yet it has a sharp corner. The slope is $-1$ just left of 0 and $1$ just right, so $f'(0)$ does not exist.

## Common mistake

The derivative is not the function's value. At $x = 3$, $f(3) = 9$ but $f'(3) = 6$. One tells you *where* you are; the other tells you *how fast* you are moving.

## Recap

- The derivative is the instantaneous rate of change of a function.
- Graphically, it is the slope of the tangent line.
- It is defined as a limit of difference quotients as $h \to 0$.
- Written $f'(x)$ or $\dfrac{df}{dx}$.
- Tangent line: $y = f(a) + f'(a)(x - a)$. A corner means not differentiable.

## Check yourself

### On the graph of $f$, what does $f'(2)$ measure?
- [ ] The height of the graph at $x = 2$
- [x] The slope of the tangent line at $x = 2$
- [ ] The area under the graph from $0$ to $2$
- [ ] The average slope between $x = 0$ and $x = 2$
Why: The derivative at a point is the slope of the tangent line there. The height is $f(2)$, and the average slope uses two separate points.

### For $f(x) = x^2$, what is $f'(5)$?
- [ ] $25$
- [ ] $5$
- [x] $10$
- [ ] $2$
Why: The rule is $f'(x) = 2x$, so $f'(5) = 10$. The answer $25$ is $f(5)$, the value, not the rate of change.

### A ball's height is $h(t)$ metres after $t$ seconds. What does $h'(1.5)$ mean?
- [ ] The ball's height at 1.5 s
- [ ] How long the ball takes to reach 1.5 m
- [x] How fast the ball's height is changing at 1.5 s, in m/s
Why: A derivative is a rate: metres of height per second, at that instant. That is the ball's vertical velocity at $t = 1.5$.

## Final test

### $f([[p]]) = [[F]]$ and $f'([[p]]) = [[d]]$. About what is $f([[p+h]])$?
Given: p = 1..9; F = 2..20; d = -5..6 not 0, 1; h = one of 0.1, 0.2, 0.5
- [x] $[[F+d*h]]$
- [ ] $[[F+h]]$
- [ ] $[[F+d]]$
- [ ] $[[d*h]]$
Why: Near $x = [[p]]$, the output changes about $[[d]]$ times as fast as the input. A step of $[[h]]$ changes $f$ by about $[[d]] \times [[h]] = [[d*h]]$, so $f([[p+h]]) \approx [[F]] [[+d*h]] = [[F+d*h]]$.

### What is the average rate of change of $f(x) = x^2$ from $x = [[p]]$ to $x = [[p+h]]$?
Given: p = 1..8; h = 2..4
- [x] $[[2*p+h]]$
- [ ] $[[2*p]]$
- [ ] $[[(p+h)^2-p^2]]$
- [ ] $[[2*(p+h)]]$
Why: Average rate $= \dfrac{[[(p+h)^2]] - [[p^2]]}{[[h]]} = \dfrac{[[(p+h)^2-p^2]]}{[[h]]} = [[2*p+h]]$. The derivative at $x = [[p]]$ is $[[2*p]]$, the rate at one point; the average over an interval is different.

### What does the derivative of a function measure?
- [ ] Its average value over an interval
- [x] Its instantaneous rate of change
- [ ] The area under its graph
- [ ] Its largest value
Why: The derivative is the rate of change at one exact point, the limit of average rates over shrinking intervals.

### Which expression defines $f'(x)$?
- [ ] $\lim_{h \to 0} \big(f(x+h) - f(x)\big)$
- [x] $\lim_{h \to 0} \dfrac{f(x+h) - f(x)}{h}$
- [ ] $\dfrac{f(x+h) - f(x)}{h}$ for $h = 1$
- [ ] $\lim_{h \to 0} \dfrac{f(x)}{h}$
Why: It is the limit of the difference quotient: change in output divided by the step $h$, as $h$ shrinks to zero. With $h = 1$ you only get an average rate.

### A line through two nearby points on a graph is called a...
- [ ] tangent line
- [x] secant line
- [ ] normal line
- [ ] asymptote
Why: A secant line passes through two points of the curve. As the points get closer, it approaches the tangent line, whose slope is the derivative.

### As $h \to 0$, the secant line through $x$ and $x + h$ turns into...
- [x] the tangent line at $x$
- [ ] the $x$-axis
- [ ] a vertical line
- [ ] the graph itself
Why: As the second point slides toward the first, the line through them settles on the tangent line, whose slope is $f'(x)$.

### Water fills a tank, and $V(t)$ is the volume in litres after $t$ minutes. What are the units of $V'(t)$?
- [ ] litres
- [ ] minutes
- [x] litres per minute
- [ ] minutes per litre
Why: A derivative's units are output units divided by input units: litres per minute, the fill rate.

### How is $\dfrac{df}{dx}$ read?
- [ ] "d f times d x"
- [x] "d f by d x", the derivative of $f$ with respect to $x$
- [ ] "f divided by x"
- [ ] "the difference of f and x"
Why: $\dfrac{df}{dx}$ is notation for the derivative, not a fraction of two numbers. It means the same as $f'(x)$.

### $f(3) = 9$ and $f'(3) = 6$. What does the $9$ tell you?
- [x] The value of $f$ at $x = 3$
- [ ] How fast $f$ changes at $x = 3$
- [ ] The slope of the tangent line at $x = 3$
Why: $f(3)$ is where the graph is; $f'(3) = 6$ is how fast it is changing there. Mixing the two is the most common derivative mistake.

### Which situation is described by a derivative?
- [ ] The total distance a car drives in an hour
- [x] The speedometer reading at one moment
- [ ] The average speed over a whole trip
- [ ] The length of a road
Why: A speedometer shows the instantaneous rate of change of position, which is exactly a derivative. Average speed uses two separate times.

### For $f(x) = x^2$, what is $f'([[b]])$?
Given: b = -9..9 not 0, 1, 2
- [x] $[[2*b]]$
- [ ] $[[b^2]]$
- [ ] $[[b]]$
- [ ] $2$
Why: The rule from the lesson is $f'(x) = 2x$, so $f'([[b]]) = [[2*b]]$. The answer $[[b^2]]$ is $f([[b]])$, the value, not the rate of change.

### For $f(x) = x^2$, what does $\dfrac{f([[p]]+h) - f([[p]])}{h}$ simplify to?
Given: p = 2..9
- [x] $[[2*p]] + h$
- [ ] $[[2*p]]$
- [ ] $[[p^2]] + h$
- [ ] $[[2*p]]h + h^2$
Why: $f([[p]]+h) - f([[p]]) = ([[p^2]] + [[2*p]]h + h^2) - [[p^2]] = [[2*p]]h + h^2$. Dividing by $h$ gives $[[2*p]] + h$, which becomes $f'([[p]]) = [[2*p]]$ as $h \to 0$. Same steps as the worked example with $x = 3$.

### $f([[p]]) = [[F1]]$ and $f([[q]]) = [[F2]]$. What is the average rate of change of $f$ from $x = [[p]]$ to $x = [[q]]$?
Given: p = 1..6; d = 2..4; q = p + d; r = -6..8 not 0, 1; F1 = 2..30; F2 = F1 + r*d
- [x] $[[r]]$
- [ ] $[[F2-F1]]$
- [ ] $[[round(F2/q, 2)]]$
- [ ] $[[round(d/(F2-F1), 3)]]$
Why: Change in output divided by change in input: $\dfrac{[[F2]] - [[F1]]}{[[q]] - [[p]]} = \dfrac{[[F2-F1]]}{[[d]]} = [[r]]$. Forgetting to divide by $[[d]]$ gives $[[F2-F1]]$.

### A car's position is $s(t)$ metres after $t$ seconds, and $s'([[t]]) = [[v]]$. What does this mean?
Given: t = 2..12; v = 5..30
Require: t != v
- [x] At $t = [[t]]$ s the car is moving at $[[v]]$ m/s
- [ ] At $t = [[t]]$ s the car is $[[v]]$ m from the start
- [ ] The car's average speed over the first $[[t]]$ s is $[[v]]$ m/s
- [ ] The car took $[[t]]$ s to drive $[[v]]$ m
Why: The derivative of position is velocity at that instant, the speedometer reading. The position itself would be $s([[t]])$, and the average speed uses two separate times.

### What is the tangent line to $f(x) = x^2$ at $x = [[p]]$?
Given: p = -6..6 not 0, 1
- [x] $y = [[p^2]] [[+2*p]](x [[+-p]])$
- [ ] $y = [[p^2]] [[+p^2]](x [[+-p]])$
- [ ] $y = [[2*p]] [[+p^2]](x [[+-p]])$
- [ ] $y = [[p^2]] [[+2*p]](x [[+p]])$
Why: The point is $([[p]], f([[p]])) = ([[p]], [[p^2]])$ and the slope is $f'([[p]]) = 2 \cdot ([[p]]) = [[2*p]]$. So $y = f(a) + f'(a)(x - a) = [[p^2]] [[+2*p]](x [[+-p]])$.

### Why is $f(x) = |x|$ not differentiable at $x = 0$?
- [ ] It is not continuous at $0$
- [x] It has a sharp corner: the slope is $-1$ on the left and $1$ on the right
- [ ] $|0|$ is not defined
- [ ] Its graph is a straight line
Why: $|x|$ is continuous at 0, but the two sides have different slopes, so there is no single tangent line and $f'(0)$ does not exist.

### If $f$ is differentiable at $a$, what else must be true?
- [x] $f$ is continuous at $a$
- [ ] $f(a) = 0$
- [ ] $f'(a) > 0$
- [ ] $f$ is a polynomial
Why: A function needs to be continuous to have a derivative. The reverse fails: $|x|$ is continuous at 0 but not differentiable.

