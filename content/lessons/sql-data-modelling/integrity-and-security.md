---
title: Integrity and security
word: constraint
week: 6
topic: Constraints, referential actions, roles and privileges, views for access control, SQL injection
tier: full
minutes: 6
---
## Core idea

A database is shared by many applications and people over many years. Checking data only in application code means one buggy script can corrupt it, and giving everyone full access means one stolen password exposes everything. The database itself should enforce **integrity** (data stays valid) and **security** (each user can do only what they need).

## Constraints

- `NOT NULL`: a value is required.
- `UNIQUE`: no two rows share the value (NULLs are usually allowed).
- `PRIMARY KEY`: `UNIQUE` + `NOT NULL`.
- `CHECK (price >= 0)`: any row-level condition.
- `FOREIGN KEY ... REFERENCES`: the value must exist in the parent table.

A statement that violates a constraint fails and changes nothing.

## Referential actions

What happens to child rows when a referenced parent row is deleted?

- `RESTRICT` / `NO ACTION` (default): the delete is refused while children exist.
- `CASCADE`: the children are deleted too.
- `SET NULL`: the children's foreign key becomes NULL.
- `SET DEFAULT`: it becomes the column default.

`ON UPDATE` works the same way for changed keys.

## Users, roles and privileges

Privileges are granted on objects: `GRANT SELECT, INSERT ON orders TO clerk;` and removed with `REVOKE`. A **role** groups privileges, so you grant the role to people rather than repeating grants. Follow the **principle of least privilege**: a reporting tool gets `SELECT` only, never `DROP`. A **view** can expose some columns or rows (e.g. hide salaries) and be granted instead of the table. **Row-level security** policies filter rows per user.

## SQL injection

Building SQL by gluing strings with user input is dangerous:

```python
q = "SELECT * FROM users WHERE name = '" + name + "'"
```

If `name` is `' OR '1'='1`, the condition becomes always true and every user is returned; `'; DROP TABLE users; --` is worse. The fix is **parameterised queries** (prepared statements), which send the input separately as data, never as SQL:

```python
cur.execute("SELECT * FROM users WHERE name = %s", (name,))
```

Escaping by hand is fragile; parameters plus least privilege are the defence.

## Worked example

A `department` row has 12 employees referencing it. With `ON DELETE CASCADE`, deleting it removes 13 rows; with `SET NULL`, 1 row is deleted and 12 are updated; with `RESTRICT`, the delete fails and nothing changes.

## Recap

- NOT NULL, UNIQUE, PRIMARY KEY, CHECK, FOREIGN KEY.
- ON DELETE: RESTRICT, CASCADE, SET NULL, SET DEFAULT.
- GRANT/REVOKE, roles, least privilege, views and row-level security.
- Prevent SQL injection with parameterised queries.

## Check yourself

### What does a CHECK constraint do?
- [x] Rejects rows that don't satisfy a condition
- [ ] Checks the database for viruses
- [ ] Counts rows
Why: E.g. `CHECK (price >= 0)`.

### What does ON DELETE CASCADE do?
- [ ] Refuses the delete
- [x] Deletes the child rows along with the parent
- [ ] Sets children's keys to NULL
Why: Use with care: one delete can remove many rows.

### What is the main defence against SQL injection?
- [ ] Hiding the database
- [x] Parameterised queries
- [ ] Longer passwords
Why: Input is sent as data, never parsed as SQL.

## Final test

### A customer row is referenced by [[k]] orders. The foreign key is declared `ON DELETE [[pick(t, "CASCADE", "SET NULL", "RESTRICT", "CASCADE", "SET NULL", "RESTRICT")]]`. After `DELETE FROM customer WHERE id = …`, how many rows [[pick(floor(t/3), "are deleted in total", "remain in the orders table out of its " + n)]]?
Given: t = 0..5; L = t % 3; k = 2..40; n = 100..900
- [x] [[pick(t, k + 1, 1, 0, n - k, n, n)]]
- [ ] [[pick(t, 1, k + 1, 1, n, n - k, n - k)]]
- [ ] [[pick(t, k, k, k + 1, n - k - 1, n - k - 1, n - k - 1)]]
- [ ] [[pick(t, 0, 0, k, n + 1, n - 1, n - 1)]]
Why: [[pick(L, "CASCADE deletes the customer and its " + k + " orders.", "SET NULL deletes only the customer; its orders stay with a NULL customer_id.", "RESTRICT refuses the delete, so nothing changes.")]]

### A table has a `UNIQUE(email)` constraint and [[n]] rows. An `INSERT ... SELECT` tries to add [[m]] rows, [[d]] of which repeat an existing email. How many rows does the table hold afterwards?
Given: n = 50..500; m = 5..40; d = 1..4
- [x] [[n]]
- [ ] [[n + m - d]]
- [ ] [[n + m]]
- [ ] [[n + d]]
Why: A statement that violates a constraint fails as a whole, so none of the [[m]] rows are added.

