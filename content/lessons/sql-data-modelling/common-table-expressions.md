---
title: Common table expressions
word: CTE
week: 3
topic: WITH clauses, chaining CTEs, and recursive CTEs for sequences and hierarchies
tier: full
minutes: 6
---
## Core idea

Complex queries nested three subqueries deep are hard to read and debug. A **common table expression (CTE)** gives a subquery a name with `WITH`, so a query can be written as a sequence of readable steps. **Recursive** CTEs go further: they let SQL walk hierarchies such as org charts, category trees and bill-of-materials structures, which plain joins can't handle for unknown depths.

## The WITH clause

```sql
WITH region_sales AS (
  SELECT region, SUM(amount) AS total
  FROM sales GROUP BY region
),
avg_sales AS (
  SELECT AVG(total) AS avg_total FROM region_sales
)
SELECT r.region, r.total
FROM region_sales r, avg_sales a
WHERE r.total > a.avg_total;
```

Each CTE can use the ones before it, and the main query can reference a CTE several times. A CTE exists only for that one statement. Whether it is computed once or inlined is up to the optimiser.

## Recursive CTEs

A recursive CTE has an **anchor** member and a **recursive** member joined by `UNION ALL`:

```sql
WITH RECURSIVE nums(n) AS (
  SELECT 1                                -- anchor
  UNION ALL
  SELECT n + 1 FROM nums WHERE n < 5      -- recursive step
)
SELECT * FROM nums;                       -- 1, 2, 3, 4, 5
```

Evaluation: run the anchor; then repeatedly run the recursive member on the rows produced in the previous round, until it produces no new rows. The `WHERE` condition is what stops it; without one the query runs forever (most systems cap the depth).

## Walking a hierarchy

```sql
WITH RECURSIVE chain AS (
  SELECT id, name, manager_id, 1 AS level
  FROM employee WHERE manager_id IS NULL          -- the CEO
  UNION ALL
  SELECT e.id, e.name, e.manager_id, c.level + 1
  FROM employee e JOIN chain c ON e.manager_id = c.id
)
SELECT * FROM chain ORDER BY level;
```

Each round adds the next level of reports. Tracking a `path` column (e.g. `c.path || '>' || e.name`) shows each employee's chain of managers, and checking it can stop cycles in graph data.

## Worked example

`WITH RECURSIVE f(n, fact) AS (SELECT 1, 1 UNION ALL SELECT n + 1, fact * (n + 1) FROM f WHERE n < 5) SELECT MAX(fact) FROM f;` produces the rows (1, 1), (2, 2), (3, 6), (4, 24), (5, 120): the answer is 120.

## Recap

- `WITH name AS (query)` names steps; later CTEs and the main query can reuse them.
- Recursive CTE: anchor `UNION ALL` recursive member; repeat until no new rows; a stop condition is essential.
- Hierarchies: anchor = root, recursive step joins children; carry level and path.

## Check yourself

### What does a CTE do?
- [x] Names a subquery so the statement can use it like a table
- [ ] Creates a permanent table
- [ ] Creates an index
Why: It exists only for one statement.

### What are the two parts of a recursive CTE?
- [ ] SELECT and DELETE
- [x] An anchor member and a recursive member, combined with UNION ALL
- [ ] Two anchors
Why: The anchor seeds; the recursive part extends.

### What stops a recursive CTE?
- [ ] A timer
- [x] The recursive member producing no new rows, usually because of its WHERE condition
- [ ] The number of columns
Why: Without it, the recursion wouldn't end.

## Final test

### `WITH RECURSIVE s(n) AS (SELECT [[a]] UNION ALL SELECT n + [[d]] FROM s WHERE n + [[d]] <= [[lim]]) SELECT [[pick(t, "COUNT(*)", "MAX(n)", "SUM(n)")]] FROM s;` What does it return?
Given: t = 0..2; a = 1..5; d = 1..4; lim = 15..60; cnt = floor((lim - a)/d) + 1; mx = a + (cnt - 1)*d
- [x] [[pick(t, cnt, mx, cnt*(a + mx)/2)]]
- [ ] [[pick(t, cnt + 1, mx + d, cnt*(a + mx)/2 + mx + d)]]
- [ ] [[pick(t, cnt - 1, lim, cnt*(a + lim)/2)]]
- [ ] [[pick(t, lim, mx - d, (cnt - 1)*(a + mx - d)/2)]]
Why: The rows are [[a]], [[a + d]], …, [[mx]] ([[cnt]] rows), stopping before exceeding [[lim]].

### `WITH RECURSIVE f(n, v) AS (SELECT 1, 1 UNION ALL SELECT n + 1, [[pick(t, "v * (n + 1)", "v * 2", "v + n + 1")]] FROM f WHERE n < [[k]]) SELECT MAX(v) FROM f;` What is the result?
Given: t = 0..2; k = 3..7
- [x] [[pick(t, pick(k - 3, 6, 24, 120, 720, 5040), 2^(k - 1), k*(k + 1)/2)]]
- [ ] [[pick(t, pick(k - 3, 24, 120, 720, 5040, 40320), 2^k, (k + 1)*(k + 2)/2)]]
- [ ] [[pick(t, pick(k - 3, 2, 6, 24, 120, 720), 2^(k - 2), k*(k - 1)/2)]]
- [ ] [[pick(t, k*k, 2*k, k + 1)]]
Why: The recursion runs from n = 1 to n = [[k]]: [[pick(t, "v becomes " + k + "!", "v doubles " + (k - 1) + " times", "v becomes 1 + 2 + … + " + k)]].

