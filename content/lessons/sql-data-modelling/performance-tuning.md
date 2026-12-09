---
title: Performance tuning
word: execution plan
week: 7
topic: Pages and scans, B-tree and composite indexes, execution plans, join algorithms, partitioning
tier: hard
minutes: 8
---
## Core idea

The same SQL can take 5 ms or 5 minutes depending on how the database runs it. SQL says *what* to return; the **query optimiser** decides *how*, choosing among scans, indexes and join algorithms by estimating cost. Tuning means understanding those choices, reading the **execution plan**, and giving the optimiser better options: indexes, statistics and partitions.

## Pages and scans

Tables are stored in fixed-size **pages** (8 KiB in PostgreSQL). Reading data costs page reads, so the cost model counts pages.

- A **sequential scan** reads every page of the table, in order. Cheap per page, but all of them.
- An **index scan** finds matching rows through an index and fetches each one, often a **random** page read, which costs more than a sequential one.

So an index wins for **selective** queries (few matching rows) and loses when a query returns a large fraction of the table: then a full scan is cheaper.

## B-tree indexes

A **B-tree** keeps keys sorted in a balanced tree with a high **fan-out** (hundreds of keys per node), so even a billion rows need only 4–5 levels: a lookup reads about $\lceil \log_{f} n \rceil$ index pages. B-trees support `=`, ranges (`<`, `BETWEEN`), `ORDER BY` and prefix `LIKE 'abc%'`.

A **composite index** on `(dept, salary)` is sorted by dept, then salary within each dept. It helps queries filtering on the **leftmost** column(s): `WHERE dept = 'X'`, or `dept = 'X' AND salary > 5000`, but not `WHERE salary > 5000` alone. A **covering index** contains every column the query needs, so the table isn't touched at all.

Indexes are not free: every INSERT, UPDATE and DELETE must update them, and they take space. An index is also unusable when the column is wrapped in a function (`WHERE UPPER(name) = …`) or a `LIKE` pattern starts with `%`.

## Reading execution plans

`EXPLAIN` shows the chosen plan with estimated costs and row counts; `EXPLAIN ANALYZE` runs it and adds the actual times and rows. Big gaps between estimated and actual rows mean stale **statistics**: run `ANALYZE`.

## Join algorithms

- **Nested loop**: for each outer row, scan the inner side ($a \times b$ comparisons), fast only when the inner side has an index or is tiny.
- **Hash join**: build a hash table on the smaller input, then probe it with the other; about $a + b$ work, good for large equality joins.
- **Merge join**: both inputs sorted on the key, merged in one pass.

## Partitioning

**Partitioning** splits a large table into pieces, e.g. one per month. A query filtering on the partition key reads only the matching partitions (**partition pruning**), and old data can be dropped a partition at a time.

## Worked example

1,000,000 rows of 200 bytes: $\lfloor 8192/200 \rfloor = 40$ rows per page, so 25,000 pages. A query matching 100 rows costs about 100 random reads through an index, far less than scanning 25,000 pages; one matching 300,000 rows is cheaper as a full scan.

## Recap

- Cost ≈ page reads; sequential scans vs index scans; selectivity decides.
- B-trees: few levels, ranges and sorting; composite indexes use the leftmost prefix; covering indexes.
- Functions on columns and leading `%` defeat indexes; indexes slow writes.
- EXPLAIN / EXPLAIN ANALYZE; nested loop, hash and merge joins; partition pruning.

## Check yourself

### When is a full table scan cheaper than an index?
- [ ] Never
- [x] When the query returns a large fraction of the rows
- [ ] When the table has an index
Why: Many random reads cost more than one sequential pass.

### Can an index on (dept, salary) serve `WHERE salary > 5000` alone?
- [ ] Yes, efficiently
- [x] Not efficiently: salary isn't the leftmost column
- [ ] Only with ORDER BY
Why: The index is sorted by dept first.

### What does EXPLAIN ANALYZE add to EXPLAIN?
- [x] It runs the query and reports actual rows and times
- [ ] It creates indexes
- [ ] It rewrites the SQL
Why: Comparing estimates with actuals finds bad statistics.

## Final test

### A table has [[n]] rows, each [[r]] bytes, stored in 8192-byte pages (ignore page headers). How many pages does a sequential scan read?
Given: r = one of 64, 100, 128, 200, 250, 400, 500; n = 10000..2000000 step 37; rpp = floor(8192/r)
Require: n % rpp != 0
- [x] [[ceil(n/rpp)]]
- [ ] [[floor(n/rpp)]]
- [ ] [[ceil(n*r/1000)]]
- [ ] [[n]]
Why: $\lfloor 8192/[[r]] \rfloor = [[rpp]]$ rows fit per page, so $\lceil [[n]]/[[rpp]] \rceil = [[ceil(n/rpp)]]$ pages.

### A B-tree index has a fan-out of [[f]] keys per node and indexes [[n]] rows. How many levels does it need?
Given: f = one of 50, 100, 200, 400; n = 10000..90000000 step 9973; h = ln(n)/ln(f)
Require: abs(h - round(h)) > 0.02
- [x] [[ceil(h)]]
- [ ] [[ceil(h) + 2]]
- [ ] [[ceil(ln(n)/ln(2))]]
- [ ] [[max(1, ceil(h) - 1)]]
Why: $\lceil \log_{[[f]]} [[n]] \rceil = \lceil [[round(h, 2)]] \rceil = [[ceil(h)]]$.

