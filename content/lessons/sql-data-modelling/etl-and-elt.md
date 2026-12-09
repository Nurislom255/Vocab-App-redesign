---
title: ETL and ELT pipelines
word: ETL
week: 12
topic: Extract, transform, load; ELT in the warehouse; full vs incremental loads, CDC, MERGE upserts, idempotency and orchestration
tier: full
minutes: 6
---
## Core idea

A warehouse is only as good as the data flowing into it. **Pipelines** move data from sources into the warehouse on a schedule: they **extract** it, **transform** it (clean, join, conform to the star schema) and **load** it. Pipelines must be reliable, because a broken one silently produces wrong dashboards, and efficient, because data volumes grow every day.

## ETL vs ELT

- **ETL**: transform on a separate server *before* loading. Common when warehouses were expensive.
- **ELT**: load raw data first, then transform *inside* the warehouse with SQL. Cloud warehouses scale cheaply, raw data stays available for reprocessing, and tools like **dbt** manage the SQL transformations as versioned, tested models.

## Full vs incremental loads

A **full load** copies the whole source table every run: simple, but slow and wasteful for large tables. An **incremental load** copies only what changed, using a **watermark** such as `updated_at > last_run_time`. Watermarks miss hard deletes, which **change data capture (CDC)** handles: it reads the database's transaction log and emits an event for every insert, update and delete.

## Upserts with MERGE

Loading changed rows means inserting new keys and updating existing ones:

```sql
MERGE INTO dim_customer t USING staging s ON t.customer_id = s.customer_id
WHEN MATCHED THEN UPDATE SET city = s.city
WHEN NOT MATCHED THEN INSERT (customer_id, city) VALUES (s.customer_id, s.city);
```

## Idempotency

Jobs fail and get retried. A job is **idempotent** if running it twice gives the same result as running it once. A plain `INSERT` of a day's data is not: a retry duplicates the rows. `MERGE`, or deleting the day's partition and reinserting it, is idempotent.

## Orchestration

An **orchestrator** (Airflow, Dagster, dbt Cloud) runs tasks as a **DAG**: staging loads first, then dimensions, then facts that reference them. It schedules runs, retries failures, sends alerts and allows **backfills** of past dates.

## Worked example

A 50-million-row orders table gains 20,000 new rows and 5,000 updates a day. A full load reads 50 million rows nightly; a watermark load reads 25,000, which is 2,000 times less.

## Recap

- ETL transforms before loading; ELT loads raw data and transforms in the warehouse (dbt).
- Full loads vs incremental watermark loads; CDC also catches deletes.
- MERGE upserts; idempotent jobs survive retries.
- Orchestrators run task DAGs with retries, alerts and backfills.

## Check yourself

### What does the T in ETL do?
- [ ] Transfers files
- [x] Transforms data: cleaning, joining and reshaping it
- [ ] Tests the database
Why: Extract, Transform, Load.

### What does an incremental load copy?
- [ ] Everything, every time
- [x] Only rows that changed since the last run
- [ ] Only deleted rows
Why: A watermark like updated_at finds them.

### What makes a job idempotent?
- [x] Running it again gives the same result as running it once
- [ ] It runs only once
- [ ] It never fails
Why: Retries then can't duplicate data.

## Final test

### A source table has [[n]] rows. Since the last run, [[a]] rows were inserted and [[u]] updated. How many rows does a [[pick(t, "full load", "watermark-based incremental load")]] read?
Given: t = 0..1; n = 100000..9000000 step 1000; a = 500..50000 step 500; u = 100..20000 step 100
- [x] [[pick(t, n + a, a + u)]]
- [ ] [[pick(t, a + u, n + a)]]
- [ ] [[pick(t, n, a)]]
- [ ] [[pick(t, n + a + u, u)]]
Why: [[pick(t, "Every current row: " + n + " + " + a + ".", "Only changed rows: " + a + " inserted + " + u + " updated.")]]

### A dimension table has [[tt]] rows. A staging table of [[s]] rows is merged into it with MERGE on the key: [[m]] staging keys already exist. How many rows [[pick(t, "does the dimension have afterwards", "are updated")]]?
Given: t = 0..1; tt = 1000..90000 step 10; s = 100..5000 step 10; m = 10..90
- [x] [[pick(t, tt + s - m, m)]]
- [ ] [[pick(t, tt + s, s - m)]]
- [ ] [[pick(t, tt + m, s)]]
- [ ] [[pick(t, tt, 0)]]
Why: [[pick(t, "The " + (s - m) + " new keys are inserted; matched rows are updated in place.", "Matched keys are updated: " + m + ".")]]