### Every manager in a company has exactly [[b]] direct reports, and the org chart has [[lv]] levels (level 1 is the CEO). A recursive CTE starts at the CEO. How many rows does it return [[pick(t, "in total", "at the deepest level")]]?
Given: t = 0..1; b = 2..5; lv = 2..5
Require: b^(lv - 1) <= 400
- [x] [[pick(t, (b^lv - 1)/(b - 1), b^(lv - 1))]]
- [ ] [[pick(t, b^lv, b^lv)]]
- [ ] [[pick(t, b*lv, b*(lv - 1))]]
- [ ] [[pick(t, (b^lv - 1)/(b - 1) - 1, b^(lv - 1) - 1)]]
Why: Level $i$ has $[[b]]^{i-1}$ people. [[pick(t, "Summing levels 1 to " + lv + " gives " + ((b^lv - 1)/(b - 1)) + ".", "The deepest level has " + b + "^" + (lv - 1) + " = " + b^(lv - 1) + ".")]]

### Region totals are North [[n]], South [[s]], East [[e]], West [[w]]. A CTE computes these totals and the query keeps regions with a total [[pick(t, "above", "below")]] the average of the totals. How many regions are returned?
Given: t = 0..1; n = 10..90; s = 10..90; e = 10..90; w = 10..90; avg = (n + s + e + w)/4; k = pick(t, if(n > avg, 1, 0) + if(s > avg, 1, 0) + if(e > avg, 1, 0) + if(w > avg, 1, 0), if(n < avg, 1, 0) + if(s < avg, 1, 0) + if(e < avg, 1, 0) + if(w < avg, 1, 0))
Require: n != avg and s != avg and e != avg and w != avg
- [x] [[k]]
- [ ] [[4 - k]]
- [ ] [[if(k == 2, 3, 2)]]
- [ ] 0
Why: The average total is [[avg]]; [[k]] region(s) are [[pick(t, "above", "below")]] it.

### A recursive CTE starts with 1 and doubles the value each round while the new value is at most [[lim]]. How many rows does it produce?
Given: lim = 20..5000
Require: abs(ln(lim)/ln(2) - round(ln(lim)/ln(2))) > 0.01
- [x] [[floor(ln(lim)/ln(2)) + 1]]
- [ ] [[floor(ln(lim)/ln(2))]]
- [ ] [[floor(ln(lim)/ln(2)) + 2]]
- [ ] [[round(lim/2)]]
Why: The rows are 1, 2, 4, …, [[2^floor(ln(lim)/ln(2))]], the largest power of 2 not above [[lim]]: [[floor(ln(lim)/ln(2)) + 1]] rows.

### Why use CTEs instead of nested subqueries?
- [ ] They are always faster
- [x] They make complex queries readable as named steps, and a CTE can be referenced more than once
- [ ] Subqueries are not allowed in SQL
- [ ] CTEs store data permanently
Why: Performance is usually similar; clarity improves.

### How long does a CTE exist?
- [ ] Until the database restarts
- [x] Only for the single statement it belongs to
- [ ] Until the session ends
- [ ] Forever, like a view
Why: A view is the permanent equivalent.

### What happens if a recursive CTE has no stop condition?
- [ ] It returns only the anchor
- [x] It recurses indefinitely until the database's recursion limit stops it with an error
- [ ] It returns an empty result
- [ ] It runs once
Why: Always include a terminating WHERE.

### Why do recursive CTEs use UNION ALL rather than UNION?
- [x] UNION ALL avoids the cost of removing duplicates each round (UNION can be used to stop cycles)
- [ ] UNION is not allowed in SQL
- [ ] UNION ALL removes duplicates
- [ ] There is no difference
Why: Duplicate removal is expensive.

### Which problem needs a recursive CTE rather than a fixed number of joins?
- [ ] Total sales per region
- [x] Finding all subordinates of a manager at any depth
- [ ] Listing customers
- [ ] Counting rows in one table
Why: The depth of the hierarchy is not known in advance.

### Can a later CTE in the same WITH clause use an earlier one?
- [x] Yes
- [ ] No
- [ ] Only if they have the same columns
- [ ] Only in recursive CTEs
Why: This lets you build a query in steps.

### What does the anchor member of a recursive CTE do?
- [ ] Ends the recursion
- [x] Produces the starting rows, such as the root of a hierarchy
- [ ] Joins all tables
- [ ] Sorts the result
Why: The recursive member builds on them.

### How can a recursive CTE detect cycles in graph data?
- [ ] It can't
- [x] By carrying a path column and not visiting a node already in the path
- [ ] By using ORDER BY
- [ ] By limiting the number of columns
Why: Org charts have no cycles, but general graphs may.

### What is the main difference between a CTE and a view?
- [ ] A view is temporary
- [x] A view is stored in the database and reusable by many queries; a CTE belongs to one statement
- [ ] CTEs can't use joins
- [ ] Views can't use aggregates
Why: Both name a query.

### What does each round of a recursive CTE operate on?
- [ ] The whole table
- [x] The rows produced in the previous round
- [ ] Only the anchor row
- [ ] All rows so far, every time
Why: That's why it advances one level per round.
