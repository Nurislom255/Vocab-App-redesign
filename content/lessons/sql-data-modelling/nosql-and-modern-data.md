---
title: NoSQL and modern data platforms
word: NoSQL
week: 14
topic: Document, key-value, wide-column and graph models; sharding; data lakes and lakehouses
tier: full
minutes: 6
---
## Core idea

Relational databases fit most problems, but not all. A product catalogue where every category has different attributes, a social network asking "friends of friends", or a session store taking a million writes a second strain the table model. **NoSQL** databases trade some relational features (joins, fixed schemas, sometimes strict consistency) for flexible models and easy horizontal scaling. Modern platforms also store raw files in **data lakes** next to the warehouse.

## The four families

- **Document** (MongoDB, Firestore): JSON-like documents with nested fields; schemas can differ per document.
- **Key-value** (Redis, DynamoDB): get and put by key; extremely fast; ideal for caches and sessions.
- **Wide-column** (Cassandra, HBase): rows with flexible columns, partitioned by key; huge write throughput.
- **Graph** (Neo4j): nodes and relationships; traversals like "friends of friends" stay fast at any depth.

## Modelling documents

Relational design starts from the data; document design starts from the **queries**. **Embed** data read together (an order's line items inside the order document) so one read returns everything. **Reference** data that is large, shared or grows without limit (a product used by many orders, a post's million comments), because documents have size limits (16 MB in MongoDB) and duplicated data must be kept in sync.

## Graph modelling

In SQL, each extra hop of "friend of" is another self-join. A graph database stores relationships directly, so a traversal follows pointers:

```
MATCH (me:Person {name: 'Jiwoo'})-[:FRIEND*2]->(fof) RETURN fof
```

## Scaling out

NoSQL systems **shard** data across nodes by a key. Naive `hash(key) mod n` moves most keys when a node is added; **consistent hashing** moves only about $1/(n+1)$ of them. **Replication** copies each shard for availability; by the **CAP theorem**, during a network partition a system must choose consistency or availability, and many NoSQL stores choose availability with **eventual consistency**.

## Data lakes and lakehouses

A **data lake** stores raw data of any kind (logs, JSON, images, Parquet files) cheaply in object storage, with the schema applied when read (**schema-on-read**). Lakes without governance become "data swamps". A **lakehouse** (Delta Lake, Apache Iceberg) adds tables, ACID transactions and schema enforcement on top of lake files, so one copy of the data serves both BI and machine learning.

## Worked example

Each person has 50 friends with no overlap. Friends of friends: $50^2 = 2500$ people, one traversal step beyond direct friends; in SQL that is a self-join of the friendship table on itself.

## Recap

- Document, key-value, wide-column, graph.
- Model documents around queries: embed what's read together, reference what's large or shared.
- Sharding, consistent hashing, replication, CAP and eventual consistency.
- Data lakes (schema-on-read) and lakehouses (tables and ACID on lake files).

## Check yourself

### Which NoSQL family suits "friends of friends" queries?
- [ ] Key-value
- [x] Graph
- [ ] Wide-column
Why: Relationships are stored directly.

### When should data be embedded in a document?
- [x] When it is read together with its parent and stays small
- [ ] When it is shared by many documents
- [ ] When it grows without limit
Why: One read returns everything.

### What is schema-on-read?
- [ ] Defining the schema before loading
- [x] Applying structure when data is read rather than when it is stored
- [ ] Having no data
Why: Typical of data lakes.

## Final test

### A blog post has [[c]] comments. How many reads does it take to show the post with all its comments if the comments are [[pick(t, "embedded in the post document", "separate documents, each fetched by its ID")]]?
Given: t = 0..1; c = 5..400
- [x] [[pick(t, 1, c + 1)]]
- [ ] [[pick(t, c + 1, 1)]]
- [ ] [[c]]
- [ ] 2
Why: [[pick(t, "Everything comes back in one document.", "One read for the post plus one per comment.")]]

### A document database limits documents to 16 MB (16,384 KB). Each embedded review takes about [[b]] KB and the rest of the product document [[r]] KB. How many reviews fit at most?
Given: b = one of 2, 3, 4, 5, 8, 10; r = 10..200 step 10
- [x] [[floor((16384 - r)/b)]]
- [ ] [[floor(16384/b)]]
- [ ] [[floor((16000 - r)/b)]]
- [ ] [[floor((16384 - r)/b) + r]]
Why: $\lfloor (16384 - [[r]])/[[b]] \rfloor$. If reviews can grow without limit, reference them instead.

