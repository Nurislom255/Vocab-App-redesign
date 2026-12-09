---
title: SQL basics
word: SQL
week: 5
topic: DDL and DML: CREATE, INSERT, SELECT, WHERE, ORDER BY and data types
tier: full
minutes: 6
---
## Core idea

**SQL** (Structured Query Language) is how people and programs talk to a relational database. It is **declarative**: you describe *what* you want, and the DBMS decides *how* to get it. The same few statements work, with small differences, in PostgreSQL, MySQL, SQLite and Oracle.

## Creating tables (DDL)

```sql
CREATE TABLE Student (
    student_id  INTEGER PRIMARY KEY,
    name        VARCHAR(50) NOT NULL,
    city        VARCHAR(30),
    age         INTEGER CHECK (age >= 16),
    fee         DECIMAL(8, 2),
    enrolled_on DATE
);
```

Common types: `INTEGER`, `DECIMAL(p, s)` for exact money values ($p$ digits, $s$ after the point), `VARCHAR(n)` for text up to $n$ characters, `CHAR(n)` for text padded to exactly $n$, `DATE`, `BOOLEAN`. Constraints such as `NOT NULL`, `UNIQUE`, `CHECK` and `PRIMARY KEY` are enforced on every change. `ALTER TABLE` changes a table's structure; `DROP TABLE` deletes the table entirely.

## Changing data (DML)

```sql
INSERT INTO Student (student_id, name, city, age) VALUES (7, 'Gul', 'Seoul', 20);
UPDATE Student SET city = 'Busan' WHERE student_id = 7;
DELETE FROM Student WHERE age < 18;
```

Careful: `UPDATE` or `DELETE` **without** `WHERE` affects every row.

## Querying

```sql
SELECT name, age            -- which columns
FROM Student                -- which table
WHERE city = 'Seoul' AND age > 20   -- which rows
ORDER BY age DESC           -- sort
LIMIT 5;                    -- how many
```

The clauses are written in this order but conceptually run as FROM → WHERE → SELECT → ORDER BY → LIMIT. Useful extras: `SELECT *` for all columns, `DISTINCT` to remove duplicates, `BETWEEN`, `IN (…)`, `LIKE 'K%'` for patterns, and `IS NULL` (never `= NULL`, which is never true). `OFFSET k` skips the first $k$ rows.

## Worked example

Student rows (name, city, age): Ann Seoul 21, Ben Busan 19, Cem Seoul 23, Dina Incheon 20, Eli Busan 22, Farid Seoul 18.
`SELECT name FROM Student WHERE city = 'Seoul' ORDER BY age;` returns Farid, Ann, Cem.

## Recap

- DDL: `CREATE`, `ALTER`, `DROP`; types `INTEGER`, `DECIMAL`, `VARCHAR`, `CHAR`, `DATE`.
- DML: `INSERT`, `UPDATE … SET … WHERE`, `DELETE … WHERE`.
- `SELECT … FROM … WHERE … ORDER BY … LIMIT`.
- Use `IS NULL`, not `= NULL`.

## Check yourself

### What happens with `DELETE FROM Student;` (no WHERE)?
- [ ] Nothing
- [x] Every row is deleted, but the table remains
- [ ] The table itself is dropped
Why: `DROP TABLE` would remove the table.

### Which type suits money amounts?
- [ ] `FLOAT`
- [x] `DECIMAL(8, 2)`
- [ ] `VARCHAR(10)`
Why: DECIMAL is exact; floating point has rounding errors.

### How do you find rows where city is missing?
- [ ] `WHERE city = NULL`
- [x] `WHERE city IS NULL`
- [ ] `WHERE city = ''`
Why: Comparing with NULL gives "unknown", never true.

## Final test

### Student (name, age): Ann 21, Ben 19, Cem 23, Dina 20, Eli 22, Farid 18. What does `SELECT name FROM Student ORDER BY age [[pick(d, "ASC", "DESC")]] LIMIT 1 OFFSET [[k]];` return?
Given: d = 0..1; k = 0..3; j = if(d == 0, k, 5 - k)
- [x] [[pick(j, "Farid", "Ben", "Dina", "Ann", "Eli", "Cem")]]
- [ ] [[pick(5 - j, "Farid", "Ben", "Dina", "Ann", "Eli", "Cem")]]
- [ ] [[pick((j + 1) % 6, "Farid", "Ben", "Dina", "Ann", "Eli", "Cem")]]
- [ ] [[pick((j + 2) % 6, "Farid", "Ben", "Dina", "Ann", "Eli", "Cem")]]
Why: Sorted [[pick(d, "youngest first", "oldest first")]], OFFSET [[k]] skips [[k]] row(s), and LIMIT 1 takes the next one.

### Which column type best fits [[pick(t, "a product price such as 19.99", "a student's full name", "a date of birth", "the number of seats in a room", "an exam score with two decimals", "an email address", "a course start date", "a year of study (1 to 4)")]]?
Given: t = 0..7; L = pick(t, 1, 2, 3, 0, 1, 2, 3, 0)
- [x] [[pick(L, "INTEGER", "DECIMAL(8, 2)", "VARCHAR(100)", "DATE")]]
- [ ] [[pick((L + 1) % 4, "INTEGER", "DECIMAL(8, 2)", "VARCHAR(100)", "DATE")]]
- [ ] [[pick((L + 2) % 4, "INTEGER", "DECIMAL(8, 2)", "VARCHAR(100)", "DATE")]]
- [ ] [[pick((L + 3) % 4, "INTEGER", "DECIMAL(8, 2)", "VARCHAR(100)", "DATE")]]
Why: Whole counts are INTEGER, exact decimals DECIMAL, text VARCHAR, and calendar dates DATE.

