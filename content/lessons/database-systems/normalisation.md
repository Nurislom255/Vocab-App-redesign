---
title: Normalisation
word: normal form
week: 9
topic: 1NF, 2NF, 3NF, BCNF and decomposition
tier: hard
minutes: 7
---
## Core idea

**Normalisation** removes redundancy by splitting a table along its functional dependencies, so that each fact is stored exactly once. Each **normal form** forbids one kind of bad dependency; going up the ladder 1NF → 2NF → 3NF → BCNF removes more anomalies. Most real schemas aim for 3NF or BCNF.

Throughout: a **prime** attribute is one that belongs to some candidate key.

## First normal form (1NF)

Every cell holds a single atomic value: no lists ("Math, Physics"), no repeating groups (`phone1`, `phone2`, `phone3`). Fix: one row per value, usually in a separate table.

## Second normal form (2NF)

1NF, and no **partial dependency**: no non-prime attribute depends on only *part* of a composite key. In `Enrolment(student_id, course, student_name, grade)` with key `(student_id, course)`, `student_id → student_name` is partial. Fix: move `student_name` to `Student(student_id, student_name)`. A table whose keys are all single attributes is automatically in 2NF.

## Third normal form (3NF)

2NF, and no **transitive dependency**: no non-prime attribute depends on another non-prime attribute. In `Employee(emp_id, dept_id, dept_name)`, `emp_id → dept_id → dept_name` is transitive. Fix: `Dept(dept_id, dept_name)`. Formally, for every non-trivial FD $X \to A$, either $X$ is a superkey or $A$ is prime.

## Boyce–Codd normal form (BCNF)

For every non-trivial FD $X \to Y$, $X$ is a superkey. BCNF drops 3NF's "or $A$ is prime" escape. Example: `Teaches(student, subject, teacher)` with key `(student, subject)` and `teacher → subject` (each teacher teaches one subject). It is in 3NF (subject is prime) but not BCNF (teacher is not a superkey).

## Decomposition

Splitting $R$ must be:

- **lossless**: joining the parts gives back exactly $R$. Splitting $R$ into $R_1$ and $R_2$ is lossless if their common attributes are a key of $R_1$ or of $R_2$.
- ideally **dependency-preserving**: every FD can be checked inside one part.

A 3NF decomposition with both properties always exists. BCNF is always lossless but sometimes cannot preserve every FD, as in `Teaches` above. A chain of FDs $A_1 \to A_2 \to \dots \to A_n$ on a key $A_1$ splits into $n - 1$ two-column tables.

Normalisation trades redundancy for joins; read-heavy systems such as data warehouses sometimes **denormalise** on purpose.

## Worked example

`Order(order_id, order_date, product_id, product_name, quantity)`, key `(order_id, product_id)`. FDs: `order_id → order_date` and `product_id → product_name` are partial, so the table is only 1NF. Decompose: `Orders(order_id, order_date)`, `Product(product_id, product_name)`, `OrderLine(order_id, product_id, quantity)`. Each is in BCNF, and joining them restores the original.

## Recap

- 1NF: atomic values. 2NF: no partial dependencies. 3NF: no transitive dependencies.
- BCNF: every determinant is a superkey.
- Decompose losslessly (shared attributes form a key of one part), preserving FDs where possible.

## Check yourself

### Which normal form forbids lists of values in one cell?
- [x] 1NF
- [ ] 2NF
- [ ] BCNF
Why: 1NF requires atomic values.

### What is a partial dependency?
- [ ] A dependency on a foreign key
- [x] A non-prime attribute depending on only part of a composite key
- [ ] A dependency between two keys
Why: 2NF forbids it.

### When is splitting $R$ into $R_1$ and $R_2$ lossless?
- [ ] Always
- [x] When their common attributes form a key of $R_1$ or $R_2$
- [ ] When both have the same number of columns
Why: Then each row of one part joins with at most one row of the other.

## Final test

### What is the highest normal form of [[pick(t, "R(A, B, C) with key A and FDs A → B, A → C", "R(A, B, C, D) with key (A, B) and B → C", "R(A, B, C) with key A and FDs A → B, B → C", "R(A, B, C) with key (A, B) and FDs AB → C, C → B", "Grade(student_id, course, grade) with key (student_id, course) and no other FDs", "Employee(emp_id, dept_id, dept_name) with key emp_id and dept_id → dept_name", "Enrolment(student_id, course, student_name) with key (student_id, course) and student_id → student_name", "Teaches(student, subject, teacher) with key (student, subject) and teacher → subject")]]?
Given: t = 0..7; L = pick(t, 3, 0, 1, 2, 3, 1, 0, 2)
- [x] [[pick(L, "1NF", "2NF", "3NF", "BCNF")]]
- [ ] [[pick((L + 1) % 4, "1NF", "2NF", "3NF", "BCNF")]]
- [ ] [[pick((L + 2) % 4, "1NF", "2NF", "3NF", "BCNF")]]
- [ ] [[pick((L + 3) % 4, "1NF", "2NF", "3NF", "BCNF")]]
Why: Check in order: a partial dependency stops at 1NF, a transitive one at 2NF, a non-superkey determinant of a prime attribute at 3NF; otherwise BCNF.

