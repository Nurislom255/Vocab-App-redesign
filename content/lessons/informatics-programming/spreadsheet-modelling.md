---
title: Spreadsheet modelling
word: what-if analysis
week: 3
topic: Spreadsheet modelling
tier: full
minutes: 9
---
## Core idea

A spreadsheet **model** turns inputs (demand, prices, times) into outputs (cost, profit, capacity) with formulas. Once built, you can ask **what if** an input changes, find the input that hits a target (**Goal Seek**), or find the best inputs under limits (**Solver**). Lookups pull data from reference tables so the model stays tidy.

## Lookup functions

- `VLOOKUP(key, table, col, FALSE)`: finds `key` in the **first column** of `table` and returns the value from column `col`. `FALSE` = exact match. It can't look left.
- `XLOOKUP(key, lookup_range, return_range)`: newer, looks in any direction, exact match by default, with an optional "not found" value.
- `INDEX(range, MATCH(key, keys, 0))`: the classic flexible combination.
- **Approximate match** (`VLOOKUP(..., TRUE)` on a sorted first column) finds the largest value ≤ key: ideal for tiered tables like discounts or tax bands.

## What-if analysis

- **Scenarios**: save sets of inputs (best, expected, worst case) and compare outputs.
- **Data tables**: compute an output for a whole list of input values at once (one-variable or two-variable).
- **Sensitivity**: change each input by, say, ±10% and see which moves the output most.

## Goal Seek

Finds the single input value that makes a formula equal a target. Example: what selling price gives zero profit (break-even)? Goal Seek varies one cell by trial (numerical search); for a linear model you can also solve by hand.

Break-even quantity: Q = fixed cost / (price − variable cost per unit).

## Solver (optimisation)

Solver chooses several **decision cells** to maximise or minimise an **objective** subject to **constraints**. Example: how many of products A and B to make to maximise profit given limited machine hours and material. With linear formulas use the **Simplex LP** method; results include the **binding** constraints (the ones that limit the answer).

## Model design

Inputs → calculations → outputs, clearly separated; one assumption per cell; document units; check the model with simple cases you can work out by hand.

## Example

Fixed cost 12 000, price 25, variable cost 17 per unit: break-even Q = 12 000 / (25 − 17) = 1500 units. Goal Seek on "profit = 0" by changing quantity finds the same.

## Recap

