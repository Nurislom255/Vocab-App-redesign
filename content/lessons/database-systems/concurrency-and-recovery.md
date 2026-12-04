---
title: Concurrency control and recovery
word: two-phase locking
week: 13
topic: Locking, two-phase locking, deadlocks, logging and recovery
tier: hard
minutes: 7
---
## Core idea

Last week defined what a correct concurrent execution is (serialisable) and what commit promises (atomic and durable). This week is about **how** a DBMS delivers both: **locks** keep transactions from interfering, and a **log** lets the system undo unfinished work and redo committed work after a crash.

## Locks

Before reading an item a transaction takes a **shared (S) lock**; before writing, an **exclusive (X) lock**. Many transactions can share S locks on an item, but an X lock excludes everyone else:

| held \ requested | S | X |
|---|---|---|
| S | granted | wait |
| X | wait | wait |

## Two-phase locking

Locks alone are not enough: releasing a lock too early lets another transaction slip in between. **Two-phase locking (2PL)** requires each transaction to have a **growing phase**, in which it only acquires locks, followed by a **shrinking phase**, in which it only releases them. Once it has released any lock it may never acquire another. 2PL guarantees conflict-serialisable schedules.

**Strict 2PL** holds all X locks until commit or abort. That prevents dirty reads and **cascading aborts** (one abort forcing others that read its data to abort too), which is why real systems use it.

## Deadlocks

Locks can cause **deadlock**: $T_1$ holds $A$ and waits for $B$ while $T_2$ holds $B$ and waits for $A$. Two strategies:

- **Detection**: keep a **waits-for graph** with an edge $T_i \to T_j$ when $T_i$ waits for a lock held by $T_j$. A cycle is a deadlock; abort one transaction in it (the **victim**).
- **Prevention** with timestamps (older = smaller timestamp). When $T_i$ requests a lock held by $T_j$:
  - **wait-die**: if $T_i$ is older it waits; otherwise $T_i$ dies (aborts and restarts with its old timestamp).
  - **wound-wait**: if $T_i$ is older it wounds $T_j$ (aborts it); otherwise $T_i$ waits.

Either way, waits only go in one direction of age, so no cycle can form.

## Logging and recovery

The DBMS writes a **log** of every change: `<T, item, old value, new value>`, plus `<T start>` and `<T commit>` records. The **write-ahead logging (WAL)** rule says a change's log record must reach disk **before** the changed page does, and all of a transaction's log records must be on disk before its commit is confirmed.

After a crash, recovery (as in the ARIES algorithm) scans the log:

- **Redo** every logged change, to restore committed work that never reached the data pages.
- **Undo** the changes of transactions with no commit record, using the old values.

**Checkpoints** periodically flush pages and record active transactions, so recovery need only scan the log from the last checkpoint.

## Worked example

Log at a crash: `<T1 start> <T1, A, 10, 20> <T2 start> <T2, B, 5, 8> <T1 commit> <T3 start> <T3, C, 1, 2>`. T1 committed: redo it (A = 20). T2 and T3 did not: undo them (B back to 5, C back to 1).

## Recap

- S locks share; X locks exclude.
- 2PL: growing then shrinking; strict 2PL holds X locks to commit.
- Deadlock: cycle in waits-for graph; wait-die and wound-wait prevent cycles.
- WAL: log before data; after a crash, redo committed, undo uncommitted.

## Check yourself

### Can two transactions hold S locks on the same item at once?
- [x] Yes
- [ ] No
- [ ] Only if one is older
Why: Readers don't interfere with each other.

### What does 2PL forbid?
- [ ] Holding two locks
- [x] Acquiring a lock after releasing any lock
- [ ] Reading after writing
Why: The growing phase must end before the shrinking phase starts.

### What does the write-ahead logging rule require?
- [x] Log records reach disk before the data pages they describe
- [ ] Data pages are written before the log
- [ ] The log is kept only in memory
Why: Otherwise a crash could leave a change that can't be undone.

## Final test

### Does this lock sequence for one transaction follow two-phase locking: [[pick(t, "lock A, lock B, unlock A, unlock B", "lock A, unlock A, lock B, unlock B", "lock A, lock B, unlock B, lock C, unlock A, unlock C", "lock A, lock B, lock C, unlock C, unlock B, unlock A", "lock B, lock A, unlock A, unlock B", "lock A, unlock A, lock A, unlock A")]]?
Given: t = 0..5; L = pick(t, 0, 1, 1, 0, 0, 1)
- [x] [[pick(L, "Yes: all locks are acquired before any is released", "No: it acquires a lock after releasing one")]]
- [ ] [[pick(1 - L, "Yes: all locks are acquired before any is released", "No: it acquires a lock after releasing one")]]
- [ ] No: locks must be released in the order they were taken
- [ ] No: a transaction may hold only one lock at a time
Why: 2PL only cares that no lock is acquired after the first release; the order of releases doesn't matter.

### $T_1$ holds an [[pick(h, "S", "X")]] lock on item A. $T_2$ requests an [[pick(r, "S", "X")]] lock on A. What happens?
Given: h = 0..1; r = 0..1; L = if(h + r == 0, 0, 1)
- [x] [[pick(L, "It is granted at once", "T2 must wait until T1 releases its lock")]]
- [ ] [[pick(1 - L, "It is granted at once", "T2 must wait until T1 releases its lock")]]
- [ ] T1 is aborted immediately
- [ ] Both locks are turned into X locks
Why: Only shared with shared is compatible; any combination involving X must wait.

