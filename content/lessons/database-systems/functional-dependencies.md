---
title: Functional dependencies and anomalies
word: functional dependency
week: 8
topic: Update anomalies, functional dependencies, Armstrong's axioms, closures and keys
tier: hard
minutes: 7
---
## Core idea

A badly designed table repeats facts, and repeated facts go wrong. **Functional dependencies** (FDs) describe which facts determine which others; they are the tool for spotting the repetition and, next week, removing it by **normalisation**. This is the theory behind "good" schemas, and a regular midterm topic.

## Anomalies

Consider one table `Enrolment(student_id, student_name, course, course_title, grade)`:

- **Update anomaly**: a student's name is stored in every one of their rows; changing it in some rows and not others leaves the data inconsistent.
- **Insertion anomaly**: a new course can't be recorded until a student enrols, because the course only exists inside enrolment rows.
- **Deletion anomaly**: when the last student drops a course, its title disappears too.

All three come from storing two kinds of fact (about students, about courses) in one table.

## Functional dependencies

$X \to Y$ ("$X$ determines $Y$") means: any two rows that agree on the attributes $X$ also agree on $Y$. In the table above, `student_id → student_name` and `course → course_title`, and `(student_id, course) → grade`. An FD is a rule about all valid data, so it comes from the meaning of the attributes; a sample table can **disprove** an FD (two rows agree on $X$ but differ on $Y$) but never prove one. $X \to Y$ is **trivial** if $Y \subseteq X$.

## Armstrong's axioms

All FDs implied by a set $F$ follow from three rules:

1. **Reflexivity**: if $Y \subseteq X$ then $X \to Y$.
2. **Augmentation**: if $X \to Y$ then $XZ \to YZ$.
3. **Transitivity**: if $X \to Y$ and $Y \to Z$ then $X \to Z$.

Useful derived rules: **union** ($X \to Y$ and $X \to Z$ give $X \to YZ$) and **decomposition** ($X \to YZ$ gives $X \to Y$ and $X \to Z$).

## Attribute closure and keys

The **closure** $X^+$ is every attribute that $X$ determines. Start with $X$; whenever an FD's left side is inside the set, add its right side; repeat until nothing changes. $X$ is a **superkey** if $X^+$ contains all attributes, and a **candidate key** if, in addition, no proper subset of $X$ is a superkey. An attribute that never appears on any right-hand side must be in every key.

## Worked example

$R(A, B, C, D, E)$ with $F = \{A \to B,\ B \to C,\ CD \to E,\ E \to A\}$.

- $\{A\}^+$: start $A$; $A \to B$ adds $B$; $B \to C$ adds $C$. Nothing else applies: $\{A, B, C\}$.
- $\{A, D\}^+$: $A, D$ → add $B$, $C$ → $CD \to E$ adds $E$: all five, so $AD$ is a superkey. Neither $A$ nor $D$ alone is, so $AD$ is a candidate key.
- $D$ never appears on a right side, so every key contains $D$. The candidate keys are $AD$, $BD$, $CD$ and $ED$.

## Recap

- Mixing facts in one table causes update, insertion and deletion anomalies.
- $X \to Y$: rows equal on $X$ are equal on $Y$; data can only disprove it.
- Armstrong: reflexivity, augmentation, transitivity (+ union, decomposition).
- $X^+$ by repeated FD application; keys are minimal $X$ with $X^+ =$ all.

## Check yourself

### What does $X \to Y$ mean?
- [x] Rows that agree on $X$ also agree on $Y$
- [ ] $X$ is a foreign key to $Y$
- [ ] $Y$ is larger than $X$
Why: $X$'s values determine $Y$'s values.

### Can a sample of rows prove that an FD holds?
- [ ] Yes, if it has enough rows
- [x] No; it can only show that an FD is violated
- [ ] Only if the table is sorted
Why: FDs are rules about all possible valid data.

### How do you test whether $X$ is a superkey?
- [ ] Count its attributes
- [x] Compute $X^+$ and check that it contains every attribute
- [ ] Check that it is the first column
Why: A superkey determines the whole row.

## Final test

### $R(A, B, C, D, E)$ with $F = \{A \to B,\ B \to C,\ CD \to E,\ E \to A\}$. What is $[[pick(t, "\{A\}", "\{B\}", "\{A, D\}", "\{E\}", "\{D\}", "\{C\}")]]^+$?
Given: t = 0..5
- [x] [[pick(t, "A, B, C", "B, C", "A, B, C, D, E", "A, B, C, E", "D", "C")]]
- [ ] [[pick((t + 1) % 6, "A, B, C", "B, C", "A, B, C, D, E", "A, B, C, E", "D", "C")]]
- [ ] [[pick((t + 2) % 6, "A, B, C", "B, C", "A, B, C, D, E", "A, B, C, E", "D", "C")]]
- [ ] [[pick((t + 3) % 6, "A, B, C", "B, C", "A, B, C, D, E", "A, B, C, E", "D", "C")]]
Why: Keep applying every FD whose left side is already in the set until nothing new is added.

### $R(A, B, C, D, E)$ with $F = \{A \to B,\ B \to C,\ CD \to E,\ E \to A\}$. Which of these is a candidate key?
Given: t = 0..3
- [x] [[pick(t, "A, D", "B, D", "C, D", "E, D")]]
- [ ] D
- [ ] [[pick(t, "A, B, D", "B, C, D", "C, D, E", "A, D, E")]]
- [ ] [[pick(t, "A, B, C, E", "A, E", "B, C, E", "A, B, C")]]
Why: $\{[[pick(t, "A, D", "B, D", "C, D", "E, D")]]\}^+$ is every attribute, and neither attribute alone is enough. A set without $D$ never reaches $D$; a three-attribute set containing a key is not minimal.

