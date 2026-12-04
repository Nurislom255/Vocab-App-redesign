---
title: The relational model
word: primary key
week: 3
topic: Relations, keys, integrity constraints and ER-to-relational mapping
tier: full
minutes: 5
---
## Core idea

The **relational model** (E. F. Codd, 1970) stores all data in **relations**: tables of rows and columns. Every relational DBMS, from SQLite to Oracle, is built on it. Its strength is simplicity: one structure, a few rules, and a mathematical basis that lets the DBMS work out how to answer queries itself.

## Vocabulary

| Formal | Everyday |
|---|---|
| relation | table |
| tuple | row |
| attribute | column |
| domain | the set of allowed values for a column |
| degree | number of columns |
| cardinality | number of rows |

A relation is a **set** of tuples: rows have no order and no two are identical. Each cell holds one atomic value, or `NULL` for "unknown or not applicable".

## Keys

- A **superkey** is any set of columns whose values are unique for every row.
- A **candidate key** is a minimal superkey: remove any column and it stops being unique. A Student table might have two: `student_id` and `email`.
- The **primary key** is the candidate key chosen to identify rows.
- A **foreign key** is a column that refers to the primary key of another (or the same) table, such as `Enrolment.student_id → Student.student_id`.

## Integrity constraints

- **Domain**: each value comes from the column's domain (an age is a number, not "abc").
- **Key**: no two rows share a primary-key value.
- **Entity integrity**: primary-key values are never `NULL`.
- **Referential integrity**: every foreign-key value matches an existing row (or is `NULL`).

When a referenced row is deleted, the foreign key's rule decides: `RESTRICT` rejects the delete, `CASCADE` deletes the referring rows too, `SET NULL` clears their foreign key.

## Mapping ER to relations

- Each strong entity → a table; its key → the primary key.
- 1:N relationship → a foreign key in the table on the "many" side.
- M:N relationship → a new table whose primary key combines both foreign keys.
- Weak entity → a table whose key is the owner's key plus the partial key.
- Multivalued attribute → a separate table.

## Worked example

`Student(student_id, name, email)` and `Course(code, title)` with M:N *enrols in* (attribute `grade`) become a third table `Enrolment(student_id, code, grade)` with primary key `(student_id, code)` and two foreign keys.

## Recap

- Relation = table, tuple = row, attribute = column; degree and cardinality.
- Superkey ⊇ candidate key (minimal) → primary key; foreign keys link tables.
- Domain, key, entity and referential integrity.
- ER mapping: entities → tables, 1:N → FK, M:N → link table.

## Check yourself

### What is the degree of a relation?
- [x] Its number of columns
- [ ] Its number of rows
- [ ] Its number of keys
Why: The number of rows is its cardinality.

### What does entity integrity require?
- [ ] Foreign keys match a row
- [x] Primary-key values are never NULL
- [ ] Every column is indexed
Why: A row must always be identifiable.

### What is a candidate key?
- [ ] Any unique set of columns
- [x] A minimal set of columns that uniquely identifies rows
- [ ] A foreign key
Why: Any unique set is a superkey; a candidate key is minimal.

## Final test

### A table has [[a]] columns and [[r]] rows. What are its degree and cardinality?
Given: a = 3..9; r = 10..500
- [x] Degree [[a]], cardinality [[r]]
- [ ] Degree [[r]], cardinality [[a]]
- [ ] Degree [[a*r]], cardinality [[r]]
- [ ] Degree [[a]], cardinality [[a*r]]
Why: Degree counts columns ([[a]]); cardinality counts rows ([[r]]).

### A relation has [[n]] attributes, and one of them, `id`, is its only candidate key. How many superkeys does it have?
Given: n = 3..8
- [x] [[2^(n - 1)]]
- [ ] [[2^n]]
- [ ] [[n]]
- [ ] [[2^n - 1]]
Why: A superkey must contain `id`; each of the other [[n - 1]] attributes may be in or out: $2^{[[n - 1]]} = [[2^(n - 1)]]$.