### The waits-for graph has the edges [[pick(t, "T1 → T2, T2 → T3", "T1 → T2, T2 → T1", "T1 → T2, T2 → T3, T3 → T1", "T1 → T2, T3 → T2", "T1 → T2, T2 → T3, T3 → T2")]]. Is there a deadlock?
Given: t = 0..4; L = pick(t, 0, 1, 3, 0, 2)
- [x] [[pick(L, "No deadlock", "Yes, between T1 and T2", "Yes, between T2 and T3", "Yes, among T1, T2 and T3")]]
- [ ] [[pick((L + 1) % 4, "No deadlock", "Yes, between T1 and T2", "Yes, between T2 and T3", "Yes, among T1, T2 and T3")]]
- [ ] [[pick((L + 2) % 4, "No deadlock", "Yes, between T1 and T2", "Yes, between T2 and T3", "Yes, among T1, T2 and T3")]]
- [ ] [[pick((L + 3) % 4, "No deadlock", "Yes, between T1 and T2", "Yes, between T2 and T3", "Yes, among T1, T2 and T3")]]
Why: A deadlock is a cycle in the waits-for graph; the transactions on the cycle are deadlocked.

### Using [[pick(s, "wait-die", "wound-wait")]], $T_i$ (timestamp [[a]]) requests a lock held by $T_j$ (timestamp [[b]]). What happens? (Smaller timestamp = older.)
Given: s = 0..1; a = 1..20; b = 1..20; L = if(s == 0, if(a < b, 0, 1), if(a < b, 2, 0))
Require: a != b
- [x] [[pick(L, "The requester waits", "The requester is aborted (dies)", "The holder is aborted (wounded)", "Both are aborted")]]
- [ ] [[pick((L + 1) % 4, "The requester waits", "The requester is aborted (dies)", "The holder is aborted (wounded)", "Both are aborted")]]
- [ ] [[pick((L + 2) % 4, "The requester waits", "The requester is aborted (dies)", "The holder is aborted (wounded)", "Both are aborted")]]
- [ ] [[pick((L + 3) % 4, "The requester waits", "The requester is aborted (dies)", "The holder is aborted (wounded)", "Both are aborted")]]
Why: $T_i$ is [[if(a < b, "older", "younger")]]. Wait-die: older waits, younger dies. Wound-wait: older wounds the holder, younger waits.

### At a crash, T1, T2 and T3 had all started and written data; [[pick(t, "T1 and T3", "T1 and T2", "only T2", "all three")]] had committed. What does undo/redo recovery do?
Given: t = 0..3
- [x] [[pick(t, "Redo T1 and T3; undo T2", "Redo T1 and T2; undo T3", "Redo T2; undo T1 and T3", "Redo T1, T2 and T3; undo nothing")]]
- [ ] [[pick((t + 1) % 4, "Redo T1 and T3; undo T2", "Redo T1 and T2; undo T3", "Redo T2; undo T1 and T3", "Redo T1, T2 and T3; undo nothing")]]
- [ ] [[pick((t + 2) % 4, "Redo T1 and T3; undo T2", "Redo T1 and T2; undo T3", "Redo T2; undo T1 and T3", "Redo T1, T2 and T3; undo nothing")]]
- [ ] [[pick((t + 3) % 4, "Redo T1 and T3; undo T2", "Redo T1 and T2; undo T3", "Redo T2; undo T1 and T3", "Redo T1, T2 and T3; undo nothing")]]
Why: Committed transactions are redone (their changes may not have reached disk); those without a commit record are undone.

### Which lock does a transaction need before writing an item?
- [ ] A shared lock
- [x] An exclusive lock
- [ ] No lock
- [ ] A read lock
Why: Writers must keep everyone else out.

### What does strict 2PL add to basic 2PL?
- [x] Exclusive locks are held until commit or abort
- [ ] All locks are taken at the start
- [ ] No shared locks are allowed
- [ ] Locks are released randomly
Why: Nobody can read uncommitted data, so there are no cascading aborts.

### What is a cascading abort?
- [ ] An abort that frees all locks
- [x] One transaction's abort forcing others that read its uncommitted data to abort
- [ ] Aborting the oldest transaction
- [ ] A crash of the whole server
Why: Strict 2PL prevents it.

### What is a deadlock?
- [ ] A transaction that runs forever
- [x] Transactions each waiting for locks held by the others, so none can proceed
- [ ] A locked table
- [ ] A failed commit
Why: It shows up as a cycle in the waits-for graph.

### How is a detected deadlock resolved?
- [ ] Restart the server
- [x] Abort one transaction in the cycle (the victim)
- [ ] Wait longer
- [ ] Remove all locks
Why: Its locks are released and the rest can continue.

### What does a log record of an update contain?
- [ ] Only the new value
- [x] The transaction, the item, the old value and the new value
- [ ] Only the SQL text
- [ ] The user's password
Why: Old values allow undo; new values allow redo.

### Why are checkpoints taken?
- [ ] To lock tables
- [x] So recovery only needs to scan the log from the last checkpoint
- [ ] To delete old data
- [ ] To speed up queries
Why: Pages up to that point are already on disk.

### Why must committed transactions be redone after a crash?
- [ ] They never happened
- [x] Their changed pages might still have been only in memory
- [ ] To check the SQL
- [ ] To release locks
Why: Durability means commits survive crashes.

### Which property does 2PL guarantee?
- [ ] No deadlocks
- [x] Conflict-serialisable schedules
- [ ] No waiting
- [ ] No aborts
Why: 2PL can still deadlock; it guarantees correctness, not progress.

### In wait-die, what happens to a transaction that "dies"?
- [ ] It is deleted forever
- [x] It aborts and restarts later with its original timestamp
- [ ] It gets a new, younger timestamp
- [ ] It waits forever
Why: Keeping its timestamp lets it grow older and eventually win.