### A company has [[u]] users in [[r]] job roles, and each role needs [[p]] table privileges. How many GRANT statements of a single privilege to a single grantee are needed [[pick(t, "if privileges are granted to each user directly", "using roles (grant privileges to roles, then each user their one role)")]]?
Given: t = 0..1; u = 10..80; r = 2..6; p = 3..10
- [x] [[pick(t, u*p, r*p + u)]]
- [ ] [[pick(t, r*p + u, u*p)]]
- [ ] [[pick(t, u*r*p, r*p)]]
- [ ] [[pick(t, u + p, u*r)]]
Why: [[pick(t, "Each of the " + u + " users needs " + p + " grants.", r + " roles × " + p + " privileges, plus one role grant per user: " + (r*p) + " + " + u + ".")]]

### A login form builds `SELECT * FROM users WHERE name = '<input>' AND pw = '<pw>'` by string concatenation. The table has [[n]] users. How many rows come back when the name input is [[pick(t, "' OR '1'='1' --", "alice' --", "' OR 1=1 --", "admin' --")]] (and the password is anything)?
Given: t = 0..3; n = 20..300
- [x] [[pick(t, n, 1, n, 1)]]
- [ ] [[pick(t, 0, 0, 0, 0)]]
- [ ] [[pick(t, 1, n, 1, n)]]
- [ ] An error, always
Why: [[pick(t, "The OR makes the condition always true, and -- comments out the password check.", "The -- comments out the password check, logging in as alice.", "1=1 is always true and -- removes the password check.", "The -- comments out the password check, logging in as admin.")]]

### A `CHECK (score BETWEEN 0 AND 100)` constraint exists. [[n]] single-row INSERT statements are run with scores: [[a]] of them in range, [[b]] above 100, [[c]] negative. How many rows are inserted?
Given: a = 10..90; b = 1..9; c = 1..9; n = a + b + c
- [x] [[a]]
- [ ] [[n]]
- [ ] [[a + c]]
- [ ] 0
Why: Each separate INSERT is checked on its own: only the [[a]] in-range rows succeed.

### What is the principle of least privilege?
- [ ] Give everyone admin rights to save time
- [x] Give each user or application only the privileges it needs
- [ ] Use as few tables as possible
- [ ] Never use passwords
Why: It limits the damage of a mistake or stolen account.

### How can a view help security?
- [x] Grant access to a view showing only some columns or rows instead of the whole table
- [ ] Views encrypt data
- [ ] Views block SQL injection
- [ ] Views delete sensitive data
Why: E.g. an employee directory without salaries.

### Why enforce rules with constraints rather than only in application code?
- [ ] Constraints are optional
- [x] Every application and script is checked, so one buggy program can't corrupt the data
- [ ] Application code can't check data
- [ ] Constraints make queries faster always
Why: The database is the last line of defence.

### What does REVOKE do?
- [ ] Deletes a user
- [x] Removes a previously granted privilege
- [ ] Rolls back a transaction
- [ ] Drops a table
Why: GRANT gives, REVOKE takes away.

### What does a PRIMARY KEY constraint imply?
- [ ] Only NOT NULL
- [ ] Only UNIQUE
- [x] Both UNIQUE and NOT NULL
- [ ] A foreign key
Why: Every row must have a distinct, non-null key.

### Why is escaping quotes by hand a weak defence against SQL injection?
- [ ] Quotes don't matter
- [x] It is easy to miss a case or an encoding trick; parameters keep data and code separate entirely
- [ ] Escaping is illegal
- [ ] It slows queries
Why: Prepared statements are the standard fix.

### What is a role?
- [x] A named group of privileges that can be granted to users
- [ ] A type of table
- [ ] A trigger
- [ ] A backup
Why: Change the role once and every member is updated.

### What does row-level security do?
- [ ] Encrypts each row
- [x] Filters which rows each user can see or change, using policies
- [ ] Locks rows during transactions
- [ ] Deletes old rows
Why: E.g. each tenant sees only its own data.

### Why should a reporting dashboard's database account be read-only?
- [ ] Reports need write access
- [x] If its credentials leak or it has a bug, it can't modify or delete data
- [ ] Read-only accounts are faster
- [ ] It must be, by law
Why: Least privilege in practice.

### What does ON DELETE SET NULL require of the foreign key column?
- [ ] That it is UNIQUE
- [x] That it allows NULL
- [ ] That it is the primary key
- [ ] Nothing
Why: Otherwise setting it to NULL would violate NOT NULL.
