---
title: Introduction to optimisation
word: linear programming
week: 11
topic: Introduction to optimisation
tier: hard
minutes: 8
---
## Core idea

Managers constantly choose how much of each thing to make with limited machines, people and material. **Linear programming** (LP) turns that choice into maths: pick **decision variables** to maximise (or minimise) a linear **objective** subject to linear **constraints**. A computer then finds the best answer.

## Formulating an LP

A workshop makes tables (T) and chairs (C).

- Profit: 40 per table, 30 per chair.
- Carpentry: 2 h per table, 1 h per chair, 100 h available.
- Finishing: 1 h per table, 2 h per chair, 80 h available.

**Decision variables**: $x$ = tables, $y$ = chairs.

$$\max\; 40x + 30y$$
$$\text{s.t. } 2x + y \le 100,\quad x + 2y \le 80,\quad x, y \ge 0$$

The last line, **non-negativity**, says you can't make a negative number of tables.

## The feasible region and corners

Every $(x, y)$ that satisfies all constraints is **feasible**; together they form a polygon. For an LP, the best answer is always at a **corner** (vertex) of that polygon. Here the corners are (0, 0), (50, 0), (0, 40) and the point where both constraints are tight: $2x + y = 100$, $x + 2y = 80$ gives $x = 40, y = 20$.

| Corner | Profit |
|---|---|
| (0, 0) | 0 |
| (50, 0) | 2000 |
| (0, 40) | 1200 |
| (40, 20) | 2200 ← best |

A constraint that is met exactly at the optimum is **binding**; here both hour limits are used up.

## Solving in Python

```python
from scipy.optimize import linprog
# linprog minimises, so negate the profit
res = linprog(c=[-40, -30],
              A_ub=[[2, 1], [1, 2]], b_ub=[100, 80],
              bounds=[(0, None), (0, None)])
print(res.x, -res.fun)        # [40. 20.] 2200.0
```

PuLP is an alternative that lets you write the model almost as it reads on paper.

## Example check

Is (45, 15) feasible? Carpentry 2·45 + 15 = 105 > 100, so no: the solver would never choose it.

## Recap

- LP: decision variables, linear objective, linear constraints, non-negativity.
- Feasible region = all points meeting every constraint.
- The optimum is at a corner; evaluate corners for small problems.
- `scipy.optimize.linprog` minimises; negate to maximise.

## Check yourself

### In the workshop LP, what are the decision variables?
- [x] The numbers of tables and chairs to make
- [ ] The profits per item
- [ ] The hours available
Why: They are what we choose.

### Where is the optimum of a linear programme found?
- [ ] In the middle of the feasible region
- [x] At a corner of the feasible region
- [ ] Outside the feasible region
Why: A linear objective improves until it hits the boundary, then a vertex.

## Final test

### Profit is [[p]]x + [[q]]y. What is the profit at x = [[x]], y = [[y]]?
Given: p = 10..60 step 5; q = 10..60 step 5; x = 0..50; y = 0..50
- [x] [[p*x + q*y]]
- [ ] [[p*y + q*x]]
- [ ] [[(p + q)*(x + y)]]
- [ ] [[p + q + x + y]]
Why: $[[p]] \times [[x]] + [[q]] \times [[y]] = [[p*x + q*y]]$.

### Constraint: [[a]]x + [[b]]y ≤ [[c]]. Is x = [[x]], y = [[y]] feasible?
Given: a = 1..4; b = 1..4; c = 60..120 step 10; x = 0..40; y = 0..40
- [x] [[if(a*x + b*y <= c, "Yes", "No")]], it uses [[a*x + b*y]]
- [ ] [[if(a*x + b*y <= c, "No", "Yes")]], it uses [[a*x + b*y]]
- [ ] [[if(x + y <= c, "Yes", "No")]], it uses [[x + y]]
Why: $[[a]] \times [[x]] + [[b]] \times [[y]] = [[a*x + b*y]]$, which is [[if(a*x + b*y <= c, "within", "over")]] [[c]].

### With only the constraint [[a]]x ≤ [[c]] limiting x, what is the largest x if y = 0?
Given: a = 2..5; k = 10..40; c = a*k
- [x] [[k]]
- [ ] [[c]]
- [ ] [[c*a]]
- [ ] [[k + a]]
Why: $x \le [[c]] / [[a]] = [[k]]$.

