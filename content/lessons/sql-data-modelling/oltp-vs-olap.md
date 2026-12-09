---
title: OLTP vs OLAP
word: OLAP
week: 9
topic: Transactional vs analytical workloads, row and column stores, compression, MPP and why warehouses are separate
tier: full
minutes: 6
---
## Core idea

The database behind a shop's checkout and the one behind its quarterly sales report face opposite workloads. **OLTP** (online transaction processing) handles many small, fast reads and writes of individual records. **OLAP** (online analytical processing) runs few, large queries that scan and aggregate millions of rows. Running heavy reports on the live OLTP database slows checkouts, so analytics usually moves to a separate **data warehouse** designed for OLAP.

## Comparing the workloads

| | OLTP | OLAP |
|---|---|---|
| Typical query | insert an order, look up one customer | total sales by region and month |
| Rows touched | a few | millions |
| Writes | constant, small | bulk loads (hourly, nightly) |
| Schema | normalised (3NF) | denormalised (star schema, week 10) |
| Data | current state | history over years |
| Users | thousands of app users | analysts, dashboards |

## Row stores and column stores

A **row store** keeps each row's values together on a page: ideal for "fetch or update this order". A **column store** keeps each column's values together. An analytical query like `SELECT region, SUM(amount)` reads 2 columns out of perhaps 50, so a column store reads a small fraction of the data.

Columns also **compress** well, because a column holds similar values. **Run-length encoding** stores a sorted column such as `KR, KR, KR, JP, JP` as `(KR, 3), (JP, 2)`; **dictionary encoding** replaces long strings with small integer codes. Less data read means faster queries.

## Scaling out

Warehouses such as Snowflake, BigQuery and Redshift use **massively parallel processing (MPP)**: the data is split across many nodes, each scans its share, and partial results are combined. Doubling the nodes roughly halves the scan time.

## Data freshness

Warehouses are loaded in batches by ETL pipelines (week 12), so they lag the OLTP system: a nightly load means reports show yesterday's data. Streaming pipelines shorten the lag when needed.

## Worked example

10 million rows, 40 columns of 8 bytes. A row store reads all $10^7 \times 40 \times 8 = 3200$ MB to sum one column; a column store reads $10^7 \times 8 = 80$ MB, 40 times less, before any compression.

## Recap

- OLTP: many small transactions on current, normalised data.
- OLAP: big scans and aggregates over history, in a separate warehouse.
- Column stores read only needed columns and compress well (RLE, dictionaries).
- MPP spreads scans over nodes; batch loading means some lag.

## Check yourself

### Which is a typical OLTP operation?
- [x] Inserting a new order
- [ ] Total revenue per year for 10 years
- [ ] Training a forecast on all history
Why: OLTP handles small, frequent transactions.

### Why are column stores fast for analytics?
- [ ] They store fewer rows
- [x] Queries read only the columns they need, and columns compress well
- [ ] They have no indexes
Why: Most analytical queries touch few columns.

### Why run analytics in a separate warehouse?
- [ ] OLTP databases can't run SELECT
- [x] Heavy scans would slow the live transactional system, and the workloads need different designs
- [ ] Warehouses are always cheaper
Why: Each system is tuned for its own workload.

## Final test

### A table has [[n]] million rows and [[c]] columns, each 8 bytes. A query sums [[k]] column(s). Ignoring compression, how many MB does a [[pick(t, "column store", "row store")]] read?
Given: t = 0..1; n = 1..50; c = 10..60; k = 1..4
- [x] [[pick(t, n*k*8, n*c*8)]]
- [ ] [[pick(t, n*c*8, n*k*8)]]
- [ ] [[pick(t, n*k, n*c)]]
- [ ] [[n*(c - k)*8]]
Why: [[pick(t, "Only the " + k + " needed column(s): " + n + " M × " + k + " × 8 bytes.", "Whole rows: " + n + " M × " + c + " × 8 bytes.")]]

### Is this workload OLTP or OLAP: [[pick(t, "a bank app debits one account and credits another", "a dashboard shows revenue by product line for the last five years", "a ticket site reserves seat 14C for a customer", "an analyst compares average basket size across 200 stores by month", "a user updates their delivery address", "a report scans all orders since 2015 to find seasonal trends")]]?
Given: t = 0..5; L = t % 2
- [x] [[pick(L, "OLTP", "OLAP")]]
- [ ] [[pick(L, "OLAP", "OLTP")]]
- [ ] Neither; it is schema design
Why: [[pick(L, "A small transaction on a few current records.", "A large scan and aggregation over history.")]]

