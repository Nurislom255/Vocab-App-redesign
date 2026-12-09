---
title: Modelling with UML
word: UML
week: 4
topic: Use case, class, sequence and activity diagrams
tier: hard
minutes: 8
---
## Core idea

Before and while building software, teams need to *see* it: who uses it, what parts it has, how they talk. The **Unified Modeling Language** (UML) is the standard visual notation for this. It has 14 diagram types; four cover most everyday needs: **use case**, **class**, **sequence** and **activity** diagrams. Models are for communication and thinking, so draw just enough to answer the question at hand.

## Use case diagrams

They show **actors** (stick figures: users or external systems) and the **use cases** (ovals: goals such as "Submit assignment") they take part in, inside a box for the system boundary. Relations between use cases:

- **«include»**: one use case *always* uses another ("Check out" includes "Pay").
- **«extend»**: an optional behaviour that sometimes adds to a base use case ("Apply discount code" extends "Check out").
- **Generalisation** between actors or use cases ("Admin" is a kind of "User").

## Class diagrams

Classes are boxes with three parts: name, attributes and operations. Visibility: `+` public, `-` private, `#` protected, `~` package. Relationships:

| Relationship | Notation | Meaning |
|---|---|---|
| Association | plain line | objects are linked ("Student takes Course") |
| Aggregation | hollow diamond | whole–part, parts can exist alone (Department–Professor) |
| Composition | filled diamond | strong whole–part, parts die with the whole (House–Room) |
| Generalisation | hollow triangle arrow | inheritance ("Dog is an Animal") |
| Realisation | dashed line, hollow triangle | a class implements an interface |
| Dependency | dashed arrow | one class briefly uses another |

**Multiplicities** on association ends say how many objects take part: `1` (exactly one), `0..1` (optional), `*` or `0..*` (any number), `1..*` (at least one). "Customer 1 —— 0..* Order" means each order has exactly one customer and a customer has any number of orders.

## Sequence diagrams

They show how objects interact **over time** for one scenario. Each participant has a vertical **lifeline**; horizontal arrows are messages in top-to-bottom order (solid filled head = synchronous call, dashed = return). Boxes called **fragments** show `alt` (if/else), `opt` (optional) and `loop`. They are ideal for explaining an API call or login flow.

## Activity diagrams

Flowcharts for workflows and algorithms: a filled circle starts, rounded rectangles are **actions**, diamonds are **decisions** and merges, thick bars are **forks** and **joins** for parallel activity, and a circled dot ends. **Swimlanes** show who does each step.

## Worked example

An online shop: a use case diagram with actors Customer and Payment Provider; a class diagram where Order ◆— 1..* OrderLine (composition: lines vanish with the order) and Customer 1 — 0..* Order; a sequence diagram for "Pay": Customer → WebApp: `checkout()`, WebApp → PaymentProvider: `charge(amount)`, dashed return `ok`, WebApp → Customer: confirmation page.

## Recap

- Use case: actors, goals, «include» (always) and «extend» (optional).
- Class: attributes, operations, visibility; association, aggregation (◇), composition (◆), generalisation, realisation, dependency; multiplicities.
- Sequence: lifelines and time-ordered messages; alt/opt/loop.
- Activity: actions, decisions, forks/joins, swimlanes.

## Check yourself

### Which diagram shows the order of messages between objects?
- [ ] Class diagram
- [x] Sequence diagram
- [ ] Use case diagram
Why: Time runs from top to bottom along the lifelines.

### What does a filled diamond mean on a class diagram?
- [x] Composition: the parts can't exist without the whole
- [ ] Aggregation
- [ ] Inheritance
Why: A hollow diamond is the weaker aggregation.

### What does the multiplicity `0..1` mean?
- [ ] Exactly one
- [x] Optional: zero or one
- [ ] At least one
Why: `1..*` is "at least one" and `*` is "any number".

## Final test

