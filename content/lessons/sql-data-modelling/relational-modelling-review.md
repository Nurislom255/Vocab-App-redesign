---
title: Relational modelling review
word: schema
week: 1
topic: ER modelling, mapping to tables, keys and normal forms recap
tier: full
minutes: 6
---
## Core idea

Every query in this course runs against a **schema**, and a well-designed schema makes queries simple, fast and correct. This week recaps the modelling skills from Database Systems: drawing an **entity–relationship (ER) model** of the domain, turning it into tables with keys, and **normalising** those tables so each fact is stored once.

## From ER model to tables

- Each **entity** (Student, Course) becomes a table; its identifier becomes the **primary key**.
- A **1:N** relationship (one department has many employees) becomes a **foreign key** on the "many" side: `employee.dept_id → department.id`.
- A **M:N** relationship (students take many courses; courses have many students) needs a **junction table**, `enrolment(student_id, course_id, grade)`, whose primary key combines both foreign keys. Relationship attributes like `grade` live there.
- A **1:1** relationship usually becomes a unique foreign key on either side, or the tables are merged.
- A **weak entity** (an order line that only exists within an order) includes its owner's key in its own primary key.

## Keys

A **superkey** uniquely identifies rows; a **candidate key** is a minimal superkey; one is chosen as the **primary key**. A **surrogate key** (an auto-increment id) is an artificial key, often preferred over **natural keys** like email addresses, which can change.

## Normal forms

Redundancy causes **anomalies**: updating a fact in one row but not another, or being unable to insert a fact without an unrelated one.

- **1NF**: atomic values, no repeating groups (no `phone1, phone2, phone3` or comma-separated lists).
- **2NF**: no non-key attribute depends on *part* of a composite key (in `enrolment(student_id, course_id, course_title)`, the title depends only on `course_id`).
- **3NF**: no non-key attribute depends on another non-key attribute (**transitive dependency**: `employee(id, dept_id, dept_name)`).
- **BCNF**: every determinant is a candidate key.

Fix a violation by **decomposing**: move the dependent attributes into their own table keyed by their determinant. Later in the course we deliberately **denormalise** for analytics (week 10).

## Worked example

A library: Member, Book and Author, where members borrow many books over time (M:N, with a loan date) and each book has many authors (M:N). Tables: `member`, `book`, `author`, `loan(member_id, book_id, loan_date)`, `book_author(book_id, author_id)`: 5 tables.

## Recap

- Entities → tables; 1:N → FK on the many side; M:N → junction table; weak entities borrow the owner's key.
- Superkey, candidate key, primary key; surrogate vs natural keys.
- 1NF atomic; 2NF no partial dependencies; 3NF no transitive dependencies; BCNF.
- Decompose to remove anomalies.

## Check yourself

### How is a M:N relationship represented in tables?
- [ ] A foreign key in one of the tables
- [x] A junction table with foreign keys to both
- [ ] It can't be represented
Why: Its primary key combines both foreign keys.

### Where does the foreign key go in a 1:N relationship?
- [ ] On the "one" side
- [x] On the "many" side
- [ ] In a separate table always
Why: Each employee row points to its one department.

### What does 3NF forbid?
- [ ] Composite keys
- [x] Non-key attributes depending on other non-key attributes
- [ ] Foreign keys
Why: Those are transitive dependencies.

## Final test

### What cardinality is this relationship: [[pick(t, "each country has exactly one capital city, and each capital belongs to one country", "a customer places many orders; each order belongs to one customer", "students enrol in many courses, and each course has many students", "each employee has one passport record and each passport belongs to one employee", "a department employs many lecturers; each lecturer is in one department", "actors appear in many films, and films have many actors")]]?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "1:1", "1:N", "M:N")]]
- [ ] [[pick((L + 1) % 3, "1:1", "1:N", "M:N")]]
- [ ] [[pick((L + 2) % 3, "1:1", "1:N", "M:N")]]
- [ ] It has no cardinality
Why: Count how many on each side can be linked to one on the other.

### An ER model has [[e]] entities, [[r1]] one-to-many relationships and [[r2]] many-to-many relationships (none with extra tables of their own). How many tables does the relational schema need?
Given: e = 3..10; r1 = 1..6; r2 = 1..4
- [x] [[e + r2]]
- [ ] [[e]]
- [ ] [[e + r1 + r2]]
- [ ] [[e + r1]]
Why: Each entity is a table, each M:N needs a junction table, and each 1:N is only a foreign key: $[[e]] + [[r2]] = [[e + r2]]$.

