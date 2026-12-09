---
title: Window functions
word: window function
week: 4
topic: OVER, PARTITION BY, ranking functions, running totals, moving averages, LAG and LEAD
tier: hard
minutes: 8
---
## Core idea

`GROUP BY` answers "total sales per region" but collapses each group to one row, so the individual rows are lost. Many analytical questions need both: each sale *and* its region's total, each day *and* the running total so far, each student *and* their rank. **Window functions** compute a value over a set of rows related to the current row (its **window**) while keeping every row.

## Syntax

```sql
SELECT name, dept, salary,
       AVG(salary) OVER (PARTITION BY dept)                AS dept_avg,
       RANK()      OVER (PARTITION BY dept ORDER BY salary DESC) AS rank_in_dept
FROM employee;
```

- `PARTITION BY` splits the rows into groups (like GROUP BY, without collapsing).
- `ORDER BY` inside `OVER` orders rows within each partition.
- A **frame** clause such as `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` limits the window to nearby rows.

Window functions are evaluated after `WHERE`, `GROUP BY` and `HAVING`, so to filter on one (e.g. "top 3 per department"), wrap the query in a CTE and filter outside.

## Ranking functions

For scores 95, 90, 90, 85 ordered descending:

| Function | Result | Rule |
|---|---|---|
| `ROW_NUMBER()` | 1, 2, 3, 4 | unique numbers; ties broken arbitrarily |
| `RANK()` | 1, 2, 2, 4 | ties share a rank; then a gap |
| `DENSE_RANK()` | 1, 2, 2, 3 | ties share a rank; no gap |
| `NTILE(n)` | bucket 1…n | splits rows into $n$ near-equal groups, larger groups first |

## Running totals and moving averages

```sql
SUM(amount) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)  -- running total
AVG(amount) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)          -- 3-day moving average
```

With `ORDER BY` and no frame, the default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, which treats rows with equal ordering values as peers: they all get the same running total. Specify `ROWS` when you mean physical rows.

## LAG, LEAD and friends

`LAG(x, k)` reads `x` from $k$ rows earlier (default 1), `LEAD` from later; the first row's `LAG` is NULL (or a given default). `amount - LAG(amount) OVER (ORDER BY month)` gives month-over-month change. `FIRST_VALUE`, `LAST_VALUE` and `SUM(x) OVER () ` (the grand total, for percentages of total) complete the toolkit.

## Worked example

Daily sales 10, 20, 30, 40. Running total: 10, 30, 60, 100. 3-day moving average on day 4: $(20 + 30 + 40)/3 = 30$. `LAG` on day 3 is 20, so the change is +10.

## Recap

- Window functions keep every row; `OVER (PARTITION BY … ORDER BY … frame)`.
- ROW_NUMBER unique; RANK gaps after ties; DENSE_RANK no gaps; NTILE buckets.
- Running totals and moving averages with ROWS frames; default RANGE frame groups peers.
- LAG/LEAD for previous/next rows; filter on window results in an outer query.

## Check yourself

### How do window functions differ from GROUP BY aggregates?
- [x] They compute over a set of rows but keep every row in the result
- [ ] They return one row per group
- [ ] They can't use aggregates
Why: GROUP BY collapses groups.

### Scores 90, 80, 80, 70 ordered descending: what does RANK() give the 70?
- [ ] 3
- [x] 4
- [ ] 2
Why: Two rows share rank 2, so rank 3 is skipped.

### Why can't you write `WHERE RANK() OVER (...) <= 3`?
- [ ] RANK doesn't exist
- [x] Window functions are computed after WHERE, so filter in an outer query or CTE
- [ ] WHERE can't use numbers
Why: Logical processing order.

## Final test

### Scores ordered by score descending are: [[pick(p, a + ", " + b + ", " + b + ", " + c + ", " + d, a + ", " + a + ", " + b + ", " + c + ", " + d, a + ", " + b + ", " + b + ", " + b + ", " + c, a + ", " + a + ", " + b + ", " + b + ", " + c)]]. For the last row with score [[pick(p, b, a, b, b)]], what are ROW_NUMBER(), RANK() and DENSE_RANK()?
Given: p = 0..3; u = 0..5; a = 95 - u; b = 90 - u; c = 85 - u; d = 80 - u; rn = pick(p, 3, 2, 4, 4); rk = pick(p, 2, 1, 2, 3); dr = pick(p, 2, 1, 2, 2)
- [x] [[rn]], [[rk]], [[dr]]
- [ ] [[rn]], [[rn]], [[rn]]
- [ ] [[rk]], [[rk]], [[rk]]
- [ ] [[rn]], [[rk]], [[rn]]
Why: ROW_NUMBER counts rows; RANK gives ties the rank of their first row; DENSE_RANK counts distinct values so far.

### Daily amounts ordered by day are [[v1]], [[v2]], [[v3]], [[v4]], [[v5]]. What is the running total `SUM(amount) OVER (ORDER BY day ROWS UNBOUNDED PRECEDING)` on day [[k]]?
Given: v1 = 5..50; v2 = 5..50; v3 = 5..50; v4 = 5..50; v5 = 5..50; k = 2..5
- [x] [[pick(k - 2, v1 + v2, v1 + v2 + v3, v1 + v2 + v3 + v4, v1 + v2 + v3 + v4 + v5)]]
- [ ] [[pick(k - 2, v2, v3, v4, v5)]]
- [ ] [[pick(k - 2, v1, v1 + v2, v1 + v2 + v3, v1 + v2 + v3 + v4)]]
- [ ] [[v1 + v2 + v3 + v4 + v5 + 1]]
Why: Add every amount from day 1 up to and including day [[k]].

