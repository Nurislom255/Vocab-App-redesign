---
title: Magnetism and induction
word: electromagnetic induction
week: 14
topic: Magnetism and induction
tier: hard
minutes: 6
weeks: cs=7, ie=13
---
## Core idea

Moving charges make **magnetic fields**, and magnetic fields push on moving charges. A changing magnetic field makes a voltage. These two facts run motors, generators, transformers and MRI scanners.

## Magnetic force

A magnetic field $\vec{B}$ is measured in tesla (T). A charge $q$ moving at speed $v$ perpendicular to $B$ feels

$$F = qvB$$

at right angles to both the velocity and the field. A charge at rest, or moving along the field, feels no magnetic force. Because the force is always perpendicular to the motion, it bends the path into a circle but never changes the speed.

A straight wire of length $L$ carrying current $I$ across a field feels $F = BIL$. This is how an **electric motor** works: current in a coil inside a magnet gives forces that turn it.

## Fields from currents

A long straight wire with current $I$ makes circular field lines around it, of strength

$$B = \frac{\mu_0 I}{2\pi r}, \qquad \mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A}$$

Twice the distance, half the field. Winding wire into a coil (a solenoid) concentrates the field inside: an **electromagnet**.

## Induction

The **magnetic flux** through a loop of area $A$ is $\Phi = BA$ (field perpendicular to the loop), in webers (Wb). **Faraday's law:** when the flux through a coil of $N$ turns changes, a voltage (EMF) appears:

$$\mathcal{E} = -N\frac{\Delta\Phi}{\Delta t}$$

The minus sign is **Lenz's law**: the induced current opposes the change that caused it. Spinning a coil in a magnet gives a **generator**; two coils sharing a changing field give a **transformer**.

## Worked example

A 200-turn coil of area $0.01$ m² sits in a field that drops from $0.5$ T to $0$ in $0.1$ s. $\Delta\Phi = 0.5 \cdot 0.01 = 0.005$ Wb, so

$$|\mathcal{E}| = 200 \cdot \frac{0.005}{0.1} = 10 \text{ V}$$

## MRI basics

An MRI scanner uses a very strong field (1.5–3 T) from a superconducting electromagnet. The protons in the body's water line up with it; radio pulses tip them over, and as they swing back they induce tiny voltages in pickup coils (Faraday's law). Different tissues return at different rates, which makes the image.

## Recap

- $F = qvB$ on a moving charge (perpendicular), $F = BIL$ on a current.
- Straight wire: $B = \mu_0 I/(2\pi r)$.
- Flux $\Phi = BA$; Faraday: $\mathcal{E} = -N\Delta\Phi/\Delta t$; Lenz: it opposes the change.
- Motors: force on currents. Generators and transformers: induction.

## Check yourself

### A charge sits at rest in a magnetic field. What force does the field exert on it?
- [x] None
- [ ] $qB$
- [ ] It depends on the charge's sign
Why: $F = qvB$ with $v = 0$ is zero.

### You move twice as far from a long straight current. What happens to its field?
- [ ] It becomes 4 times weaker
- [x] It halves
- [ ] It stays the same
Why: $B = \mu_0 I/(2\pi r)$ falls off as $1/r$.

### When does a coil produce an induced voltage?
- [ ] Whenever it is in a magnetic field
- [x] When the magnetic flux through it changes
- [ ] Only when a battery is connected
Why: Faraday's law needs a change in flux; a steady field does nothing.

## Final test

### A charge of $[[q]]\ \mu\text{C}$ moves at $[[v]]$ m/s perpendicular to a $[[B]]$ T field. What force does it feel?
Given: q = 1..9; v = 100..900 step 100; B = one of 0.1, 0.2, 0.5, 1, 2
- [x] $[[q*v*B]]\ \mu\text{N}$
- [ ] $[[q*B]]\ \mu\text{N}$
- [ ] $[[q*v]]\ \mu\text{N}$
- [ ] $0\ \mu\text{N}$
Why: $F = qvB = [[q]]\ \mu\text{C} \cdot [[v]] \cdot [[B]] = [[q*v*B]]\ \mu\text{N}$. The force would be 0 only if it moved along the field.

### A $[[L]]$ m wire carries $[[I]]$ A across a $[[B]]$ T field. What force acts on it?
Given: L = one of 0.1, 0.2, 0.5, 1, 2; I = 1..10; B = one of 0.1, 0.2, 0.5, 1
- [x] $[[B*I*L]]$ N
- [ ] $[[B*I]]$ N
- [ ] $[[round(B*L/I, 3)]]$ N
- [ ] $[[B + I + L]]$ N
Why: $F = BIL = [[B]] \cdot [[I]] \cdot [[L]] = [[B*I*L]]$ N.

