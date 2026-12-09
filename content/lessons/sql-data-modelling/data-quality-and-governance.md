---
title: Data quality and governance
word: data lineage
week: 13
topic: Quality dimensions, automated tests, freshness, metadata and catalogs, lineage, ownership and privacy
tier: full
minutes: 6
---
## Core idea

A dashboard showing revenue 30 % too high because of duplicated rows is worse than no dashboard: people make decisions with it. **Data quality** is about measuring and testing whether data is fit for use. **Data governance** is about the rules and responsibilities around data: who owns it, what it means, where it came from, and who may see it.

## Quality dimensions

- **Completeness**: required values are present (NULL rate of `email`).
- **Uniqueness**: no duplicate keys or records.
- **Validity**: values follow the rules: formats, ranges, allowed categories.
- **Accuracy**: values match reality (the address is where the customer lives).
- **Consistency**: the same fact agrees across systems (order totals in the warehouse match the source).
- **Timeliness (freshness)**: data is recent enough for its use.

## Testing data

Quality is checked automatically in pipelines, like unit tests for code. Common tests: `not_null`, `unique`, `accepted_values`, `relationships` (every foreign key exists in its dimension), row-count reconciliation against the source, and **freshness** checks that alert when the latest load is too old. Tools such as dbt tests and Great Expectations run them on every load; a failing **blocking** test stops downstream steps instead of publishing bad data.

## Metadata and catalogs

**Metadata** is data about data: technical (column types, sizes), business (definitions such as "active customer = ordered in the last 90 days") and operational (last load time, row counts). A **data catalog** makes it searchable, so analysts can find tables and trust what they mean.

## Lineage

**Lineage** records where each dataset comes from and what depends on it: source → staging → mart → dashboard. It answers "which dashboards break if this column changes?" (**impact analysis**) and "why is this number wrong?" (**root-cause analysis**).

## Ownership and privacy

Each dataset has an **owner** accountable for its quality, and **stewards** who maintain definitions. Governance also covers access: classify **personal data** (PII), restrict and mask it, keep it only as long as needed, and honour laws such as Korea's PIPA and the EU's GDPR, including deletion requests.

## Worked example

A customer table has 20,000 rows; 600 have a NULL email, so completeness is 97 %. It has 19,950 distinct customer IDs, so 50 rows are duplicates and a `unique` test fails.

## Recap

- Dimensions: completeness, uniqueness, validity, accuracy, consistency, timeliness.
- Automated tests and freshness checks; blocking tests stop bad data.
- Metadata and catalogs; business definitions.
- Lineage for impact and root-cause analysis; owners, stewards, PII protection.

## Check yourself

### Which quality dimension does a NULL rate measure?
- [x] Completeness
- [ ] Accuracy
- [ ] Timeliness
Why: Missing values make data incomplete.

### What does data lineage show?
- [ ] Who logged in
- [x] Where data comes from and what depends on it
- [ ] Table sizes
Why: Source → staging → mart → dashboard.

### What should a failing blocking test do?
- [ ] Nothing
- [x] Stop downstream steps so bad data isn't published
- [ ] Delete the table
Why: Better a late dashboard than a wrong one.

## Final test

### A customer table has [[n]] rows. [[pick(t, z + " have a NULL email. What is the completeness of email, in %?", "It contains " + k + " distinct customer IDs. How many rows are duplicates (beyond the first of each ID)?")]]
Given: t = 0..1; n = 1000..50000 step 100; z = 10..900 step 10; k = 900..49900 step 100
Require: k < n
- [x] [[pick(t, round(100*(n - z)/n, 2), n - k)]]
- [ ] [[pick(t, round(100*z/n, 2), k)]]
- [ ] [[pick(t, n - z, n - k + 1)]]
- [ ] [[pick(t, round(100*(n - z)/n, 2) - 1, 0)]]
Why: [[pick(t, "Non-null share: (" + n + " − " + z + ")/" + n + ".", n + " rows − " + k + " distinct IDs.")]]

### A `not_null` test is configured to fail when more than [[p]] % of `phone` values are NULL. The table has [[n]] rows and [[z]] NULL phones. What happens?
Given: p = one of 1, 2, 5, 10; n = 1000..20000 step 1000; z = 5..1500 step 5
Require: abs(100*z/n - p) > 0.2
- [x] [[if(100*z/n > p, "It fails (" + round(100*z/n, 2) + " % NULL)", "It passes (" + round(100*z/n, 2) + " % NULL)")]]
- [ ] [[if(100*z/n > p, "It passes (" + round(100*z/n, 2) + " % NULL)", "It fails (" + round(100*z/n, 2) + " % NULL)")]]
- [ ] It fails, because any NULL fails a not_null test with a threshold
- [ ] It can't be evaluated
Why: The NULL rate is $[[z]]/[[n]] = [[round(100*z/n, 2)]]$ %, against a [[p]] % limit.

