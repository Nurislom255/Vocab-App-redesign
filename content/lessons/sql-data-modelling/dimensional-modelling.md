---
title: Dimensional modelling
word: star schema
week: 10
topic: Facts, dimensions and grain, star and snowflake schemas, surrogate keys, date dimensions and slowly changing dimensions
tier: hard
minutes: 8
---
## Core idea

A normalised OLTP schema with 60 tables is great for recording transactions, but asking it "sales by product category, store region and month" needs a maze of joins that analysts can't write and the database can't run quickly. **Dimensional modelling** (Kimball) reshapes data for analysis: numbers to aggregate go in a central **fact table**, and the descriptive context goes in surrounding **dimension tables**. The result, a **star schema**, is easy to understand and fast to query.

## Facts and dimensions

- A **fact table** records business events (a sale, a click, a shipment). It holds **measures** (quantity, amount) and foreign keys to dimensions. It is long and narrow: millions or billions of rows.
- A **dimension table** describes the who, what, where and when: product, store, customer, date. It holds descriptive **attributes** (name, category, city) used for filtering and grouping. It is short and wide, and deliberately **denormalised**: category and department sit right in the product dimension.

Measures can be **additive** (amount: sum over anything), **semi-additive** (account balance: sum across accounts, not over time) or **non-additive** (unit price, ratios: recompute, don't sum).

## Grain

The **grain** states exactly what one fact row represents, e.g. "one row per product per receipt line". Declare it first: it fixes which dimensions apply and which measures make sense. The finest available grain is usually best, because it can always be rolled up but never broken down.

## Keys and the date dimension

Dimensions use **surrogate keys** (simple integers) rather than OLTP keys, which isolates the warehouse from source changes and enables history tracking. Every star has a **date dimension**: one row per calendar day with attributes like month, quarter, weekday and holiday flag, so "sales on weekends in Q4" is a simple filter.

## Star vs snowflake

In a **snowflake schema** the dimensions are normalised: product → category → department as separate tables. It saves a little space but adds joins and complexity. Kimball recommends stars; dimension tables are small compared with facts anyway.

## Slowly changing dimensions

When a customer moves city, what happens to history?

- **Type 1:** overwrite. Simple, but old sales now appear under the new city.
- **Type 2:** add a new row with a new surrogate key, plus `valid_from`, `valid_to` and a current flag. History stays accurate; old facts keep pointing to the old row.
- **Type 3:** add a `previous_city` column. Keeps only one prior value.

## Worked example

A shop has 2,000 receipts a day with 4 lines each on average. At line grain the fact table gains 8,000 rows a day; a customer who moved twice has 3 rows in a Type 2 customer dimension.

## Recap

- Facts: events with measures and FKs; dimensions: descriptive attributes, denormalised.
- Declare the grain first; prefer the finest.
- Additive, semi-additive, non-additive measures; surrogate keys; date dimension.
- Star over snowflake; SCD Types 1, 2, 3.

## Check yourself

### What does a fact table mainly contain?
- [x] Measures and foreign keys to dimensions
- [ ] Descriptive text about products
- [ ] Only dates
Why: The context lives in dimensions.

### What is the grain of a fact table?
- [ ] Its storage format
- [x] What exactly one row represents
- [ ] The number of dimensions
Why: Declare it before choosing dimensions and measures.

### What does a Type 2 slowly changing dimension do on a change?
- [ ] Overwrites the old value
- [x] Adds a new row, keeping the old one for history
- [ ] Deletes the record
Why: Old facts still point to the old row.

## Final test

### A shop records [[n]] receipts a day with an average of [[k]] lines each. How many rows a day does the fact table gain at a grain of one row per [[pick(t, "receipt line", "receipt")]]?
Given: t = 0..1; n = 200..9000 step 50; k = 2..9
- [x] [[pick(t, n*k, n)]]
- [ ] [[pick(t, n, n*k)]]
- [ ] [[n + k]]
- [ ] [[k]]
Why: [[pick(t, "One row per line: " + n + " × " + k + ".", "One row per receipt: " + n + ".")]]

### A customer's city changes [[c]] time(s) after they are first loaded. How many rows does this customer have in a Type [[pick(t, "1", "2", "3")]] customer dimension?
Given: t = 0..2; c = 2..6
- [x] [[pick(t, 1, c + 1, 1)]]
- [ ] [[pick(t, c + 1, 1, c + 1)]]
- [ ] [[pick(t, c, c, c)]]
- [ ] [[pick(t, 2, 2*c, 2)]]
Why: [[pick(t, "Type 1 overwrites in place.", "Type 2 adds a row per change: 1 + " + c + ".", "Type 3 keeps one row with a previous-value column.")]]

### A date dimension has one row per day from 1 January [[y0]] to 31 December [[y0 + y - 1]]. How many rows does it have?
Given: y0 = 2020..2030; y = 2..12; lp = floor((y0 + y - 1)/4) - floor((y0 - 1)/4)
Require: lp >= 1
- [x] [[365*y + lp]]
- [ ] [[365*y]]
- [ ] [[366*y]]
- [ ] [[360*y]]
Why: [[y]] years × 365 days plus [[lp]] leap day(s).

### A fact table has [[m]] million rows, [[f]] foreign keys of 4 bytes and [[q]] measures of 8 bytes each. Ignoring overhead, how many MB does it use?
Given: m = 10..900 step 10; f = 3..8; q = 1..6
- [x] [[m*(4*f + 8*q)]]
- [ ] [[m*(8*f + 4*q)]]
- [ ] [[m*(f + q)*8]]
- [ ] [[m*(4*f + 8*q)/8]]
Why: Each row takes $4 \times [[f]] + 8 \times [[q]] = [[4*f + 8*q]]$ bytes, times [[m]] million rows.

### Where does this belong in a retail star schema: [[pick(t, "sales amount", "product brand", "quantity sold", "store city", "discount amount", "customer age band")]]?
Given: t = 0..5; L = t % 2
- [x] [[pick(L, "A measure in the fact table", "An attribute in a dimension table")]]
- [ ] [[pick(L, "An attribute in a dimension table", "A measure in the fact table")]]
- [ ] A separate table of its own
Why: [[pick(L, "It is a number to aggregate per event.", "It describes the context, used to filter and group.")]]

### A query groups sales by attributes from [[k]] dimensions. In a [[pick(t, "star schema", "snowflake schema where each of those attributes sits one extra table away from its dimension")]], how many joins does it need?
Given: t = 0..1; k = 2..6
- [x] [[pick(t, k, 2*k)]]
- [ ] [[pick(t, 2*k, k)]]
- [ ] [[k + 1]]
- [ ] [[k - 1]]
Why: [[pick(t, "One join per dimension: the attributes are already in it.", "Each dimension needs one join to itself and one more to the table holding the attribute.")]]

### Why are dimension tables deliberately denormalised?
- [ ] To create anomalies
- [x] Fewer joins make queries simpler and faster, and dimensions are small and rarely updated
- [ ] SQL requires it
- [ ] To save space
Why: Redundancy is a cheap price here.

### Which measure is semi-additive?
- [ ] Sales amount
- [x] Account balance
- [ ] Quantity sold
- [ ] Number of clicks
Why: Balances add across accounts but not across days.

### Why is the finest grain usually preferred?
- [x] Detailed rows can always be rolled up, but summaries can't be broken down
- [ ] It uses less space
- [ ] It needs no dimensions
- [ ] It avoids surrogate keys
Why: Unexpected questions often need detail.

### Why use surrogate keys in dimensions?
- [ ] They are required by SQL
- [x] They isolate the warehouse from source key changes and allow several versions of a record (Type 2)
- [ ] They make tables wider
- [ ] They are human-readable
Why: A Type 2 customer has several rows, so the source key alone can't be the key.

### What is the drawback of SCD Type 1?
- [ ] It uses too many rows
- [x] History is lost: past facts appear under the new value
- [ ] It can't be updated
- [ ] It needs extra columns
Why: It is fine when history doesn't matter, like fixing a typo.

### What is a snowflake schema?
- [ ] A schema with one table
- [x] A star whose dimensions are normalised into further tables
- [ ] A schema for weather data
- [ ] A fact table without dimensions
Why: More joins, little saving.

### Why does every star schema have a date dimension?
- [ ] Dates can't be stored in facts
- [x] It provides calendar attributes (month, quarter, weekday, holiday) for easy filtering and grouping
- [ ] It is required by the database
- [ ] To store times only
Why: SQL date functions can't know your company's holidays or fiscal year.

### How should a non-additive measure like unit price be aggregated?
- [ ] Summed
- [x] Recomputed from additive parts, e.g. total amount ÷ total quantity
- [ ] Ignored
- [ ] Multiplied
Why: Summing prices gives nonsense.
