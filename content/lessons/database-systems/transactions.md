---
title: Transactions
word: transaction
week: 12
topic: ACID properties, schedules and serialisability
tier: full
minutes: 6
---
## Core idea

A bank transfer is two updates: take money from one account, add it to another. If the system crashes between them, or another user reads in between, money appears or vanishes. A **transaction** groups operations into one logical unit that the DBMS treats as all-or-nothing and isolated from others.

```sql
BEGIN;
UPDATE Account SET balance = balance - 100 WHERE id = 1;
UPDATE Account SET balance = balance + 100 WHERE id = 2;
COMMIT;      -- or ROLLBACK to undo everything since BEGIN
```

## ACID

- **Atomicity**: all of the transaction happens or none of it does (undo on failure).
- **Consistency**: a transaction takes the database from one valid state to another; constraints hold after commit.
- **Isolation**: concurrent transactions don't see each other's unfinished work; the result is as if they ran one at a time.
- **Durability**: once committed, changes survive crashes (they are in the log on disk).

## Schedules

A **schedule** is the order in which the operations of concurrent transactions run, written like $R_1(A)\ W_2(A)$: transaction 1 reads $A$, then transaction 2 writes $A$. A **serial** schedule runs transactions one after another; $n$ transactions have $n!$ serial orders. Interleaving gives better throughput, but only some interleavings are safe.

## Conflicts and serialisability

Two operations **conflict** if they belong to different transactions, touch the same item, and at least one is a write: read–write, write–read or write–write. Two reads never conflict.

A schedule is **conflict-serialisable** if swapping non-conflicting neighbours can turn it into a serial schedule. Test it with a **precedence graph**: a node per transaction and an edge $T_i \to T_j$ whenever an operation of $T_i$ conflicts with a *later* operation of $T_j$. The schedule is conflict-serialisable exactly when the graph has **no cycle**, and a topological order of the graph gives an equivalent serial order.

## What goes wrong without isolation

- **Lost update**: two transactions read the same value and both write; one write is lost.
- **Dirty read**: reading data written by a transaction that later rolls back.
- **Non-repeatable read**: reading the same row twice and getting different values because another transaction updated it in between.
- **Phantom**: re-running a query returns new rows inserted by another transaction.

SQL's **isolation levels** trade safety for speed: `READ UNCOMMITTED`, `READ COMMITTED` (no dirty reads), `REPEATABLE READ` (also no non-repeatable reads) and `SERIALIZABLE` (none of these problems).

## Worked example

$R_1(A)\ W_2(A)\ R_2(B)\ W_1(B)$: $R_1(A)$ before $W_2(A)$ gives $T_1 \to T_2$; $R_2(B)$ before $W_1(B)$ gives $T_2 \to T_1$. The graph has a cycle, so the schedule is **not** conflict-serialisable.

## Recap

- Transactions: `BEGIN` … `COMMIT`/`ROLLBACK`; ACID.
- Conflict: different transactions, same item, at least one write.
- Precedence graph acyclic ⇔ conflict-serialisable.
- Anomalies: lost update, dirty read, non-repeatable read, phantom.

## Check yourself

### Which ACID property says committed data survives a crash?
- [ ] Atomicity
- [ ] Isolation
- [x] Durability
Why: The log on disk makes it permanent.

### Do two reads of the same item by different transactions conflict?
- [ ] Yes
- [x] No
- [ ] Only if they read different values
Why: Reads don't change anything, so their order doesn't matter.

### When is a schedule conflict-serialisable?
- [x] When its precedence graph has no cycle
- [ ] When it has no writes
- [ ] When it runs fast
Why: A topological order gives the equivalent serial schedule.

## Final test