### A source table feeds [[k]] staging models; each staging model feeds [[m]] marts; each mart feeds [[d]] dashboards (no sharing). If a source column is renamed, how many [[pick(t, "dashboards", "downstream assets in total (staging models, marts and dashboards)")]] are affected?
Given: t = 0..1; k = 1..3; m = 2..4; d = 2..5
- [x] [[pick(t, k*m*d, k + k*m + k*m*d)]]
- [ ] [[pick(t, k + m + d, k*m*d)]]
- [ ] [[pick(t, d, k + m + d)]]
- [ ] [[pick(t, m*d, k*m + k*m*d)]]
Why: Lineage multiplies down the levels: [[k]] staging, [[k*m]] marts, [[k*m*d]] dashboards.

### The sales mart was last loaded at [[h]]:00. Its freshness rule says data must be at most [[s]] hours old. At [[c]]:00 the same day, is the rule breached?
Given: h = 0..12; s = one of 2, 4, 6, 8; c = 1..23
Require: c > h and c - h != s
- [x] [[if(c - h > s, "Yes: the data is " + (c - h) + " hours old", "No: the data is " + (c - h) + " hour(s) old")]]
- [ ] [[if(c - h > s, "No: the data is " + (c - h) + " hours old", "Yes: the data is " + (c - h) + " hour(s) old")]]
- [ ] [[if(c - h > s, "No: the data is " + s + " hours old", "Yes: the data is " + (c - h + s) + " hours old")]]
Why: [[c]] − [[h]] = [[c - h]] hour(s), compared with the [[s]]-hour limit.

### A `relationships` test checks that every `product_key` in a fact table of [[n]] rows exists in the product dimension. [[b]] fact rows reference product keys that are missing from the dimension. If the warehouse inner-joins facts to products for reports, how many fact rows do the reports silently drop?
Given: n = 10000..900000 step 1000; b = 1..500
- [x] [[b]]
- [ ] 0
- [ ] [[n - b]]
- [ ] [[n]]
Why: An inner join drops rows without a match, so totals are understated by those [[b]] rows.

### What does a data catalog provide?
- [ ] Backups
- [x] A searchable inventory of datasets with their metadata, definitions and owners
- [ ] A list of users' passwords
- [ ] Faster queries
Why: Analysts find and trust data through it.

### What is impact analysis?
- [ ] Measuring query speed
- [x] Using lineage to find what breaks downstream if something changes
- [ ] Counting rows
- [ ] Testing dashboards visually
Why: Do it before renaming or dropping a column.

### Which is a business metadata example?
- [ ] A column's data type
- [x] The agreed definition of "active customer"
- [ ] The table's size in GB
- [ ] Last load time
Why: Technical and operational metadata are the others.

### What does a freshness check detect?
- [ ] Duplicate rows
- [x] Data that hasn't been loaded recently enough
- [ ] Wrong data types
- [ ] Missing indexes
Why: A stuck pipeline otherwise goes unnoticed.

### Which dimension does "order totals in the warehouse match the source system" test?
- [ ] Completeness
- [x] Consistency
- [ ] Validity
- [ ] Uniqueness
Why: The same fact must agree across systems.

### What is PII?
- [ ] A query language
- [x] Personally identifiable information, like names, phone numbers and resident registration numbers
- [ ] A type of index
- [ ] A pipeline tool
Why: It must be protected, masked and minimised.

### What is the role of a data owner?
- [x] Being accountable for a dataset's quality, meaning and access
- [ ] Running the database server
- [ ] Writing all queries
- [ ] Deleting old data
Why: Clear ownership means someone fixes problems.

### Which test catches `country = 'Narnia'` in a column of country codes?
- [ ] not_null
- [ ] unique
- [x] accepted_values
- [ ] freshness
Why: Validity: values must come from an allowed list.

### Why is root-cause analysis easier with lineage?
- [ ] It isn't
- [x] You can trace a wrong number back through each upstream step to where it went wrong
- [ ] Lineage fixes errors automatically
- [ ] It deletes bad data
Why: Follow the arrows upstream.

### What do privacy laws like PIPA and GDPR require, among other things?
- [ ] Storing all data forever
- [x] Lawful, limited use of personal data, protection, and honouring deletion requests
- [ ] Publishing personal data
- [ ] Using only NoSQL databases
Why: Governance turns these rules into practice.