### Which normal form does this table violate first: [[pick(t, "student(id, name, phones) with phones stored as “010-1234, 010-5678”", "enrolment(student_id, course_id, grade, course_title)", "employee(id, name, dept_id, dept_building)", "order(order_id, item1, item2, item3)", "order_line(order_id, product_id, qty, product_price)", "lecturer(id, name, office_id, office_phone)")]]?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "1NF (non-atomic values or repeating groups)", "2NF (an attribute depends on part of the key)", "3NF (a transitive dependency)")]]
- [ ] [[pick((L + 1) % 3, "1NF (non-atomic values or repeating groups)", "2NF (an attribute depends on part of the key)", "3NF (a transitive dependency)")]]
- [ ] [[pick((L + 2) % 3, "1NF (non-atomic values or repeating groups)", "2NF (an attribute depends on part of the key)", "3NF (a transitive dependency)")]]
- [ ] None; it is in BCNF
Why: [[pick(L, "Lists or numbered columns break atomicity.", "The attribute depends only on one column of the composite key.", "The attribute depends on another non-key attribute, not on the key.")]]

### [[n]] students each enrol in exactly [[k]] of the [[c]] courses. How many rows does the enrolment junction table hold?
Given: n = 20..500; c = 5..40; k = 2..6
Require: k < c
- [x] [[n*k]]
- [ ] [[n*c]]
- [ ] [[n + c]]
- [ ] [[n]]
Why: One row per (student, course) pair: $[[n]] \times [[k]] = [[n*k]]$.

### In a [[pick(t, "school", "hospital", "shop", "library")]] database, [[pick(t, "each class has one homeroom teacher, and a teacher can lead many classes", "each appointment is with one doctor, and a doctor has many appointments", "each product belongs to one category, and a category has many products", "each book copy belongs to one branch, and a branch holds many copies")]]. Where should the foreign key go?
Given: t = 0..3
- [x] In the [[pick(t, "class", "appointment", "product", "book copy")]] table, referencing [[pick(t, "teacher", "doctor", "category", "branch")]]
- [ ] In the [[pick(t, "teacher", "doctor", "category", "branch")]] table, referencing [[pick(t, "class", "appointment", "product", "book copy")]]
- [ ] In a new junction table only
- [ ] In both tables, referencing each other
Why: The foreign key goes on the "many" side, where each row has exactly one partner.

### What is a surrogate key?
- [ ] A key made of real-world data like an email
- [x] An artificial identifier, such as an auto-increment id, with no business meaning
- [ ] A foreign key
- [ ] A key that can be null
Why: It never needs to change when real-world data does.

### What is an update anomaly?
- [x] A fact stored in several rows is changed in some but not all, leaving inconsistent data
- [ ] An UPDATE statement with a syntax error
- [ ] A slow update
- [ ] A deleted table
Why: Normalisation stores each fact once.

### What is a candidate key?
- [ ] Any set of columns
- [x] A minimal set of columns that uniquely identifies each row
- [ ] The first column of a table
- [ ] A foreign key
Why: One candidate key is chosen as the primary key.

### What is a weak entity?
- [ ] An entity with few attributes
- [x] An entity that can't be identified without its owner, so its key includes the owner's key
- [ ] An entity without relationships
- [ ] A deleted entity
Why: E.g. an order line within an order.

### How do you fix a 3NF violation like employee(id, dept_id, dept_name)?
- [ ] Delete dept_name
- [x] Move dept_name into a department(dept_id, dept_name) table
- [ ] Add more columns
- [ ] Make dept_name the primary key
Why: Decomposition stores each fact once.

### Why might a designer prefer a surrogate key over a natural key like an email address?
- [ ] Emails are too short
- [x] Natural keys can change, and changing a primary key ripples through all foreign keys
- [ ] Surrogate keys are human-readable
- [ ] Databases forbid text keys
Why: Stable keys keep references simple.

### What does BCNF require?
- [ ] No foreign keys
- [x] Every determinant of a functional dependency is a candidate key
- [ ] Only one table
- [ ] No composite keys
Why: It's slightly stricter than 3NF.

### Where do attributes of an M:N relationship, like a grade, belong?
- [ ] In the student table
- [ ] In the course table
- [x] In the junction table
- [ ] Nowhere
Why: A grade belongs to a (student, course) pair.

### How is a 1:1 relationship usually mapped?
- [x] A unique foreign key on one side, or merging the two tables
- [ ] A junction table always
- [ ] It can't be mapped
- [ ] Two foreign keys pointing at each other only
Why: Unique makes the link one-to-one.

### Why does this course later denormalise on purpose?
- [ ] Normalisation is wrong
- [x] Analytical queries run faster on fewer, wider tables, and the data is rarely updated
- [ ] To create anomalies
- [ ] Databases require it
Why: Star schemas (week 10) trade redundancy for simple, fast reads.