- VLOOKUP (first column, can't look left), XLOOKUP, INDEX/MATCH; approximate match for tiers.
- What-if: scenarios, data tables, sensitivity.
- Goal Seek: one input to hit a target; break-even Q = F/(p − v).
- Solver: decision cells, objective, constraints; Simplex LP for linear models.

## Check yourself

### Which tool changes several cells to maximise profit under limits?
- [x] Solver
- [ ] Goal Seek
- [ ] VLOOKUP
Why: Goal Seek changes only one cell to hit a target.

### What is a limitation of VLOOKUP?
- [x] It can only search the first column and return values to the right
- [ ] It can't find exact matches
- [ ] It only works with numbers
Why: XLOOKUP or INDEX/MATCH avoid this.

## Final test

### Fixed costs are [[f]], the price is [[p]] and the variable cost is [[v]] per unit. What is the break-even quantity?
Given: f = one of 6000, 12000, 18000, 24000, 50000; p = one of 20, 25, 30, 40; v = one of 8, 12, 15, 17
- [x] [[ceil(f/(p - v))]] units
- [ ] [[ceil(f/p)]] units
- [ ] [[ceil(f/(p + v))]] units
- [ ] [[ceil(f/v)]] units
Why: Q = F/(p − v) = [[f]]/[[p - v]], rounded up.

### Discount table (sorted): 0 → 0%, 100 → 5%, 500 → 10%, 1000 → 15%. What does an approximate-match lookup return for an order of [[q]]?
Given: q = one of 50, 99, 100, 250, 499, 500, 750, 1000, 2500
- [x] [[if(q >= 1000, 15, if(q >= 500, 10, if(q >= 100, 5, 0)))]]%
- [ ] [[if(q >= 1000, 10, if(q >= 500, 5, if(q >= 100, 0, 5)))]]%
- [ ] [[if(q >= 1000, 15, if(q >= 500, 15, if(q >= 100, 10, 5)))]]%
Why: It returns the row with the largest key ≤ [[q]].

### Table A2:C4 holds parts P1, P2, P3 in column A, prices [[a]], [[b]], [[c]] in column B and stock [[x]], [[y]], [[z]] in column C. What does `=VLOOKUP("[[pick(t, "P1", "P2", "P3")]]", A2:C4, [[col]], FALSE)` return?
Given: a = 10..30; b = 31..50; c = 51..70; x = 100..150; y = 151..200; z = 201..250; t = 0..2; col = 2..3
- [x] [[if(col == 2, pick(t, a, b, c), pick(t, x, y, z))]]
- [ ] [[if(col == 2, pick(t, x, y, z), pick(t, a, b, c))]]
- [ ] [[if(col == 2, pick(t, b, c, a), pick(t, y, z, x))]]
- [ ] `#N/A`
Why: Row [[pick(t, "P1", "P2", "P3")]], column [[col]] ([[if(col == 2, "price", "stock")]]).

### Profit = (price − [[v]]) × quantity − [[f]]. Quantity is [[q]]. What price does Goal Seek find for a profit of [[target]]?
Given: v = one of 10, 12, 15; f = one of 5000, 8000, 10000; q = one of 500, 800, 1000; target = one of 0, 2000, 5000
- [x] [[round(v + (target + f)/q, 2)]]
- [ ] [[round(v + f/q, 2)]]
- [ ] [[round((target + f)/q, 2)]]
- [ ] [[round(v + (target - f)/q, 2)]]
Why: price = v + (target + F)/q.

### Product A earns [[pa]] per unit and needs [[ha]] machine hours; B earns [[pb]] and needs [[hb]] hours. Only [[h]] hours are available and demand is unlimited. Which product gives more profit per hour, and what is the maximum profit making only it?
Given: pa = one of 20, 30, 40, 50; ha = one of 1, 2, 4; pb = one of 25, 35, 45, 60; hb = one of 1, 2, 3, 5; h = one of 100, 120, 200
Require: pa/ha != pb/hb
- [x] [[if(pa/ha > pb/hb, "A", "B")]]; [[round(max(pa/ha, pb/hb)*h, 2)]]
- [ ] [[if(pa/ha > pb/hb, "B", "A")]]; [[round(min(pa/ha, pb/hb)*h, 2)]]
- [ ] [[if(pa > pb, "A", "B")]]; [[max(pa, pb)*h]]
- [ ] [[if(pa/ha > pb/hb, "A", "B")]]; [[round(max(pa/ha, pb/hb), 2)]]
Why: A earns [[round(pa/ha, 2)]] per hour, B [[round(pb/hb, 2)]] per hour; hours are the only limit.

### What does Goal Seek do?
- [x] Changes one input cell until a formula reaches a target value
- [ ] Optimises several inputs under constraints
- [ ] Looks up values in a table
- [ ] Draws charts
Why: e.g. finding a break-even price.

### What does `FALSE` mean as the last argument of VLOOKUP?
- [x] Exact match only
- [ ] Approximate match
- [ ] Search from the bottom
- [ ] Return text
Why: Missing keys give `#N/A`.

### When is approximate-match lookup useful?
- [x] For tiered tables such as discount or tax bands
- [ ] For finding exact part numbers
- [ ] For unsorted lists
- [ ] For text only
Why: It finds the largest key ≤ the value.

### What is a scenario in what-if analysis?
- [x] A saved set of input values, e.g. best or worst case
- [ ] A chart type
- [ ] A lookup table
- [ ] A macro
Why: Compare outputs across cases.

### What is a binding constraint in Solver results?
- [x] A constraint that is fully used and limits the optimum
- [ ] A constraint that is ignored
- [ ] The objective cell
- [ ] An error message
Why: Relaxing it would improve the result.

### Which Solver method suits linear models?
- [x] Simplex LP
- [ ] Goal Seek
- [ ] VLOOKUP
- [ ] Pivot table
Why: Fast and finds the global optimum for linear problems.

### What is sensitivity analysis?
- [x] Changing each input a little to see which affects the output most
- [ ] Making the model more sensitive to errors
- [ ] Checking spelling
- [ ] Sorting data
Why: Focus effort on the inputs that matter.

### What advantage does XLOOKUP have over VLOOKUP?
- [x] It can look left and returns a chosen value if not found
- [ ] It only works on sorted data
- [ ] It's slower but older
- [ ] It can't do exact matches
Why: Separate lookup and return ranges.

### Why check a model with simple hand-worked cases?
- [x] To catch formula mistakes before trusting the results
- [ ] To make it run faster
- [ ] Spreadsheets require it
- [ ] To add more inputs
Why: Verification.

### What are the three parts of a Solver problem?
- [x] Objective, decision cells and constraints
- [ ] Rows, columns and charts
- [ ] Inputs, macros and filters
- [ ] Keys, tables and columns
Why: Maximise or minimise the objective.
