---
title: Boolean algebra and logic gates
word: logic gate
week: 2
topic: Logic gates, truth tables, Boolean algebra, sum-of-products and Karnaugh maps
tier: full
minutes: 6
---
## Core idea

Digital hardware computes with two values, 0 and 1. **Logic gates** are tiny circuits (built from CMOS transistors, as in Physics) that implement Boolean functions, and every processor is built from millions of them. **Boolean algebra** lets us describe what a circuit must do and then simplify it, so it uses fewer gates, less area, less power and less delay.

## Gates and truth tables

| Gate | Expression | Output is 1 when… |
|---|---|---|
| NOT | $\overline{A}$ | $A = 0$ |
| AND | $A \cdot B$ | both inputs are 1 |
| OR | $A + B$ | at least one input is 1 |
| XOR | $A \oplus B$ | the inputs differ |
| NAND | $\overline{A \cdot B}$ | not both are 1 |
| NOR | $\overline{A + B}$ | both are 0 |

A **truth table** lists the output for every input combination: $n$ inputs give $2^n$ rows. NAND alone (or NOR alone) can build every other gate, so they are called **universal**.

## Boolean algebra

Useful laws (with $\cdot$ as AND and $+$ as OR):

- Identity and null: $A + 0 = A$, $A \cdot 1 = A$, $A + 1 = 1$, $A \cdot 0 = 0$
- Idempotent and complement: $A + A = A$, $A + \overline{A} = 1$, $A \cdot \overline{A} = 0$
- Distributive: $A(B + C) = AB + AC$, and also $A + BC = (A + B)(A + C)$
- Absorption: $A + AB = A$
- **De Morgan**: $\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$

Any truth table can be written as a **sum of products** (SOP): OR together one AND term (**minterm**) for each row where the output is 1.

## Karnaugh maps

A **K-map** arranges the truth table in a grid ordered in **Gray code** (neighbours differ in one bit), so adjacent 1s differ in one variable that can be eliminated. Circle groups of 1s of size 1, 2, 4, 8… (rectangles, which may wrap around the edges), as large and as few as possible; each group becomes one product term containing only the variables that are constant across it. "Don't care" entries (X) may be included in groups if that helps.

## Worked example

$F(A, B, C)$ is 1 for minterms 1, 3, 5, 7: exactly the rows where $C = 1$. SOP: $\overline{A}\,\overline{B}C + \overline{A}BC + A\overline{B}C + ABC$. In the K-map these four 1s form one group of four, so $F = C$. Algebra agrees: $\overline{A}C(\overline{B} + B) + AC(\overline{B} + B) = \overline{A}C + AC = C$.

## Recap

- NOT, AND, OR, XOR, NAND, NOR; NAND and NOR are universal.
- $n$ inputs → $2^n$ truth-table rows.
- Laws, absorption, De Morgan; sum of minterms.
- K-maps: Gray-code order, groups of powers of 2, wrap-around, don't cares.

## Check yourself

### When does XOR output 1?
- [x] When its inputs differ
- [ ] When both inputs are 1
- [ ] When both inputs are 0
Why: $A \oplus B = 1$ iff $A \neq B$.

### What does De Morgan's law say about $\overline{A + B}$?
- [ ] It equals $\overline{A} + \overline{B}$
- [x] It equals $\overline{A} \cdot \overline{B}$
- [ ] It equals $A \cdot B$
Why: Break the bar and change the operator.

### How many rows does a truth table with 4 inputs have?
- [ ] 4
- [ ] 8
- [x] 16
Why: $2^4$.

## Final test