### Corners of a feasible region are (0, 0), ([[x1]], 0), (0, [[y2]]) and ([[x3]], [[y3]]). Maximise [[p]]x + [[q]]y. Which corner is best?
Given: x1 = 30..60; y2 = 30..60; x3 = 15..29; y3 = 15..29; p = 10..50 step 10; q = 10..50 step 10
Require: p*x1 != q*y2 and p*x1 != p*x3 + q*y3 and q*y2 != p*x3 + q*y3
- [x] [[if(p*x1 > q*y2 and p*x1 > p*x3 + q*y3, "(" + x1 + ", 0)", if(q*y2 > p*x3 + q*y3, "(0, " + y2 + ")", "(" + x3 + ", " + y3 + ")"))]]
- [ ] (0, 0)
- [ ] [[if(p*x1 < q*y2 and p*x1 < p*x3 + q*y3, "(" + x1 + ", 0)", if(q*y2 < p*x3 + q*y3, "(0, " + y2 + ")", "(" + x3 + ", " + y3 + ")"))]]
Why: Profits: ([[x1]], 0) → [[p*x1]]; (0, [[y2]]) → [[q*y2]]; ([[x3]], [[y3]]) → [[p*x3 + q*y3]]. The largest wins.

### Solve the two binding constraints x + y = [[s]] and x − y = [[d]]. Where is the corner?
Given: m = 10..40; n = 1..9; s = 2*m; d = 2*n
- [x] ([[m + n]], [[m - n]])
- [ ] ([[m - n]], [[m + n]])
- [ ] ([[s]], [[d]])
- [ ] ([[m]], [[n]])
Why: Adding: $2x = [[s + d]]$, so $x = [[m + n]]$; then $y = [[s]] - [[m + n]] = [[m - n]]$.

### `linprog` gives `res.fun = -[[v]]` for a problem where you negated profit. What is the maximum profit?
Given: v = 500..5000 step 100
- [x] [[v]]
- [ ] -[[v]]
- [ ] 0
- [ ] [[2*v]]
Why: linprog minimised −profit, so the profit is the negative of `fun`.

### What is the objective function?
- [x] The quantity to maximise or minimise, such as profit or cost
- [ ] A limit on resources
- [ ] A decision variable
- [ ] The solver's name
Why: Constraints limit; the objective scores.

### What is a constraint?
- [ ] The answer
- [x] A limit the solution must respect, such as available hours
- [ ] The profit per unit
- [ ] A Python function
Why: For example $2x + y \le 100$.

### What does non-negativity mean?
- [x] Decision variables can't be below zero
- [ ] Profit must be positive
- [ ] Constraints must be equalities
- [ ] The solver can't fail
Why: You can't make −5 chairs.

### What is the feasible region?
- [ ] The best point
- [x] All points that satisfy every constraint
- [ ] The area outside the constraints
- [ ] The objective's graph
Why: Only feasible points can be chosen.

### What is a binding constraint?
- [x] One that is met exactly at the optimum
- [ ] One that is never used
- [ ] One that can be ignored
- [ ] The objective
Why: Its resource is fully used.

### Why negate profits when using `linprog`?
- [ ] It runs faster
- [x] `linprog` minimises, and minimising −profit maximises profit
- [ ] Profits must be negative
- [ ] It is a bug
Why: max f = −min(−f).

### What makes a programme "linear"?
- [x] The objective and constraints are sums of variables times constants
- [ ] It runs in a straight line
- [ ] It has only one variable
- [ ] It uses lists
Why: No products of variables, powers or curves.

### For a small LP with two variables, how can you find the optimum by hand?
- [ ] Guess randomly
- [x] Evaluate the objective at each corner of the feasible region
- [ ] Use the largest variable
- [ ] Take the average of the constraints
Why: The optimum is at a corner.

### What is PuLP?
- [ ] A spreadsheet
- [x] A Python library for writing and solving LP models
- [ ] A type of constraint
- [ ] A KPI
Why: It reads close to the maths.

### In the workshop example, why is (45, 15) not allowed?
- [x] It needs 105 carpentry hours, more than the 100 available
- [ ] The profit is too low
- [ ] Chairs can't be odd numbers
- [ ] Finishing hours are exceeded
Why: 2·45 + 15 = 105 > 100.
