---
title: SQL joins and aggregation
word: join
week: 6
topic: Inner and outer joins, GROUP BY, HAVING and aggregate functions
tier: hard
minutes: 7
---
## Core idea

Real questions span several tables and ask for summaries: "average grade per course", "students with no enrolments", "departments with more than 10 staff". **Joins** combine rows of related tables; **aggregation** collapses many rows into one number per group. Together they cover most of the SQL written in practice.

## Inner joins

```sql
SELECT s.name, e.course, e.grade
FROM Student s
JOIN Enrolment e ON e.student_id = s.student_id;
```

An **inner join** (`JOIN` or `INNER JOIN`) keeps only pairs of rows that satisfy the `ON` condition. A student with no enrolments does not appear at all. The short aliases `s` and `e` save typing and are required when a table is joined with itself (a **self-join**, e.g. employees and their managers in one table).

## Outer joins

- `LEFT JOIN` keeps **every** row of the left table; where there is no match, the right side's columns are `NULL`.
- `RIGHT JOIN` does the same for the right table.
- `FULL JOIN` keeps unmatched rows from both sides.

Finding rows with **no** partner is a classic use:

```sql
SELECT s.name FROM Student s
LEFT JOIN Enrolment e ON e.student_id = s.student_id
WHERE e.student_id IS NULL;      -- students with no enrolments
```

If table $A$ has $a$ rows, $m$ of which have no match, each other row matches exactly one row of $B$, and $u$ rows of $B$ match nothing, then the inner join has $a - m$ rows, the left join $a$, the right join $a - m + u$ and the full join $a + u$. `CROSS JOIN` is the Cartesian product.

## Aggregate functions

`COUNT`, `SUM`, `AVG`, `MIN` and `MAX` turn a set of rows into one value. They ignore `NULL`s, with one exception: `COUNT(*)` counts rows, while `COUNT(col)` counts non-null values. So with scores 80, 60, 70 and one `NULL`, `COUNT(*)` is 4, `COUNT(score)` is 3 and `AVG(score)` is 70, not 52.5. `COUNT(DISTINCT col)` counts different values.

## GROUP BY and HAVING

```sql
SELECT course, COUNT(*) AS n, AVG(grade) AS avg_grade
FROM Enrolment
WHERE grade IS NOT NULL
GROUP BY course
HAVING COUNT(*) >= 10
ORDER BY avg_grade DESC;
```

`GROUP BY` forms one group per distinct value and returns one row per group. Every selected column must be grouped or aggregated. **`WHERE` filters rows before grouping; `HAVING` filters groups after**, so only `HAVING` can test an aggregate. The full logical order is FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.

## Worked example

Enrolment(student, course, grade): (Ann, DB, 90), (Ann, OS, 70), (Ben, DB, 80), (Ben, OS, 60), (Ben, AI, 85), (Cem, DB, 75).
`SELECT course, AVG(grade) FROM Enrolment GROUP BY course HAVING COUNT(*) >= 2;` gives DB 81.67 and OS 65; AI is dropped because it has only one row.

## Recap

- `JOIN … ON` keeps matching pairs; `LEFT`/`RIGHT`/`FULL` keep unmatched rows with NULLs.
- `LEFT JOIN … WHERE right.key IS NULL` finds rows with no partner.
- Aggregates ignore NULL; `COUNT(*)` counts rows.
- `WHERE` filters rows, `HAVING` filters groups.

## Check yourself

### Which join keeps students who have no enrolments?
- [ ] Inner join
- [x] Student LEFT JOIN Enrolment
- [ ] Enrolment LEFT JOIN Student
Why: A left join keeps every row of the left table.

### Where must a condition like `COUNT(*) > 5` go?
- [ ] WHERE
- [x] HAVING
- [ ] ORDER BY
Why: Aggregates only exist after grouping.

### Does `AVG(score)` count NULL scores as 0?
- [ ] Yes
- [x] No, it ignores them
- [ ] It returns NULL whenever any score is NULL
Why: Aggregates other than COUNT(*) skip NULLs.

## Final test

### Table A has [[a]] rows; [[m]] of them match nothing in B, and each other row matches exactly one row of B. [[u]] rows of B match nothing in A. How many rows does A [[pick(t, "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN")]] B return?
Given: t = 0..3; a = 10..40; m = 1..6; u = 1..6
Require: m != u
- [x] [[pick(t, a - m, a, a - m + u, a + u)]]
- [ ] [[pick((t + 1) % 4, a - m, a, a - m + u, a + u)]]
- [ ] [[pick((t + 2) % 4, a - m, a, a - m + u, a + u)]]
- [ ] [[pick((t + 3) % 4, a - m, a, a - m + u, a + u)]]
Why: Inner: matched rows only ($[[a - m]]$). Left adds A's unmatched rows ($[[a]]$). Right adds B's unmatched ($[[a - m + u]]$). Full adds both ($[[a + u]]$).

### Column `score` holds [[x1]], [[x2]], [[x3]], [[x4]] and one NULL. What is `[[pick(t, "COUNT(*)", "COUNT(score)", "SUM(score)", "AVG(score)")]]`?
Given: t = 0..3; i1 = 2..9; i2 = 2..9; i3 = 2..9; i4 = 2..9; x1 = 10*i1; x2 = 10*i2; x3 = 10*i3; x4 = 10*i4; S = x1 + x2 + x3 + x4
- [x] [[pick(t, 5, 4, S, S/4)]]
- [ ] [[pick((t + 1) % 4, 5, 4, S, S/4)]]
- [ ] [[pick((t + 2) % 4, 5, 4, S, S/4)]]
- [ ] [[pick(t, 4, 5, S/4, S/5)]]
Why: COUNT(*) counts all 5 rows; COUNT(score), SUM and AVG skip the NULL: 4 values, sum [[S]], average $[[S]]/4 = [[S/4]]$.

