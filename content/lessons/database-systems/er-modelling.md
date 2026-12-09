---
title: Entity–relationship modelling
word: entity
week: 2
topic: Entities, attributes, relationships, cardinality, weak entities, ER diagrams
tier: full
minutes: 5
---
## Core idea

Before building tables, designers sketch **what** the data is about. An **entity–relationship (ER) model** describes the world as **entities** (things), their **attributes** (facts about them) and **relationships** (how they are connected). The diagram is easy for non-programmers to check, and it maps almost mechanically to tables.

## Entities and attributes

An **entity set** is a group of similar things: Student, Course, Lecturer. In a diagram it is a rectangle. Its attributes are ovals:

- **simple**: one atomic value, such as `student_id`;
- **composite**: made of parts, such as an address with street, city and postcode;
- **multivalued** (double oval): several values per entity, such as phone numbers;
- **derived** (dashed oval): computed from others, such as age from date of birth.

A **key** attribute (underlined) identifies each entity uniquely.

## Relationships and cardinality

A **relationship** (diamond) links entities: a Student *enrols in* a Course. Its **cardinality** says how many entities can take part on each side:

- **one-to-one (1:1)**: a person has one passport;
- **one-to-many (1:N)**: a department has many employees, each in one department;
- **many-to-many (M:N)**: students take many courses, and courses have many students.

**Participation** is **total** (double line) if every entity must take part, such as every employee working in some department, and **partial** otherwise.

## Weak entities

A **weak entity** has no key of its own; it is identified only together with its **owner**. Room 101 exists in many buildings, so Room is weak and owned by Building; its full key is (building, room number). It is drawn as a double rectangle.

## From ER to tables (preview)

Each strong entity becomes a table. A 1:N relationship becomes a foreign key on the "many" side. An M:N relationship needs its own table of pairs, and so does each multivalued attribute.

## Worked example

A university model: Student (key `student_id`, multivalued `phone`), Course (key `code`), Lecturer. Lecturer *teaches* Course is 1:N; Student *enrols in* Course is M:N with attribute `grade`. Tables: Student, Lecturer, Course (with a `lecturer_id` foreign key for *teaches*), Enrolment(student_id, code, grade) and StudentPhone(student_id, phone): 5 tables.

## Recap

- Entities (rectangles), attributes (ovals), relationships (diamonds).
- Attributes: simple, composite, multivalued, derived; keys underlined.
- Cardinality 1:1, 1:N, M:N; participation total or partial.
- Weak entities are identified through their owner.

## Check yourself

### What is the cardinality of "a student takes many courses and a course has many students"?
- [ ] 1:1
- [ ] 1:N
- [x] M:N
Why: Many on both sides.

### What makes an entity weak?
- [x] It has no key of its own and is identified through an owner entity
- [ ] It has few attributes
- [ ] It is rarely used
Why: Room 101 means nothing without its building.

### What is a derived attribute?
- [ ] One that is the key
- [x] One that can be computed from other attributes
- [ ] One with several values
Why: Age can be derived from date of birth.

## Final test

### What is the cardinality of this relationship: [[pick(t, "a person and their passport", "a department and its employees (each employee works in one department)", "students and the courses they take", "a country and its capital city", "a customer and their orders", "authors and books (a book can have several authors)", "a doctor and patients (patients see several doctors)", "a team and its players (each player plays for one team)")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 0, 1, 2, 2, 1)
- [x] [[pick(L, "One-to-one", "One-to-many", "Many-to-many", "It is an attribute, not a relationship")]]
- [ ] [[pick((L + 1) % 4, "One-to-one", "One-to-many", "Many-to-many", "It is an attribute, not a relationship")]]
- [ ] [[pick((L + 2) % 4, "One-to-one", "One-to-many", "Many-to-many", "It is an attribute, not a relationship")]]
- [ ] [[pick((L + 3) % 4, "One-to-one", "One-to-many", "Many-to-many", "It is an attribute, not a relationship")]]
Why: Ask how many of each side one entity on the other side can be linked to.

