---
title: Storage and indexing
word: index
week: 10
topic: Pages, files, B+ tree indexes and hash indexes
tier: full
minutes: 6
---
## Core idea

Tables live on disk or SSD, which is read in fixed-size **pages** (blocks), typically 4 KB or 8 KB. Reading a page costs far more than any work done on it in memory, so the cost of a query is roughly **the number of pages it reads**. An **index** is an extra structure that lets the DBMS find rows without reading the whole table, just as a book's index saves you reading every page.

## Pages and files

A page holds as many whole records as fit: with page size $P$ and record size $r$, that is $\lfloor P / r \rfloor$ records (the **blocking factor**). A table of $n$ records then fills $\lceil n / \text{bf} \rceil$ pages. In a **heap file**, records are stored in no particular order: inserting is cheap, but finding one value means a **full scan** of every page.

## B+ tree indexes

The standard index is a **B+ tree**, a variant of the B-tree:

- Each node is a page holding hundreds of keys, so the **fan-out** $f$ is large.
- All keys appear in the **leaves**, which are linked left to right.
- The tree is balanced: every lookup goes root → leaf, about $\lceil \log_f n \rceil$ levels.

With $f = 500$, four levels cover over 60 billion keys. An equality search reads one page per level plus the data page. Because leaves are linked and sorted, B+ trees also answer **range queries** (`BETWEEN`, `<`, `>`), `ORDER BY` and prefix searches like `LIKE 'Kim%'`.

## Hash indexes

A **hash index** puts keys into buckets by a hash function: an equality search reads about one bucket page. But hashing scatters neighbouring values, so it cannot help with ranges or sorting.

## Clustered vs unclustered

A **clustered** index stores the table's rows in index order (often by primary key), so a range of $k$ matching rows sits on about $k / \text{bf}$ consecutive pages. An **unclustered** (secondary) index points to rows scattered across the file: up to $k$ page reads. A table can have only one clustered index but many unclustered ones.

Indexes are not free: each insert, update and delete must update every index, and they use space. Index the columns used in frequent `WHERE`, `JOIN` and `ORDER BY` clauses.

```sql
CREATE INDEX idx_student_city ON Student(city);
```

## Worked example

1,000,000 records of 200 bytes on 4096-byte pages: $\lfloor 4096/200 \rfloor = 20$ per page, so 50,000 pages. A full scan reads 50,000 pages. A B+ tree with fan-out 200 has 3 levels ($200^3 = 8$ million $\ge 10^6$), so an equality lookup reads 3 + 1 = 4 pages.

## Recap

- Cost ≈ page reads; blocking factor $\lfloor P/r \rfloor$; pages $\lceil n/\text{bf} \rceil$.
- B+ tree: high fan-out, linked sorted leaves; equality and ranges.
- Hash index: equality only.
- Clustered: rows in index order (one per table); unclustered: pointers.

## Check yourself

### What mostly determines a query's cost on disk?
- [ ] The number of columns
- [x] The number of pages read
- [ ] The length of the SQL text
Why: Page I/O is far slower than in-memory work.

### Which index type can answer `WHERE age BETWEEN 20 AND 30`?
- [x] A B+ tree
- [ ] A hash index
- [ ] Neither
Why: B+ tree leaves are sorted and linked.

### How many clustered indexes can a table have?
- [ ] Any number
- [x] One
- [ ] None
Why: Rows can be physically sorted in only one order.

## Final test

### Pages are [[P]] bytes and records are [[r]] bytes (records don't span pages). How many records fit on one page?
Given: P = one of 4096, 8192; r = one of 100, 150, 300, 400, 600
- [x] [[floor(P/r)]]
- [ ] [[ceil(P/r)]]
- [ ] [[floor(P/(2*r))]]
- [ ] [[floor(P/r) + 2]]
Why: $\lfloor [[P]] / [[r]] \rfloor = [[floor(P/r)]]$; the leftover bytes can't hold another whole record.

### A heap file holds [[n]] records, [[b]] per page. How many pages does a full scan read?
Given: n = 1000..100000; b = 10..50
Require: n % b != 0
- [x] [[ceil(n/b)]]
- [ ] [[floor(n/b)]]
- [ ] [[n]]
- [ ] [[b]]
Why: $\lceil [[n]] / [[b]] \rceil = [[ceil(n/b)]]$: the last page is only partly full but must still be read.