### A column of [[n]] rows contains [[d]] distinct values, each appearing equally often. How many (value, run length) pairs does run-length encoding store if the column is [[pick(t, "sorted", "arranged so that no two neighbouring values are equal")]]?
Given: t = 0..1; d = 3..20; n = 100..5000
Require: n % d == 0 and n != d*d
- [x] [[pick(t, d, n)]]
- [ ] [[pick(t, n, d)]]
- [ ] [[n/d]]
- [ ] 1
Why: [[pick(t, "Sorting groups each value into one run.", "Every value starts a new run of length 1, so RLE saves nothing.")]]

### A warehouse is loaded once a day at [[h]]:00 with all sales up to that moment. A sale happens at [[x]]:00. How many hours until it appears in reports?
Given: h = 0..23; x = 0..23; w = (h - x + 24) % 24
Require: w != 0 and w != 12
- [x] [[w]]
- [ ] [[24 - w]]
- [ ] 24
- [ ] [[w + 1]]
Why: The next load after [[x]]:00 is at [[h]]:00, [[w]] hour(s) later.

### An MPP warehouse scans a [[g]] GB table. Each node scans [[s]] GB/s and the data is spread evenly over [[p]] nodes. About how many seconds does the scan take?
Given: g = 100..5000; s = one of 0.5, 1, 2, 4; p = 4..64
- [x] [[round(g/(s*p), 2)]]
- [ ] [[round(g/s, 2)]]
- [ ] [[round(g*p/s, 2)]]
- [ ] [[round(g/(s + p), 2)]]
Why: Each node scans $[[g]]/[[p]]$ GB at [[s]] GB/s, in parallel.

### Which schema style suits OLTP?
- [x] Normalised (3NF), so each fact is updated in one place
- [ ] Star schema
- [ ] One huge table
- [ ] No schema
Why: Frequent writes need to avoid update anomalies.

### What does dictionary encoding do?
- [ ] Sorts the column
- [x] Replaces repeated values, like long strings, with small integer codes
- [ ] Translates text
- [ ] Deletes duplicates
Why: Codes take far less space.

### Why does a row store suit OLTP?
- [ ] It compresses better
- [x] A whole record is stored together, so reading or updating one order touches one page
- [ ] It has no indexes
- [ ] It is read-only
Why: A column store would touch one page per column.

### What does MPP stand for?
- [ ] Multi-Page Processing
- [x] Massively Parallel Processing
- [ ] Main Partition Protocol
- [ ] Memory Pool Paging
Why: Many nodes each scan part of the data.

### Why do warehouses keep years of history while OLTP keeps the current state?
- [ ] OLTP can't store dates
- [x] Analysis needs trends over time; transactions only need what is true now
- [ ] History is required by SQL
- [ ] Warehouses can't delete data
Why: E.g. sales by month over five years.

### What is a cost of loading the warehouse in nightly batches?
- [ ] Data is lost
- [x] Reports lag behind the live system by up to a day
- [ ] Queries become slower
- [ ] Columns can't be compressed
Why: Streaming shortens the lag at extra cost.

### Why is a column store bad at inserting single rows one at a time?
- [ ] It can't insert
- [x] Each insert must touch every column's separate storage, and compressed blocks are costly to modify
- [ ] It has no primary keys
- [ ] It is always read-only
Why: Column stores prefer bulk loads.

### Which statement about OLAP queries is true?
- [ ] They update one row at a time
- [x] They scan and aggregate many rows, usually reading a few columns
- [ ] They need millisecond latency for thousands of users
- [ ] They never use GROUP BY
Why: Think "revenue by region by month".

### Name a cloud data warehouse.
- [ ] SQLite
- [x] Snowflake, BigQuery or Redshift
- [ ] Redis
- [ ] Excel
Why: Week 11 covers them.

### Why does sorting a column before storing it help compression?
- [ ] It removes NULLs
- [x] Equal values end up next to each other, forming long runs that RLE stores compactly
- [ ] Sorted data needs no pages
- [ ] It doesn't help
Why: Unsorted data breaks runs into many short ones.
