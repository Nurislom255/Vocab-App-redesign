---
title: Advanced joins and subqueries
word: subquery
week: 2
topic: Outer joins, self-joins, anti-joins, correlated subqueries and EXISTS
tier: full
minutes: 6
---
## Core idea

Real questions rarely live in one table: "customers who never ordered", "employees earning more than their department's average", "each employee with their manager's name". Answering them needs more than a plain inner join: **outer joins** that keep unmatched rows, **self-joins** that relate a table to itself, and **subqueries** that use one query's result inside another.

## Join types

- `INNER JOIN`: only matching pairs.
- `LEFT JOIN`: every row of the left table; columns from the right are NULL where nothing matches. `RIGHT JOIN` is the mirror image.
- `FULL OUTER JOIN`: all rows from both sides.
- `CROSS JOIN`: every combination; $m \times n$ rows.

If 10 customers placed 25 orders in total and 3 customers placed none, `customers LEFT JOIN orders` gives $25 + 3 = 28$ rows. A condition on the right table belongs in the `ON` clause; putting it in `WHERE` silently turns the left join back into an inner join.

## Self-joins

A table can be joined to itself with two aliases:

```sql
SELECT e.name AS employee, m.name AS manager
FROM employee e LEFT JOIN employee m ON e.manager_id = m.id;
```

The `LEFT JOIN` keeps the CEO, whose `manager_id` is NULL.

## Subqueries

A subquery can return a single value (`WHERE salary > (SELECT AVG(salary) FROM employee)`), a list (`WHERE dept_id IN (SELECT ...)`), or a table in `FROM`. A **correlated subquery** refers to the outer row and is conceptually re-evaluated for each one:

```sql
SELECT name FROM employee e
WHERE salary > (SELECT AVG(salary) FROM employee
                WHERE dept_id = e.dept_id);
```

## EXISTS and anti-joins

`EXISTS (subquery)` is true if the subquery returns at least one row. "Customers who never ordered" is an **anti-join**:

```sql
SELECT c.name FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
```

Equivalent: `LEFT JOIN orders o ... WHERE o.id IS NULL`. Beware `NOT IN`: if the subquery's list contains a NULL, `x NOT IN (...)` is never true, so the query returns no rows at all. `NOT EXISTS` doesn't have this trap.

## Worked example

Salaries in one department: 3000, 4000, 5000, 8000. The average is 5000, so the correlated query returns only the employee earning 8000 (5000 is not *greater* than 5000).

## Recap

- INNER, LEFT/RIGHT, FULL OUTER, CROSS ($m \times n$); filters on the outer side go in ON.
- Self-joins with aliases (employee–manager).
- Scalar, list and table subqueries; correlated subqueries refer to the outer row.
- EXISTS / NOT EXISTS for semi- and anti-joins; NOT IN breaks with NULLs.

## Check yourself

### What does a LEFT JOIN return for left rows with no match?
- [ ] Nothing
- [x] The left row, with NULLs for the right table's columns
- [ ] An error
Why: Every left row appears at least once.

### What is a correlated subquery?
- [x] A subquery that refers to a column of the outer query's current row
- [ ] A subquery in the FROM clause
- [ ] Two unrelated queries
Why: It is evaluated per outer row.

### Why can `NOT IN` return no rows unexpectedly?
- [ ] It is slow
- [x] If the subquery returns a NULL, the comparison is never true
- [ ] It ignores duplicates
Why: `x <> NULL` is unknown, not true.

## Final test

### [[n]] customers have placed [[k]] orders in total; [[z]] customers have no orders. How many rows does `customer [[pick(t, "INNER JOIN", "LEFT JOIN", "LEFT JOIN", "INNER JOIN")]] orders ON orders.customer_id = customer.id`[[pick(t, "", "", " WHERE orders.id IS NULL", " WHERE orders.id IS NULL")]] return?
Given: t = 0..3; n = 10..60; z = 1..9; k = 20..200
Require: k >= n - z
- [x] [[pick(t, k, k + z, z, 0)]]
- [ ] [[pick(t, k + z, k, n - z, z)]]
- [ ] [[pick(t, n, n, n, n - z)]]
- [ ] [[pick(t, n*k, n + k, k, k)]]
Why: [[pick(t, "Only matching pairs: one per order.", "Every order's row plus one NULL-padded row for each customer without orders.", "Only the NULL-padded rows remain: the customers without orders (an anti-join).", "An inner join has no NULL-padded rows, so nothing has orders.id NULL.")]]

### A table has [[a]] rows and another has [[b]] rows. How many rows does a CROSS JOIN of them return?
Given: a = 3..40; b = 2..30
- [x] [[a*b]]
- [ ] [[a + b]]
- [ ] [[max(a, b)]]
- [ ] [[a*b - min(a, b)]]
Why: Every row of one is paired with every row of the other: $[[a]] \times [[b]] = [[a*b]]$.

