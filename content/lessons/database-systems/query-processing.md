---
title: Query processing and optimisation
word: query plan
week: 11
topic: Query plans, join algorithms, cost estimation and EXPLAIN
tier: hard
minutes: 7
---
## Core idea

SQL says *what* to compute; the DBMS must decide *how*. The same query can be run in many ways, by scanning or using an index, joining in different orders, with different join algorithms, and their costs can differ by factors of thousands. The **query optimiser** estimates the cost of many candidate **plans** and picks the cheapest. Knowing how it thinks helps you write queries and choose indexes that run fast.

## From SQL to a plan

1. **Parse** the SQL and check names and types.
2. **Translate** it into relational algebra.
3. **Rewrite** with equivalence rules, e.g. **push selections down** so rows are filtered before joins, and project away unused columns early.
4. **Choose** physical operators (scan or index, join algorithm) and a join order by estimating costs.
5. **Execute** the plan, usually as a tree of operators passing rows upward.

## Cost model

Cost is counted in **page I/Os**. For joining $R$ ($M$ pages) with $S$ ($N$ pages):

- **Page nested-loop join**: for each page of the outer $R$, scan all of $S$: $M + M \cdot N$. Put the smaller table outside.
- **Block nested-loop join** with $B$ buffer pages: read the outer in chunks of $B - 2$ pages (one page is for the inner input and one for output): $M + \lceil M/(B-2) \rceil \cdot N$.
- **Index nested-loop join**: for each outer row, look up matches through an index on $S$; good when the outer side is small.
- **Sort-merge join**: sort both on the join key, then merge in one pass; great when inputs are already sorted.
- **Hash join** (Grace): partition both by hashing the join key, then join matching partitions: about $3(M + N)$.

## Estimating result sizes

Plan costs depend on how many rows each step produces. The optimiser keeps **statistics**: row counts, distinct values, histograms. Under a uniform assumption, `col = value` with $d$ distinct values keeps $n/d$ rows (**selectivity** $1/d$); two independent conditions joined by `AND` multiply selectivities. Bad statistics lead to bad plans, so DBMSs refresh them (`ANALYZE`).

Join order matters too: for many tables there are exponentially many orders, so optimisers use dynamic programming over subsets (System R) or heuristics.

## EXPLAIN

`EXPLAIN SELECT …` shows the chosen plan; `EXPLAIN ANALYZE` also runs it and reports real times and row counts. Typical nodes: `Seq Scan` (full scan), `Index Scan`, `Nested Loop`, `Hash Join`, `Merge Join`, `Sort`.

## Worked example

$R$: 1000 pages, $S$: 500 pages, $B = 102$ buffers. Page nested loop with $S$ outer: $500 + 500 \times 1000 = 500{,}500$ I/Os. Block nested loop with $S$ outer: $500 + \lceil 500/100 \rceil \times 1000 = 5{,}500$. Hash join: $3 \times 1500 = 4{,}500$.

## Recap

- Parse → algebra → rewrite (push selections down) → choose plan → execute.
- Nested loop $M + MN$; block $M + \lceil M/(B-2)\rceil N$; hash $\approx 3(M+N)$.
- Selectivity of `col = v` is $1/d$; `AND` multiplies.
- `EXPLAIN` shows the plan.

## Check yourself

### What does the query optimiser do?
- [ ] Checks SQL spelling only
- [x] Estimates the costs of alternative plans and picks the cheapest
- [ ] Rewrites the data on disk
Why: Plans can differ in cost by orders of magnitude.

### Why push selections down?
- [x] Filtering early means later operators, like joins, handle fewer rows
- [ ] It makes the SQL shorter
- [ ] Selections only work at the bottom
Why: Joins are the expensive part.

### What does `EXPLAIN` show?
- [ ] The table's data
- [x] The plan the DBMS will use for a query
- [ ] The list of users
Why: `EXPLAIN ANALYZE` also runs it.

## Final test

### $R$ has [[M]] pages and $S$ has [[N]] pages. What is the I/O cost of a page nested-loop join with $R$ as the outer relation?
Given: M = one of 100, 200, 500, 1000; N = one of 50, 300, 400, 800
- [x] [[M + M*N]]
- [ ] [[N + M*N]]
- [ ] [[M*N]]
- [ ] [[M + N]]
Why: Read $R$ once ([[M]]) and scan all of $S$ for each of its pages ($[[M]] \times [[N]]$): [[M + M*N]].

### $R$ ([[M]] pages) is the outer and $S$ ([[N]] pages) the inner of a block nested-loop join with [[B]] buffer pages. What is the I/O cost?
Given: M = one of 300, 500, 1000, 2000; N = one of 200, 400, 600; B = one of 12, 22, 52, 102
Require: ceil(M/(B - 2)) != ceil(M/B)
- [x] [[M + ceil(M/(B - 2))*N]]
- [ ] [[M + M*N]]
- [ ] [[M + ceil(M/B)*N]]
- [ ] [[3*(M + N)]]
Why: $R$ is read in chunks of $B - 2 = [[B - 2]]$ pages: $\lceil [[M]]/[[B - 2]] \rceil = [[ceil(M/(B - 2))]]$ scans of $S$, plus reading $R$ once.

