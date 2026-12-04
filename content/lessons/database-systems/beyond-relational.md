---
title: Beyond relational: NoSQL and security
word: NoSQL
week: 14
topic: Document, key–value and graph databases, distribution, database security and SQL injection
tier: full
minutes: 6
---
## Core idea

Relational databases are the default, but web-scale systems sometimes need other trade-offs: flexible structure, massive write volume, or data spread over many machines. **NoSQL** ("not only SQL") databases offer those. And whatever the model, a database holding real data must be **secured**, above all against **SQL injection**, still one of the most common attacks on web apps.

## NoSQL families

- **Key–value stores** (Redis, DynamoDB): a giant hash map from key to value. Extremely fast lookups by key; little else. Sessions, caches, shopping carts.
- **Document stores** (MongoDB): JSON-like documents with flexible fields, stored and fetched whole. Product catalogues, user profiles, content.
- **Wide-column stores** (Cassandra): rows with huge, sparse sets of columns, built for heavy writes across many servers. Logs, sensor data.
- **Graph databases** (Neo4j): nodes and edges as first-class data, for queries that follow relationships: social networks, recommendations, fraud rings.

Many trade strict ACID transactions and joins for scale and flexibility; relational systems remain best for structured data with complex queries and strong consistency, like banking.

## Distribution

To scale, data is **sharded** (partitioned by key across servers) and **replicated** (copied for availability). The **CAP theorem** says that during a network **partition**, a distributed system must choose between **consistency** (every read sees the latest write) and **availability** (every request gets an answer). With $N$ replicas, writing to $W$ and reading from $R$ with $W + R > N$ guarantees that every read overlaps the latest write.

## Security

Access control uses SQL's DCL: `GRANT SELECT ON Sales TO analyst;` and `REVOKE …`, ideally through **roles** and the principle of **least privilege**: each user gets only the rights they need. Sensitive data should be encrypted, and passwords stored only as salted hashes.

## SQL injection

Building SQL by gluing in user input is dangerous:

```python
query = "SELECT * FROM users WHERE name = '" + name + "'"   # NEVER do this
```

If `name` is `' OR '1'='1`, the query becomes `… WHERE name = '' OR '1'='1'`, which is true for every row. Worse inputs can drop tables. The fix is **parameterised queries** (prepared statements), which send the input separately as data, never as SQL:

```python
cur.execute("SELECT * FROM users WHERE name = ?", (name,))
```

## Worked example

A login form checks `… WHERE user = '<u>' AND pass = '<p>'`. Typing `admin' --` as the user name makes the rest of the line a comment, logging in as admin without a password. A parameterised query treats the whole input as a name, so it simply matches nobody.

## Recap

- Key–value, document, wide-column and graph stores trade features for scale and flexibility.
- Sharding splits data; replication copies it; CAP: consistency or availability during partitions.
- GRANT/REVOKE, roles, least privilege.
- Prevent SQL injection with parameterised queries.

## Check yourself

### Which NoSQL type suits "friends of friends" queries?
- [ ] Key–value
- [x] Graph
- [ ] Wide-column
Why: Graph databases follow edges efficiently.

### What is the reliable defence against SQL injection?
- [ ] Hiding error messages
- [x] Parameterised queries
- [ ] Using longer table names
Why: The input is never parsed as SQL.

### What does sharding mean?
- [x] Splitting data across servers by key
- [ ] Encrypting a table
- [ ] Copying the whole database to every server
Why: Copying is replication.

## Final test

### Which kind of database fits best: [[pick(t, "session data looked up only by session ID", "a product catalogue where each product has different fields", "finding friends-of-friends in a social network", "bank accounts with transfers that must be fully ACID", "a cache of rendered pages keyed by URL", "blog posts stored as JSON with nested comments", "detecting rings of accounts that send money to each other", "a university's courses, students and enrolments with complex reports")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Key–value store", "Document store", "Graph database", "Relational database")]]
- [ ] [[pick((L + 1) % 4, "Key–value store", "Document store", "Graph database", "Relational database")]]
- [ ] [[pick((L + 2) % 4, "Key–value store", "Document store", "Graph database", "Relational database")]]
- [ ] [[pick((L + 3) % 4, "Key–value store", "Document store", "Graph database", "Relational database")]]
Why: Key–value for lookups by key, documents for flexible nested records, graphs for relationships, relational for structured data with transactions and joins.

### The code builds `"SELECT * FROM [[pick(t, "users", "students", "accounts", "members")]] WHERE [[pick(t, "name", "student_id", "email", "login")]] = '" + input + "'"`. Which input makes it return every row?
Given: t = 0..3
- [x] `' OR '1'='1`
- [ ] `[[pick(t, "Kim", "20261234", "kim@cau.ac.kr", "kim01")]]`
- [ ] `[[pick(t, "Kim Lee", "2026", "@cau.ac.kr", "admin")]]`
- [ ] An empty string
Why: The quote closes the string and `OR '1'='1'` is true for every row. Normal values match only rows with that value, and an empty string matches none.