### A long straight wire carries $[[I]]$ A. What is the magnetic field $[[r]]$ cm away ($\mu_0 = 4\pi \times 10^{-7}$ T·m/A)?
Given: I = 1..20; r = one of 1, 2, 4, 5, 10
- [x] $[[2*I/(r/100)/10]]\ \mu\text{T}$
- [ ] $[[2*I/(r/100)^2/10]]\ \mu\text{T}$
- [ ] $[[2*I*(r/100)/10]]\ \mu\text{T}$
- [ ] $[[2*I/r/10]]\ \mu\text{T}$
Why: $B = \dfrac{\mu_0 I}{2\pi r} = \dfrac{2 \times 10^{-7} \cdot [[I]]}{[[r/100]]} = [[2*I/(r/100)/10]] \times 10^{-6}$ T. Convert cm to m first.

### The distance from a long straight wire is multiplied by $[[n]]$. What happens to the field?
Given: n = 2..6
- [x] It becomes $[[n]]$ times weaker
- [ ] It becomes $[[n^2]]$ times weaker
- [ ] It becomes $[[n]]$ times stronger
- [ ] It stays the same
Why: $B \propto \dfrac{1}{r}$ for a straight wire (not $1/r^2$).

### A $[[N]]$-turn coil of area $[[A]]$ m² is in a field that changes by $[[dB]]$ T in $[[dt]]$ s. What EMF is induced (size)?
Given: N = 50..500 step 50; A = one of 0.01, 0.02, 0.05, 0.1; dB = one of 0.1, 0.2, 0.5, 1; dt = one of 0.1, 0.2, 0.5, 1
- [x] $[[N*A*dB/dt]]$ V
- [ ] $[[A*dB/dt]]$ V
- [ ] $[[N*A*dB*dt]]$ V
- [ ] $[[N*dB/dt]]$ V
Why: $\Delta\Phi = A\,\Delta B = [[A]] \cdot [[dB]] = [[A*dB]]$ Wb, so $|\mathcal{E}| = N\dfrac{\Delta\Phi}{\Delta t} = [[N]] \cdot \dfrac{[[A*dB]]}{[[dt]]} = [[N*A*dB/dt]]$ V.

### A $[[B]]$ T field passes straight through a loop of area $[[A]]$ m². What is the flux?
Given: B = one of 0.1, 0.2, 0.5, 1, 2, 3; A = one of 0.01, 0.02, 0.05, 0.1, 0.5
- [x] $[[B*A]]$ Wb
- [ ] $[[round(B/A, 2)]]$ Wb
- [ ] $[[B]]$ Wb
- [ ] $[[B + A]]$ Wb
Why: $\Phi = BA = [[B]] \cdot [[A]] = [[B*A]]$ Wb.

### When does a moving charge feel no magnetic force?
- [ ] When it moves perpendicular to the field
- [x] When it moves along the field lines
- [ ] When it is positive
- [ ] Never
Why: $F = qvB$ counts only the part of the velocity perpendicular to $B$.

### What does a magnetic force do to a charge's speed?
- [ ] Increases it
- [ ] Decreases it
- [x] Nothing; it only bends the path
- [ ] Makes it zero
Why: The force is always perpendicular to the motion, so it does no work.

### What does Faraday's law say?
- [x] A changing magnetic flux induces a voltage
- [ ] A steady magnetic field induces a voltage
- [ ] Current is proportional to voltage
- [ ] Like poles repel
Why: $\mathcal{E} = -N\Delta\Phi/\Delta t$: no change, no voltage.

### What does Lenz's law say about an induced current?
- [ ] It helps the change that caused it
- [x] It opposes the change that caused it
- [ ] It is always zero
- [ ] It flows only in straight wires
Why: That's the minus sign in Faraday's law; otherwise energy would come from nowhere.

### How does an electric motor work?
- [x] A current-carrying coil in a magnetic field feels forces that turn it
- [ ] Changing flux in a coil makes a voltage
- [ ] Heat makes the coil spin
- [ ] Charges at rest are pushed by the field
Why: $F = BIL$ on the coil's sides makes a turning effect. Generators use induction, the reverse process.

### What does a generator use?
- [ ] Coulomb's law
- [x] Induction: spinning a coil in a magnet changes the flux through it
- [ ] Ohm's law only
- [ ] Static charges
Why: The changing flux induces a voltage, which drives a current.

### How does an MRI scanner pick up its signal?
- [ ] By X-rays
- [x] Protons swinging back after radio pulses induce tiny voltages in coils
- [ ] By measuring the body's temperature
- [ ] By sound echoes
Why: The changing magnetism of the protons changes the flux through the pickup coils, and Faraday's law gives a voltage.

### What is an electromagnet?
- [x] A coil of wire whose current makes a magnetic field inside it
- [ ] A permanent magnet
- [ ] A charged capacitor
- [ ] A battery
Why: Currents make magnetic fields; winding the wire into a coil concentrates the field.