### About how many I/Os does a Grace hash join of $R$ ([[M]] pages) and $S$ ([[N]] pages) take?
Given: M = one of 100, 400, 1000, 2500; N = one of 200, 300, 600, 900
- [x] [[3*(M + N)]]
- [ ] [[M + N]]
- [ ] [[M*N]]
- [ ] [[2*(M + N)]]
Why: Read and write both to partition them ($2(M + N)$), then read the partitions once more: $3 \times [[M + N]] = [[3*(M + N)]]$.

### $R$ has [[M]] pages and $S$ has [[N]] pages. For a page nested-loop join, which outer relation is cheaper, and what does it cost?
Given: M = 20..90; N = 20..90
Require: M != N
- [x] [[if(M < N, "R outer: " + (M + M*N), "S outer: " + (N + M*N))]]
- [ ] [[if(M < N, "S outer: " + (N + M*N), "R outer: " + (M + M*N))]]
- [ ] [[if(M < N, "R outer: " + (M + N), "S outer: " + (M + N))]]
- [ ] [[if(M < N, "S outer: " + (M*N), "R outer: " + (M*N))]]
Why: The cost is outer + outer × inner, so the smaller table ([[if(M < N, "R", "S")]]) should be outside.

### A table has [[n]] rows. [[pick(t, "Column city has " + d1 + " distinct values. About how many rows match city = 'Seoul'?", "Column city has " + d1 + " distinct values and column year has " + d2 + ". Assuming independence, about how many rows match city = 'Seoul' AND year = 2?")]]
Given: t = 0..1; d1 = one of 4, 5, 10; d2 = one of 2, 3, 4; j = 5..40; n = d1*d2*j*10
- [x] [[pick(t, n/d1, n/(d1*d2))]]
- [ ] [[pick(t, d1, n/(d1 + d2))]]
- [ ] [[pick(t, n - d1, n/d1)]]
- [ ] [[n/2]]
Why: Equality on a column with $d$ distinct values has selectivity $1/d$; independent conditions multiply: [[pick(t, n/d1, n/(d1*d2))]] rows.

### In an EXPLAIN output, what does `[[pick(t, "Seq Scan on student", "Index Scan using idx_city on student", "Hash Join", "Nested Loop", "Sort")]]` mean?
Given: t = 0..4
- [x] [[pick(t, "Every page of the table is read", "Matching rows are found through an index", "One input is put into a hash table and the other probes it", "For each row of one input, matches are looked up in the other", "Rows are ordered, e.g. for ORDER BY or a merge join")]]
- [ ] [[pick((t + 1) % 5, "Every page of the table is read", "Matching rows are found through an index", "One input is put into a hash table and the other probes it", "For each row of one input, matches are looked up in the other", "Rows are ordered, e.g. for ORDER BY or a merge join")]]
- [ ] [[pick((t + 2) % 5, "Every page of the table is read", "Matching rows are found through an index", "One input is put into a hash table and the other probes it", "For each row of one input, matches are looked up in the other", "Rows are ordered, e.g. for ORDER BY or a merge join")]]
- [ ] [[pick((t + 3) % 5, "Every page of the table is read", "Matching rows are found through an index", "One input is put into a hash table and the other probes it", "For each row of one input, matches are looked up in the other", "Rows are ordered, e.g. for ORDER BY or a merge join")]]
Why: These are the standard plan nodes in PostgreSQL's EXPLAIN.

### What unit do optimisers mostly use to compare plans?
- [ ] Lines of SQL
- [x] Estimated page I/Os (plus CPU)
- [ ] Number of tables
- [ ] Number of users
Why: Disk access dominates the cost.

### When is a sort-merge join especially attractive?
- [ ] When both inputs are tiny
- [x] When both inputs are already sorted on the join key
- [ ] When there is no join condition
- [ ] Only for inequality joins
Why: The merge step is then a single pass over each.

### When is an index nested-loop join a good choice?
- [x] When the outer input is small and the inner has an index on the join column
- [ ] When neither table has an index
- [ ] When both tables are huge and unsorted
- [ ] Never
Why: Each outer row then costs only an index lookup.

### Why does the optimiser need statistics?
- [ ] To back up the data
- [x] To estimate how many rows each step produces
- [ ] To check user permissions
- [ ] To sort the tables
Why: Cardinality estimates drive cost estimates.

### What can cause the optimiser to choose a slow plan?
- [ ] Too many indexes always
- [x] Out-of-date statistics that misestimate row counts
- [ ] Using lowercase SQL
- [ ] Short table names
Why: Run ANALYZE to refresh them.

### Why does join order matter?
- [ ] It doesn't
- [x] Different orders produce very different intermediate result sizes
- [ ] SQL requires a fixed order
- [ ] Only the first table is read
Why: Joining the most selective pairs first keeps intermediates small.

### Why are $B - 2$ pages used for the outer chunk in block nested-loop join?
- [ ] Two pages are reserved for the root
- [x] One buffer page holds the inner input and one the output
- [ ] Two pages are always broken
- [ ] It is a rounding rule
Why: The rest hold as much of the outer as possible.

### What does `EXPLAIN ANALYZE` add to `EXPLAIN`?
- [ ] Nothing
- [x] It actually runs the query and reports real times and row counts
- [ ] It deletes the plan
- [ ] It creates an index
Why: Comparing estimated and real row counts reveals bad statistics.
