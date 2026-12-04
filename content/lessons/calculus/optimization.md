---
title: Optimization and L'Hôpital's rule
word: optimization
week: 8
topic: Optimization and L'Hôpital's rule
tier: full
minutes: 5
---
## Core idea

**Optimization** means finding the best value: the largest area, the smallest cost. It is last week's maxima and minima applied to a real problem. The steps:

1. Name the quantity to make best, and the **constraint** (the fixed condition).
2. Use the constraint to write the quantity with **one** variable.
3. Set its derivative to $0$ and solve; these are the candidates.
4. Check it really is the max or min (second derivative test, or compare with the endpoints).

## Worked example: biggest product

Two positive numbers add up to $20$. How large can their product be?

Call them $x$ and $20 - x$ (the constraint already used). Product: $P(x) = x(20 - x) = 20x - x^2$. Then $P'(x) = 20 - 2x = 0$ gives $x = 10$, and $P'' = -2 < 0$, so it is a maximum: $P = 10 \cdot 10 = 100$. In general, with sum $S$ the best is $\dfrac{S}{2} \cdot \dfrac{S}{2} = \dfrac{S^2}{4}$.

## Worked example: fences

**Fixed perimeter $P$.** A rectangle with sides $x$ and $\tfrac{P}{2} - x$ has area $A = x\left(\tfrac{P}{2} - x\right)$. $A' = \tfrac{P}{2} - 2x = 0$ gives $x = \tfrac{P}{4}$: the best rectangle is a **square**, with area $\dfrac{P^2}{16}$.

**Along a river.** You have $L$ metres of fence for three sides; the river is the fourth. Two sides of length $x$, one of length $L - 2x$: $A = x(L - 2x) = Lx - 2x^2$. $A' = L - 4x = 0$ gives $x = \tfrac{L}{4}$, so the long side is $\tfrac{L}{2}$ and $A = \dfrac{L}{4} \cdot \dfrac{L}{2} = \dfrac{L^2}{8}$.

## L'Hôpital's rule

Limits of the form $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$ can be found with derivatives: differentiate the top and the bottom **separately**:

$$\lim_{x \to a} \frac{f(x)}{g(x)} = \lim_{x \to a} \frac{f'(x)}{g'(x)}$$

This is not the quotient rule. Examples:

$$\lim_{x \to 0} \frac{\sin x}{x} = \lim_{x \to 0} \frac{\cos x}{1} = 1 \qquad \lim_{x \to 0} \frac{\sin 3x}{x} = \lim_{x \to 0} \frac{3\cos 3x}{1} = 3$$

$$\lim_{x \to 2} \frac{x^3 - 8}{x - 2} = \lim_{x \to 2} \frac{3x^2}{1} = 12$$

Check the form first: $\lim_{x \to 0} \dfrac{x + 1}{x + 2} = \dfrac{1}{2}$ by direct substitution. Using L'Hôpital there would wrongly give $1$.

## Recap

- Optimize: quantity + constraint, one variable, derivative $= 0$, check max/min.
- Sum $S$: biggest product $\tfrac{S^2}{4}$. Perimeter $P$: the square, area $\tfrac{P^2}{16}$.
- L'Hôpital: only for $\tfrac{0}{0}$ or $\tfrac{\infty}{\infty}$; differentiate top and bottom separately.

## Check yourself

### Two positive numbers add up to $20$. What is their largest product?
- [ ] $200$
- [x] $100$
- [ ] $400$
Why: $P = x(20 - x)$ is largest at $x = 10$, giving $10 \cdot 10 = 100$.

### Which rectangle with a fixed perimeter has the largest area?
- [x] A square
- [ ] A very long, thin one
- [ ] One with sides in ratio $2 : 1$
Why: $A' = 0$ at $x = \tfrac{P}{4}$, which makes all four sides equal.

### What is $\lim_{x \to 0} \dfrac{\sin x}{x}$?
- [ ] $0$
- [x] $1$
- [ ] It does not exist
Why: It is $\tfrac{0}{0}$, so L'Hôpital: $\dfrac{\cos x}{1} \to \cos 0 = 1$.

## Final test

### Two positive numbers add up to $[[S]]$. What is the largest possible product?
Given: S = 4..40 step 2
- [x] $[[S^2/4]]$
- [ ] $[[S^2/2]]$
- [ ] $[[S/2]]$
- [ ] $[[S^2]]$
Why: With $x$ and $[[S]] - x$, $P' = [[S]] - 2x = 0$ at $x = [[S/2]]$, so the product is $[[S/2]] \cdot [[S/2]] = [[S^2/4]]$.

### A rectangle has perimeter $[[P]]$ m. What is the largest area it can have?
Given: P = 8..80 step 4
- [x] $[[P^2/16]]$ m²
- [ ] $[[P^2/4]]$ m²
- [ ] $[[P/4]]$ m²
- [ ] $[[P^2/8]]$ m²
Why: The best rectangle is a square with side $\tfrac{[[P]]}{4} = [[P/4]]$, so the area is $[[P/4]]^2 = [[P^2/16]]$.