### Everyone in a social network has [[f]] friends, with no overlaps. How many people are within [[d]] hop(s) of one person (not counting that person)?
Given: f = 3..40; d = 1..3
Require: f^d <= 100000
- [x] [[pick(d - 1, f, f + f^2, f + f^2 + f^3)]]
- [ ] [[f^d + 1]]
- [ ] [[f*d]]
- [ ] [[pick(d - 1, f^2, f^3, f^4)]]
Why: Level $i$ has $[[f]]^i$ people; sum over levels 1 to [[d]].

### Keys are spread across [[s]] shards. One shard is added. About what percentage of keys move with [[pick(t, "hash(key) mod n", "consistent hashing")]]?
Given: t = 0..1; s = 3..19
- [x] [[pick(t, round(100*s/(s + 1), 1), round(100/(s + 1), 1))]] %
- [ ] [[pick(t, round(100/(s + 1), 1), round(100*s/(s + 1), 1))]] %
- [ ] 100 %
- [ ] 0 %
Why: [[pick(t, "Almost every key's mod result changes: about s/(s+1) of them.", "Only the keys taken over by the new shard move: about 1/(s+1).")]]

### [[x]] GB of CSV logs in a data lake are converted to Parquet, compressing by a factor of [[r]]. The data has [[c]] equally sized columns. How many GB does [[pick(t, "the Parquet copy occupy", "a query reading " + k + " column(s) of the Parquet copy scan")]]?
Given: t = 0..1; x = 100..5000 step 100; r = one of 4, 5, 8, 10; c = 10..40; k = 1..5
- [x] [[pick(t, x/r, round(x/r*k/c, 2))]]
- [ ] [[pick(t, x*r, round(x*k/c, 2))]]
- [ ] [[pick(t, x, round(x/r, 2))]]
- [ ] [[pick(t, x/c, round(x/(r*c), 2))]]
Why: Compression divides by [[r]][[pick(t, ".", "; a columnar file is read only for the needed " + k + "/" + c + " of the columns.")]]

### Why do NoSQL stores scale out easily?
- [ ] They store less data
- [x] Data is sharded by key across nodes, and most queries touch a single shard
- [ ] They don't use disks
- [ ] They forbid writes
Why: Avoiding cross-node joins keeps it simple.

### What does eventual consistency mean?
- [ ] Data is never consistent
- [x] Replicas may briefly disagree but converge once updates propagate
- [ ] Every read sees the latest write
- [ ] Writes are rejected
Why: Many NoSQL stores choose availability during partitions.

### What does the CAP theorem say?
- [ ] Databases must be cheap, available and private
- [x] During a network partition, a distributed system must choose between consistency and availability
- [ ] All systems are consistent
- [ ] Partitions never happen
Why: C = consistency, A = availability, P = partition tolerance.

### What is a key-value store best for?
- [x] Very fast lookups by key, like caches and user sessions
- [ ] Complex joins
- [ ] Ad-hoc analytical queries
- [ ] Graph traversals
Why: Get and put by key, nothing more.

### How does document modelling differ from relational modelling?
- [ ] It doesn't
- [x] It starts from the application's queries and groups data read together
- [ ] It requires normalisation to BCNF
- [ ] It forbids nesting
Why: Embed versus reference is decided per access pattern.

### What is a "data swamp"?
- [ ] A fast lake
- [x] A data lake without catalogs, ownership or quality, where nobody can find or trust data
- [ ] A type of index
- [ ] A backup system
Why: Governance (week 13) prevents it.

### What does a lakehouse add to a data lake?
- [ ] Nothing
- [x] Table formats with ACID transactions and schema enforcement on top of the lake's files
- [ ] More storage
- [ ] A graph database
Why: Delta Lake and Apache Iceberg are examples.

### Why reference rather than embed a product inside orders?
- [x] The product is shared by many orders; embedding would duplicate it and need many updates when it changes
- [ ] Products are too small
- [ ] Embedding is not allowed
- [ ] Orders can't contain fields
Why: Shared data belongs in one place.

### Which family is Cassandra?
- [ ] Graph
- [ ] Document
- [x] Wide-column
- [ ] Relational
Why: Partitioned rows with flexible columns and high write throughput.

### When is a relational database still the better choice?
- [ ] Never
- [x] For structured data needing joins, constraints and strict transactions, like banking
- [ ] Only for tiny datasets
- [ ] Only for images
Why: Choose the model that fits the problem.
