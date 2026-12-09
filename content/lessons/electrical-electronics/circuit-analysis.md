---
title: Circuit analysis methods
word: Kirchhoff's laws
week: 3
topic: Circuit analysis methods
tier: full
minutes: 8
---
## Core idea

Series–parallel simplification fails once a circuit has several sources or bridges. **Kirchhoff's laws** always work, and two systematic methods built on them, **nodal** and **mesh analysis**, turn any linear circuit into simultaneous equations. Circuit simulators (LTspice) solve exactly these equations.

## Kirchhoff's laws

- **KCL (current law)**: the currents into any node sum to zero (what flows in flows out). It follows from conservation of charge.
- **KVL (voltage law)**: the voltages around any closed loop sum to zero. It follows from conservation of energy.

Sign conventions matter: choose a direction for each current; a voltage drop across a resistor is IR in the direction of the assumed current. A negative answer just means the current flows the other way.

## Nodal analysis

1. Pick a **reference node** (ground, 0 V), usually the one with most connections.
2. Label the unknown node voltages V₁, V₂, …
3. At each non-reference node write KCL, expressing each branch current as (V_a − V_b)/R.
4. Solve the equations (n − 1 equations for n nodes).

Best when there are few nodes or many current sources.

## Mesh analysis

1. Assign a **mesh current** circulating in each window of a planar circuit.
2. Write KVL round each mesh; a resistor shared by two meshes carries the difference of their currents.
3. Solve.

Best when there are few meshes or many voltage sources.

## Solving

Two or three equations solve by substitution; more, by matrices: **G V = I** (nodal) or **R I = V** (mesh), solved with a calculator, Python (`numpy.linalg.solve`) or a spreadsheet.

## Example

Node V₁ connects to a 12 V source through 4 Ω, to ground through 6 Ω, and to ground through 12 Ω. KCL: (V₁ − 12)/4 + V₁/6 + V₁/12 = 0 → multiply by 12: 3V₁ − 36 + 2V₁ + V₁ = 0 → V₁ = 6 V. Current from the source = (12 − 6)/4 = 1.5 A.

## Recap

- KCL: currents at a node sum to zero (charge).
- KVL: voltages round a loop sum to zero (energy).
- Nodal: ground, node voltages, KCL; mesh: loop currents, KVL.
- Solve by substitution or matrices; negative = opposite direction.

## Check yourself

### Which law states that currents into a node sum to zero?
- [x] KCL
- [ ] KVL
- [ ] Ohm's law
Why: Charge is conserved.

### Your answer for a branch current is −2 A. What does that mean?
- [ ] An error in the method
- [x] It flows opposite to the assumed direction, at 2 A
- [ ] The branch is open
Why: The sign only reflects the assumed direction.

## Final test

### Three currents enter a node: [[a]] A, [[b]] A and [[c]] A. One wire leaves. What current does it carry?
Given: a = 1..10; b = 1..10; c = 1..10
- [x] [[a + b + c]] A
- [ ] [[a + b - c]] A
- [ ] [[round((a + b + c)/3, 2)]] A
- [ ] 0 A
Why: KCL: what flows in flows out.

### Round a loop, a [[V]] V source drives current through drops of [[a]] V and [[b]] V and one more resistor. What is the voltage across it?
Given: V = one of 12, 24, 48; a = 1..10; b = 1..10
Require: a + b < V
- [x] [[V - a - b]] V
- [ ] [[V + a + b]] V
- [ ] [[a + b]] V
- [ ] [[V - a]] V
Why: KVL: $[[V]] - [[a]] - [[b]] - V_x = 0$.

### Node V₁ connects to a [[E]] V source through [[a]] Ω and to ground through [[b]] Ω. What is V₁?
Given: E = one of 5, 10, 12, 24; a = one of 1, 2, 4, 5, 10; b = one of 3, 6, 8, 15, 20
- [x] [[round(E*b/(a + b), 3)]] V
- [ ] [[round(E*a/(a + b), 3)]] V
- [ ] [[E]] V
- [ ] [[round(E*b/a, 3)]] V
Why: KCL: $(V_1 - [[E]])/[[a]] + V_1/[[b]] = 0$.

### Two meshes share a [[R]] Ω resistor. Mesh currents are I₁ = [[i1]] A and I₂ = [[i2]] A (same direction). What is the voltage across the shared resistor?
Given: R = one of 2, 4, 5, 10; i1 = 1..9; i2 = 1..9
Require: i1 != i2
- [x] [[R*abs(i1 - i2)]] V
- [ ] [[R*(i1 + i2)]] V
- [ ] [[R*i1]] V
- [ ] [[R*i2 + R*i1*2]] V
Why: The shared resistor carries $|I_1 - I_2| = [[abs(i1 - i2)]]$ A.

### A circuit has [[n]] nodes. How many nodal equations do you need?
Given: n = 3..12
- [x] [[n - 1]]
- [ ] [[n]]
- [ ] [[n + 1]]
- [ ] [[2*n]]
Why: One node is the reference.

### What does KVL state?
- [x] The voltages round any closed loop sum to zero
- [ ] Currents at a node sum to zero
- [ ] V = IR
- [ ] Power is conserved at a node
Why: Energy conservation.

### What is the reference node in nodal analysis?
- [x] A node chosen as 0 V (ground) against which others are measured
- [ ] The node with the highest voltage
- [ ] The battery's + terminal always
- [ ] Any node with no resistors
Why: Usually the one with the most connections.

### When is mesh analysis convenient?
- [x] When the circuit has few meshes or many voltage sources
- [ ] When there are many current sources
- [ ] Only for non-planar circuits
- [ ] Never
Why: Each mesh adds one equation.

### How is a branch current written in nodal analysis?
- [x] (V_a − V_b)/R
- [ ] V_a × R
- [ ] V_a + V_b
- [ ] R/V
Why: Ohm's law between the nodes.

### What conservation law underlies KCL?
- [x] Conservation of charge
- [ ] Conservation of energy
- [ ] Conservation of momentum
- [ ] Conservation of mass
Why: Charge can't pile up at a node.

### How do circuit simulators solve circuits?
- [x] By setting up and solving nodal equations numerically
- [ ] By guessing
- [ ] By measuring
- [ ] Only by series–parallel reduction
Why: Modified nodal analysis.

### How can you solve a large set of circuit equations?
- [x] As a matrix equation, e.g. with numpy.linalg.solve
- [ ] Only by hand
- [ ] By averaging
- [ ] They can't be solved
Why: G V = I.

### When does series–parallel simplification fail?
- [x] With bridges or multiple sources in awkward places
- [ ] Never
- [ ] With two resistors
- [ ] With one source
Why: Then use KCL/KVL methods.

### In mesh analysis, what current flows in a resistor shared by two meshes?
- [x] The difference of the two mesh currents
- [ ] Their sum
- [ ] Zero
- [ ] The larger one
Why: They flow through it in opposite senses.

### What sign does a voltage drop across a resistor take, going with the assumed current?
- [x] A drop of IR
- [ ] A rise of IR
- [ ] Zero
- [ ] It depends on the resistor colour
Why: Current flows from higher to lower potential.
