---
title: Procedural SQL
word: stored procedure
week: 5
topic: Stored procedures, user-defined functions, triggers and when to use them
tier: full
minutes: 6
---
## Core idea

Plain SQL describes *what* data you want. Sometimes logic must run *inside* the database: transfer money between accounts in one step, keep an audit log of every change, or reject an order when stock runs out. **Procedural SQL** (PL/pgSQL, T-SQL, MySQL's stored programs) adds variables, `IF`, loops and error handling, packaged as **stored procedures**, **functions** and **triggers**.

## Stored procedures

```sql
CREATE PROCEDURE transfer(from_id INT, to_id INT, amt NUMERIC)
LANGUAGE plpgsql AS $$
BEGIN
  UPDATE account SET balance = balance - amt WHERE id = from_id;
  UPDATE account SET balance = balance + amt WHERE id = to_id;
END $$;

CALL transfer(1, 2, 100);
```

A procedure is called with `CALL`, can run several statements and manage transactions. Benefits: one network round trip instead of many, logic shared by every application, and users can be granted `EXECUTE` on the procedure without direct access to the tables.

## Functions

A **function** returns a value and can be used inside queries: `SELECT name, tax(salary) FROM employee`. Functions can return a scalar or a whole table. Keep them free of side effects so the optimiser can call them freely.

## Triggers

A **trigger** runs automatically when an event happens on a table:

```sql
CREATE TRIGGER log_salary
AFTER UPDATE OF salary ON employee
FOR EACH ROW EXECUTE FUNCTION write_audit();
```

- **Timing:** `BEFORE` (can change or reject the new row) or `AFTER` (sees the final row, good for logging).
- **Event:** `INSERT`, `UPDATE`, `DELETE`.
- **Granularity:** `FOR EACH ROW` fires once per affected row; `FOR EACH STATEMENT` fires once per statement, however many rows change.

Inside a row trigger, `NEW` is the row after the change and `OLD` the row before (INSERT has no OLD, DELETE has no NEW).

## When to use them

Use triggers for auditing, derived columns and integrity rules that constraints can't express. Avoid hiding business logic in long trigger chains: they are invisible to application developers, hard to test, and can cascade (a trigger's update fires another trigger).

## Worked example

An `UPDATE` changes 40 rows of `employee`. A `FOR EACH ROW` audit trigger writes 40 audit rows; a `FOR EACH STATEMENT` trigger fires once. If the update matches no rows, the row trigger never fires but the statement trigger still fires once.

## Recap

- Procedures: `CALL`, many statements, fewer round trips, EXECUTE permission.
- Functions: return values, usable inside queries.
- Triggers: BEFORE/AFTER, INSERT/UPDATE/DELETE, per row or per statement; NEW and OLD.
- Use for auditing and integrity; avoid hidden logic chains.

## Check yourself

### How is a stored procedure run?
- [x] With CALL
- [ ] Automatically on every INSERT
- [ ] Only from the command line
Why: Triggers run automatically; procedures are called.

### What does `OLD` mean inside an UPDATE row trigger?
- [ ] The oldest row in the table
- [x] The row's values before the update
- [ ] The previous trigger
Why: NEW holds the values after it.

### Which trigger timing can reject or modify a row before it is written?
- [x] BEFORE
- [ ] AFTER
- [ ] Neither
Why: AFTER triggers see the row once it has been written.

## Final test

### An `UPDATE` statement on the employee table changes [[n]] rows. A [[pick(t, "FOR EACH ROW", "FOR EACH STATEMENT")]] [[pick(e, "AFTER UPDATE", "BEFORE UPDATE")]] trigger writes one audit row each time it fires. How many audit rows are written?
Given: t = 0..1; e = 0..1; n = 2..500
- [x] [[pick(t, n, 1)]]
- [ ] [[pick(t, 1, n)]]
- [ ] [[2*n]]
- [ ] 0
Why: [[pick(t, "A row trigger fires once per affected row: " + n + " times.", "A statement trigger fires once per statement, however many rows change.")]]

### A table has an AFTER INSERT row trigger that writes to a log, and a [[pick(t, "FOR EACH STATEMENT", "FOR EACH ROW")]] AFTER INSERT trigger that updates a summary table. One `INSERT ... SELECT` adds [[n]] rows. How many trigger executions happen in total?
Given: t = 0..1; n = 2..300
- [x] [[pick(t, n + 1, 2*n)]]
- [ ] [[pick(t, 2*n, n + 1)]]
- [ ] 2
- [ ] [[n]]
Why: The row trigger fires [[n]] times; the second fires [[pick(t, "once", n + " times")]].