### Which inference rule is this: [[pick(t, "from A → B and B → C, conclude A → C", "from A → B, conclude AC → BC", "conclude AB → A, with no other FDs needed", "from A → B and A → C, conclude A → BC", "from A → BC, conclude A → B")]]?
Given: t = 0..4
- [x] [[pick(t, "Transitivity", "Augmentation", "Reflexivity", "Union", "Decomposition")]]
- [ ] [[pick((t + 1) % 5, "Transitivity", "Augmentation", "Reflexivity", "Union", "Decomposition")]]
- [ ] [[pick((t + 2) % 5, "Transitivity", "Augmentation", "Reflexivity", "Union", "Decomposition")]]
- [ ] [[pick((t + 3) % 5, "Transitivity", "Augmentation", "Reflexivity", "Union", "Decomposition")]]
Why: Transitivity chains FDs, augmentation adds the same attributes to both sides, reflexivity gives trivial FDs, union combines right sides and decomposition splits them.

### Table `Enrolment(student_id, student_name, course, course_title, grade)`. Which anomaly is this: [[pick(t, "renaming a student means editing many rows, and missing one leaves two names", "a new course can't be stored until a student enrols in it", "when the last student drops a course, its title is lost", "a course title is changed in some rows but not others", "a new student can't be recorded before taking any course", "deleting a student's only enrolment also loses the student's name")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 1, 2)
- [x] [[pick(L, "Update anomaly", "Insertion anomaly", "Deletion anomaly", "No anomaly; the design is fine")]]
- [ ] [[pick((L + 1) % 4, "Update anomaly", "Insertion anomaly", "Deletion anomaly", "No anomaly; the design is fine")]]
- [ ] [[pick((L + 2) % 4, "Update anomaly", "Insertion anomaly", "Deletion anomaly", "No anomaly; the design is fine")]]
- [ ] [[pick((L + 3) % 4, "Update anomaly", "Insertion anomaly", "Deletion anomaly", "No anomaly; the design is fine")]]
Why: Repeated facts cause update anomalies; facts that can't exist alone cause insertion and deletion anomalies.

### Rows of $(A, B, C)$: (1, x, p), (1, x, q), (2, y, p), (3, x, p). Does the data allow the FD $[[pick(t, "A \to B", "A \to C", "B \to A", "C \to B", "AC \to B", "B \to C")]]$?
Given: t = 0..5; L = pick(t, 0, 1, 1, 1, 0, 1)
- [x] [[pick(L, "Yes; no two rows break it", "No; two rows agree on the left side but differ on the right")]]
- [ ] [[pick(1 - L, "Yes; no two rows break it", "No; two rows agree on the left side but differ on the right")]]
- [ ] No; the left side contains repeated values
- [ ] Yes; the right side contains repeated values
Why: Look for two rows with the same left-side values: if their right-side values differ, the FD is violated. Repeated values alone break nothing.

### What causes update, insertion and deletion anomalies?
- [x] Storing facts about different things in one table
- [ ] Having too many indexes
- [ ] Using SQL instead of files
- [ ] Having a primary key
Why: Each fact should be stored once, in the table about its subject.

### When is $X \to Y$ trivial?
- [ ] When $X$ is a key
- [x] When $Y$ is a subset of $X$
- [ ] When $Y$ is empty only
- [ ] When the table is empty
Why: Such FDs hold in every table.

### What does augmentation say?
- [ ] If $X \to Y$ and $Y \to Z$ then $X \to Z$
- [x] If $X \to Y$ then $XZ \to YZ$
- [ ] If $Y \subseteq X$ then $X \to Y$
- [ ] If $X \to YZ$ then $X \to Y$
Why: Adding the same attributes to both sides keeps the FD valid.

### Which attribute must be in every candidate key?
- [x] One that never appears on the right side of any FD
- [ ] One that appears on every right side
- [ ] The first attribute of the table
- [ ] The longest attribute
Why: Nothing else can determine it.

### What is the difference between a superkey and a candidate key?
- [ ] There is none
- [x] A candidate key is a superkey with no unnecessary attributes
- [ ] A superkey is always one attribute
- [ ] A candidate key may contain duplicates
Why: Candidate keys are minimal.

### Where do functional dependencies come from?
- [ ] From the current rows alone
- [x] From the meaning of the data and the business rules
- [ ] From the order of the columns
- [ ] From the indexes
Why: "Each student has one name" is a rule about the real world.

### If $A \to B$ and $B \to C$, which FD also holds?
- [x] $A \to C$
- [ ] $C \to A$
- [ ] $B \to A$
- [ ] $C \to B$
Why: Transitivity.

### Are Armstrong's axioms enough to derive every implied FD?
- [x] Yes; they are sound and complete
- [ ] No, many FDs need extra rules
- [ ] Only for tables with two columns
- [ ] Only for trivial FDs
Why: Everything they derive holds, and everything that holds can be derived.

### Why do we study FDs?
- [ ] To speed up joins
- [x] To find redundancy and decide how to split tables during normalisation
- [ ] To encrypt data
- [ ] To choose data types
Why: Normal forms are defined in terms of FDs.

### How is the closure $X^+$ computed?
- [ ] By listing every row of the table
- [x] Start with $X$ and keep adding the right side of any FD whose left side is already included
- [ ] By joining the table with itself
- [ ] By sorting the attributes
Why: Stop when no FD adds anything new.
