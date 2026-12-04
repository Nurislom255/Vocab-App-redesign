---
title: Relational algebra
word: relational algebra
week: 4
topic: Selection, projection, joins, set operations and division
tier: hard
minutes: 7
---
## Core idea

**Relational algebra** is a small set of operations that take relations and return relations. It is the mathematics underneath SQL: when you send a query, the DBMS translates it into an algebra expression, rearranges it into a cheaper equivalent and runs that. Because every result is again a relation, operations can be nested like arithmetic: $\pi_{name}(\sigma_{city = 'Seoul'}(Student))$.

## Unary operations

- **Selection** $\sigma_{condition}(R)$ keeps the **rows** that satisfy the condition: $\sigma_{age > 20}(Student)$. Same columns, fewer rows. (Confusingly, this is SQL's `WHERE`, not `SELECT`.)
- **Projection** $\pi_{columns}(R)$ keeps only the listed **columns**: $\pi_{name, city}(Student)$. Because a relation is a set, duplicate rows that result are removed, so $\pi_{city}$ returns each city once.
- **Rename** $\rho_{S}(R)$ gives a relation or its columns new names, needed when a table is joined with itself.

## Set operations

**Union** $R \cup S$, **intersection** $R \cap S$ and **difference** $R - S$ work as for sets. Both relations must be **union-compatible**: the same number of columns, with matching domains. If $R$ has $a$ rows, $S$ has $b$, and $k$ rows appear in both:

$$|R \cup S| = a + b - k, \quad |R \cap S| = k, \quad |R - S| = a - k$$

## Products and joins

The **Cartesian product** $R \times S$ pairs every row of $R$ with every row of $S$: $|R| \cdot |S|$ rows, and the columns of both. On its own it is rarely useful, but a selection on top of it links related rows. That combination is a **join**:

- **Theta join** $R \bowtie_{\theta} S = \sigma_{\theta}(R \times S)$ for any condition $\theta$.
- **Equijoin**: the condition is equality, e.g. `Employee.dept_id = Dept.id`.
- **Natural join** $R \bowtie S$: equality on all columns with the same name, keeping one copy of each.
- **Outer joins** (left, right, full) also keep rows with no partner, padding with `NULL`.

## Division

**Division** $R \div S$ answers "for all" questions. If $R(student, course)$ lists who took what and $S(course)$ lists required courses, $R \div S$ is the students who took **every** course in $S$. It can be written with the other operations, but it is easier to think of directly.

## Worked example

$Took$: (Ann, DB), (Ann, OS), (Ann, AI), (Ben, DB), (Ben, OS), (Cem, DB), (Cem, AI), (Dina, OS).

- $\pi_{student}(\sigma_{course = 'DB'}(Took))$ = Ann, Ben, Cem.
- $Took \div \{DB, OS\}$ = Ann, Ben: only they took both.
- $\pi_{student}(Took) - \pi_{student}(\sigma_{course='AI'}(Took))$ = Ben, Dina: students who never took AI.

## Recap

- $\sigma$ filters rows; $\pi$ keeps columns and removes duplicates; $\rho$ renames.
- $\cup$, $\cap$, $-$ need union-compatible relations.
- $R \times S$ has $|R|\cdot|S|$ rows; a join is a selection on a product.
- $\div$ answers "for all" questions.

## Check yourself

### Which operation keeps only some rows?
- [x] Selection $\sigma$
- [ ] Projection $\pi$
- [ ] Union $\cup$
Why: Projection keeps columns, not rows.

### Why can projection return fewer rows than the input?
- [ ] It drops rows with NULLs
- [x] Results are sets, so duplicate rows are removed
- [ ] It sorts the rows
Why: $\pi_{city}$ lists each city once.

### What does "union-compatible" require?
- [ ] The same number of rows
- [x] The same number of columns with matching domains
- [ ] The same primary key
Why: Otherwise rows of the two relations can't be compared.

## Final test

### $R$ has [[r1]] rows and [[c1]] columns; $S$ has [[r2]] rows and [[c2]] columns. What is the size of $R \times S$?
Given: r1 = 3..20; r2 = 3..20; c1 = 3..6; c2 = 3..6
- [x] [[r1*r2]] rows, [[c1 + c2]] columns
- [ ] [[r1 + r2]] rows, [[c1 + c2]] columns
- [ ] [[r1*r2]] rows, [[c1*c2]] columns
- [ ] [[r1 + r2]] rows, [[c1*c2]] columns
Why: Every row pairs with every row ($[[r1]] \times [[r2]]$), and the columns of both are kept ($[[c1]] + [[c2]]$).

### $R$ has [[a]] rows and $S$ has [[b]] rows; [[k]] rows appear in both. How many rows does $[[pick(t, "R \cup S", "R \cap S", "R - S", "S - R")]]$ have?
Given: t = 0..3; a = 8..20; b = 8..20; k = 1..6
Require: a != b
Require: a != 2*k
Require: b != 2*k
- [x] [[pick(t, a + b - k, k, a - k, b - k)]]
- [ ] [[pick((t + 1) % 4, a + b - k, k, a - k, b - k)]]
- [ ] [[pick((t + 2) % 4, a + b - k, k, a - k, b - k)]]
- [ ] [[pick((t + 3) % 4, a + b - k, k, a - k, b - k)]]
Why: $|R \cup S| = a + b - k$ (shared rows counted once), $|R \cap S| = k$, $|R - S| = a - k$, $|S - R| = b - k$.

### Every one of [[e]] employees has a dept_id that matches exactly one of the [[d]] rows of Dept. How many rows does Employee $\bowtie$ Dept have?
Given: e = 20..200; d = 3..12
- [x] [[e]]
- [ ] [[e*d]]
- [ ] [[d]]
- [ ] [[e + d]]
Why: Each employee joins with exactly one department, so there is one result row per employee. $[[e*d]]$ is the Cartesian product.

### Student has [[r]] rows, and the students live in [[k]] different cities. How many rows does $\pi_{city}(Student)$ have?
Given: r = 50..400; k = 3..20
- [x] [[k]]
- [ ] [[r]]
- [ ] [[r - k]]
- [ ] 1
Why: Projection removes duplicates, so each of the [[k]] cities appears once.

### $Took$: (Ann, DB), (Ann, OS), (Ann, AI), (Ben, DB), (Ben, OS), (Cem, DB), (Cem, AI), (Dina, OS). What is $Took \div [[pick(t, "\{DB\}", "\{DB, OS\}", "\{DB, AI\}", "\{OS\}", "\{DB, OS, AI\}")]]$?
Given: t = 0..4
- [x] [[pick(t, "Ann, Ben, Cem", "Ann, Ben", "Ann, Cem", "Ann, Ben, Dina", "Ann")]]
- [ ] [[pick((t + 1) % 5, "Ann, Ben, Cem", "Ann, Ben", "Ann, Cem", "Ann, Ben, Dina", "Ann")]]
- [ ] [[pick((t + 2) % 5, "Ann, Ben, Cem", "Ann, Ben", "Ann, Cem", "Ann, Ben, Dina", "Ann")]]
- [ ] [[pick((t + 3) % 5, "Ann, Ben, Cem", "Ann, Ben", "Ann, Cem", "Ann, Ben, Dina", "Ann")]]
Why: Division keeps the students who took every listed course: [[pick(t, "Ann, Ben, Cem", "Ann, Ben", "Ann, Cem", "Ann, Ben, Dina", "Ann")]].

### Which SQL clause does [[pick(t, "selection σ", "projection π", "the join condition of a theta join", "union ∪", "rename ρ")]] correspond to?
Given: t = 0..4
- [x] [[pick(t, "WHERE", "The column list after SELECT", "ON in a JOIN", "UNION", "AS")]]
- [ ] [[pick((t + 1) % 5, "WHERE", "The column list after SELECT", "ON in a JOIN", "UNION", "AS")]]
- [ ] [[pick((t + 2) % 5, "WHERE", "The column list after SELECT", "ON in a JOIN", "UNION", "AS")]]
- [ ] [[pick((t + 4) % 5, "WHERE", "The column list after SELECT", "ON in a JOIN", "UNION", "AS")]]
Why: σ filters rows (WHERE), π picks columns (SELECT list), θ links rows (ON), ∪ is UNION and ρ renames (AS).

### What does a natural join match on?
- [x] All columns with the same name in both relations
- [ ] Only the primary keys
- [ ] Every pair of rows
- [ ] Row positions
Why: It keeps one copy of each shared column.

### What is a theta join?
- [ ] A product with no condition
- [x] A selection with any condition applied to a Cartesian product
- [ ] A union of two tables
- [ ] A join on NULLs
Why: $R \bowtie_\theta S = \sigma_\theta(R \times S)$.

### What does a left outer join add compared with an inner join?
- [ ] Nothing
- [x] Rows of the left table with no match, padded with NULLs
- [ ] Every row of the right table
- [ ] Duplicate rows
Why: Inner joins drop unmatched rows.

### Which kind of question is division for?
- [ ] "Which students took any course?"
- [x] "Which students took every required course?"
- [ ] "How many courses are there?"
- [ ] "Which course is the most popular?"
Why: Division answers "for all" questions.

### Why is relational algebra important for a DBMS?
- [ ] Users type it instead of SQL
- [x] Queries are translated into it and rewritten into cheaper equivalent expressions
- [ ] It stores the data
- [ ] It encrypts the tables
Why: It is the basis of query optimisation.

### Why is the rename operation $\rho$ needed?
- [ ] To delete a table
- [x] To tell two copies of the same table apart, as in a self-join
- [ ] To sort columns
- [ ] To change data types
Why: Otherwise column names clash.

### Which is always true for any relation $R$ with conditions $c_1$ and $c_2$?
- [x] $\sigma_{c_1}(\sigma_{c_2}(R)) = \sigma_{c_1 \land c_2}(R)$
- [ ] $\pi_A(R) = R$
- [ ] $R \times R = R$
- [ ] $R - R = R$
Why: Applying two filters equals one filter with both conditions; optimisers use such rules.

### Is the result of a relational algebra operation a relation?
- [x] Yes, always, so operations can be nested
- [ ] Only for selection
- [ ] Only for joins
- [ ] No, it is a number
Why: This "closure" makes the algebra composable.