### Which UML diagram is best for showing [[pick(t, "which goals each kind of user can achieve with the system", "the classes, their attributes and how they are related", "the order of calls between browser, server and database during login", "the steps of an approval workflow with decisions and parallel tasks", "what an external payment system and a customer can do with the shop", "that an Order contains OrderLines and belongs to one Customer", "how a REST request travels through controller, service and repository", "a business process split into swimlanes for each department")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Use case diagram", "Class diagram", "Sequence diagram", "Activity diagram")]]
- [ ] [[pick((L + 1) % 4, "Use case diagram", "Class diagram", "Sequence diagram", "Activity diagram")]]
- [ ] [[pick((L + 2) % 4, "Use case diagram", "Class diagram", "Sequence diagram", "Activity diagram")]]
- [ ] [[pick((L + 3) % 4, "Use case diagram", "Class diagram", "Sequence diagram", "Activity diagram")]]
Why: Use case = who can do what; class = static structure; sequence = interactions over time; activity = workflows.

### A class diagram shows [[pick(c, "Customer", "Lecturer", "Library", "Team")]] 1 —— [[pick(L, "1..*", "1", "0..1", "*")]] [[pick(c, "Order", "Course", "Book", "Player")]]. How many [[pick(c, "orders", "courses", "books", "players")]] can one [[pick(c, "customer", "lecturer", "library", "team")]] have?
Given: c = 0..3; L = 0..3
- [x] [[pick(L, "At least one, with no upper limit", "Exactly one", "Zero or one", "Any number, including zero")]]
- [ ] [[pick((L + 1) % 4, "At least one, with no upper limit", "Exactly one", "Zero or one", "Any number, including zero")]]
- [ ] [[pick((L + 2) % 4, "At least one, with no upper limit", "Exactly one", "Zero or one", "Any number, including zero")]]
- [ ] [[pick((L + 3) % 4, "At least one, with no upper limit", "Exactly one", "Zero or one", "Any number, including zero")]]
Why: The multiplicity next to a class says how many of it are linked to one object at the other end: `1..*` at least one, `1` exactly one, `0..1` optional, `*` any number.

### Which class relationship fits: [[pick(t, "a House and its Rooms, which are destroyed with the house", "a Department and its Professors, who can move to another department", "Dog is a kind of Animal", "ArrayList implements the List interface", "a ReportService that uses a Formatter only inside one method", "an Order and its OrderLines, deleted with the order", "a Playlist that refers to Songs that exist on their own", "Circle is a kind of Shape")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 0, 1, 2)
- [x] [[pick(L, "Composition", "Aggregation", "Generalisation (inheritance)", "Realisation", "Dependency")]]
- [ ] [[pick((L + 1) % 5, "Composition", "Aggregation", "Generalisation (inheritance)", "Realisation", "Dependency")]]
- [ ] [[pick((L + 2) % 5, "Composition", "Aggregation", "Generalisation (inheritance)", "Realisation", "Dependency")]]
- [ ] [[pick((L + 3) % 5, "Composition", "Aggregation", "Generalisation (inheritance)", "Realisation", "Dependency")]]
Why: Composition = parts die with the whole; aggregation = parts live on; generalisation = "is a"; realisation = implements an interface; dependency = brief use.

### In a class box, what does `[[pick(t, "+", "-", "#", "~")]]` before `[[pick(u, "balance", "getName()", "id", "save()", "items")]]` mean?
Given: t = 0..3; u = 0..4
- [x] [[pick(t, "Public: visible to all classes", "Private: visible only inside the class", "Protected: visible to the class and its subclasses", "Package: visible within the same package")]]
- [ ] [[pick((t + 1) % 4, "Public: visible to all classes", "Private: visible only inside the class", "Protected: visible to the class and its subclasses", "Package: visible within the same package")]]
- [ ] [[pick((t + 2) % 4, "Public: visible to all classes", "Private: visible only inside the class", "Protected: visible to the class and its subclasses", "Package: visible within the same package")]]
- [ ] [[pick((t + 3) % 4, "Public: visible to all classes", "Private: visible only inside the class", "Protected: visible to the class and its subclasses", "Package: visible within the same package")]]
Why: + public, − private, # protected, ~ package.