### An application runs [[k]] separate SQL statements per checkout, each costing a [[r]] ms network round trip. Moving them into one stored procedure needs a single round trip. How many milliseconds of network time are saved per checkout?
Given: k = 3..12; r = 1..20
- [x] [[(k - 1)*r]]
- [ ] [[k*r]]
- [ ] [[r]]
- [ ] [[(k + 1)*r]]
Why: $[[k]] \times [[r]] - [[r]] = [[(k - 1)*r]]$ ms.

### Which of OLD and NEW are available in [[pick(floor(u/3), "a BEFORE", "an AFTER")]] row trigger for [[pick(t, "INSERT", "UPDATE", "DELETE")]]?
Given: u = 0..5; t = u % 3
- [x] [[pick(t, "NEW only", "Both OLD and NEW", "OLD only")]]
- [ ] [[pick(t, "OLD only", "NEW only", "NEW only")]]
- [ ] [[pick(t, "Both OLD and NEW", "OLD only", "Both OLD and NEW")]]
- [ ] Neither
Why: [[pick(t, "An inserted row has no previous version.", "An update has a before and an after.", "A deleted row has no new version.")]]

### A row-level BEFORE INSERT trigger rejects any order whose quantity exceeds stock. [[n]] orders are inserted one at a time; [[b]] of them exceed stock. A statement-level AFTER INSERT trigger counts successful inserts. How many rows end up in the orders table?
Given: n = 10..200; b = 1..9
- [x] [[n - b]]
- [ ] [[n]]
- [ ] [[b]]
- [ ] [[n + b]]
Why: Each rejected insert raises an error and adds nothing: $[[n]] - [[b]] = [[n - b]]$.

### What is the difference between a stored procedure and a function?
- [ ] There is none
- [x] A function returns a value and can be used inside queries; a procedure is called with CALL and can manage transactions
- [ ] Procedures can't take parameters
- [ ] Functions can't be written in SQL
Why: `SELECT tax(salary)` works; `SELECT transfer(...)` does not for a procedure.

### Why might stored procedures improve security?
- [ ] They encrypt data
- [x] Users can be granted EXECUTE on a procedure without direct access to the underlying tables
- [ ] They hide the database
- [ ] They disable logins
Why: The procedure controls exactly what users can do.

### What is a common good use of an AFTER trigger?
- [ ] Rejecting bad input
- [x] Writing an audit log of changes
- [ ] Creating indexes
- [ ] Backing up the database
Why: AFTER sees the final row; BEFORE is for validating or modifying.

### What is a risk of heavy trigger use?
- [ ] Triggers make tables read-only
- [x] Hidden logic that cascades, is hard to test and surprises application developers
- [ ] Triggers can't access data
- [ ] They delete indexes
Why: A trigger's update can fire another trigger.

### What can a BEFORE row trigger do that an AFTER trigger can't?
- [x] Change the NEW values or reject the row before it is written
- [ ] See the final row
- [ ] Run after the statement
- [ ] Nothing
Why: E.g. set `NEW.updated_at = now()`.

### Why should functions used in queries avoid side effects?
- [ ] They can't have any
- [x] The optimiser may call them any number of times, in any order
- [ ] Side effects are faster
- [ ] They would return NULL
Why: Pure functions give predictable results.

### When does a FOR EACH STATEMENT trigger fire if an UPDATE matches no rows?
- [ ] Never
- [x] Once
- [ ] Once per table row
- [ ] Twice
Why: It fires per statement, even when zero rows change.

### Which procedural features does PL/pgSQL add to SQL?
- [ ] Only SELECT
- [x] Variables, IF/ELSE, loops and exception handling
- [ ] Graphics
- [ ] Nothing
Why: That's what "procedural" means.

### What is a benefit of running business logic in a stored procedure?
- [x] Every application calling the database shares the same logic, in fewer round trips
- [ ] It removes the need for tables
- [ ] Code is easier to version than application code
- [ ] It makes the database stateless
Why: Version control and testing are the trade-offs.

### What does `CREATE TRIGGER ... AFTER UPDATE OF salary` limit the trigger to?
- [ ] Inserts of salary
- [x] Updates that set the salary column
- [ ] All updates of any column
- [ ] Deletes
Why: The column list narrows the event.