### An employee table has [[n]] rows; [[z]] employees have no manager (manager_id is NULL). How many rows does `SELECT e.name, m.name FROM employee e [[pick(t, "JOIN", "LEFT JOIN")]] employee m ON e.manager_id = m.id` return?
Given: t = 0..1; n = 10..200; z = 1..3
- [x] [[pick(t, n - z, n)]]
- [ ] [[pick(t, n, n - z)]]
- [ ] [[n*n]]
- [ ] [[z]]
Why: Each employee matches at most one manager. [[pick(t, "The inner join drops the " + z + " without a manager.", "The left join keeps them, with a NULL manager name.")]]

### In one department, salaries are [[s1]], [[s2]], [[s3]], [[s4]] and [[s5]]. How many of these employees does `WHERE salary > (SELECT AVG(salary) FROM employee WHERE dept_id = e.dept_id)` return?
Given: s1 = one of 2000, 2500, 3000, 3500, 4000; s2 = one of 3000, 4000, 4500, 5000; s3 = one of 2500, 5000, 6000, 7000; s4 = one of 3000, 4000, 8000; s5 = one of 2000, 6000, 9000; avg = (s1 + s2 + s3 + s4 + s5)/5; k = if(s1 > avg, 1, 0) + if(s2 > avg, 1, 0) + if(s3 > avg, 1, 0) + if(s4 > avg, 1, 0) + if(s5 > avg, 1, 0)
- [x] [[k]]
- [ ] [[5 - k]]
- [ ] [[if(k == 1, 2, k - 1)]]
- [ ] 5
Why: The department average is [[avg]]; [[k]] salaries are strictly greater.

### A query keeps customers `WHERE id NOT IN (SELECT customer_id FROM orders)`. The orders table has [[k]] rows covering [[m]] different customers out of [[n]], and [[pick(t, "no", "one")]] order has a NULL customer_id. How many customers are returned?
Given: t = 0..1; n = 20..80; m = 5..19; k = 30..150
- [x] [[pick(t, n - m, 0)]]
- [ ] [[pick(t, 0, n - m)]]
- [ ] [[pick(t, m, m)]]
- [ ] [[pick(t, n - k, n - m - 1)]]
Why: [[pick(t, "Every customer without orders passes: " + n + " − " + m + " = " + (n - m) + ".", "With a NULL in the list, NOT IN is never true, so no rows come back; NOT EXISTS would return " + (n - m) + ".")]]

### Why does a condition on the right table in WHERE break a LEFT JOIN?
- [ ] It doesn't
- [x] NULL-padded rows fail the condition, so they disappear, just like an inner join
- [ ] It causes a syntax error
- [ ] It duplicates rows
Why: Put such conditions in the ON clause.

### What does `EXISTS (subquery)` test?
- [ ] Whether a table exists
- [x] Whether the subquery returns at least one row
- [ ] Whether a value is NULL
- [ ] Whether two tables are equal
Why: The selected columns don't matter, hence `SELECT 1`.

### Why does a self-join need aliases?
- [ ] For speed
- [x] To refer to the same table in two different roles, like employee and manager
- [ ] Aliases are always required
- [ ] To rename the table permanently
Why: Without them the column references would be ambiguous.

### What is an anti-join?
- [x] Rows of one table with no matching row in another
- [ ] A join that fails
- [ ] A cross join
- [ ] A join on inequality
Why: NOT EXISTS or LEFT JOIN … IS NULL.

### What does a FULL OUTER JOIN return?
- [ ] Only matches
- [x] All rows from both tables, matched where possible and NULL-padded otherwise
- [ ] Only unmatched rows
- [ ] A cross product
Why: It combines LEFT and RIGHT joins.

### Where can a subquery appear?
- [ ] Only in WHERE
- [x] In SELECT, FROM, WHERE and HAVING
- [ ] Only in FROM
- [ ] Nowhere in standard SQL
Why: Scalar, list and table subqueries fit different places.

### What is a scalar subquery?
- [ ] A subquery returning a table
- [x] A subquery returning exactly one value
- [ ] A subquery with no result
- [ ] A recursive query
Why: It can be used like a single value, e.g. compared with `>`.

### Can a correlated subquery be slow?
- [x] Yes, conceptually it runs once per outer row, though optimisers often rewrite it as a join
- [ ] No, it always runs once
- [ ] It can't run at all
- [ ] Only in MySQL
Why: Check the execution plan (week 7).

### How else can "employees earning more than their department average" be written?
- [ ] It can't
- [x] Join employee with a derived table of department averages (GROUP BY dept_id)
- [ ] Use a CROSS JOIN only
- [ ] Use DELETE
Why: Or with a window function (week 4).

### What is a semi-join?
- [ ] A join returning half the rows
- [x] Rows of one table that have at least one match in another, each returned once
- [ ] A left join
- [ ] A join without keys
Why: EXISTS or IN express it.
