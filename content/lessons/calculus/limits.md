---
title: Limits
word: limit
week: 2
topic: Limits
tier: full
minutes: 5
---
## Core idea

The **limit** of $f(x)$ as $x$ approaches $a$ is the value that $f(x)$ gets closer and closer to when $x$ gets close to $a$, from both sides:

$$\lim_{x \to a} f(x) = L$$

The limit is about what happens **near** $a$, not **at** $a$. The function doesn't even need to be defined at $a$.

## Limit laws

If $\lim f = A$ and $\lim g = B$ (as $x \to a$), then:

- $\lim (f + g) = A + B$, $\;\lim (f - g) = A - B$, $\;\lim (k f) = kA$
- $\lim (f g) = AB$, $\;\lim \dfrac{f}{g} = \dfrac{A}{B}$ if $B \neq 0$

So for polynomials you can use **direct substitution**: $\lim_{x \to 2} (x^2 + 1) = 5$.

## Worked example: 0/0

$\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$. Substituting gives $\dfrac{0}{0}$, which tells you nothing yet. Factor and cancel (allowed, because $x \neq 3$ near 3):

$$\frac{x^2 - 9}{x - 3} = \frac{(x - 3)(x + 3)}{x - 3} = x + 3 \;\to\; 6$$

## One-sided and infinite limits

- $\lim_{x \to a^-} f(x)$: $x$ approaches $a$ from the **left** (smaller values); $\lim_{x \to a^+}$ from the **right**.
- The two-sided limit exists only when both one-sided limits exist **and are equal**.
- An **infinite limit**, such as $\lim_{x \to 0} \dfrac{1}{x^2} = \infty$, means the values grow without bound. The limit does not exist as a number.

## The squeeze theorem

If $g(x) \le f(x) \le h(x)$ near $a$, and $g$ and $h$ have the same limit $L$ at $a$, then $f$ is squeezed in between and $\lim f = L$ too.

## In code

```python
from sympy import symbols, limit
x = symbols("x")
print(limit((x**2 - 9) / (x - 3), x, 3))   # 6
print(limit(1 / x, x, 0, "+"))             # oo (infinity, from the right)
```

## Recap

- A limit is the value $f(x)$ approaches near $a$, not the value at $a$.
- Limit laws let you combine limits; polynomials allow direct substitution.
- $\dfrac{0}{0}$ means "more work needed": factor and cancel.
- The limit exists only if the left and right limits are equal.

## Check yourself

### What is $\lim_{x \to 2} (x^2 + 1)$?
- [ ] $4$
- [x] $5$
- [ ] It does not exist
Why: A polynomial allows direct substitution: $2^2 + 1 = 5$.

### Substituting $x = a$ into a limit gives $\dfrac{0}{0}$. What does that mean?
- [ ] The limit is $0$
- [ ] The limit does not exist
- [x] More work is needed, for example factoring and cancelling
Why: $\dfrac{0}{0}$ is not a value. In the worked example it turned out to be 6 after factoring.

### $\lim_{x \to 1^-} f(x) = 2$ and $\lim_{x \to 1^+} f(x) = 5$. What is $\lim_{x \to 1} f(x)$?
- [ ] $2$
- [ ] $3.5$
- [x] It does not exist
Why: A two-sided limit needs both sides to approach the same value. Here they approach 2 and 5.

## Final test

### What is $\lim_{x \to [[p]]} \left([[co(a)]]x^2 [[+b]]\right)$?
Given: a = 1..5; b = -9..9 not 0; p = -4..4 not 0, 1
- [x] $[[a*p^2 + b]]$
- [ ] $[[a*p + b]]$
- [ ] $[[a*p^2]]$
- [ ] $[[(a*p)^2 + b]]$
Why: A polynomial allows direct substitution: $[[a]] \cdot ([[p]])^2 [[+b]] = [[a*p^2 + b]]$.

### What is $\lim_{x \to [[a]]} \dfrac{x^2 - [[a^2]]}{x - [[a]]}$?
Given: a = 2..9
- [x] $[[2*a]]$
- [ ] $0$
- [ ] $[[a]]$
- [ ] $[[a^2]]$
Why: Factor: $\dfrac{(x - [[a]])(x + [[a]])}{x - [[a]]} = x + [[a]]$ for $x \neq [[a]]$. As $x \to [[a]]$ this approaches $[[a]] + [[a]] = [[2*a]]$.

### $f(x) = x [[+a]]$ for $x < [[p]]$ and $f(x) = [[b]]x$ for $x \ge [[p]]$. What is $\lim_{x \to [[p]]^-} f(x)$?
Given: p = 1..6; a = -5..8 not 0; b = 2..5
Require: p + a != b*p
- [x] $[[p+a]]$
- [ ] $[[b*p]]$
- [ ] $[[a]]$
- [ ] It does not exist
Why: From the left, $x < [[p]]$, so $f(x) = x [[+a]]$, which approaches $[[p]] [[+a]] = [[p+a]]$. The right-hand rule $[[b]]x$ gives the right-hand limit, $[[b*p]]$.

