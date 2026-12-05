---
title: Analytical SQL
word: ROLLUP
week: 8
topic: CASE expressions, conditional aggregation, NULLs in aggregates, ROLLUP, CUBE, GROUPING SETS and pivoting
tier: full
minutes: 6
---
## Core idea

Reports need subtotals, grand totals and cross-tabs: sales per region *and* per product *and* overall, or one column per quarter. Writing a separate query for each level and gluing them with `UNION ALL` is slow and repetitive. Analytical SQL does it in one statement with **CASE**, **conditional aggregation** and the **GROUP BY extensions** `ROLLUP`, `CUBE` and `GROUPING SETS`.

## CASE

```sql
CASE WHEN score >= 90 THEN 'A'
     WHEN score >= 80 THEN 'B'
     ELSE 'C' END
```

Branches are tested **in order** and the first true one wins, so put the strictest condition first. Without `ELSE`, unmatched rows get NULL.

## Conditional aggregation and NULLs

Aggregates skip NULLs: `COUNT(*)` counts rows, `COUNT(col)` counts non-NULL values, and `AVG(col)` divides by the non-NULL count. Combined with CASE this filters inside an aggregate:

```sql
SELECT region,
       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid,
       COUNT(CASE WHEN status = 'refunded' THEN 1 END)       AS refunds
FROM orders GROUP BY region;
```

PostgreSQL also offers `SUM(amount) FILTER (WHERE status = 'paid')`.

## Pivoting

The same idea **pivots** rows into columns: one `SUM(CASE WHEN quarter = 'Q1' THEN amount END) AS q1` per quarter, grouped by product, gives one row per product and one column per quarter.

## ROLLUP, CUBE and GROUPING SETS

- `GROUP BY ROLLUP(region, product)`: groups by (region, product), then (region) subtotals, then () the grand total: a **hierarchy**.
- `GROUP BY CUBE(region, product)`: every combination: (region, product), (region), (product) and ().
- `GROUP BY GROUPING SETS ((region), (product))`: exactly the listed groupings.

In subtotal rows, the rolled-up column is NULL. `GROUPING(region)` returns 1 in those rows, which tells a subtotal apart from a real NULL region.

## Worked example

3 regions × 4 products, every pair present. `ROLLUP(region, product)`: $12 + 3 + 1 = 16$ rows. `CUBE`: $12 + 3 + 4 + 1 = 20$ rows. `GROUPING SETS ((region), (product))`: $3 + 4 = 7$ rows.

## Recap

- CASE: first true branch wins; no ELSE means NULL.
- Aggregates skip NULLs; COUNT(*) vs COUNT(col); conditional aggregation and pivots.
- ROLLUP = hierarchy of subtotals; CUBE = all combinations; GROUPING SETS = chosen ones.
- GROUPING() marks subtotal rows.

## Check yourself

### What does a CASE expression return when no branch matches and there is no ELSE?
- [ ] 0
- [x] NULL
- [ ] An error
Why: Add ELSE to choose a default.

### What does COUNT(col) count?
- [ ] All rows
- [x] Rows where col is not NULL
- [ ] Distinct values
Why: COUNT(*) counts every row.

### Which extension produces subtotals along a hierarchy plus a grand total?
- [x] ROLLUP
- [ ] CUBE
- [ ] ORDER BY
Why: CUBE adds every combination.

## Final test

### A sales table covers [[r]] regions and [[p]] products, with every (region, product) pair present. How many rows does `GROUP BY [[pick(t, "ROLLUP(region, product)", "CUBE(region, product)", "GROUPING SETS ((region), (product))", "GROUPING SETS ((region, product), ())")]]` return?
Given: t = 0..3; r = 2..9; p = 2..9
Require: r != p
- [x] [[pick(t, r*p + r + 1, r*p + r + p + 1, r + p, r*p + 1)]]
- [ ] [[pick(t, r*p + r + p + 1, r*p + r + 1, r*p, r*p)]]
- [ ] [[pick(t, r*p, r*p + 1, r*p + r + p, r*p + r + 1)]]
- [ ] [[pick(t, r*p + p + 1, r*p + p, r + p + 1, r*p + r + p + 1)]]
Why: [[pick(t, "Pairs " + r*p + " + region subtotals " + r + " + grand total 1.", "Pairs " + r*p + " + " + r + " region + " + p + " product subtotals + grand total 1.", "One row per region plus one per product.", "Pairs " + r*p + " plus the grand total.")]]

### `CASE WHEN score >= 90 THEN 'A' WHEN score >= 80 THEN 'B' WHEN score >= 70 THEN 'C' ELSE 'F' END` is applied to a score of [[s]]. What is returned?
Given: s = 45..100
- [x] [[if(s >= 90, "A", if(s >= 80, "B", if(s >= 70, "C", "F")))]]
- [ ] [[if(s >= 90, "B", if(s >= 80, "C", if(s >= 70, "F", "C")))]]
- [ ] [[if(s >= 90, "C", "A")]]
- [ ] NULL
Why: Branches are checked in order; the first true one is used.

