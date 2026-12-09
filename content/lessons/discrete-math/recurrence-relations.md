---
title: Recurrence relations
word: recurrence relation
week: 11
topic: Recurrence relations
tier: hard
minutes: 6
---
## Core idea

A **recurrence relation** defines each term of a sequence from earlier terms, plus **initial conditions** to start it off. Recurrences describe compound interest, population growth and, above all, the running time of recursive algorithms. **Solving** one means finding a closed formula for $a_n$.

## Modelling with recurrences

- Savings with 5 % interest and 100 added each year: $B_n = 1.05\,B_{n-1} + 100$.
- **Fibonacci**: $F_n = F_{n-1} + F_{n-2}$, with $F_0 = 0$, $F_1 = 1$.
- **Tower of Hanoi**: to move $n$ discs, move $n - 1$ aside, move the largest, move $n - 1$ back: $H_n = 2H_{n-1} + 1$, $H_1 = 1$, which solves to $H_n = 2^n - 1$.

You can always compute terms one by one. A closed form is faster and shows growth.

## First-order linear recurrences

$a_n = c\,a_{n-1} + d$ (with $c \ne 1$) has the solution

$$a_n = c^n a_0 + d\,\frac{c^n - 1}{c - 1}$$

## Second-order linear homogeneous recurrences

For $a_n = p\,a_{n-1} + q\,a_{n-2}$, try $a_n = r^n$. Dividing by $r^{n-2}$ gives the **characteristic equation**

$$r^2 - p\,r - q = 0$$

With two different roots $r_1, r_2$, every solution is $a_n = A r_1^n + B r_2^n$; find $A$ and $B$ from $a_0$ and $a_1$.

Example: $a_n = 5a_{n-1} - 6a_{n-2}$ gives $r^2 - 5r + 6 = 0$, roots 2 and 3, so $a_n = A\,2^n + B\,3^n$. With $a_0 = 1$, $a_1 = 4$: $A + B = 1$, $2A + 3B = 4$, so $B = 2$, $A = -1$ and $a_n = 3^n \cdot 2 - 2^n$.

## Divide-and-conquer recurrences

Algorithms that split a problem of size $n$ into $a$ parts of size $n/b$ and do $O(n^d)$ extra work satisfy $T(n) = a\,T(n/b) + O(n^d)$. The **master theorem** gives:

| Case | $T(n)$ |
|---|---|
| $a < b^d$ | $O(n^d)$ |
| $a = b^d$ | $O(n^d \log n)$ |
| $a > b^d$ | $O(n^{\log_b a})$ |

Merge sort: $T(n) = 2T(n/2) + n$, so $a = 2 = 2^1$: $O(n \log n)$. Binary search: $T(n) = T(n/2) + 1$: $O(\log n)$.

## Worked example

$T(n) = 2T(n/2) + n$ with $T(1) = 0$: $T(2) = 2$, $T(4) = 8$, $T(8) = 24$. For $n = 2^k$, $T(n) = k \cdot 2^k = n \log_2 n$.

## Recap

- Recurrence + initial conditions define a sequence.
- $a_n = c\,a_{n-1} + d$: $a_n = c^n a_0 + d\,(c^n - 1)/(c - 1)$.
- Characteristic equation $r^2 - pr - q = 0$; $a_n = Ar_1^n + Br_2^n$.
- Master theorem compares $a$ with $b^d$.

## Check yourself

### Why does a recurrence need initial conditions?
- [x] Without them, the sequence isn't determined
- [ ] To make it linear
- [ ] To find the characteristic equation
Why: Different starts give different sequences.

### How many moves does the Tower of Hanoi need for $n$ discs?
- [ ] $n^2$
- [x] $2^n - 1$
- [ ] $2n$
Why: $H_n = 2H_{n-1} + 1$.

### What does the master theorem give for merge sort?
- [ ] $O(n)$
- [x] $O(n \log n)$
- [ ] $O(n^2)$
Why: $a = 2 = b^d$ with $b = 2$, $d = 1$.