### Near $x = [[p]]$, $g(x) \le f(x) \le h(x)$, and $\lim_{x \to [[p]]} g(x) = \lim_{x \to [[p]]} h(x) = [[L]]$. What is $\lim_{x \to [[p]]} f(x)$?
Given: p = -5..5; L = -9..9 not 0
Require: p != L
- [x] $[[L]]$
- [ ] $[[2*L]]$
- [ ] $0$
- [ ] It can't be found from this
Why: $f$ is squeezed between two functions that both approach $[[L]]$, so by the squeeze theorem $f$ approaches $[[L]]$ too.

### As $x \to a$, $\lim f(x) = [[A]]$ and $\lim g(x) = [[B]]$. What is $\lim \big([[k]]f(x) - g(x)\big)$?
Given: A = -6..9 not 0; B = -6..9 not 0; k = 2..5
Require: A != B
- [x] $[[k*A - B]]$
- [ ] $[[k*A + B]]$
- [ ] $[[A - B]]$
- [ ] $[[k*(A - B)]]$
Why: By the limit laws, $\lim (kf - g) = k \lim f - \lim g = [[k]] \cdot ([[A]]) - ([[B]]) = [[k*A - B]]$.

### As $x \to a$, $\lim f(x) = [[A]]$ and $\lim g(x) = [[B]]$. What is $\lim \dfrac{f(x)}{g(x)}$?
Given: B = 2..9; q = -6..8 not 0, 1; A = B*q
- [x] $[[q]]$
- [ ] $[[A*B]]$
- [ ] $[[A - B]]$
- [ ] It does not exist
Why: The quotient law applies because the bottom limit is not zero: $\dfrac{[[A]]}{[[B]]} = [[q]]$.

### What does $\lim_{x \to a} f(x) = L$ mean?
- [ ] $f(a) = L$
- [x] $f(x)$ gets as close to $L$ as we like when $x$ is close enough to $a$
- [ ] $f$ never reaches $L$
- [ ] $L$ is the largest value of $f$
Why: A limit describes values near $a$, not at $a$. $f(a)$ may be different from $L$ or not defined at all.

### $f(3)$ is not defined. Can $\lim_{x \to 3} f(x)$ still exist?
- [x] Yes; the limit only looks at $x$ near 3, not at 3
- [ ] No, never
- [ ] Only if $f$ is a polynomial
Why: In the worked example, $\dfrac{x^2 - 9}{x - 3}$ is undefined at 3 but its limit there is 6.

### What does $x \to a^-$ mean?
- [ ] $x$ approaches $-a$
- [x] $x$ approaches $a$ from the left, through values smaller than $a$
- [ ] $x$ approaches $a$ from the right
- [ ] $x$ moves away from $a$
Why: The minus sign marks the left side, smaller values; $a^+$ is the right side.

### When does $\lim_{x \to a} f(x)$ exist?
- [ ] When $f(a)$ is defined
- [x] When both one-sided limits exist and are equal
- [ ] When at least one one-sided limit exists
- [ ] Always
Why: Approaching from the left and from the right must lead to the same value.

### $\lim_{x \to 0} \dfrac{1}{x^2} = \infty$. What does this say?
- [ ] The limit is a very large number
- [x] The values grow without bound, so the limit does not exist as a number
- [ ] $\dfrac{1}{0^2} = \infty$
- [ ] The function is $0$ near $0$
Why: $\infty$ describes how the values behave (they grow without bound); it is not a number the function reaches.

### When can you find a limit by direct substitution?
- [x] For polynomials, at any point
- [ ] Only when the answer is $0$
- [ ] Whenever substituting gives $\dfrac{0}{0}$
- [ ] Never
Why: The limit laws let you split a polynomial into sums and products of simple limits, which is the same as substituting.

### What does the squeeze theorem need?
- [ ] $f$ is a polynomial
- [x] $g \le f \le h$ near $a$, and $g$ and $h$ have the same limit at $a$
- [ ] $g$ and $h$ have different limits
- [ ] $f(a)$ is defined
Why: If the outer functions approach the same value, the one trapped between them must approach it too.

### Which limit law is correct when $\lim g \neq 0$?
- [x] $\lim \dfrac{f}{g} = \dfrac{\lim f}{\lim g}$
- [ ] $\lim (f g) = \lim f + \lim g$
- [ ] $\lim (f + g) = \lim f \cdot \lim g$
- [ ] $\lim (k f) = k + \lim f$
Why: The quotient law holds when the bottom limit is not zero. The other three mix up sums and products.