### In an activity diagram, what does [[pick(t, "a diamond", "a thick horizontal bar", "a filled black circle", "a filled circle inside a ring", "a rounded rectangle")]] represent?
Given: t = 0..4
- [x] [[pick(t, "A decision or merge", "A fork or join of parallel flows", "The initial node (start)", "The final node (end)", "An action")]]
- [ ] [[pick((t + 1) % 5, "A decision or merge", "A fork or join of parallel flows", "The initial node (start)", "The final node (end)", "An action")]]
- [ ] [[pick((t + 2) % 5, "A decision or merge", "A fork or join of parallel flows", "The initial node (start)", "The final node (end)", "An action")]]
- [ ] [[pick((t + 3) % 5, "A decision or merge", "A fork or join of parallel flows", "The initial node (start)", "The final node (end)", "An action")]]
Why: Diamonds branch, bars split or synchronise parallel work, a dot starts, a ringed dot ends, rounded boxes are actions.

### Which use case relationship fits: [[pick(t, "Check out always runs Pay", "Apply discount code may happen during Check out", "Admin is a special kind of User", "Borrow book always runs Verify membership", "Add gift wrapping is an optional addition to Place order", "Premium member is a kind of Member")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 1, 2)
- [x] [[pick(L, "«include»", "«extend»", "Generalisation", "None; use a plain association")]]
- [ ] [[pick((L + 1) % 4, "«include»", "«extend»", "Generalisation", "None; use a plain association")]]
- [ ] [[pick((L + 2) % 4, "«include»", "«extend»", "Generalisation", "None; use a plain association")]]
- [ ] [[pick((L + 3) % 4, "«include»", "«extend»", "Generalisation", "None; use a plain association")]]
Why: «include» = always part of it; «extend» = optional extra behaviour; generalisation = "is a kind of".

### What is an actor in a use case diagram?
- [ ] A class in the code
- [x] A user role or external system that interacts with the system
- [ ] A database table
- [ ] A test case
Why: Actors sit outside the system boundary.

### What is a lifeline?
- [ ] An inheritance arrow
- [x] A participant's vertical line in a sequence diagram
- [ ] The main loop of a program
- [ ] A path through an activity diagram
Why: Messages are arrows between lifelines.

### What does an `alt` fragment in a sequence diagram show?
- [x] Alternative paths, like if/else
- [ ] A loop
- [ ] Parallel threads
- [ ] An error
Why: `opt` is a single optional path; `loop` repeats.

### What are swimlanes in an activity diagram?
- [ ] Parallel loops
- [x] Columns or rows showing which person or system performs each action
- [ ] Error paths
- [ ] Database tables
Why: They show responsibilities in a workflow.

### What are the three compartments of a UML class box?
- [x] Name, attributes, operations
- [ ] Name, tests, bugs
- [ ] Inputs, outputs, errors
- [ ] Package, file, line
Why: Attributes are data; operations are methods.

### Why not model every detail in UML?
- [ ] UML forbids it
- [x] Models are for communication; too much detail costs time and goes out of date
- [ ] Diagrams can't show details
- [ ] Code can't be generated from UML
Why: Draw just enough to answer the question at hand.

### What does a dashed arrow with a hollow triangle mean on a class diagram?
- [ ] Composition
- [x] Realisation: a class implements an interface
- [ ] A synchronous message
- [ ] Aggregation
Why: A solid line with the triangle is generalisation.

### Which diagram type describes the static structure of a system?
- [x] Class diagram
- [ ] Sequence diagram
- [ ] Activity diagram
- [ ] Use case diagram
Why: The others describe behaviour.