### A table has [[n]] employees; [[z]] have a NULL bonus and the rest each have a bonus of [[b]]. What does `SELECT [[pick(t, "COUNT(*)", "COUNT(bonus)", "AVG(bonus)", "AVG(COALESCE(bonus, 0))")]]` return?
Given: t = 0..3; n = 10..60; z = 2..9; b = one of 100, 200, 250, 500, 1000
- [x] [[pick(t, n, n - z, b, round(b*(n - z)/n, 2))]]
- [ ] [[pick(t, n - z, n, round(b*(n - z)/n, 2), b)]]
- [ ] [[pick(t, n + z, z, b*(n - z), b*(n - z))]]
- [ ] [[pick(t, z, n + z, 0, 0)]]
Why: [[pick(t, "COUNT(*) counts every row.", "COUNT(bonus) skips the " + z + " NULLs.", "AVG skips NULLs, so it averages only the " + (n - z) + " bonuses of " + b + ".", "COALESCE turns NULLs into 0, so the total " + b*(n - z) + " is divided by all " + n + " rows.")]]

### Orders: [[a1]] (paid), [[a2]] (refunded), [[a3]] (paid), [[a4]] ([[pick(t, "paid", "pending", "refunded", "pending")]]). What does `SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END)` return?
Given: t = 0..3; a1 = 10..99; a2 = 10..99; a3 = 10..99; a4 = 10..99
Require: a2 != a4
- [x] [[a1 + a3 + if(t == 0, a4, 0)]]
- [ ] [[a1 + a2 + a3 + a4]]
- [ ] [[a1 + a3 + if(t == 0, 0, a4)]]
- [ ] [[if(t == 0, 3, 2)]]
Why: Only paid orders count; the others contribute 0.

### A sales table has [[p]] products, [[y]] years and 4 quarters. A pivot query groups by product and year and makes one `SUM(CASE WHEN quarter = … END)` column per quarter. How many [[pick(t, "rows", "columns (including product and year)")]] does the result have, assuming every product sold every year?
Given: t = 0..1; p = 3..40; y = 2..6
- [x] [[pick(t, p*y, 6)]]
- [ ] [[pick(t, p*y*4, 4)]]
- [ ] [[pick(t, p, 5)]]
- [ ] [[pick(t, p + y, 4*y + 2)]]
Why: [[pick(t, "One row per (product, year): " + p + " × " + y + ".", "product, year and Q1–Q4.")]]

### Why does branch order matter in CASE?
- [ ] It doesn't
- [x] The first true branch wins, so a broad condition first would hide stricter ones
- [ ] CASE sorts its branches
- [ ] Later branches override earlier ones
Why: `WHEN s >= 60 … WHEN s >= 90` would never reach the second.

### What does CUBE(a, b) produce that ROLLUP(a, b) doesn't?
- [ ] Grand totals
- [x] Subtotals for b alone
- [ ] Detail rows
- [ ] Sorted output
Why: ROLLUP only rolls up from right to left.

### How do you tell a subtotal row from a row whose region really is NULL?
- [ ] You can't
- [x] GROUPING(region) is 1 in subtotal rows
- [ ] Subtotal rows are bold
- [ ] COUNT(*) is 0
Why: Both show NULL in the region column.

### What is conditional aggregation?
- [x] Putting a CASE inside an aggregate so it only counts or sums the rows you want
- [ ] Aggregating only with WHERE
- [ ] Using HAVING
- [ ] Sorting before grouping
Why: Several filtered totals in one pass.

### What does AVG ignore?
- [ ] Zeros
- [x] NULLs
- [ ] Negative values
- [ ] Duplicates
Why: Use COALESCE if NULL should count as 0.

### What does `GROUPING SETS ((region), (product))` return?
- [ ] Only the grand total
- [x] Totals per region and totals per product, with no grand total or pairs
- [ ] Every combination
- [ ] The same as GROUP BY region, product
Why: It lists exactly the groupings wanted.

### What does pivoting do?
- [ ] Sorts rows
- [x] Turns values of a column (like quarters) into separate columns
- [ ] Deletes duplicates
- [ ] Joins tables
Why: It makes a cross-tab report.

### Why use ROLLUP instead of several queries joined with UNION ALL?
- [ ] UNION ALL is invalid
- [x] One statement, one pass over the data, and less repetitive SQL
- [ ] ROLLUP removes NULLs
- [ ] It sorts the result
Why: Each UNION ALL branch would scan the table again.

### What does `COUNT(CASE WHEN status = 'refunded' THEN 1 END)` count?
- [ ] All rows
- [x] Rows whose status is refunded; the others give NULL, which COUNT skips
- [ ] Rows with value 1
- [ ] Nothing, it's invalid
Why: No ELSE means NULL.

### What is FILTER in `SUM(amount) FILTER (WHERE status = 'paid')`?
- [ ] A WHERE clause for the whole query
- [x] A per-aggregate condition, equivalent to a CASE inside the aggregate
- [ ] An index hint
- [ ] A window function
Why: PostgreSQL's shorter syntax.