### Which ACID property guarantees this: [[pick(t, "if the power fails halfway through a transfer, neither account changes", "after a committed order, the stock count is never negative", "a report never sees half of another user's transfer", "a confirmed booking is still there after the server restarts", "a failed batch of 100 inserts leaves no rows behind", "a foreign key still matches after every commit", "two clerks updating at once get the same result as one after the other", "a committed payment survives a disk-cache crash")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Atomicity", "Consistency", "Isolation", "Durability")]]
- [ ] [[pick((L + 1) % 4, "Atomicity", "Consistency", "Isolation", "Durability")]]
- [ ] [[pick((L + 2) % 4, "Atomicity", "Consistency", "Isolation", "Durability")]]
- [ ] [[pick((L + 3) % 4, "Atomicity", "Consistency", "Isolation", "Durability")]]
Why: Atomicity = all or nothing; consistency = rules hold; isolation = no interference; durability = commits persist.

### How many different serial schedules are there for [[n]] transactions?
Given: n = 3..7
- [x] [[pick(n - 3, 6, 24, 120, 720, 5040)]]
- [ ] [[2^n]]
- [ ] [[n]]
- [ ] [[n^n]]
Why: Serial orders are permutations: $[[n]]! = [[pick(n - 3, 6, 24, 120, 720, 5040)]]$.

### $T_1$ has [[a]] operations and $T_2$ has [[b]]. Keeping each transaction's own order, how many different schedules interleave them?
Given: a = 2..4; b = 2..4; C = pick(a + b, 1, 1, 2, 6, 24, 120, 720, 5040, 40320)/(pick(a, 1, 1, 2, 6, 24)*pick(b, 1, 1, 2, 6, 24))
- [x] [[C]]
- [ ] [[pick(a + b, 1, 1, 2, 6, 24, 120, 720, 5040, 40320)]]
- [ ] [[a*b]]
- [ ] 2
Why: Choose which [[a]] of the [[a + b]] positions belong to $T_1$: $\binom{[[a + b]]}{[[a]]} = [[C]]$. Only 2 of them are serial.

### Do these operations conflict: $[[pick(t, "R_1(X),\ W_2(X)", "R_1(X),\ R_2(X)", "W_1(X),\ W_2(Y)", "W_1(X),\ W_2(X)", "W_1(X),\ R_2(X)", "R_1(X),\ W_1(X)")]]$?
Given: t = 0..5; L = pick(t, 0, 2, 2, 1, 0, 2)
- [x] [[pick(L, "Yes: a read–write conflict", "Yes: a write–write conflict", "No", "Yes: a read–read conflict")]]
- [ ] [[pick((L + 1) % 4, "Yes: a read–write conflict", "Yes: a write–write conflict", "No", "Yes: a read–read conflict")]]
- [ ] [[pick((L + 2) % 4, "Yes: a read–write conflict", "Yes: a write–write conflict", "No", "Yes: a read–read conflict")]]
- [ ] [[pick((L + 3) % 4, "Yes: a read–write conflict", "Yes: a write–write conflict", "No", "Yes: a read–read conflict")]]
Why: A conflict needs different transactions, the same item, and at least one write. Reads never conflict with reads.

### Is the schedule $[[pick(t, "R_1(A)\ W_2(A)\ R_2(B)\ W_1(B)", "R_1(A)\ W_1(A)\ R_2(A)\ W_2(A)", "R_2(A)\ W_1(A)\ W_2(B)\ R_1(B)", "W_1(A)\ R_2(A)\ W_2(B)\ R_1(B)", "R_1(A)\ R_2(A)\ W_1(B)\ W_2(C)")]]$ conflict-serialisable?
Given: t = 0..4; L = pick(t, 2, 0, 1, 2, 3)
- [x] [[pick(L, "Yes, equivalent to T1 then T2", "Yes, equivalent to T2 then T1", "No; the precedence graph has a cycle", "Yes, equivalent to either serial order")]]
- [ ] [[pick((L + 1) % 4, "Yes, equivalent to T1 then T2", "Yes, equivalent to T2 then T1", "No; the precedence graph has a cycle", "Yes, equivalent to either serial order")]]
- [ ] [[pick((L + 2) % 4, "Yes, equivalent to T1 then T2", "Yes, equivalent to T2 then T1", "No; the precedence graph has a cycle", "Yes, equivalent to either serial order")]]
- [ ] [[pick((L + 3) % 4, "Yes, equivalent to T1 then T2", "Yes, equivalent to T2 then T1", "No; the precedence graph has a cycle", "Yes, equivalent to either serial order")]]
Why: Draw an edge $T_i \to T_j$ for each conflicting pair in time order. A cycle means not serialisable; with no conflicts at all, any order works.

