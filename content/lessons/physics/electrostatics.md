---
title: Electric charge, field and potential
word: electric field
week: 12
topic: Electrostatics
tier: hard
minutes: 6
weeks: cs=5
---
## Core idea

Matter carries **electric charge**, positive or negative, measured in coulombs (C). Like charges repel, opposite charges attract. Charge is conserved, and it comes in multiples of the electron's charge $e = 1.6 \times 10^{-19}$ C. Nerve signals, capacitors and every circuit run on this.

## Coulomb's law

Two point charges $q_1$ and $q_2$ a distance $r$ apart push or pull each other with

$$F = k\frac{|q_1 q_2|}{r^2}, \qquad k = 9 \times 10^9\ \text{N·m}^2/\text{C}^2$$

Like gravity, it is an **inverse square law**: twice the distance, a quarter of the force.

## Electric field

Instead of charges acting at a distance, say each charge fills space with an **electric field** $\vec{E}$: the force per unit charge that a small test charge would feel,

$$\vec{E} = \frac{\vec{F}}{q}, \text{ in N/C (or V/m)}$$

A point charge $Q$ makes a field of size $E = k\dfrac{Q}{r^2}$, pointing away from $Q$ if positive, toward it if negative. A charge $q$ placed in a field feels $F = qE$.

## Electric potential

The **potential** $V$ (in volts, V = J/C) is potential energy per unit charge. Moving a charge $q$ through a potential difference $\Delta V$ changes its energy by $\Delta U = q\,\Delta V$. Near a point charge, $V = k\dfrac{Q}{r}$. Between two parallel plates the field is uniform: $E = \dfrac{V}{d}$.

## Capacitance

A **capacitor** is two conductors separated by an insulator; it stores charge $Q$ when a voltage $V$ is applied:

$$C = \frac{Q}{V} \quad\text{(farads, F)}, \qquad U = \tfrac12 C V^2$$

For parallel plates of area $A$ a distance $d$ apart, $C = \varepsilon_0\dfrac{A}{d}$ with $\varepsilon_0 = 8.85 \times 10^{-12}$ F/m. A cell membrane is a capacitor: a thin insulating layer with charges on both sides, about 70 mV apart.

## Worked example

Two charges of $2\ \mu\text{C}$ each, 3 cm apart:

$$F = 9 \times 10^9 \cdot \frac{(2 \times 10^{-6})^2}{(0.03)^2} = 9 \times 10^9 \cdot \frac{4 \times 10^{-12}}{9 \times 10^{-4}} = 40 \text{ N}$$

A $10\ \mu\text{F}$ capacitor at $12$ V holds $Q = CV = 120\ \mu\text{C}$ and stores $\tfrac12 \cdot 10^{-5} \cdot 144 = 0.72$ mJ.

## Recap

- Coulomb: $F = k|q_1q_2|/r^2$; like charges repel.
- Field $E = F/q$; point charge $E = kQ/r^2$; force $F = qE$.
- Potential: $\Delta U = q\Delta V$; plates $E = V/d$.
- Capacitor: $Q = CV$, $U = \tfrac12 CV^2$, $C = \varepsilon_0 A/d$.

## Check yourself

### The distance between two charges is doubled. What happens to the force?
- [ ] It halves
- [x] It becomes 4 times smaller
- [ ] It doubles
Why: $F \propto 1/r^2$.

### A $10\ \mu\text{F}$ capacitor is charged to $12$ V. What charge does it hold?
- [x] $120\ \mu\text{C}$
- [ ] $1.2\ \mu\text{C}$
- [ ] $0.83\ \mu\text{C}$
Why: $Q = CV = 10 \cdot 12 = 120\ \mu\text{C}$.

### Two negative charges are close together. What do they do?
- [ ] Attract
- [x] Repel
- [ ] Nothing
Why: Like charges repel, whatever their sign.

## Final test

### Two charges attract with a force of $[[F]]$ N. The distance between them is multiplied by $[[n]]$. What is the new force?
Given: n = 2..4; F = one of 16, 32, 48, 64, 144
- [x] $[[F/n^2]]$ N
- [ ] $[[F/n]]$ N
- [ ] $[[F*n^2]]$ N
- [ ] $[[F]]$ N
Why: Coulomb's law is an inverse square: $[[n]]$ times the distance gives $\dfrac{1}{[[n^2]]}$ of the force, $[[F]] / [[n^2]] = [[F/n^2]]$ N.

### A charge of $[[q]]\ \mu\text{C}$ sits in an electric field of $[[E]]$ N/C. What force does it feel?
Given: q = 1..9; E = 1000..9000 step 1000
- [x] $[[q*E/1000000]]$ N
- [ ] $[[q*E]]$ N
- [ ] $[[round(E/q, 1)]]$ N
- [ ] $[[q*E/1000]]$ N
Why: $F = qE = [[q]] \times 10^{-6} \cdot [[E]] = [[q*E/1000000]]$ N. Don't forget that $\mu$ means $10^{-6}$.

