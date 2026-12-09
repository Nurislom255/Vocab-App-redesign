---
title: Advanced SQL
word: subquery
week: 7
topic: Subqueries, views, set operations, constraints, stored procedures and triggers
tier: full
minutes: 6
---
## Core idea

Some questions need the answer to another question first: "students who scored above **the average**". SQL lets one query sit inside another, combine results like sets, save queries as named **views**, and run code automatically when data changes. These tools keep logic inside the database, where every application shares it.

## Subqueries

A **subquery** is a `SELECT` inside another statement:

```sql
SELECT name FROM Student
WHERE score > (SELECT AVG(score) FROM Student);        -- scalar subquery

SELECT name FROM Student
WHERE student_id IN (SELECT student_id FROM Enrolment WHERE course = 'DB');
```

A **correlated subquery** refers to the outer row, so it conceptually runs once per outer row:

```sql
SELECT s.name FROM Student s
WHERE EXISTS (SELECT 1 FROM Enrolment e WHERE e.student_id = s.student_id);
```

`EXISTS` is true if the subquery returns any row; `NOT EXISTS` finds rows with no partner. Beware `NOT IN` with a subquery that can return `NULL`: it then matches nothing.

## Set operations

`UNION` combines two query results and removes duplicates; `UNION ALL` keeps them (and is faster). `INTERSECT` keeps rows in both; `EXCEPT` (Oracle: `MINUS`) keeps rows of the first that are not in the second. Both queries must return the same number of compatible columns.

## Views

```sql
CREATE VIEW HonoursStudents AS
SELECT student_id, name, score FROM Student WHERE score >= 85;
```

A **view** is a stored query used like a table. It hides complexity, gives each group only the columns it needs (security), and keeps old queries working when tables change. A normal view stores no data; a **materialised view** stores the result and must be refreshed.

## Constraints, procedures and triggers

Table constraints (`NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`) make the DBMS reject bad data whatever program sends it. A **stored procedure** is a named block of SQL code stored in the database and run with `CALL`. A **trigger** runs automatically on `INSERT`, `UPDATE` or `DELETE`, `BEFORE` or `AFTER` the change, once per row (`FOR EACH ROW`) or once per statement. Triggers suit audit logs and derived values, but hidden logic can surprise developers, so use them sparingly.

## Worked example

Scores: Ann 90, Ben 70, Cem 85, Dina 60, Eli 75; the average is 76. `WHERE score > (SELECT AVG(score) …)` returns Ann and Cem. `WHERE score = (SELECT MIN(score) …)` returns Dina.

## Recap

- Scalar, `IN`, and correlated (`EXISTS`) subqueries.
- `UNION` removes duplicates, `UNION ALL` doesn't; `INTERSECT`, `EXCEPT`.
- Views are stored queries; materialised views store results.
- Constraints guard data; procedures are stored code; triggers fire on changes.

## Check yourself

### What is a correlated subquery?
- [ ] One that returns a single value
- [x] One that refers to the current row of the outer query
- [ ] One that joins two tables
Why: It is evaluated for each outer row.

### What is the difference between UNION and UNION ALL?
- [x] UNION removes duplicate rows; UNION ALL keeps them
- [ ] UNION ALL removes duplicates
- [ ] There is none
Why: UNION ALL skips the duplicate check, so it's faster.

### Does a normal view store its own copy of the data?
- [ ] Yes
- [x] No; its query runs when the view is used
- [ ] Only on Sundays
Why: Materialised views are the ones that store data.

## Final test

### Scores: Ann 90, Ben 70, Cem 85, Dina 60, Eli 75. Which names does `SELECT name FROM S WHERE [[pick(t, "score > (SELECT AVG(score) FROM S)", "score < (SELECT AVG(score) FROM S)", "score = (SELECT MAX(score) FROM S)", "score = (SELECT MIN(score) FROM S)", "score >= (SELECT score FROM S WHERE name = 'Eli')")]]` return?
Given: t = 0..4
- [x] [[pick(t, "Ann, Cem", "Ben, Dina, Eli", "Ann", "Dina", "Ann, Cem, Eli")]]
- [ ] [[pick((t + 1) % 5, "Ann, Cem", "Ben, Dina, Eli", "Ann", "Dina", "Ann, Cem, Eli")]]
- [ ] [[pick((t + 2) % 5, "Ann, Cem", "Ben, Dina, Eli", "Ann", "Dina", "Ann, Cem, Eli")]]
- [ ] [[pick((t + 3) % 5, "Ann, Cem", "Ben, Dina, Eli", "Ann", "Dina", "Ann, Cem, Eli")]]
Why: The subquery runs first: the average is 76, the maximum 90, the minimum 60 and Eli's score 75.

### Query A returns [[a]] distinct rows, query B returns [[b]] distinct rows, and [[k]] rows appear in both. How many rows does `A [[pick(t, "UNION", "UNION ALL", "INTERSECT", "EXCEPT")]] B` return?
Given: t = 0..3; a = 8..30; b = 8..30; k = 1..7
Require: a != 2*k
- [x] [[pick(t, a + b - k, a + b, k, a - k)]]
- [ ] [[pick((t + 1) % 4, a + b - k, a + b, k, a - k)]]
- [ ] [[pick((t + 2) % 4, a + b - k, a + b, k, a - k)]]
- [ ] [[pick((t + 3) % 4, a + b - k, a + b, k, a - k)]]
Why: UNION counts shared rows once ($[[a + b - k]]$), UNION ALL keeps all ($[[a + b]]$), INTERSECT keeps shared ($[[k]]$), EXCEPT keeps A's others ($[[a - k]]$).