### What kind of attribute is [[pick(t, "a person's age, computed from their date of birth", "a full address with street, city and postcode", "a person's phone numbers (they can have several)", "a student's ID number", "a name split into first and last name", "an order's total, computed from its items", "a customer's email addresses (several allowed)", "a book's ISBN")]]?
Given: t = 0..7; L = pick(t, 3, 1, 2, 0, 1, 3, 2, 0)
- [x] [[pick(L, "Simple", "Composite", "Multivalued", "Derived")]]
- [ ] [[pick((L + 1) % 4, "Simple", "Composite", "Multivalued", "Derived")]]
- [ ] [[pick((L + 2) % 4, "Simple", "Composite", "Multivalued", "Derived")]]
- [ ] [[pick((L + 3) % 4, "Simple", "Composite", "Multivalued", "Derived")]]
Why: Composite = made of parts; multivalued = several values; derived = computable from others; simple = one atomic value.

### In a model of [[pick(t, "buildings and rooms (room numbers repeat in every building)", "orders and order lines (lines are numbered 1, 2, 3 in each order)", "employees and their dependants (identified by name within each employee)", "courses and sections (sections are numbered 1, 2, … in each course)")]], which entity is weak?
Given: t = 0..3
- [x] [[pick(t, "Room", "Order line", "Dependant", "Section")]]
- [ ] [[pick(t, "Building", "Order", "Employee", "Course")]]
- [ ] Both are weak
- [ ] Neither; both have their own keys
Why: [[pick(t, "Room", "Order line", "Dependant", "Section")]] can only be identified together with its owner, [[pick(t, "Building", "Order", "Employee", "Course")]].

### An ER model has [[e]] strong entities, [[r1]] one-to-many relationships, [[r2]] many-to-many relationships and [[v]] multivalued attribute(s). How many tables does the standard mapping give?
Given: e = 3..8; r1 = 1..4; r2 = 1..3; v = 1..2
- [x] [[e + r2 + v]]
- [ ] [[e + r1 + r2 + v]]
- [ ] [[e]]
- [ ] [[e + r2]]
Why: One table per entity, per M:N relationship and per multivalued attribute; 1:N relationships become foreign keys: $[[e]] + [[r2]] + [[v]] = [[e + r2 + v]]$.

### [[s]] students each enrol in [[c]] courses. How many rows does the Enrolment table hold?
Given: s = one of 100, 200, 500, 800; c = 3..6
- [x] [[s*c]]
- [ ] [[s + c]]
- [ ] [[s]]
- [ ] [[c]]
Why: Each (student, course) pair is one row: $[[s]] \times [[c]] = [[s*c]]$.

### How is an entity set drawn in an ER diagram?
- [x] As a rectangle
- [ ] As a diamond
- [ ] As an oval
- [ ] As a triangle
Why: Diamonds are relationships and ovals are attributes.

### What does total participation mean?
- [ ] An entity may take part in the relationship
- [x] Every entity in the set must take part in the relationship
- [ ] The relationship is many-to-many
- [ ] The entity is weak
Why: It is drawn with a double line.

### How is a key attribute shown in an ER diagram?
- [ ] In a dashed oval
- [x] Underlined
- [ ] In a double oval
- [ ] In bold capitals
Why: It identifies each entity uniquely.

### How is a 1:N relationship usually mapped to tables?
- [ ] As a separate table
- [x] As a foreign key in the table on the "many" side
- [ ] As a foreign key on the "one" side
- [ ] It is dropped
Why: Each employee row stores its one department's key.

### Why does an M:N relationship need its own table?
- [ ] To save space
- [x] One row in either table would need a list of partners, which a column can't hold
- [ ] SQL doesn't allow foreign keys
- [ ] It is a weak entity
Why: The link table stores one row per pair.

### What is the full key of a weak entity?
- [ ] Its partial key alone
- [x] Its owner's key plus its own partial key
- [ ] A random number
- [ ] All of its attributes
Why: Room is keyed by (building, room number).

### Where does an attribute such as "grade" go in a Student–Course enrolment?
- [ ] On Student
- [ ] On Course
- [x] On the enrols-in relationship
- [ ] Nowhere
Why: A grade belongs to one student in one course.

### What does a double oval mean?
- [ ] A key
- [ ] A derived attribute
- [x] A multivalued attribute
- [ ] A weak entity
Why: Weak entities use double rectangles.

### What is an ER model mainly for?
- [ ] Making queries faster
- [x] Describing the data and its relationships before building tables
- [ ] Encrypting data
- [ ] Writing SQL automatically at run time
Why: It is a design and communication tool.

### What is a composite attribute?
- [ ] One computed from others
- [x] One made of smaller parts, such as an address with street, city and postcode
- [ ] One that is the key
- [ ] One with several values per entity
Why: Its parts can be used on their own or together.