### What is the output of $F = [[pick(t, "(A + B) \cdot \overline{C}", "A \oplus (B \cdot C)", "\overline{A \cdot B} + C", "(A \oplus B) \cdot C", "\overline{A + B + C}", "A \cdot B + \overline{B} \cdot C")]]$ for $A = [[a]]$, $B = [[b]]$, $C = [[c]]$?
Given: t = 0..5; a = 0..1; b = 0..1; c = 0..1
- [x] [[pick(t, if(a + b > 0, 1, 0)*(1 - c), (a + b*c) % 2, if(a*b == 1, 0, 1) + c - if(a*b == 1, 0, 1)*c, ((a + b) % 2)*c, if(a + b + c == 0, 1, 0), if(a*b + (1 - b)*c > 0, 1, 0))]]
- [ ] [[1 - pick(t, if(a + b > 0, 1, 0)*(1 - c), (a + b*c) % 2, if(a*b == 1, 0, 1) + c - if(a*b == 1, 0, 1)*c, ((a + b) % 2)*c, if(a + b + c == 0, 1, 0), if(a*b + (1 - b)*c > 0, 1, 0))]]
- [ ] It can't be determined without a clock signal
Why: Substitute the values and evaluate inner parts first, with NOT before AND before OR.

### A Boolean function has [[n]] inputs. How many [[pick(t, "rows does its truth table have", "different Boolean functions of that many inputs exist")]]?
Given: t = 0..1; n = 2..5
Require: t == 0 or n <= 4
- [x] [[pick(t, 2^n, 2^(2^n))]]
- [ ] [[pick(t, 2*n, 2^n)]]
- [ ] [[pick(t, n^2, 2^(2*n))]]
- [ ] [[pick(t, 2^n - 1, n*2^n)]]
Why: [[pick(t, "Each of the " + n + " inputs is 0 or 1: 2^" + n + " = " + 2^n + " combinations.", "Each of the " + 2^n + " rows can be 0 or 1 independently: 2^" + 2^n + " functions.")]]

### Which expression is equivalent to [[pick(t, "$\overline{A \cdot B}$", "$\overline{A + B}$", "$A + A \cdot B$", "$A \cdot (A + B)$", "$A + \overline{A}$", "$A \cdot \overline{A}$", "$A + \overline{A} \cdot B$", "$\overline{\overline{A}}$")]]?
Given: t = 0..7
- [x] [[pick(t, "$\overline{A} + \overline{B}$", "$\overline{A} \cdot \overline{B}$", "$A$", "$A$", "$1$", "$0$", "$A + B$", "$A$")]]
- [ ] [[pick(t, "$\overline{A} \cdot \overline{B}$", "$\overline{A} + \overline{B}$", "$A \cdot B$", "$A + B$", "$A$", "$1$", "$A \cdot B$", "$\overline{A}$")]]
- [ ] [[pick(t, "$A + B$", "$A \cdot B$", "$B$", "$B$", "$0$", "$A$", "$B$", "$1$")]]
- [ ] [[pick(t, "$A \cdot B$", "$A + B$", "$A + B$", "$A \cdot B$", "$\overline{A}$", "$\overline{A}$", "$\overline{A} + B$", "$0$")]]
Why: [[pick(t, "De Morgan: break the bar, AND becomes OR.", "De Morgan: break the bar, OR becomes AND.", "Absorption: if A is 1 the result is 1; if A is 0 it's 0.", "Absorption: A(A + B) = A + AB = A.", "Complement law.", "Complement law.", "A + A̅B = (A + A̅)(A + B) = A + B.", "Double negation.")]]

### A 3-input function $F(A, B, C)$ is 1 exactly for the minterms [[pick(t, "0, 1, 2, 3", "4, 5, 6, 7", "1, 3, 5, 7", "0, 2, 4, 6", "2, 3, 6, 7", "6, 7", "1, 5", "0, 4")]] (A is the most significant bit). What is its simplest sum-of-products form?
Given: t = 0..7
- [x] $[[pick(t, "\overline{A}", "A", "C", "\overline{C}", "B", "AB", "\overline{B}C", "\overline{B}\,\overline{C}")]]$
- [ ] $[[pick(t, "A", "\overline{A}", "\overline{C}", "C", "\overline{B}", "A\overline{B}", "B\overline{C}", "\overline{B}C")]]$
- [ ] $[[pick(t, "\overline{B}", "B", "A", "A", "A", "BC", "AC", "A\overline{C}")]]$
- [ ] $[[pick(t, "\overline{A}B", "AB", "AC", "\overline{A}\,\overline{C}", "BC", "ABC", "\overline{A}\,\overline{B}C", "\overline{A}\,\overline{B}\,\overline{C}")]]$
Why: In the K-map those 1s form a single group; keep only the variables that stay constant across it.