### Which problem is this: [[pick(t, "T2 reads a price that T1 wrote and then rolled back", "T1 reads a balance twice and gets two different values because T2 updated it", "T1 counts the students in a course twice and T2 enrolled a new one in between", "T1 and T2 both read stock = 10, and both write stock - 1 = 9", "a report uses a salary from a transaction that later aborts", "T1 reads an address, T2 changes it and commits, T1 reads it again")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 3, 0, 1)
- [x] [[pick(L, "Dirty read", "Non-repeatable read", "Phantom", "Lost update")]]
- [ ] [[pick((L + 1) % 4, "Dirty read", "Non-repeatable read", "Phantom", "Lost update")]]
- [ ] [[pick((L + 2) % 4, "Dirty read", "Non-repeatable read", "Phantom", "Lost update")]]
- [ ] [[pick((L + 3) % 4, "Dirty read", "Non-repeatable read", "Phantom", "Lost update")]]
Why: Dirty = uncommitted data; non-repeatable = a row changed between reads; phantom = new rows appear; lost update = one write overwrites another.

### What does ROLLBACK do?
- [ ] Commits the changes
- [x] Undoes every change made since the transaction began
- [ ] Restarts the server
- [ ] Deletes the table
Why: Atomicity in action.

### What is a serial schedule?
- [x] One where transactions run one after another without interleaving
- [ ] One with no writes
- [ ] One that is sorted by item
- [ ] One that runs in parallel
Why: Serial schedules are always correct but slow.

### Why do DBMSs interleave transactions?
- [ ] To cause conflicts
- [x] For better throughput: one can use the CPU while another waits for disk
- [ ] Because SQL requires it
- [ ] To save memory
Why: Safe interleavings give the speed without the anomalies.

### Which isolation level prevents dirty, non-repeatable and phantom reads?
- [ ] READ UNCOMMITTED
- [ ] READ COMMITTED
- [ ] REPEATABLE READ
- [x] SERIALIZABLE
Why: It behaves as if transactions ran one at a time.

### What does READ COMMITTED prevent?
- [x] Dirty reads
- [ ] Phantoms
- [ ] Non-repeatable reads
- [ ] Nothing
Why: It only ever shows committed data, but that data can change between reads.

### What does an edge $T_1 \to T_2$ in a precedence graph mean?
- [ ] $T_1$ is faster
- [x] An operation of $T_1$ conflicts with a later operation of $T_2$
- [ ] $T_2$ was aborted
- [ ] They touch different items
Why: In any equivalent serial order, $T_1$ must come first.

### Which ACID property is mainly the application's and schema's responsibility?
- [ ] Atomicity
- [x] Consistency
- [ ] Isolation
- [ ] Durability
Why: The DBMS enforces declared constraints, but the transaction's logic must be correct.

### How does a DBMS make commits durable?
- [ ] By keeping them only in memory
- [x] By writing log records to stable storage before confirming the commit
- [ ] By emailing the DBA
- [ ] By locking the table forever
Why: After a crash, the log is replayed.

### What is a transaction?
- [ ] A single SQL keyword
- [x] A sequence of operations treated as one indivisible unit
- [ ] A table of payments
- [ ] An index
Why: It either commits as a whole or rolls back as a whole.

### Why is a lower isolation level sometimes chosen?
- [ ] It is always safer
- [x] It allows more concurrency and speed when some anomalies are acceptable
- [ ] It uses less disk space
- [ ] It's required for SELECT
Why: It's a trade-off between safety and throughput.