### A test charge of $[[q]]$ C feels a force of $[[F]]$ N. What is the electric field there?
Given: q = one of 0.1, 0.2, 0.5, 2, 4; E = 10..90 step 10; F = q*E
- [x] $[[E]]$ N/C
- [ ] $[[F*q]]$ N/C
- [ ] $[[F]]$ N/C
- [ ] $[[round(q/F, 4)]]$ N/C
Why: $E = \dfrac{F}{q} = \dfrac{[[F]]}{[[q]]} = [[E]]$ N/C.

### Two parallel plates $[[d]]$ mm apart have $[[V]]$ V between them. What is the field between them?
Given: d = one of 1, 2, 4, 5; V = 10..100 step 10
- [x] $[[V/(d/1000)]]$ V/m
- [ ] $[[V*d/1000]]$ V/m
- [ ] $[[V/d]]$ V/m
- [ ] $[[V]]$ V/m
Why: $E = \dfrac{V}{d} = \dfrac{[[V]]}{[[d/1000]]\ \text{m}} = [[V/(d/1000)]]$ V/m. Convert mm to m first.

### A $[[C]]\ \mu\text{F}$ capacitor is charged to $[[V]]$ V. How much energy does it store?
Given: C = one of 2, 5, 10, 20, 50, 100; V = 2..12 step 2
- [x] $[[C*V^2/2/1000]]$ mJ
- [ ] $[[C*V^2/1000]]$ mJ
- [ ] $[[C*V/1000]]$ mJ
- [ ] $[[C*V/2/1000]]$ mJ
Why: $U = \tfrac12 CV^2 = \tfrac12 \cdot [[C]] \times 10^{-6} \cdot [[V^2]] = [[C*V^2/2/1000000]]$ J $= [[C*V^2/2/1000]]$ mJ.

### A charge of $[[q]]\ \mu\text{C}$ moves through a potential difference of $[[V]]$ V. How much does its energy change?
Given: q = 1..9; V = 10..120 step 10
- [x] $[[q*V]]\ \mu\text{J}$
- [ ] $[[round(V/q, 2)]]\ \mu\text{J}$
- [ ] $[[q*V^2/2]]\ \mu\text{J}$
- [ ] $[[q + V]]\ \mu\text{J}$
Why: $\Delta U = q\Delta V = [[q]]\ \mu\text{C} \cdot [[V]]$ V $= [[q*V]]\ \mu\text{J}$.

### What is the electric field at a point?
- [x] The force per unit charge a small test charge would feel there
- [ ] The total charge at that point
- [ ] The energy stored there
- [ ] The potential times the charge
Why: $\vec{E} = \vec{F}/q$; it exists whether or not a test charge is there.

### Which way does the field of a positive point charge point?
- [x] Away from the charge
- [ ] Toward the charge
- [ ] In circles around it
- [ ] It has no direction
Why: A positive test charge would be pushed away; fields of negative charges point inward.

### What does Coulomb's law have in common with gravity?
- [ ] Both only attract
- [x] Both fall off as $1/r^2$
- [ ] Both depend on mass
- [ ] Both are the same strength
Why: Both are inverse square laws; but electric forces can repel, and they are far stronger.

### What is electric potential?
- [ ] Force per unit charge
- [x] Potential energy per unit charge, in volts
- [ ] Charge per unit area
- [ ] Current per second
Why: $1\ \text{V} = 1\ \text{J/C}$; moving charge $q$ through $\Delta V$ changes its energy by $q\Delta V$.

### What is capacitance?
- [x] The charge stored per volt: $C = Q/V$
- [ ] The voltage per coulomb
- [ ] The resistance of a capacitor
- [ ] The energy per second
Why: A bigger capacitance stores more charge at the same voltage.

### How can a parallel-plate capacitor's capacitance be increased?
- [ ] Move the plates further apart
- [x] Use bigger plates or bring them closer together
- [ ] Use smaller plates
- [ ] Raise the voltage
Why: $C = \varepsilon_0 A/d$: larger $A$ or smaller $d$.

### Why is a cell membrane like a capacitor?
- [ ] It conducts current easily
- [x] It is a thin insulating layer with opposite charges on its two sides
- [ ] It is made of metal
- [ ] It stores heat
Why: That is exactly the structure of a capacitor; the voltage across it is the membrane potential.

### Charge comes in multiples of what?
- [ ] One coulomb
- [x] The electron's charge $e = 1.6 \times 10^{-19}$ C
- [ ] One volt
- [ ] $9 \times 10^9$ C
Why: Every charge is a whole number of electron or proton charges.