### For how many of the 8 input combinations of $A, B, C$ is $F = [[pick(t, "(A + B) \cdot \overline{C}", "A \oplus (B \cdot C)", "\overline{A \cdot B} + C", "(A \oplus B) \cdot C", "\overline{A + B + C}", "A \cdot B + \overline{B} \cdot C")]]$ equal to 1?
Given: t = 0..5; k = pick(t, 3, 4, 7, 2, 1, 4)
- [x] [[k]]
- [ ] [[k + 1]]
- [ ] [[abs(k - 1)]]
- [ ] [[if(k >= 4, k - 2, k + 2)]]
Why: [[pick(t, "C must be 0 and A or B 1: rows 010, 100, 110.", "If BC = 0, F = A (3 rows: 100, 101, 110); if BC = 1, F = NOT A (row 011).", "F is 0 only when A = B = 1 and C = 0, i.e. row 110.", "A ≠ B and C = 1: rows 011 and 101.", "Only row 000.", "AB gives 110, 111; B̅C gives 001, 101.")]]

### Why are NAND gates called universal?
- [ ] They are used in every country
- [x] Any Boolean function can be built using only NAND gates
- [ ] They have the most inputs
- [ ] They never fail
Why: E.g. NOT A = A NAND A.

### What is a minterm?
- [x] An AND term containing every variable once, true for exactly one input row
- [ ] The smallest gate
- [ ] A term with only one variable
- [ ] An OR of all variables
Why: A sum of minterms reproduces the truth table.

### Why are K-map rows and columns ordered in Gray code?
- [ ] It's alphabetical
- [x] So adjacent cells differ in exactly one variable, which grouping eliminates
- [ ] To save space
- [ ] Binary order is not allowed
Why: Order 00, 01, 11, 10.

### What group sizes are allowed in a K-map?
- [ ] Any size
- [x] Powers of two: 1, 2, 4, 8, …
- [ ] Only pairs
- [ ] Only odd numbers
Why: Each halving fixes one more variable.

### What is a "don't care" in a K-map?
- [ ] An error
- [x] An input combination whose output doesn't matter, so it can be treated as 0 or 1
- [ ] A cell that must be 0
- [ ] A cell that must be 1
Why: E.g. BCD codes 10–15 never occur.

### Why simplify Boolean expressions?
- [ ] To change the function
- [x] Fewer gates mean less area, power and delay for the same function
- [ ] Simplified circuits are slower but cheaper
- [ ] Hardware can't build complex expressions
Why: The truth table stays the same.

### What does absorption say?
- [ ] $A + B = A$
- [x] $A + AB = A$
- [ ] $A \cdot B = B$
- [ ] $A + \overline{A} = 0$
Why: If A is 1, the sum is 1; if A is 0, AB is 0.

### Can K-map groups wrap around the edges?
- [ ] No, never
- [x] Yes; the left and right edges (and top and bottom) are adjacent
- [ ] Only in 2-variable maps
- [ ] Only for don't cares
Why: Gray code makes the ends neighbours.

### What does $A \cdot \overline{A}$ equal?
- [x] 0
- [ ] 1
- [ ] $A$
- [ ] $\overline{A}$
Why: A and NOT A can't both be 1.

### How do you build NOT from a NAND gate?
- [ ] It's impossible
- [x] Connect both inputs to A: $\overline{A \cdot A} = \overline{A}$
- [ ] Use three NANDs in series
- [ ] Connect one input to 0
Why: That's why NAND is universal.