### Which normal form is violated first by [[pick(t, "a Courses column holding 'Math, Physics, Art'", "columns phone1, phone2 and phone3", "key (order_id, product_id) with product_id → product_name", "key emp_id with emp_id → zip and zip → city", "key (student, subject) with teacher → subject, where teacher is not a key", "key (flight, date) with flight → airline", "key isbn with isbn → publisher_id and publisher_id → publisher_city", "key (room, time) with lecturer → room, where lecturer is not a key")]]?
Given: t = 0..7; L = pick(t, 0, 0, 1, 2, 3, 1, 2, 3)
- [x] [[pick(L, "1NF", "2NF", "3NF", "BCNF")]]
- [ ] [[pick((L + 1) % 4, "1NF", "2NF", "3NF", "BCNF")]]
- [ ] [[pick((L + 2) % 4, "1NF", "2NF", "3NF", "BCNF")]]
- [ ] [[pick((L + 3) % 4, "1NF", "2NF", "3NF", "BCNF")]]
Why: Lists and repeating groups break 1NF, partial dependencies 2NF, transitive dependencies 3NF, and a non-key determinant of a key attribute BCNF.

### [[s]] students each take [[c]] courses, and a single Enrolment table stores the student's name in every row. How many redundant copies of names does normalising into Student and Enrolment remove?
Given: s = one of 100, 200, 300, 500; c = 3..6
- [x] [[s*c - s]]
- [ ] [[s*c]]
- [ ] [[s]]
- [ ] [[c]]
Why: Names are stored $[[s]] \times [[c]] = [[s*c]]$ times; only [[s]] copies are needed: $[[s*c]] - [[s]] = [[s*c - s]]$ are redundant.

### $R(A_1, \dots, A_{[[n]]})$ has key $A_1$ and FDs $A_1 \to A_2 \to \dots \to A_{[[n]]}$ (a chain). How many tables does the standard 3NF decomposition give?
Given: n = 3..8
- [x] [[n - 1]]
- [ ] [[n]]
- [ ] 1
- [ ] [[n - 2]]
Why: One two-column table per FD in the chain: $(A_1, A_2), (A_2, A_3), \dots$, which is [[n - 1]] tables.

### `T([[a]], [[b]], [[c]], [[d]], [[e]])` has key ([[a]], [[c]]), with [[a]] → [[b]] and [[c]] → [[d]]. Which decomposition is in BCNF and lossless?
Given: t = 0..3; a = pick(t, "student_id", "order_id", "emp_id", "doctor_id"); b = pick(t, "student_name", "order_date", "emp_name", "doctor_name"); c = pick(t, "course", "product_id", "project_id", "patient_id"); d = pick(t, "course_title", "product_name", "project_name", "patient_name"); e = pick(t, "grade", "quantity", "hours", "visits")
- [x] [[ "(" + a + ", " + b + "), (" + c + ", " + d + "), (" + a + ", " + c + ", " + e + ")" ]]
- [ ] [[ "(" + a + ", " + b + ", " + c + ", " + d + "), (" + a + ", " + c + ", " + e + ")" ]]
- [ ] [[ "(" + a + ", " + b + "), (" + c + ", " + d + ", " + e + ")" ]]
- [ ] [[ "(" + a + ", " + c + "), (" + b + ", " + d + ", " + e + ")" ]]
Why: Each FD gets its own table, and the link table keeps the key ([[a]], [[c]]) with [[e]]. The other options keep a partial dependency or lose the link between [[a]] and [[e]].

### What does BCNF require?
- [x] Every non-trivial FD has a superkey on its left side
- [ ] No NULL values
- [ ] Every table has exactly two columns
- [ ] Every attribute is prime
Why: It removes all redundancy caused by FDs.

### How does 3NF differ from BCNF?
- [ ] 3NF is stricter
- [x] 3NF allows $X \to A$ with non-superkey $X$ if $A$ is prime; BCNF doesn't
- [ ] They are identical
- [ ] BCNF allows transitive dependencies
Why: That escape clause lets 3NF always preserve dependencies.

### Is a table whose candidate keys are all single attributes automatically in 2NF (given 1NF)?
- [x] Yes; a partial dependency needs a composite key
- [ ] No, never
- [ ] Only if it has fewer than 5 columns
- [ ] Only in BCNF
Why: There is no "part" of a single-attribute key.

### What is a transitive dependency?
- [ ] A key determining itself
- [x] Key → non-prime attribute → another non-prime attribute
- [ ] A dependency across two databases
- [ ] A foreign key to a foreign key
Why: emp_id → dept_id → dept_name.

### What can go wrong with a lossy decomposition?
- [ ] Nothing
- [x] Joining the parts creates rows that were never in the original table
- [ ] It uses more disk space
- [ ] It removes primary keys
Why: Lossy joins produce spurious tuples.

### What does dependency-preserving mean?
- [ ] No data is lost
- [x] Every FD can be checked within a single decomposed table
- [ ] Every table keeps all columns
- [ ] Foreign keys are dropped
Why: Otherwise checking an FD needs a join.

### What is the main cost of normalising?
- [ ] More redundancy
- [x] Queries need more joins
- [ ] More anomalies
- [ ] Less integrity
Why: Facts live in separate tables.

### Why might a data warehouse denormalise on purpose?
- [ ] To add anomalies
- [x] To avoid joins in read-heavy analytical queries
- [ ] Because SQL requires it
- [ ] To save disk space
Why: When data is rarely updated, update anomalies matter less.

### Can BCNF always be reached with a lossless decomposition?
- [x] Yes, but sometimes not while preserving every dependency
- [ ] No, never
- [ ] Only for two-column tables
- [ ] Only if there are no FDs
Why: Teaches(student, subject, teacher) is the classic example.

### What is a prime attribute?
- [ ] A numeric attribute
- [x] An attribute that is part of some candidate key
- [ ] The first column
- [ ] A foreign key
Why: The 3NF definition treats prime attributes specially.