### `Enrolment.student_id` is a foreign key to `Student`. What happens when you [[pick(t, "insert an enrolment whose student_id is not in Student", "delete a student who has enrolments, with ON DELETE CASCADE", "delete a student who has enrolments, with ON DELETE SET NULL", "delete a student who has enrolments, with ON DELETE RESTRICT", "delete a student who has no enrolments, with ON DELETE RESTRICT", "insert an enrolment for an existing student")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 3, 3)
- [x] [[pick(L, "It is rejected", "The student's enrolments are deleted too", "The enrolments' student_id becomes NULL", "It succeeds with no other change")]]
- [ ] [[pick((L + 1) % 4, "It is rejected", "The student's enrolments are deleted too", "The enrolments' student_id becomes NULL", "It succeeds with no other change")]]
- [ ] [[pick((L + 2) % 4, "It is rejected", "The student's enrolments are deleted too", "The enrolments' student_id becomes NULL", "It succeeds with no other change")]]
- [ ] [[pick((L + 3) % 4, "It is rejected", "The student's enrolments are deleted too", "The enrolments' student_id becomes NULL", "It succeeds with no other change")]]
Why: Referential integrity: a foreign key must match a row. CASCADE deletes the referring rows, SET NULL clears them, RESTRICT refuses only if referring rows exist.

### Which constraint is broken by [[pick(t, "inserting a student with a NULL student_id", "inserting a second student with student_id 1042", "an enrolment that refers to course code XYZ999, which doesn't exist", "storing the text 'abc' in an INTEGER age column", "a row with NULL in its primary-key column", "an order whose customer_id matches no customer", "a date column holding 31 February", "two products with the same product_id")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 2, 3, 1)
- [x] [[pick(L, "Entity integrity", "Key constraint", "Referential integrity", "Domain constraint")]]
- [ ] [[pick((L + 1) % 4, "Entity integrity", "Key constraint", "Referential integrity", "Domain constraint")]]
- [ ] [[pick((L + 2) % 4, "Entity integrity", "Key constraint", "Referential integrity", "Domain constraint")]]
- [ ] [[pick((L + 3) % 4, "Entity integrity", "Key constraint", "Referential integrity", "Domain constraint")]]
Why: Entity integrity: no NULL keys. Key: no duplicate keys. Referential: foreign keys must match. Domain: values must be of the allowed type and range.

### How is the one-to-many relationship "[[pick(t, "a department has many employees", "a customer places many orders", "a lecturer teaches many courses", "a country has many cities")]]" mapped to tables?
Given: t = 0..3
- [x] Add [[pick(t, "dept_id to Employee", "customer_id to Order", "lecturer_id to Course", "country_id to City")]]
- [ ] Add [[pick(t, "employee_id to Department", "order_id to Customer", "course_id to Lecturer", "city_id to Country")]]
- [ ] Create a separate table of pairs
- [ ] Merge both into one table
Why: The foreign key goes on the "many" side: each [[pick(t, "employee", "order", "course", "city")]] has exactly one [[pick(t, "department", "customer", "lecturer", "country")]].

### What does a tuple mean in the relational model?
- [x] A row
- [ ] A column
- [ ] A table
- [ ] A key
Why: A relation is a set of tuples.

### What does NULL mean?
- [ ] Zero
- [ ] An empty string
- [x] The value is unknown or doesn't apply
- [ ] An error
Why: NULL is not a value like 0 or ''.

### Why can't a relation contain two identical rows?
- [x] A relation is a set of tuples
- [ ] It would use too much memory
- [ ] SQL forbids repeated numbers
- [ ] Rows are sorted
Why: Sets have no duplicates, which is why keys exist.

### What does a foreign key refer to?
- [ ] Any column of any table
- [x] The primary key (or a candidate key) of another or the same table
- [ ] A row number
- [ ] A file on disk
Why: That's how tables are linked.

### What is a domain?
- [ ] The database server's name
- [x] The set of allowed values for an attribute
- [ ] The number of rows
- [ ] A foreign key
Why: For example, integers from 0 to 150 for age.

### How is an M:N relationship mapped?
- [ ] A foreign key on either side
- [x] A new table whose key combines both foreign keys
- [ ] It can't be mapped
- [ ] Both tables are merged
Why: Each row of the new table is one pair.

### What is the primary key of a weak entity's table?
- [ ] Its partial key alone
- [x] The owner's key plus its partial key
- [ ] An auto-generated number only
- [ ] It has none
Why: Room is keyed by (building_id, room_no).

### A table has candidate keys `student_id` and `email`. Which statement is true?
- [ ] Both must be the primary key
- [x] One is chosen as the primary key; the other stays a unique alternate key
- [ ] Neither can be a key
- [ ] Email must be a foreign key
Why: Every candidate key could serve as the primary key.

### Who proposed the relational model?
- [x] E. F. Codd
- [ ] Alan Turing
- [ ] Bill Gates
- [ ] Tim Berners-Lee
Why: Codd published it at IBM in 1970.

### What does ON DELETE CASCADE do?
- [ ] Rejects the delete
- [x] Deletes the rows that refer to the deleted row
- [ ] Sets the foreign keys to NULL
- [ ] Copies the row
Why: The delete "cascades" to dependent rows.