### Daily amounts ordered by day are [[v1]], [[v2]], [[v3]], [[v4]], [[v5]]. What does `AVG(amount) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)` give on day [[k]]?
Given: v1 = 3..60; v2 = 3..60; v3 = 3..60; v4 = 3..60; v5 = 3..60; k = 3..5
- [x] [[round(pick(k - 3, v1 + v2 + v3, v2 + v3 + v4, v3 + v4 + v5)/3, 2)]]
- [ ] [[round(pick(k - 3, v1 + v2 + v3, v1 + v2 + v3 + v4, v1 + v2 + v3 + v4 + v5)/k, 2) + 0.01]]
- [ ] [[round(pick(k - 3, v2 + v3, v3 + v4, v4 + v5)/2, 2)]]
- [ ] [[pick(k - 3, v3, v4, v5)]]
Why: The frame holds days [[k - 2]] to [[k]]: their sum divided by 3.

### Monthly sales are [[v1]], [[v2]], [[v3]], [[v4]]. What does `sales - LAG(sales) OVER (ORDER BY month)` give for month [[k]]?
Given: v1 = 10..90; v2 = 10..90; v3 = 10..90; v4 = 10..90; k = 1..4
Require: v1 != v2 and v2 != v3 and v3 != v4
- [x] [[pick(k - 1, "NULL", "" + (v2 - v1), "" + (v3 - v2), "" + (v4 - v3))]]
- [ ] [[pick(k - 1, "" + v1, "" + (v1 - v2), "" + (v2 - v3), "" + (v3 - v4))]]
- [ ] [[pick(k - 1, "0", "" + (v3 - v2), "" + (v4 - v3), "NULL")]]
- [ ] [[pick(k - 1, "" + (v2 - v1), "" + v2, "" + v3, "" + v4)]]
Why: LAG reads the previous month; [[pick(k - 1, "month 1 has none, so the result is NULL.", "month 2: " + v2 + " − " + v1 + ".", "month 3: " + v3 + " − " + v2 + ".", "month 4: " + v4 + " − " + v3 + ".")]]

### An employee table has [[n]] rows in [[m]] departments. How many rows does [[pick(t, "SELECT dept, AVG(salary) FROM employee GROUP BY dept", "SELECT name, AVG(salary) OVER (PARTITION BY dept) FROM employee", "SELECT DISTINCT dept, AVG(salary) OVER (PARTITION BY dept) FROM employee")]] return?
Given: t = 0..2; n = 20..300; m = 3..12
- [x] [[pick(t, m, n, m)]]
- [ ] [[pick(t, n, m, n)]]
- [ ] 1
- [ ] [[n*m]]
Why: [[pick(t, "GROUP BY collapses each department to one row.", "A window function keeps every row.", "DISTINCT removes the duplicate (dept, average) pairs, leaving one per department.")]]

### `NTILE(4) OVER (ORDER BY score DESC)` runs on [[n]] rows. Which bucket does row [[r]] fall into?
Given: n = 9..30; r = 1..30; q = floor(n/4); x = n % 4; b = if(r <= x*(q + 1), floor((r - 1)/(q + 1)) + 1, x + floor((r - 1 - x*(q + 1))/q) + 1)
Require: r <= n and x != 0
- [x] [[b]]
- [ ] [[if(b == 4, 3, b + 1)]]
- [ ] [[if(b == 1, 2, b - 1)]]
- [ ] [[if(b <= 2, b + 2, b - 2)]]
Why: [[n]] rows in 4 buckets: the first [[x]] bucket(s) get [[q + 1]] rows and the rest [[q]], so row [[r]] is in bucket [[b]].

### What does PARTITION BY do?
- [ ] Deletes rows
- [x] Splits the rows into groups; the window function restarts for each group
- [ ] Sorts the final result
- [ ] Creates a table partition on disk
Why: It is like GROUP BY without collapsing rows.

### What is the difference between RANK and DENSE_RANK?
- [x] After ties, RANK skips numbers; DENSE_RANK doesn't
- [ ] DENSE_RANK skips numbers
- [ ] They are identical
- [ ] RANK never gives ties
Why: 1, 2, 2, 4 versus 1, 2, 2, 3.

### Why specify ROWS instead of relying on the default frame for running totals?
- [ ] ROWS is faster to type
- [x] The default RANGE frame gives tied ORDER BY values the same running total
- [ ] RANGE is not allowed
- [ ] ROWS ignores ORDER BY
Why: Peers are included together in RANGE frames.

### What does LEAD(x) return?
- [ ] The previous row's x
- [x] The next row's x
- [ ] The first row's x
- [ ] The largest x
Why: LAG looks back; LEAD looks forward.

### How do you get each sale as a percentage of the total of all sales?
- [ ] GROUP BY sale
- [x] `100.0 * amount / SUM(amount) OVER ()`
- [ ] `RANK() OVER ()`
- [ ] `LAG(amount)`
Why: An empty OVER () window covers all rows.

### How do you find the top 3 earners per department?
- [x] Compute ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) in a CTE and keep rows numbered ≤ 3
- [ ] GROUP BY dept LIMIT 3
- [ ] WHERE ROW_NUMBER() <= 3 directly
- [ ] ORDER BY salary LIMIT 3
Why: Use RANK if ties should all be included.

### What does LAG return for the first row?
- [ ] 0
- [x] NULL, unless a default value is given
- [ ] The first row's own value
- [ ] An error
Why: `LAG(x, 1, 0)` supplies 0 instead.

### What is a 7-day moving average useful for?
- [ ] Sorting data
- [x] Smoothing out day-to-day noise to show the trend
- [ ] Removing duplicates
- [ ] Counting rows
Why: Each value averages the last 7 days.