### A B+ tree has fan-out [[f]] and indexes $10^{[[e]]}$ keys. About how many levels does it need?
Given: f = one of 100, 200, 500; e = 6..9; n = 10^e; L = 1 + (n > f) + (n > f^2) + (n > f^3) + (n > f^4)
- [x] [[L]]
- [ ] [[L + 1]]
- [ ] [[L + 3]]
- [ ] [[pick(e - 6, 20, 24, 27, 30)]]
Why: $[[f]]^{[[L]]} \ge 10^{[[e]]}$ but $[[f]]^{[[L - 1]]}$ is smaller, so [[L]] levels. A binary tree would need about [[pick(e - 6, 20, 24, 27, 30)]].

### A table fills [[p]] pages. A B+ tree on its unique key has [[h]] levels. How many pages does an equality search on that key read with the index?
Given: p = one of 1000, 5000, 20000; h = 2..4
- [x] [[h + 1]]
- [ ] [[p]]
- [ ] [[h]]
- [ ] [[p/2]]
Why: One page per index level, then the data page: $[[h]] + 1 = [[h + 1]]$. Without the index: up to [[p]] pages.

### Which indexes on the column help the query `[[pick(t, "WHERE student_id = 42", "WHERE age BETWEEN 20 AND 30", "ORDER BY name", "WHERE email = 'kim@cau.ac.kr'", "WHERE name LIKE '%son'", "WHERE price > 100", "WHERE name LIKE 'Kim%'")]]`?
Given: t = 0..6; L = pick(t, 1, 0, 0, 1, 2, 0, 0)
- [x] [[pick(L, "A B+ tree helps; a hash index doesn't", "Both a hash index and a B+ tree help", "Neither index helps", "Only a hash index helps")]]
- [ ] [[pick((L + 1) % 4, "A B+ tree helps; a hash index doesn't", "Both a hash index and a B+ tree help", "Neither index helps", "Only a hash index helps")]]
- [ ] [[pick((L + 2) % 4, "A B+ tree helps; a hash index doesn't", "Both a hash index and a B+ tree help", "Neither index helps", "Only a hash index helps")]]
- [ ] [[pick((L + 3) % 4, "A B+ tree helps; a hash index doesn't", "Both a hash index and a B+ tree help", "Neither index helps", "Only a hash index helps")]]
Why: Hashing handles only equality. Sorted B+ tree leaves also handle ranges, sorting and prefixes. A leading % wildcard defeats both.

### A range query matches [[k]] rows, and [[b]] rows fit on a page. About how many data pages does it read through a [[pick(t, "clustered", "unclustered")]] index?
Given: t = 0..1; b = one of 10, 20, 50; j = 5..50; k = b*j
- [x] [[pick(t, j, k)]]
- [ ] [[pick(t, k, j)]]
- [ ] [[k*b]]
- [ ] [[b]]
Why: Clustered: matching rows are stored together, so $[[k]]/[[b]] = [[j]]$ pages. Unclustered: each row may be on a different page, up to [[k]].

### What is a heap file?
- [ ] A file organised as a binary heap
- [x] A file with records in no particular order
- [ ] A sorted file
- [ ] An index file
Why: Inserts are cheap; searches need full scans.

### Why do B+ trees have high fan-out?
- [ ] To use more memory
- [x] Each node fills a page with many keys, keeping the tree only a few levels deep
- [ ] Because keys are long
- [ ] To make them unbalanced
Why: Fewer levels mean fewer page reads.

### Where are all the keys of a B+ tree stored?
- [x] In the linked leaves
- [ ] Only in the root
- [ ] In random nodes
- [ ] Only in internal nodes
Why: Internal nodes just guide the search.

### What is a cost of adding an index?
- [ ] Slower SELECT queries
- [x] Slower inserts, updates and deletes, and extra storage
- [ ] Data becomes read-only
- [ ] The table loses its primary key
Why: Every index must be kept up to date.

### Which columns are good candidates for indexing?
- [ ] Columns never used in queries
- [x] Columns often used in WHERE, JOIN and ORDER BY
- [ ] Every column
- [ ] Only text columns
Why: That is where indexes save page reads.

### What is the blocking factor?
- [ ] The number of indexes
- [x] The number of records that fit on one page
- [ ] The number of locks
- [ ] The page size in bits
Why: $\lfloor P/r \rfloor$.

### Why can a hash index not answer a range query?
- [ ] It is too slow to build
- [x] Hashing scatters neighbouring values into unrelated buckets
- [ ] It only stores text
- [ ] It has no buckets
Why: Order is lost.

### What does a secondary (unclustered) index store?
- [ ] The rows in sorted order
- [x] Keys with pointers to rows stored elsewhere
- [ ] Nothing until queried
- [ ] Only NULLs
Why: A table can have many of them.