### A table occupies [[p]] pages. A query matches [[k]] rows, and fetching each through an index costs one random read, worth 4 sequential page reads. Ignoring the index pages, which plan is cheaper?
Given: p = 1000..50000; k = 20..30000
Require: abs(4*k - p) > p/10
- [x] [[if(4*k < p, "Index scan (cost " + 4*k + ")", "Sequential scan (cost " + p + ")")]]
- [ ] [[if(4*k < p, "Sequential scan (cost " + p + ")", "Index scan (cost " + 4*k + ")")]]
- [ ] They cost the same
- [ ] [[if(4*k < p, "Sequential scan (cost " + k + ")", "Index scan (cost " + k + ")")]]
Why: Index cost $4 \times [[k]] = [[4*k]]$ versus sequential cost [[p]] pages.

### A composite B-tree index exists on `employee(dept, salary)`. Can the query `[[pick(t, "SELECT * FROM employee WHERE dept = 'R&D'", "SELECT * FROM employee WHERE salary > 5000", "SELECT * FROM employee WHERE dept = 'R&D' AND salary > 5000", "SELECT * FROM employee WHERE dept = 'R&D' ORDER BY salary", "SELECT * FROM employee WHERE UPPER(dept) = 'R&D'", "SELECT * FROM employee WHERE dept LIKE '%D'")]]` use it to seek directly to the matching rows?
Given: t = 0..5; c = pick(t, 0, 1, 0, 0, 1, 1)
- [x] [[pick(c, "Yes", "No")]]
- [ ] [[pick(c, "No", "Yes")]]
- [ ] Only after the table is sorted
Why: [[pick(t, "dept is the leftmost column.", "salary is not the leftmost column, so the index order doesn't help.", "It seeks on dept, then scans the salary range inside it.", "It seeks on dept, and rows come out already sorted by salary.", "A function on the column hides it from the index.", "A leading wildcard means no prefix to seek on.")]]

### An orders table holds [[y]] years of data, partitioned by month. How many partitions does `[[pick(t, "SELECT SUM(amount) FROM orders WHERE order_date >= the first day of a month and before the same day " + m + " months later", "SELECT * FROM orders WHERE customer_id = 42", "SELECT COUNT(*) FROM orders WHERE order_date in one single calendar month")]]` need to read?
Given: t = 0..2; y = 2..6; m = 2..11
- [x] [[pick(t, m, 12*y, 1)]]
- [ ] [[pick(t, 12*y, 1, 12*y)]]
- [ ] [[pick(t, m + 1, m, m)]]
- [ ] [[pick(t, 1, 12, 12)]]
Why: [[pick(t, "Pruning keeps only the " + m + " monthly partitions in range.", "The filter isn't on the partition key, so all " + (12*y) + " partitions are scanned.", "Only that month's partition.")]]

### Two tables with [[a]] and [[b]] rows are joined on an equality condition, without indexes. Roughly how many [[pick(t, "row comparisons does a nested loop join make", "rows does a hash join read and process")]]?
Given: t = 0..1; a = 10..3000; b = 10..3000
- [x] [[pick(t, a*b, a + b)]]
- [ ] [[pick(t, a + b, a*b)]]
- [ ] [[max(a, b)]]
- [ ] [[pick(t, a*b*2, 2*a*b)]]
Why: [[pick(t, "Each of the " + a + " outer rows is compared with all " + b + " inner rows.", "It reads one input once to build the hash table and the other once to probe it.")]]

### Why can too many indexes hurt?
- [ ] They make SELECTs slower
- [x] Every INSERT, UPDATE and DELETE must also update every index, and they use space
- [ ] Databases allow only one index
- [ ] They delete data
Why: Index what your queries actually need.

### What is a covering index?
- [x] An index containing every column a query needs, so the table itself isn't read
- [ ] An index on every column
- [ ] A clustered table
- [ ] An index that covers deleted rows
Why: "Index-only scans" are very fast.

### Why does `WHERE UPPER(email) = 'A@B.COM'` ignore a plain index on email?
- [ ] UPPER is not allowed
- [x] The index stores email, not UPPER(email); use an expression index or compare the raw column
- [ ] Emails can't be indexed
- [ ] It always uses the index
Why: `CREATE INDEX ON users (UPPER(email))` fixes it.

### The planner estimated 10 rows but EXPLAIN ANALYZE shows 500,000. What is the likely cause?
- [ ] A syntax error
- [x] Stale or missing statistics; run ANALYZE
- [ ] Too much memory
- [ ] The index is too small
Why: Bad estimates lead to bad plan choices.

### When is a nested loop join a good choice?
- [ ] When both inputs are huge and unindexed
- [x] When the outer input is small and the inner side has an index on the join key
- [ ] Never
- [ ] Only for CROSS JOINs
Why: Each outer row then costs one index lookup.

### What does partition pruning do?
- [ ] Deletes old partitions
- [x] Skips partitions that can't contain matching rows
- [ ] Merges partitions
- [ ] Rebuilds indexes
Why: The filter must be on the partition key.

### Which operations can a B-tree index support?
- [ ] Only equality
- [x] Equality, ranges, ORDER BY and prefix LIKE 'abc%'
- [ ] Only LIKE '%abc'
- [ ] Only full-text search
Why: Keys are kept sorted.

### Why does a B-tree stay shallow even for billions of rows?
- [ ] It stores few keys
- [x] Each node holds hundreds of keys, so the levels grow logarithmically with a large base
- [ ] It is a binary tree
- [ ] It compresses data
Why: With fan-out 300, four levels address 8 billion keys.