### What does this statement do: `[[pick(t, "INSERT INTO Course VALUES ('DB101', 'Databases')", "UPDATE Course SET title = 'Databases I' WHERE code = 'DB101'", "DELETE FROM Course WHERE code = 'DB101'", "ALTER TABLE Course ADD credits INTEGER", "DROP TABLE Course")]]`?
Given: t = 0..4
- [x] [[pick(t, "Adds one row", "Changes a value in an existing row", "Removes matching rows", "Adds a column to the table", "Deletes the whole table and its data")]]
- [ ] [[pick((t + 1) % 5, "Adds one row", "Changes a value in an existing row", "Removes matching rows", "Adds a column to the table", "Deletes the whole table and its data")]]
- [ ] [[pick((t + 2) % 5, "Adds one row", "Changes a value in an existing row", "Removes matching rows", "Adds a column to the table", "Deletes the whole table and its data")]]
- [ ] [[pick((t + 3) % 5, "Adds one row", "Changes a value in an existing row", "Removes matching rows", "Adds a column to the table", "Deletes the whole table and its data")]]
Why: INSERT adds rows, UPDATE changes them, DELETE removes rows, ALTER changes structure, DROP removes the table.

### A table has [[n]] rows with ids 1 to [[n]]. After `DELETE FROM T WHERE id <= [[k]];`, how many rows are left?
Given: n = 10..50; k = 2..9
Require: n != 2*k
- [x] [[n - k]]
- [ ] [[k]]
- [ ] 0
- [ ] [[n]]
Why: Rows 1 to [[k]] are deleted: $[[n]] - [[k]] = [[n - k]]$ remain.

### A column is declared `CHAR([[n]])`. How many characters does it store for the value '[[pick(t, "Kim", "Lee", "Park", "Choi", "Jung")]]'?
Given: n = 10..40; t = 0..4
- [x] [[n]]
- [ ] [[pick(t, 3, 3, 4, 4, 4)]]
- [ ] [[n + pick(t, 3, 3, 4, 4, 4)]]
- [ ] [[n - pick(t, 3, 3, 4, 4, 4)]]
Why: CHAR is fixed-length and pads with spaces to [[n]]. VARCHAR([[n]]) would store just [[pick(t, 3, 3, 4, 4, 4)]].

### What does "SQL is declarative" mean?
- [x] You say what result you want; the DBMS decides how to compute it
- [ ] SQL has no variables
- [ ] Every statement must be declared first
- [ ] SQL only creates tables
Why: The optimiser picks the execution plan.

### In which order are the clauses of a simple query conceptually evaluated?
- [ ] SELECT, FROM, WHERE, ORDER BY
- [x] FROM, WHERE, SELECT, ORDER BY
- [ ] WHERE, FROM, ORDER BY, SELECT
- [ ] ORDER BY, SELECT, FROM, WHERE
Why: Rows are found and filtered before columns are picked and sorted.

### What does `SELECT DISTINCT city FROM Student` return?
- [ ] Every row's city, with repeats
- [x] Each city once
- [ ] The number of cities
- [ ] Only cities with one student
Why: DISTINCT removes duplicate result rows.

### What does `WHERE name LIKE 'K%'` match?
- [x] Names starting with K
- [ ] Names ending with K
- [ ] Names exactly equal to 'K%'
- [ ] Names containing a percent sign
Why: % matches any sequence of characters.

### What does a CHECK constraint do?
- [ ] Checks spelling
- [x] Rejects rows whose values break a condition, such as age >= 16
- [ ] Creates an index
- [ ] Runs a backup
Why: It is enforced on every INSERT and UPDATE.

### What is the danger of `UPDATE Student SET city = 'Seoul';`?
- [ ] It is a syntax error
- [x] With no WHERE, it changes every student's city
- [ ] It deletes the table
- [ ] Nothing; it only changes one row
Why: Always check the WHERE clause before running UPDATE or DELETE.

### Which is equivalent to `age BETWEEN 18 AND 21`?
- [ ] `age > 18 AND age < 21`
- [x] `age >= 18 AND age <= 21`
- [ ] `age = 18 OR age = 21`
- [ ] `age > 18 OR age < 21`
Why: BETWEEN includes both ends.

### What does `IN ('Seoul', 'Busan')` mean in a WHERE clause?
- [x] The value equals one of the listed values
- [ ] The value contains both words
- [ ] The value is in a table called Seoul
- [ ] The value is between them alphabetically
Why: It is shorthand for several ORs.

### What does `NOT NULL` on a column ensure?
- [ ] The value is unique
- [x] Every row must have a value in that column
- [ ] The value is a number
- [ ] The column is the primary key
Why: Inserting or updating to NULL is rejected.

### What is the difference between `DELETE FROM T` and `DROP TABLE T`?
- [ ] None
- [x] DELETE removes the rows but keeps the table; DROP removes the table itself
- [ ] DROP keeps the rows
- [ ] DELETE removes the table definition
Why: DELETE is DML; DROP is DDL.
