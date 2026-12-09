---
title: Functions and their graphs
word: function
week: 1
topic: Functions and models
tier: full
minutes: 4
---
## Core idea

A **function** is a rule that gives **exactly one output** for each input. We write $f(x)$ for the output of $f$ at the input $x$. Calculus is the study of how functions change, so everything in this course starts here.

- The **domain** is the set of inputs the function accepts.
- The **range** is the set of outputs it actually produces.

## Finding the domain

Most formulas work for every real $x$. Two things break them:

- **Dividing by zero**: $f(x) = \dfrac{1}{x - 2}$ is not defined at $x = 2$. Domain: all real $x$ except $2$.
- **Square root of a negative number**: $g(x) = \sqrt{x - 3}$ needs $x - 3 \ge 0$. Domain: $x \ge 3$.

## The main families

| Family | Example | Shape |
|---|---|---|
| Polynomial | $x^2 - 4x + 1$ | smooth curve; $x^2$ is a U-shaped parabola |
| Exponential | $2^x$, $e^x$ | grows faster and faster; always positive |
| Logarithmic | $\ln x$, $\log_2 x$ | grows slowly; only for $x > 0$ |
| Trigonometric | $\sin x$, $\cos x$ | waves that repeat every $2\pi$ |

Since $x^2 \ge 0$, the range of $x^2 + c$ is $y \ge c$.

## Inverse functions

An **inverse function** $f^{-1}$ undoes $f$: if $f(a) = b$, then $f^{-1}(b) = a$. To find it, solve $y = f(x)$ for $x$.

For $f(x) = 2x + 3$: $y = 2x + 3 \Rightarrow x = \dfrac{y - 3}{2}$, so $f^{-1}(x) = \dfrac{x - 3}{2}$.

Logarithms are the inverses of exponentials: $\log_b x$ asks "which power of $b$ gives $x$?" So $\log_2 8 = 3$ because $2^3 = 8$, and $\ln(e^x) = x$. The graph of $f^{-1}$ is the graph of $f$ mirrored in the line $y = x$.

## In code

The weekly labs plot functions in Python:

```python
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(-2, 2, 200)    # 200 inputs from -2 to 2
plt.plot(x, x**2, label="x^2")
plt.plot(x, np.exp(x), label="e^x")
plt.legend(); plt.show()
```

## Recap

- A function gives exactly one output per input.
- Domain: allowed inputs (no division by zero, no square roots of negatives). Range: the outputs.
- Main families: polynomial, exponential, logarithmic, trigonometric.
- An inverse undoes a function; $\log_b$ undoes $b^x$.

## Check yourself

### What is the domain of $f(x) = \sqrt{x - 3}$?
- [ ] All real numbers
- [x] $x \ge 3$
- [ ] $x > 3$
- [ ] $x \ge -3$
Why: The square root needs $x - 3 \ge 0$, so $x \ge 3$. At $x = 3$ the root is $\sqrt{0} = 0$, which is allowed.

### What is $\log_2 8$?
- [ ] $4$
- [x] $3$
- [ ] $16$
Why: $\log_2 8$ asks which power of 2 gives 8. Since $2^3 = 8$, the answer is 3.

### For $f(x) = 2x + 3$, what is $f^{-1}(x)$?
- [x] $\dfrac{x - 3}{2}$
- [ ] $\dfrac{1}{2x + 3}$
- [ ] $2x - 3$
Why: Solve $y = 2x + 3$ for $x$: $x = \dfrac{y - 3}{2}$. The inverse undoes "times 2, plus 3" in reverse order: minus 3, then divide by 2.

## Final test

### For $f(x) = [[co(a)]]x^2 [[+b]]x [[+c]]$, what is $f([[p]])$?
Given: a = 1..4; b = -6..6 not 0, 1, -1; c = -9..9 not 0; p = -4..4 not 0, 1
- [x] $[[a*p^2 + b*p + c]]$
- [ ] $[[(a*p)^2 + b*p + c]]$
- [ ] $[[a*2*p + b*p + c]]$
- [ ] $[[a*p^2 + b + c]]$
Why: Put $x = [[p]]$ into every $x$: $[[a]] \cdot ([[p]])^2 + ([[b]]) \cdot ([[p]]) + ([[c]]) = [[a*p^2]] [[+b*p]] [[+c]] = [[a*p^2 + b*p + c]]$.

### What is the domain of $f(x) = \sqrt{x - [[a]]}$?
Given: a = 1..12
- [x] $x \ge [[a]]$
- [ ] $x > [[a]]$
- [ ] $x \le [[a]]$
- [ ] $x \ge [[-a]]$
Why: The square root needs $x - [[a]] \ge 0$, so $x \ge [[a]]$. The value $x = [[a]]$ itself is allowed because $\sqrt{0} = 0$.

