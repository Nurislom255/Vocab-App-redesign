---
title: Cloud data warehouses
word: data warehouse
week: 11
topic: Warehouse architecture, separated storage and compute, elastic scaling, pricing models, pruning and materialised views
tier: full
minutes: 6
---
## Core idea

A **data warehouse** is a central store of cleaned, integrated, historical data from all of an organisation's systems, built for analysis. Traditional warehouses were expensive appliances sized for peak load. **Cloud warehouses** such as Snowflake, BigQuery, Redshift and Databricks SQL changed the economics: storage and compute are separate, scale on demand, and are billed by use.

## Architecture

Data flows from **sources** (OLTP databases, SaaS apps, logs) through **ETL/ELT pipelines** (week 12) into the warehouse, often in layers: a **staging** layer of raw copies, a cleaned **integration** layer, and **data marts**, star schemas per subject (sales, finance). BI tools and notebooks query the marts.

## Separated storage and compute

Data lives in cheap cloud object storage, in compressed columnar files. **Compute clusters** ("virtual warehouses") read it when queries run. Consequences:

- Several clusters can query the same data at once, so the finance team's heavy job doesn't slow the dashboards.
- Compute can be resized for a job and **suspended** when idle, so you stop paying for it.
- Doubling the cluster roughly halves a large query's time at about the same total cost, since you pay per node per second.

## Pricing models

- **Per data scanned** (BigQuery on-demand): about a fixed price per TB read. Selecting fewer columns and filtering on partition columns directly cuts the bill; `SELECT *` is expensive.
- **Per compute time** (Snowflake credits, Redshift nodes): pay for cluster size × time running.

## Pruning and clustering

Tables are stored as many small **micro-partitions**, each with min/max metadata for its columns. A filter like `WHERE sale_date = '2026-03-01'` skips every partition whose date range can't match. **Clustering** (sorting data by a common filter column) keeps those ranges narrow, so pruning skips more.

## Materialised views

A **materialised view** stores a query's result and refreshes it as base data changes. A dashboard that re-aggregates a billion rows every minute can instead read a small precomputed table.

## Worked example

A 20 TB table has 40 equally sized columns, at 5 USD per TB scanned. `SELECT *` costs 100 USD; selecting 3 columns scans $20 \times 3/40 = 1.5$ TB, about 7.50 USD.

## Recap

- Warehouse: integrated history from many sources; staging → integration → marts.
- Cloud: storage and compute separate; resize, suspend, isolate workloads.
- Pay per TB scanned or per compute time; avoid `SELECT *`.
- Micro-partition pruning, clustering, materialised views.

## Check yourself

### What does separating storage and compute allow?
- [x] Scaling and pausing compute independently, and several clusters reading the same data
- [ ] Storing data without disks
- [ ] Running without SQL
Why: You pay for compute only while it runs.

### Under per-TB-scanned pricing, why is `SELECT *` costly?
- [ ] It returns errors
- [x] A columnar warehouse then reads every column, so more bytes are billed
- [ ] It locks the table
Why: Select only the columns you need.

### What is a data mart?
- [ ] A shop for data
- [x] A subject-specific part of the warehouse, often a star schema
- [ ] A staging table
Why: E.g. a sales mart for the sales team.

## Final test

### A table of [[s]] TB has [[c]] equally sized columns. On-demand pricing is [[pr]] USD per TB scanned. What does a query reading [[k]] column(s) cost, with no partition pruning?
Given: s = 2..60; c = 10..50; k = 1..6; pr = one of 5, 6.25
- [x] [[round(pr*s*k/c, 2)]] USD
- [ ] [[round(pr*s, 2)]] USD
- [ ] [[round(pr*s*k, 2)]] USD
- [ ] [[round(pr*k/c, 2)]] USD
Why: It scans $[[s]] \times [[k]]/[[c]] = [[round(s*k/c, 3)]]$ TB at [[pr]] USD per TB.

### A compute cluster of size [[pick(z, "X-Small", "Small", "Medium", "Large")]] uses [[2^z]] credit(s) per hour and runs [[h]] hours a day. At [[pc]] USD per credit, what does it cost per [[pick(t, "day", "30-day month")]]?
Given: z = 0..3; t = 0..1; h = 1..12; pc = one of 2, 3, 4
- [x] [[pick(t, 1, 30)*2^z*h*pc]] USD
- [ ] [[pick(t, 1, 30)*h*pc]] USD
- [ ] [[pick(t, 1, 30)*2^(z + 1)*h*pc]] USD
- [ ] [[pick(t, 24, 720)*2^z*pc]] USD
Why: [[2^z]] credit(s)/hour × [[h]] hours × [[pc]] USD[[pick(t, "", " × 30 days")]].

