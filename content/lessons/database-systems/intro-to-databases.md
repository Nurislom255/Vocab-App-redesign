---
title: Introduction to databases
word: database management system
week: 1
topic: Files vs databases, DBMS architecture, data models, users and roles
tier: full
minutes: 5
---
## Core idea

A **database** is an organised collection of related data; a **database management system** (DBMS) is the software that stores it, answers questions about it and protects it. PostgreSQL, MySQL, SQLite (inside every phone) and Oracle are DBMSs. Banks, shops, universities and this app all keep their data in one.

## Why not just files?

Early programs kept data in their own files. That causes problems:

- **Redundancy and inconsistency**: the same address copied into five files, updated in only three.
- **Hard access**: every new question needs a new program.
- **Concurrency**: two clerks update the same balance at once and one update is lost.
- **Integrity and security**: rules ("balance ≥ 0") and permissions are buried in code.
- **Crashes**: a failure halfway through a transfer leaves money missing.

A DBMS solves these centrally: one copy of each fact, a query language, concurrency control, constraints, access rights and recovery.

## Levels and independence

The **three-schema architecture** separates:

- the **external level**: views tailored to each group of users;
- the **conceptual (logical) level**: all tables, columns and constraints;
- the **internal (physical) level**: files, pages and indexes on disk.

This gives **data independence**: the storage can change (a new index) without changing the logical schema, and the logical schema can grow (a new column) without breaking existing views and programs.

## Languages and people

SQL has parts: **DDL** defines structure (`CREATE`, `ALTER`, `DROP`), **DML** works with data (`SELECT`, `INSERT`, `UPDATE`, `DELETE`), **DCL** controls rights (`GRANT`, `REVOKE`) and **TCL** controls transactions (`COMMIT`, `ROLLBACK`).

People around a database include the **database administrator** (DBA: security, backups, tuning), **database designers** (the schema), **application programmers** (code that uses it) and **end users**.

## Worked example

Two clerks both read a balance of 500. Clerk 1 deposits 100 and writes 600; clerk 2 withdraws 50 and writes 450. The deposit is lost: a **lost update**. A DBMS prevents it by making the second clerk wait.

## Recap

- DBMS: one shared, consistent, protected store with a query language.
- Files suffer redundancy, poor access, concurrency and crash problems.
- External, conceptual, internal levels give data independence.
- DDL, DML, DCL, TCL; DBA, designers, programmers, end users.

## Check yourself

### What is data redundancy?
- [x] The same fact stored in several places
- [ ] A backup copy for recovery
- [ ] Data that is never used
Why: Redundant copies can disagree after an update.

### Which level describes files and indexes on disk?
- [ ] External
- [ ] Conceptual
- [x] Internal
Why: The internal (physical) level is about storage.

### Which SQL command is part of the DDL?
- [x] `CREATE TABLE`
- [ ] `SELECT`
- [ ] `GRANT`
Why: DDL defines structure.

## Final test

### Which level of the three-schema architecture does this belong to: [[pick(t, "a new index on the Students table", "the list of all tables and their columns", "a view that shows lecturers only their own students", "how records are laid out in disk pages", "a foreign-key constraint between two tables", "a simplified view for the finance office")]]?
Given: t = 0..5; L = pick(t, 2, 1, 0, 2, 1, 0)
- [x] [[pick(L, "External (view) level", "Conceptual (logical) level", "Internal (physical) level", "Network level")]]
- [ ] [[pick((L + 1) % 4, "External (view) level", "Conceptual (logical) level", "Internal (physical) level", "Network level")]]
- [ ] [[pick((L + 2) % 4, "External (view) level", "Conceptual (logical) level", "Internal (physical) level", "Network level")]]
- [ ] [[pick((L + 3) % 4, "External (view) level", "Conceptual (logical) level", "Internal (physical) level", "Network level")]]
Why: External = what groups of users see; conceptual = all tables and constraints; internal = storage. There is no "network level" in the architecture.

### Which part of SQL does `[[pick(t, "CREATE TABLE", "INSERT", "GRANT", "COMMIT", "ALTER TABLE", "UPDATE", "REVOKE", "ROLLBACK", "DROP TABLE", "DELETE")]]` belong to?
Given: t = 0..9; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1)
- [x] [[pick(L, "DDL (data definition)", "DML (data manipulation)", "DCL (data control)", "TCL (transaction control)")]]
- [ ] [[pick((L + 1) % 4, "DDL (data definition)", "DML (data manipulation)", "DCL (data control)", "TCL (transaction control)")]]
- [ ] [[pick((L + 2) % 4, "DDL (data definition)", "DML (data manipulation)", "DCL (data control)", "TCL (transaction control)")]]
- [ ] [[pick((L + 3) % 4, "DDL (data definition)", "DML (data manipulation)", "DCL (data control)", "TCL (transaction control)")]]
Why: DDL: CREATE, ALTER, DROP. DML: SELECT, INSERT, UPDATE, DELETE. DCL: GRANT, REVOKE. TCL: COMMIT, ROLLBACK.