### [[n]] users are spread evenly across [[s]] shards by hashing their IDs. About how many users does each shard hold?
Given: s = one of 4, 8, 16; j = 1..9; n = s*j*1000
- [x] [[n/s]]
- [ ] [[n*s]]
- [ ] [[n]]
- [ ] [[n - s]]
Why: $[[n]] / [[s]] = [[n/s]]$. With replication, each shard would also be copied to other servers.

### Data has [[N]] replicas and each write goes to [[W]] of them. What is the smallest read quorum $R$ that guarantees reads see the latest write?
Given: N = 3..7; W = 2..7
Require: W <= N
- [x] [[N - W + 1]]
- [ ] [[N - W]]
- [ ] [[N]]
- [ ] [[W]]
Why: Reads must overlap writes: $W + R > N$, so $R \ge [[N]] - [[W]] + 1 = [[N - W + 1]]$.

### Which statement does this: [[pick(t, "let the analyst role read the Sales table", "stop the analyst role from reading Sales", "let the clerk role add and change rows of Sales", "let the manager read Sales and pass that right on to others")]]?
Given: t = 0..3
- [x] `[[pick(t, "GRANT SELECT ON Sales TO analyst", "REVOKE SELECT ON Sales FROM analyst", "GRANT INSERT, UPDATE ON Sales TO clerk", "GRANT SELECT ON Sales TO manager WITH GRANT OPTION")]]`
- [ ] `[[pick((t + 1) % 4, "GRANT SELECT ON Sales TO analyst", "REVOKE SELECT ON Sales FROM analyst", "GRANT INSERT, UPDATE ON Sales TO clerk", "GRANT SELECT ON Sales TO manager WITH GRANT OPTION")]]`
- [ ] `[[pick((t + 2) % 4, "GRANT SELECT ON Sales TO analyst", "REVOKE SELECT ON Sales FROM analyst", "GRANT INSERT, UPDATE ON Sales TO clerk", "GRANT SELECT ON Sales TO manager WITH GRANT OPTION")]]`
- [ ] `[[pick((t + 3) % 4, "GRANT SELECT ON Sales TO analyst", "REVOKE SELECT ON Sales FROM analyst", "GRANT INSERT, UPDATE ON Sales TO clerk", "GRANT SELECT ON Sales TO manager WITH GRANT OPTION")]]`
Why: GRANT gives privileges, REVOKE removes them, and WITH GRANT OPTION lets the grantee pass them on.

### During a network partition, what does the CAP theorem say a distributed database must choose between?
- [x] Consistency and availability
- [ ] Speed and storage
- [ ] SQL and NoSQL
- [ ] Indexes and joins
Why: It can't both answer every request and guarantee the latest data.

### What does least privilege mean?
- [ ] Everyone gets admin rights
- [x] Each user gets only the rights their job needs
- [ ] No one can read data
- [ ] Privileges expire daily
Why: It limits the damage from mistakes and stolen accounts.

### How should passwords be stored?
- [ ] In plain text
- [x] As salted hashes
- [ ] Encrypted with a key kept in the same table
- [ ] In a separate plain-text column
Why: Even if the table leaks, the passwords aren't revealed directly.

### What is a document store?
- [ ] A file server for Word documents
- [x] A database of JSON-like documents with flexible fields
- [ ] A relational table with one column
- [ ] A graph database
Why: MongoDB is an example.

### What do many NoSQL systems give up for scale?
- [ ] Storing data
- [x] Some ACID guarantees and joins
- [ ] Keys
- [ ] Network access
Why: That makes it easier to spread data across many servers.

### What is replication for?
- [x] Keeping copies on several servers for availability and read capacity
- [ ] Splitting data so each server holds a part
- [ ] Encrypting data
- [ ] Removing duplicates
Why: If one server fails, another copy can answer.

### Why does `admin' --` work as an injection?
- [ ] It guesses the password
- [x] The quote ends the string and `--` comments out the password check
- [ ] It crashes the server
- [ ] It deletes the users table
Why: The remaining SQL only checks the user name.

### When is a relational database usually the best choice?
- [ ] For simple caches
- [x] For structured data needing joins, constraints and strong transactions
- [ ] Only for tiny datasets
- [ ] Never at scale
Why: Banks, universities and most business systems run on relational DBMSs.

### Why don't parameterised queries suffer from injection?
- [ ] They escape only quotes
- [x] The input is sent separately as data and never parsed as SQL code
- [ ] They check the input length
- [ ] They run as an administrator
Why: Structure and data are kept apart.

### What is a key–value store best at?
- [ ] Complex joins across many tables
- [x] Very fast reads and writes of a value by its key
- [ ] Following relationships between records
- [ ] Ad-hoc analytical reports
Why: It is essentially a huge distributed hash map.