## Final test

### $a_n = [[c]]a_{n-1} [[+d]]$ and $a_0 = [[a0]]$. What is $a_{[[n]]}$?
Given: c = 2..3; d = -3..5; a0 = 1..5; n = 3..5
Require: d != 0
- [x] $[[c^n*a0 + d*(c^n - 1)/(c - 1)]]$
- [ ] $[[c^n*a0]]$
- [ ] $[[c^n*a0 + d*n]]$
- [ ] $[[c^(n - 1)*a0 + d*(c^(n - 1) - 1)/(c - 1)]]$
Why: $a_n = [[c]]^{[[n]]} \cdot [[a0]] + [[d]] \cdot \dfrac{[[c]]^{[[n]]} - 1}{[[c - 1]]} = [[c^n*a0 + d*(c^n - 1)/(c - 1)]]$. (Computing term by term gives the same.)

### $a_n = a_{n-1} + a_{n-2}$ with $a_0 = [[x]]$ and $a_1 = [[y]]$. What is $a_{[[k]]}$?
Given: x = 0..6; y = 1..6; k = 4..7
- [x] $[[pick(k - 4, 2*x + 3*y, 3*x + 5*y, 5*x + 8*y, 8*x + 13*y)]]$
- [ ] $[[pick(k - 4, 3*x + 5*y, 5*x + 8*y, 8*x + 13*y, 13*x + 21*y)]]$
- [ ] $[[pick(k - 4, x + 2*y, 2*x + 3*y, 3*x + 5*y, 5*x + 8*y)]]$
- [ ] $[[k*(x + y)]]$
Why: The terms go [[x]], [[y]], [[x + y]], [[x + 2*y]], [[2*x + 3*y]], [[3*x + 5*y]], [[5*x + 8*y]], [[8*x + 13*y]], …

### What are the roots of the characteristic equation of $a_n = [[r1 + r2]]a_{n-1} [[+(-r1*r2)]]a_{n-2}$?
Given: r1 = -3..5; r2 = -3..5
Require: r1 < r2 and r1 != 0 and r2 != 0 and r1 + r2 != 0
- [x] $[[r1]]$ and $[[r2]]$
- [ ] $[[-r1]]$ and $[[-r2]]$
- [ ] $[[r1 + r2]]$ and $[[-r1*r2]]$
- [ ] $[[r1 - 1]]$ and $[[r2 + 1]]$
Why: $r^2 - [[r1 + r2]]r [[+r1*r2]] = (r [[+(-r1)]])(r [[+(-r2)]]) = 0$.

### $a_n = 5a_{n-1} - 6a_{n-2}$ with $a_0 = [[x]]$ and $a_1 = [[y]]$. What is $a_{[[n]]}$?
Given: x = 0..4; y = 1..9; n = 3..6
- [x] $[[(3*x - y)*2^n + (y - 2*x)*3^n]]$
- [ ] $[[x*2^n + y*3^n]]$
- [ ] $[[(3*x - y)*3^n + (y - 2*x)*2^n]]$
- [ ] $[[(3*x - y)*2^(n - 1) + (y - 2*x)*3^(n - 1)]]$
Why: $a_n = A2^n + B3^n$ with $A + B = [[x]]$ and $2A + 3B = [[y]]$: $A = [[3*x - y]]$, $B = [[y - 2*x]]$.