### A query takes [[m]] minutes on a cluster. Each size step up doubles the nodes and halves the time, and cost is nodes × time. Moving up [[d]] size step(s), what is the [[pick(t, "new running time in minutes", "new cost relative to the old one")]]?
Given: t = 0..1; m = 8..120 step 8; d = 1..3
- [x] [[pick(t, "" + m/2^d, "The same")]]
- [ ] [[pick(t, "" + m*2^d, 2^d + " times as much")]]
- [ ] [[pick(t, "" + m/(d + 1), "Half")]]
- [ ] [[pick(t, "" + (m - d), "A quarter")]]
Why: [[pick(t, m + " ÷ " + 2^d + ".", "Twice the nodes for half the time: the node-minutes stay equal.")]]

### A table holding [[dd]] days of data is stored in [[n]] micro-partitions, clustered by date so each day fills an equal share. How many partitions does a query read if it filters sale_date to [[pick(t, "a range of " + w + " days", "one single day")]]?
Given: t = 0..1; dd = one of 100, 200, 365, 500; pp = 5..40; n = dd*pp; w = 2..30
- [x] [[pick(t, n*w/dd, n/dd)]]
- [ ] [[n]]
- [ ] [[pick(t, w, 1)]]
- [ ] [[pick(t, n/dd, n*w/dd)]]
Why: Each day occupies [[n/dd]] partitions; pruning skips the rest.

### A dashboard runs a query scanning [[x]] GB [[q]] times a day. A materialised view would be refreshed [[r]] times a day (each refresh scans [[x]] GB), and each dashboard query would then scan [[v]] GB. How many GB a day does the materialised view save?
Given: x = 50..500 step 10; q = 20..300; r = 1..24; v = 1..5
Require: q*x > r*x + q*v
- [x] [[q*x - r*x - q*v]]
- [ ] [[q*x - q*v]]
- [ ] [[q*x - r*x]]
- [ ] [[q*x]]
Why: Before: $[[q]] \times [[x]] = [[q*x]]$ GB. After: refreshes [[r*x]] GB plus queries [[q*v]] GB.

### What does a data warehouse integrate?
- [ ] Only one application's data
- [x] Cleaned, historical data from many source systems
- [ ] Only log files
- [ ] Only current data
Why: That's what makes cross-system analysis possible.

### Why suspend an idle compute cluster?
- [ ] To delete data
- [x] Compute is billed while running; storage costs continue but are small
- [ ] To compress data
- [ ] It's required nightly
Why: Auto-suspend is standard.

### How does a cloud warehouse isolate workloads?
- [x] Separate compute clusters read the same stored data, so one team's heavy job doesn't slow another's
- [ ] Copying all data for each team
- [ ] Running queries one at a time
- [ ] Using one huge server
Why: Storage is shared; compute is not.

### What metadata enables micro-partition pruning?
- [ ] File names only
- [x] Min and max values of each column per partition
- [ ] Row counts only
- [ ] The query history
Why: Partitions whose range can't match are skipped.

### What does clustering a table by date do?
- [ ] Encrypts the dates
- [x] Keeps rows with similar dates together, so each partition covers a narrow date range and pruning skips more
- [ ] Creates a date dimension
- [ ] Deletes old dates
Why: Unclustered data spreads each date across many partitions.

### What is the staging layer?
- [ ] The final dashboard
- [x] Raw copies of source data loaded before cleaning and integration
- [ ] A backup
- [ ] A star schema
Why: It decouples loading from transforming.

### When is a materialised view worthwhile?
- [ ] When base data changes every second and the view is rarely read
- [x] When an expensive query is read far more often than its data changes
- [ ] Never
- [ ] Only for small tables
Why: The refresh cost must be smaller than the saved query cost.

### Which pricing model charges for bytes read?
- [x] Per-TB-scanned (e.g. BigQuery on-demand)
- [ ] Per-credit compute time
- [ ] Flat yearly licence
- [ ] Per user
Why: Snowflake's credits charge for compute time instead.

### Why do cloud warehouses store data in columnar formats on object storage?
- [ ] Object storage is fastest for single-row updates
- [x] It is cheap, scales without limit, and columnar files compress well and suit analytical scans
- [ ] Rows can't be stored there
- [ ] SQL requires it
Why: Compute nodes cache hot data locally.

### What does a BI tool usually query?
- [ ] The staging layer
- [x] The data marts
- [ ] The source OLTP databases
- [ ] Raw log files
Why: Marts are modelled for analysis.