### Enrolment has [[n]] rows, covering [[k]] different students. What does `SELECT [[pick(t, "COUNT(*)", "COUNT(DISTINCT student_id)")]] FROM Enrolment` return?
Given: t = 0..1; n = 20..90; k = 5..15
Require: n != 2*k
- [x] [[pick(t, n, k)]]
- [ ] [[pick(t, k, n)]]
- [ ] [[n - k]]
- [ ] [[n + k]]
Why: COUNT(*) counts rows ([[n]]); COUNT(DISTINCT student_id) counts different students ([[k]]).

### Four departments have [[d1]], [[d2]], [[d3]] and [[d4]] employees. How many rows does `SELECT dept, COUNT(*) FROM Emp GROUP BY dept HAVING COUNT(*) > [[k]]` return?
Given: d1 = 1..9; d2 = 1..9; d3 = 1..9; d4 = 1..9; k = 2..6; c = (d1 > k) + (d2 > k) + (d3 > k) + (d4 > k)
- [x] [[c]]
- [ ] [[(c + 1) % 5]]
- [ ] [[(c + 2) % 5]]
- [ ] [[(c + 3) % 5]]
Why: One row per department, kept only if its count is above [[k]]: [[c]] department(s).

### Which clause do you need to [[pick(t, "keep only rows from 2026 before grouping", "keep only courses whose average grade is above 70", "list the results from highest to lowest", "get one result row per course", "keep only departments with at least 5 staff", "ignore rows with a NULL grade before averaging")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 3, 1, 0)
- [x] [[pick(L, "WHERE", "HAVING", "ORDER BY", "GROUP BY")]]
- [ ] [[pick((L + 1) % 4, "WHERE", "HAVING", "ORDER BY", "GROUP BY")]]
- [ ] [[pick((L + 2) % 4, "WHERE", "HAVING", "ORDER BY", "GROUP BY")]]
- [ ] [[pick((L + 3) % 4, "WHERE", "HAVING", "ORDER BY", "GROUP BY")]]
Why: WHERE filters rows, GROUP BY forms groups, HAVING filters groups by aggregates, ORDER BY sorts.

### Enrolment(student, course, grade): (Ann, DB, 90), (Ann, OS, 70), (Ben, DB, 80), (Ben, OS, 60), (Ben, AI, 85), (Cem, DB, 75). What does `SELECT [[pick(t, "MAX(grade) FROM Enrolment WHERE course = 'DB'", "COUNT(*) FROM Enrolment WHERE student = 'Ben'", "AVG(grade) FROM Enrolment WHERE course = 'OS'", "MIN(grade) FROM Enrolment WHERE student = 'Ann'", "SUM(grade) FROM Enrolment WHERE course = 'DB'")]]` return?
Given: t = 0..4
- [x] [[pick(t, 90, 3, 65, 70, 245)]]
- [ ] [[pick(t, 80, 2, 70, 90, 81.667)]]
- [ ] [[pick(t, 75, 6, 130, 60, 3)]]
- [ ] [[pick(t, 85, 1, 60, 80, 460)]]
Why: Filter the rows first, then aggregate: the answer is [[pick(t, 90, 3, 65, 70, 245)]].

### What does an inner join return?
- [x] Only pairs of rows that satisfy the ON condition
- [ ] All rows of both tables
- [ ] Every combination of rows
- [ ] Rows with no match
Why: Unmatched rows are dropped.

### What is a self-join?
- [ ] A join with no condition
- [x] Joining a table with itself, using two aliases
- [ ] A join that deletes rows
- [ ] A join on the primary key only
Why: Example: employees and their managers stored in one table.

### Why is `SELECT dept, name, COUNT(*) FROM Emp GROUP BY dept` an error in standard SQL?
- [ ] COUNT needs a column name
- [x] `name` is neither grouped nor aggregated, so a group has no single value for it
- [ ] GROUP BY must come before FROM
- [ ] dept is not a key
Why: Every selected column must be grouped or aggregated.

### What does `CROSS JOIN` return?
- [ ] Matching rows only
- [x] Every combination of rows from both tables
- [ ] Rows that appear in both
- [ ] The left table only
Why: It is the Cartesian product.

### What is the logical evaluation order?
- [ ] SELECT, FROM, WHERE, GROUP BY, HAVING
- [x] FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY
- [ ] FROM, GROUP BY, WHERE, SELECT, HAVING
- [ ] WHERE, FROM, HAVING, GROUP BY, SELECT
Why: This is why WHERE can't use aggregates and ORDER BY can use SELECT aliases.

### What appears in the right table's columns for an unmatched row of a LEFT JOIN?
- [ ] 0
- [ ] An empty string
- [x] NULL
- [ ] The left row's values
Why: There is no partner row to take values from.

### How do you find customers who have never placed an order?
- [ ] `Customer JOIN Orders`
- [x] `Customer LEFT JOIN Orders … WHERE Orders.customer_id IS NULL`
- [ ] `COUNT(*) = 0` in WHERE
- [ ] `Orders RIGHT JOIN Orders`
Why: Unmatched customers get NULLs in the Orders columns.

### Which aggregate counts rows even when columns are NULL?
- [x] `COUNT(*)`
- [ ] `COUNT(col)`
- [ ] `SUM(col)`
- [ ] `AVG(col)`
Why: The others skip NULL values.