### Who is mainly responsible for this: [[pick(t, "taking nightly backups and granting access rights", "drawing the ER diagram and choosing the tables", "writing the web app code that runs SQL queries", "looking up their exam results in the student portal", "tuning the server when queries get slow", "deciding which columns each table needs")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 3, 0, 1)
- [x] [[pick(L, "The database administrator", "The database designer", "The application programmer", "The end user")]]
- [ ] [[pick((L + 1) % 4, "The database administrator", "The database designer", "The application programmer", "The end user")]]
- [ ] [[pick((L + 2) % 4, "The database administrator", "The database designer", "The application programmer", "The end user")]]
- [ ] [[pick((L + 3) % 4, "The database administrator", "The database designer", "The application programmer", "The end user")]]
Why: The DBA runs and protects the system, designers shape the schema, programmers write applications, and end users use them.

### A file system keeps each of [[c]] customers' addresses ([[b]] bytes each) in [[k]] separate files. How many bytes are wasted on duplicate copies?
Given: c = one of 1000, 2000, 5000; b = one of 40, 60, 80, 100; k = 2..5
- [x] [[c*b*(k - 1)]]
- [ ] [[c*b*k]]
- [ ] [[c*b]]
- [ ] [[b*(k - 1)]]
Why: Only one copy is needed; the other $[[k - 1]]$ are redundant: $[[c]] \times [[b]] \times [[k - 1]] = [[c*b*(k - 1)]]$.

### Two clerks both read a balance of [[B]]. Clerk 1 adds [[x]] and writes the result; then clerk 2, working from what they read, subtracts [[y]] and writes. With no concurrency control, what is stored?
Given: B = one of 300, 500, 800, 1000; x = one of 50, 100, 150, 200; y = one of 20, 40, 60, 80
- [x] [[B - y]]
- [ ] [[B + x - y]]
- [ ] [[B + x]]
- [ ] [[B]]
Why: Clerk 2 overwrites clerk 1's result with $[[B]] - [[y]] = [[B - y]]$: the deposit is lost. The correct balance would be [[B + x - y]].

### Which is a problem with storing data in separate application files?
- [x] The same data gets copied and the copies can disagree
- [ ] Files cannot store numbers
- [ ] Files are always slower than databases
- [ ] Files cannot be backed up
Why: Redundancy leads to inconsistency.

### What is physical data independence?
- [ ] Data stored on several computers
- [x] Changing storage or indexes without changing the logical schema
- [ ] Users not needing passwords
- [ ] Data that has no relationships
Why: The internal level can change while tables stay the same.

### What is logical data independence?
- [x] Changing the conceptual schema without breaking external views and programs
- [ ] Storing data in different files
- [ ] Each user having their own database
- [ ] Not using SQL
Why: For example, adding a column shouldn't break existing queries.

### What does a DBMS do when the power fails halfway through a money transfer?
- [ ] Leaves the money missing
- [x] Uses its recovery log to undo or finish the transfer
- [ ] Deletes the database
- [ ] Asks the user what happened
Why: Recovery keeps the database consistent after crashes.

### What is a data model?
- [x] A set of concepts for describing data, relationships and constraints
- [ ] A sample of the data
- [ ] A printed report
- [ ] A type of disk
Why: The relational model, for example, describes data as tables.

### What is metadata in a DBMS?
- [ ] Deleted data
- [x] Data about the data: table names, column types, constraints
- [ ] Very large data
- [ ] Encrypted data
Why: It is stored in the system catalog.

### Which is an example of an integrity constraint?
- [ ] A backup schedule
- [x] An account balance may never be negative
- [ ] A user's password
- [ ] A disk's size
Why: The DBMS rejects changes that break it.

### Which is a DBMS?
- [x] PostgreSQL
- [ ] Python
- [ ] HTML
- [ ] Linux
Why: MySQL, SQLite and Oracle are others.

### Why does a DBMS control concurrent access?
- [ ] To make queries slower
- [x] So simultaneous users don't overwrite each other's changes
- [ ] To allow only one user at a time ever
- [ ] To save disk space
Why: Without it, updates can be lost.

### What is a view?
- [ ] A copy of the whole database
- [x] A virtual table, defined by a query, that shows part of the data
- [ ] A screenshot of a table
- [ ] An index
Why: Views make up the external level.