### By the master theorem, what is $T(n) = [[a]]T(n/[[b]]) + [[pick(d, "1", "n", "n^2")]]$?
Given: t = 0..6; a = pick(t, 2, 1, 4, 8, 2, 3, 7); b = 2; d = pick(t, 1, 0, 1, 2, 2, 1, 2)
- [x] $[[pick(t, "O(n \log n)", "O(\log n)", "O(n^2)", "O(n^3)", "O(n^2)", "O(n^{\log_2 3})", "O(n^{\log_2 7})")]]$
- [ ] $[[pick(t, "O(n)", "O(1)", "O(n \log n)", "O(n^2 \log n)", "O(n^2 \log n)", "O(n \log n)", "O(n^2 \log n)")]]$
- [ ] $[[pick(t, "O(n^2)", "O(n)", "O(n^4)", "O(n^2)", "O(n \log n)", "O(n^3)", "O(n^7)")]]$
- [ ] $[[pick(t, "O(\log n)", "O(n \log n)", "O(n)", "O(n \log n)", "O(n)", "O(n)", "O(n^3)")]]$
Why: Compare $a = [[a]]$ with $b^d = [[2^d]]$: [[if(a < 2^d, "a < b^d, so the extra work dominates", if(a == 2^d, "they are equal, so add a log factor", "a > b^d, so the recursion dominates: n^(log_b a)"))]].

### $T(n) = 2T(n/2) + n$ with $T(1) = 0$. What is $T([[2^k]])$?
Given: k = 2..9
- [x] $[[k*2^k]]$
- [ ] $[[2^k]]$
- [ ] $[[k]]$
- [ ] $[[2^(2*k)]]$
Why: For $n = 2^k$, $T(n) = k \cdot 2^k = n \log_2 n$: $[[k]] \times [[2^k]] = [[k*2^k]]$.

### A savings account pays [[r]] % a year, and [[D]] is added at the end of each year. Which recurrence models the balance?
Given: r = 2..9; D = 50..500 step 50
- [x] $B_n = [[1 + r/100]]\,B_{n-1} + [[D]]$
- [ ] $B_n = [[r]]\,B_{n-1} + [[D]]$
- [ ] $B_n = B_{n-1} + [[1 + r/100]] \cdot [[D]]$
- [ ] $B_n = [[1 + r/100]]\,(B_{n-1} + n \cdot [[D]])$
Why: Last year's balance grows by [[r]] %, then [[D]] is added.

### What is the characteristic equation of $a_n = p\,a_{n-1} + q\,a_{n-2}$?
- [x] $r^2 - pr - q = 0$
- [ ] $r^2 + pr + q = 0$
- [ ] $pr + q = 0$
- [ ] $r^2 = p + q$
Why: Substitute $a_n = r^n$ and divide by $r^{n-2}$.

### What do $A$ and $B$ in $a_n = Ar_1^n + Br_2^n$ depend on?
- [ ] Only the roots
- [x] The initial conditions
- [ ] Nothing
- [ ] The value of $n$
Why: Solve two equations from $a_0$ and $a_1$.

### What recurrence describes binary search?
- [x] $T(n) = T(n/2) + O(1)$
- [ ] $T(n) = 2T(n/2) + n$
- [ ] $T(n) = T(n - 1) + n$
- [ ] $T(n) = 2T(n - 1)$
Why: One half is kept, with constant work per step.

### What does $T(n) = T(n-1) + n$ solve to?
- [ ] $O(n)$
- [x] $O(n^2)$
- [ ] $O(\log n)$
- [ ] $O(2^n)$
Why: $1 + 2 + \dots + n = n(n+1)/2$.

### What does $T(n) = 2T(n - 1) + 1$ grow like?
- [ ] $n^2$
- [x] $2^n$
- [ ] $n \log n$
- [ ] $n$
Why: Each step doubles: Tower of Hanoi.

### Why is a closed form useful compared with computing terms one by one?
- [x] It gives any term directly and shows how fast the sequence grows
- [ ] It is always shorter to write
- [ ] Term-by-term computing is wrong
- [ ] Closed forms need no initial conditions
Why: $2^n - 1$ says far more than a table.

### In the master theorem, what is $a$?
- [ ] The size of each subproblem
- [x] The number of subproblems
- [ ] The extra work
- [ ] The depth of recursion
Why: Each problem splits into $a$ parts of size $n/b$.