### Which constraint enforces this rule: [[pick(t, "no two users may share an email address", "a product's price must be positive", "every order must belong to an existing customer", "every student must have a name", "a percentage must be between 0 and 100", "each order line must refer to a real product", "two courses can't have the same code", "a phone number must always be given")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 1, 2, 0, 3)
- [x] [[pick(L, "UNIQUE", "CHECK", "FOREIGN KEY", "NOT NULL")]]
- [ ] [[pick((L + 1) % 4, "UNIQUE", "CHECK", "FOREIGN KEY", "NOT NULL")]]
- [ ] [[pick((L + 2) % 4, "UNIQUE", "CHECK", "FOREIGN KEY", "NOT NULL")]]
- [ ] [[pick((L + 3) % 4, "UNIQUE", "CHECK", "FOREIGN KEY", "NOT NULL")]]
Why: UNIQUE forbids repeats, CHECK tests a condition, FOREIGN KEY requires a matching row, NOT NULL requires a value.

### A correlated subquery in WHERE is evaluated once per outer row, and the outer table has [[n]] rows. How many times does it run (without optimisation)?
Given: n = 10..500
- [x] [[n]]
- [ ] 1
- [ ] [[n^2]]
- [ ] [[n + 1]]
Why: It depends on the current outer row, so it runs for each of the [[n]] rows. An uncorrelated subquery runs once.

### An `AFTER INSERT` trigger is declared `[[pick(t, "FOR EACH ROW", "FOR EACH STATEMENT")]]`. One INSERT statement adds [[r]] rows. How many times does the trigger fire?
Given: t = 0..1; r = 2..20
- [x] [[pick(t, r, 1)]]
- [ ] [[pick(t, 1, r)]]
- [ ] [[2*r]]
- [ ] 0
Why: A row-level trigger fires once per affected row; a statement-level trigger fires once per statement.

### What does `[[pick(t, "CREATE VIEW", "CREATE PROCEDURE", "CREATE TRIGGER", "CREATE MATERIALIZED VIEW")]]` create?
Given: t = 0..3
- [x] [[pick(t, "A stored query that can be used like a table", "Named SQL code run with CALL", "Code that runs automatically when rows change", "A stored query result that must be refreshed")]]
- [ ] [[pick((t + 1) % 4, "A stored query that can be used like a table", "Named SQL code run with CALL", "Code that runs automatically when rows change", "A stored query result that must be refreshed")]]
- [ ] [[pick((t + 2) % 4, "A stored query that can be used like a table", "Named SQL code run with CALL", "Code that runs automatically when rows change", "A stored query result that must be refreshed")]]
- [ ] [[pick((t + 3) % 4, "A stored query that can be used like a table", "Named SQL code run with CALL", "Code that runs automatically when rows change", "A stored query result that must be refreshed")]]
Why: Views are stored queries, procedures stored code, triggers automatic code, and materialised views stored results.

### What does `EXISTS (subquery)` test?
- [x] Whether the subquery returns at least one row
- [ ] Whether a table exists
- [ ] Whether a value is NULL
- [ ] Whether two tables are equal
Why: The selected columns of the subquery don't matter.

### Why can `NOT IN (subquery)` return no rows unexpectedly?
- [ ] It is a syntax error
- [x] If the subquery returns a NULL, every comparison becomes unknown
- [ ] It always returns all rows
- [ ] It only works with numbers
Why: NOT EXISTS is safer.

### Which is a benefit of views?
- [ ] They always make queries faster
- [x] They hide complexity and can restrict which columns users see
- [ ] They replace indexes
- [ ] They store backups
Why: Views are part of the external level.

### What must be true of the two queries in a UNION?
- [ ] They read the same table
- [x] They return the same number of columns with compatible types
- [ ] They have the same WHERE clause
- [ ] They return the same number of rows
Why: Rows from both must line up column by column.

### What is a typical use of a trigger?
- [ ] Drawing ER diagrams
- [x] Writing an audit record whenever a row changes
- [ ] Creating tables
- [ ] Sorting query results
Why: It runs automatically, so no application can forget it.

### What is a drawback of heavy trigger use?
- [ ] Triggers can't change data
- [x] Hidden logic can surprise developers and slow down changes
- [ ] Triggers only run once a day
- [ ] They delete views
Why: Effects aren't visible in the statement that caused them.

### What does `EXCEPT` return?
- [ ] Rows in both queries
- [x] Rows of the first query that are not in the second
- [ ] Rows in either query
- [ ] All rows twice
Why: Oracle calls it MINUS.

### What does a scalar subquery return?
- [x] A single value
- [ ] A whole table
- [ ] Nothing
- [ ] A view
Why: It can be used wherever a value is expected, such as in a comparison.