### What is the domain of $f(x) = \dfrac{[[k]]}{x [[+-a]]}$?
Given: a = -9..9 not 0; k = 1..9
- [x] All real $x$ except $x = [[a]]$
- [ ] All real $x$ except $x = [[-a]]$
- [ ] $x > [[a]]$
- [ ] All real numbers
Why: The fraction is undefined only when the bottom is zero: $x - [[a]] = 0$ at $x = [[a]]$. Every other $x$ works.

### For $f(x) = [[m]]x [[+c]]$, what is $f^{-1}(x)$?
Given: m = 2..9; c = -9..9 not 0
- [x] $\dfrac{x [[+-c]]}{[[m]]}$
- [ ] $\dfrac{x [[+c]]}{[[m]]}$
- [ ] $[[m]]x [[+-c]]$
- [ ] $\dfrac{1}{[[m]]x [[+c]]}$
Why: Solve $y = [[m]]x [[+c]]$ for $x$: first undo the $[[+c]]$, then divide by $[[m]]$, giving $x = \dfrac{y [[+-c]]}{[[m]]}$.

### What is $\log_{[[b]]} [[b^n]]$?
Given: b = 2..6; n = 2..4
- [x] $[[n]]$
- [ ] $[[b^(n-1)]]$
- [ ] $[[b*n]]$
- [ ] $[[n+1]]$
Why: $\log_{[[b]]} [[b^n]]$ asks which power of $[[b]]$ gives $[[b^n]]$. Since $[[b]]^{[[n]]} = [[b^n]]$, the answer is $[[n]]$.

### What is the range of $f(x) = x^2 [[+c]]$?
Given: c = -9..9 not 0
- [x] $y \ge [[c]]$
- [ ] $y \ge 0$
- [ ] All real numbers
- [ ] $y \le [[c]]$
Why: $x^2$ is never negative and reaches $0$ at $x = 0$, so $x^2 [[+c]]$ is never below $[[c]]$ and reaches it at $x = 0$.

### What makes a rule a function?
- [ ] Its graph is a straight line
- [x] Each input gives exactly one output
- [ ] Each output comes from exactly one input
- [ ] It has a formula
Why: A function may give the same output for different inputs (like $x^2$ at $2$ and $-2$), but never two outputs for one input.

### What is the domain of a function?
- [x] The set of inputs it accepts
- [ ] The set of outputs it produces
- [ ] The highest point of its graph
- [ ] The place where its graph crosses the $y$-axis
Why: The domain is the allowed inputs; the outputs form the range.

### What is the range of a function?
- [ ] The set of inputs it accepts
- [x] The set of outputs it actually produces
- [ ] The distance between its smallest and largest input
- [ ] The values where it equals zero
Why: The range collects every output the function gives over its domain.

### Which family does $f(x) = 3^x$ belong to?
- [ ] Polynomial
- [x] Exponential
- [ ] Logarithmic
- [ ] Trigonometric
Why: The variable is in the exponent, so it is exponential. In a polynomial like $x^3$ the variable is the base.

### Which family does $f(x) = x^3 - 2x + 7$ belong to?
- [x] Polynomial
- [ ] Exponential
- [ ] Logarithmic
- [ ] Trigonometric
Why: It is a sum of whole-number powers of $x$ times numbers, which is exactly a polynomial.

### What does an inverse function do?
- [ ] Gives $\dfrac{1}{f(x)}$
- [x] Undoes $f$: if $f(a) = b$ then $f^{-1}(b) = a$
- [ ] Gives $-f(x)$
- [ ] Swaps the domain with the real numbers
Why: $f^{-1}$ takes an output of $f$ back to its input. It is not the reciprocal $\dfrac{1}{f(x)}$, even though both use a $-1$.

### How is the graph of $f^{-1}$ related to the graph of $f$?
- [x] It is the mirror image in the line $y = x$
- [ ] It is the mirror image in the $x$-axis
- [ ] It is shifted up by 1
- [ ] It is the same graph
Why: The inverse swaps inputs and outputs, so each point $(a, b)$ becomes $(b, a)$, which mirrors the graph in $y = x$.

### How often do $\sin x$ and $\cos x$ repeat?
- [ ] Every $1$
- [ ] Every $\pi / 2$
- [x] Every $2\pi$
- [ ] They never repeat
Why: Sine and cosine are waves with period $2\pi$: their values repeat every $2\pi$ along the $x$-axis.

### What is $\ln(e^x)$?
- [x] $x$
- [ ] $e$
- [ ] $1$
- [ ] $e^x$
Why: $\ln$ is the inverse of $e^x$, so it undoes it and gives back $x$.
