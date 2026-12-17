---
title: Introduction to databases
word: SQL
week: 11
topic: Introduction to databases
tier: full
minutes: 9
---
## Core idea

When data grows beyond one person's spreadsheet (many users, years of records, links between parts, orders and suppliers), a **database** stores it safely and answers questions fast. A **relational database** keeps data in **tables** linked by keys and is queried with **SQL**. SQLite, built into Python, is enough to learn and for many small tools.

## Tables and keys

An inventory example:

- `parts(part_id, name, unit_cost)`
- `stock(part_id, location, qty)`
- `suppliers(supplier_id, name, country)`

Each table has a **primary key** that uniquely identifies a row (`part_id`). A **foreign key** in another table points to it (`stock.part_id` → `parts.part_id`). Storing each fact once (the name of a part lives only in `parts`) avoids inconsistent copies.

## SQL queries

```sql
SELECT name, unit_cost FROM parts WHERE unit_cost > 5 ORDER BY unit_cost DESC;
SELECT location, SUM(qty) AS total FROM stock GROUP BY location;
SELECT p.name, s.qty FROM stock s JOIN parts p ON p.part_id = s.part_id WHERE s.qty < 100;
SELECT COUNT(*) FROM parts;
```

- `WHERE` filters rows before grouping; `HAVING` filters groups after (`HAVING SUM(qty) > 500`).
- Aggregates: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`.
- `JOIN ... ON` combines tables by matching keys; `LEFT JOIN` keeps rows with no match (NULLs on the other side).
- Changing data: `INSERT INTO`, `UPDATE ... SET ... WHERE`, `DELETE FROM ... WHERE`. An `UPDATE` or `DELETE` without `WHERE` hits every row.

## Using SQL from Python

```python
import sqlite3
con = sqlite3.connect("inventory.db")
rows = con.execute("SELECT name, qty FROM stock JOIN parts USING(part_id) WHERE qty < ?", (min_qty,)).fetchall()
con.execute("UPDATE stock SET qty = qty - ? WHERE part_id = ?", (used, pid))
con.commit()
```

Always pass values with `?` placeholders, never by pasting strings into SQL: that prevents **SQL injection** and quoting bugs. `pd.read_sql(query, con)` loads results into pandas.

## Spreadsheets vs databases

Spreadsheets: quick, visual, flexible, one user. Databases: many users at once, enforced types and keys, large volumes, reliable transactions (all-or-nothing changes).

## Example

Stock: bolt (A: 120, B: 300), nut (A: 80). `SELECT part_id, SUM(qty) FROM stock GROUP BY part_id HAVING SUM(qty) > 100` returns bolt 420 only.

## Recap

- Tables, primary keys, foreign keys; store each fact once.
- SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY.
- COUNT, SUM, AVG, MIN, MAX; JOIN and LEFT JOIN.
- INSERT, UPDATE, DELETE (always with WHERE).
- sqlite3 with `?` placeholders; commit; pandas read_sql.

## Check yourself

### What is the difference between WHERE and HAVING?
- [x] WHERE filters rows before grouping; HAVING filters groups after
- [ ] They are the same
- [ ] HAVING only works without GROUP BY
Why: HAVING can use aggregates.

### Why use `?` placeholders in SQL from Python?
- [x] To prevent SQL injection and quoting bugs
- [ ] To make queries shorter
- [ ] SQLite requires them for every query
Why: Values are passed safely.

## Final test

### Table `stock` has rows with qty [[a]], [[b]], [[c]], [[d]] (locations A, A, B, B). What does `SELECT SUM(qty) FROM stock WHERE location = '[[pick(t, "A", "B")]]'` return?
Given: a = 10..300; b = 10..300; c = 10..300; d = 10..300; t = 0..1
- [x] [[pick(t, a + b, c + d)]]
- [ ] [[a + b + c + d]]
- [ ] [[pick(t, c + d, a + b)]]
- [ ] [[pick(t, a, c)]]
Why: Only location [[pick(t, "A", "B")]] rows are summed.

### Unit costs are [[a]], [[b]], [[c]], [[d]], [[e]]. How many rows does `SELECT * FROM parts WHERE unit_cost > [[k]]` return?
Given: a = 1..20; b = 1..20; c = 1..20; d = 1..20; e = 1..20; k = 5..15
- [x] [[if(a > k, 1, 0) + if(b > k, 1, 0) + if(c > k, 1, 0) + if(d > k, 1, 0) + if(e > k, 1, 0)]]
- [ ] [[if(a >= k, 1, 0) + if(b >= k, 1, 0) + if(c >= k, 1, 0) + if(d >= k, 1, 0) + if(e >= k, 1, 0) + 1]]
- [ ] [[5 - (if(a > k, 1, 0) + if(b > k, 1, 0) + if(c > k, 1, 0) + if(d > k, 1, 0) + if(e > k, 1, 0))]]
- [ ] 5
Why: Count the costs strictly above [[k]].

### Location A holds [[a]] and [[b]] units; location B holds [[c]] units. How many rows does `SELECT location, SUM(qty) FROM stock GROUP BY location HAVING SUM(qty) > [[h]]` return?
Given: a = 50..300; b = 50..300; c = 50..500; h = 100..500
- [x] [[if(a + b > h, 1, 0) + if(c > h, 1, 0)]]
- [ ] [[if(a > h, 1, 0) + if(b > h, 1, 0) + if(c > h, 1, 0)]]
- [ ] 3
Why: A totals [[a + b]], B totals [[c]]; keep groups above [[h]].

### `parts` has [[p]] rows; [[s]] of them appear in `stock` (one row each). How many rows does `parts [[pick(t, "JOIN", "LEFT JOIN")]] stock ON ...` return?
Given: p = 10..60; s = 1..9; t = 0..1
- [x] [[pick(t, s, p)]]
- [ ] [[pick(t, p, s)]]
- [ ] [[p + s]]
- [ ] [[p*s]]
Why: [[pick(t, "An inner JOIN keeps only matching rows", "A LEFT JOIN keeps every part, with NULLs where there's no stock")]].

### A part's qty is [[q]]. The script runs `UPDATE stock SET qty = qty - ? WHERE part_id = ?` with [[u]] used, [[n]] times. What is qty afterwards?
Given: q = 200..900; u = 5..40; n = 1..5
- [x] [[q - u*n]]
- [ ] [[q - u]]
- [ ] [[u*n]]
- [ ] [[q + u*n]]
Why: Each run subtracts [[u]].

### What is a primary key?
- [x] A column that uniquely identifies each row
- [ ] The first column in any table
- [ ] A password for the database
- [ ] A sorted index only
Why: e.g. part_id.

### What is a foreign key?
- [x] A column that refers to the primary key of another table
- [ ] A key from another database system
- [ ] A duplicate primary key
- [ ] An encrypted column
Why: Links tables.

### What happens with `DELETE FROM stock` without WHERE?
- [x] Every row in the table is deleted
- [ ] Nothing happens
- [ ] Only the first row is deleted
- [ ] It's always an error
Why: Always add a WHERE.

### What does `GROUP BY location` do?
- [x] Collects rows with the same location so aggregates are computed per location
- [ ] Sorts by location
- [ ] Deletes duplicate locations
- [ ] Joins two tables
Why: Used with SUM, COUNT, AVG.

### What does `con.commit()` do?
- [x] Saves the changes permanently to the database
- [ ] Runs a query
- [ ] Closes the connection
- [ ] Undoes changes
Why: Without it changes may be lost.

### Why store a part's name only in the parts table?
- [x] To avoid inconsistent copies when it changes
- [ ] SQL can't store text twice
- [ ] It makes queries slower
- [ ] Names are primary keys
Why: Each fact once.

### What is SQL injection?
- [x] Malicious SQL slipped into a query through pasted-in user input
- [ ] Adding rows to a table
- [ ] A way to speed up queries
- [ ] A backup method
Why: Prevented by placeholders.

### When is a database better than a spreadsheet?
- [x] With many users, large data and linked tables that must stay consistent
- [ ] For a quick one-off calculation
- [ ] For a small personal list
- [ ] Never
Why: Enforced keys and transactions.

### What does `ORDER BY unit_cost DESC` do?
- [x] Sorts results from highest to lowest cost
- [ ] Filters costs
- [ ] Groups by cost
- [ ] Sorts lowest to highest
Why: DESC = descending.

### What does `COUNT(*)` return?
- [x] The number of rows
- [ ] The sum of a column
- [ ] The number of columns
- [ ] The largest value
Why: An aggregate.