### You have $[[L]]$ m of fence for three sides of a rectangle; a river is the fourth side. What is the largest area you can fence?
Given: L = 8..96 step 8
- [x] $[[L^2/8]]$ m²
- [ ] $[[L^2/16]]$ m²
- [ ] $[[L^2/4]]$ m²
- [ ] $[[round(L^2/9, 1)]]$ m²
Why: $A = x([[L]] - 2x)$, $A' = [[L]] - 4x = 0$ at $x = [[L/4]]$. The long side is $[[L/2]]$, so $A = [[L/4]] \cdot [[L/2]] = [[L^2/8]]$.

### What is the smallest value of $f(x) = x^2 [[+-2*a]]x [[+c]]$?
Given: a = -6..6 not 0; c = -9..9 not 0
Require: c - a^2 != a and c != a
- [x] $[[c - a^2]]$
- [ ] $[[c]]$
- [ ] $[[a]]$
- [ ] $[[c + a^2]]$
Why: $f'(x) = 2x [[+-2*a]] = 0$ at $x = [[a]]$, and $f'' = 2 > 0$, so it is a minimum: $f([[a]]) = [[a^2]] [[+-2*a^2]] [[+c]] = [[c - a^2]]$.

### What is $\lim_{x \to 0} \dfrac{\sin [[k]]x}{x}$?
Given: k = 2..9
- [x] $[[k]]$
- [ ] $1$
- [ ] $0$
- [ ] $[[frac(1, k)]]$
Why: It is $\tfrac{0}{0}$, so L'Hôpital: $\dfrac{[[k]]\cos [[k]]x}{1} \to [[k]]\cos 0 = [[k]]$.

### What is $\lim_{x \to [[a]]} \dfrac{x^{[[n]]} - [[a^n]]}{x - [[a]]}$?
Given: n = 2..4; a = 2..5
- [x] $[[n*a^(n-1)]]$
- [ ] $[[a^n]]$
- [ ] $0$
- [ ] $[[n*a^n]]$
Why: It is $\tfrac{0}{0}$, so L'Hôpital: $\dfrac{[[n]]x^{[[n-1]]}}{1} \to [[n]] \cdot [[a]]^{[[n-1]]} = [[n*a^(n-1)]]$.

### What is the first step of an optimization problem?
- [ ] Set $f'(x) = 0$
- [x] Name the quantity to make best and the constraint
- [ ] Draw a tangent line
- [ ] Use L'Hôpital's rule
Why: You need a formula for the quantity before you can differentiate it.

### Why do you use the constraint in an optimization problem?
- [x] To write the quantity with only one variable
- [ ] To find the second derivative
- [ ] Because the answer is always the constraint
- [ ] It isn't needed
Why: With one variable you can differentiate and set the derivative to $0$.

### $A'(x) = 0$ at $x = 5$. Is $x = 5$ surely the maximum?
- [ ] Yes, always
- [x] Not yet; check with the second derivative or compare with the endpoints
- [ ] No, it is always a minimum
- [ ] Only if $A(5) = 0$
Why: $A' = 0$ only gives candidates; they can be a max, a min, or neither.

### When can L'Hôpital's rule be used?
- [ ] For every limit of a fraction
- [x] When the limit has the form $\tfrac{0}{0}$ or $\tfrac{\infty}{\infty}$
- [ ] Only for polynomials
- [ ] Only when the bottom is $1$
Why: Outside these forms it can give a wrong answer, so check the form first.

### In L'Hôpital's rule, what do you differentiate?
- [ ] The fraction with the quotient rule
- [x] The top and the bottom separately
- [ ] Only the top
- [ ] Only the bottom
Why: $\lim \dfrac{f}{g} = \lim \dfrac{f'}{g'}$: two separate derivatives, not the quotient rule.

### What is $\lim_{x \to 0} \dfrac{x + 1}{x + 2}$?
- [x] $\dfrac{1}{2}$
- [ ] $1$
- [ ] $0$
- [ ] It does not exist
Why: Direct substitution works: $\tfrac{1}{2}$. It isn't $\tfrac{0}{0}$, so L'Hôpital (which would give $1$) doesn't apply.

### Two positive numbers add up to $S$. When is their product largest?
- [ ] When one of them is $0$
- [x] When both are $\dfrac{S}{2}$
- [ ] When one is twice the other
- [ ] The product is the same for every pair
Why: $P = x(S - x)$ has $P' = S - 2x = 0$ at $x = \dfrac{S}{2}$, so the numbers are equal.

### What is $\lim_{x \to 0} \dfrac{\sin x}{x}$, and why?
- [x] $1$, by L'Hôpital: $\dfrac{\cos x}{1} \to 1$
- [ ] $0$, because $\sin 0 = 0$
- [ ] It does not exist, because of $\tfrac{0}{0}$
- [ ] $\infty$
Why: $\tfrac{0}{0}$ is not an answer; differentiating top and bottom gives $\cos 0 = 1$.

### Fencing three sides along a river with $L$ metres, how long is the side parallel to the river?
- [ ] $\dfrac{L}{3}$
- [x] $\dfrac{L}{2}$
- [ ] $\dfrac{L}{4}$
- [ ] $L$
Why: The two other sides are $\tfrac{L}{4}$ each, which leaves $L - \tfrac{L}{2} = \tfrac{L}{2}$ for the long side.