### A daily job loads [[n]] rows with [[pick(t, "a plain INSERT", "MERGE on the key", "DELETE of that day’s partition followed by INSERT", "a plain INSERT")]]. After a failure it is run [[k]] times in total, each run completing the load. How many rows for that day are in the target?
Given: t = 0..3; n = 1000..50000 step 100; k = 2..4
- [x] [[pick(t, n*k, n, n, n*k)]]
- [ ] [[pick(t, n, n*k, n*k, n)]]
- [ ] [[pick(t, n*(k - 1), 0, 0, n*(k + 1))]]
- [ ] [[pick(t, n + k, n + k, n - k, n - k)]]
Why: [[pick(t, "A plain INSERT is not idempotent: each run appends again.", "MERGE updates the existing keys instead of duplicating them.", "Each run clears the day first, so it ends with one copy.", "A plain INSERT is not idempotent: each run appends again.")]]

### CDC captures [[i]] inserts, [[u]] updates and [[d]] deletes on a table in an hour. How many [[pick(t, "change events are emitted", "rows does the table gain or lose overall (net change)")]]?
Given: t = 0..1; i = 50..900; u = 50..900; d = 10..400
Require: i != d
- [x] [[pick(t, i + u + d, i - d)]]
- [ ] [[pick(t, i + d, i + u - d)]]
- [ ] [[pick(t, i + u, i + d)]]
- [ ] [[pick(t, i, u - d)]]
Why: [[pick(t, "One event per change of any kind.", "Updates don't change the row count: " + i + " − " + d + ".")]]

### A pipeline transforms [[r]] thousand rows per second and must load [[mm]] million rows. How many minutes does it take?
Given: r = one of 5, 10, 20, 25, 50; mm = 3..300 step 3
- [x] [[round(mm*1000/(r*60), 1)]]
- [ ] [[round(mm*1000/r, 1)]]
- [ ] [[round(mm*1000/(r*3600), 2)]]
- [ ] [[round(mm*60/r, 1)]]
Why: $[[mm]] \times 10^6 / ([[r]] \times 10^3) = [[mm*1000/r]]$ seconds, divided by 60.

### Why has ELT become popular with cloud warehouses?
- [ ] ELT avoids SQL
- [x] Warehouses scale cheaply, so transforming inside them is simple, and raw data stays available for reprocessing
- [ ] ETL is forbidden
- [ ] ELT doesn't load data
Why: Tools like dbt manage those SQL transformations.

### What can a watermark-based incremental load miss?
- [ ] Inserts
- [x] Hard deletes in the source
- [ ] Updates
- [ ] New tables
Why: A deleted row has no updated_at to compare.

### What does CDC read?
- [ ] Screenshots
- [x] The database's transaction log, emitting an event per insert, update and delete
- [ ] Only the newest rows
- [ ] CSV exports
Why: It captures every change with little load on the source.

### Why must dimension tables load before fact tables?
- [x] Facts reference dimension keys, which must already exist
- [ ] Facts are smaller
- [ ] Alphabetical order
- [ ] It doesn't matter
Why: The orchestrator's DAG encodes this order.

### What is a backfill?
- [ ] Deleting old data
- [x] Re-running a pipeline for past dates, e.g. after fixing a bug
- [ ] Filling NULLs with zeros
- [ ] Loading data in reverse
Why: Idempotent jobs make backfills safe.

### What does dbt do?
- [ ] Stores data
- [x] Manages SQL transformations in the warehouse as versioned, tested, documented models
- [ ] Extracts data from APIs
- [ ] Draws dashboards
Why: It is the T in ELT.

### What is a DAG in orchestration?
- [ ] A database
- [x] A directed acyclic graph of tasks and their dependencies
- [ ] A type of index
- [ ] A dashboard
Why: Each task runs after the tasks it depends on.

### Why is a plain INSERT job risky when retried?
- [ ] It's slow
- [x] It appends the same rows again, creating duplicates
- [ ] It deletes data
- [ ] It can't be retried
Why: Use MERGE or delete-and-reinsert.

### What does MERGE do?
- [ ] Joins two databases
- [x] Updates rows whose keys match and inserts the rest, in one statement
- [ ] Deletes duplicates only
- [ ] Merges two columns
Why: It's an "upsert".

### What should a pipeline do when a step fails?
- [ ] Continue silently
- [x] Retry, then alert someone, without running dependent steps on bad data
- [ ] Delete the warehouse
- [ ] Load partial data and hide the error
Why: Silent failures produce wrong dashboards.
