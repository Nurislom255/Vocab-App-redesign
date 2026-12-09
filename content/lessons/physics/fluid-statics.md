---
title: Pressure, buoyancy and hydraulics
word: pressure
week: 8
topic: Fluids at rest
tier: full
minutes: 5
majors: be, ie
---
## Core idea

Liquids and gases are **fluids**: they flow and take the shape of their container. A fluid at rest pushes on every surface it touches. That push per area is **pressure**. Pressure explains why dams are thicker at the bottom, how a hydraulic jack lifts a car, why ships float, and how blood pressure is measured.

## Pressure

$$p = \frac{F}{A}$$

Pressure is in pascals (Pa = N/m²). Air at sea level presses with about $p_0 = 101$ kPa. Medicine still uses **mmHg** (millimetres of mercury): 1 mmHg ≈ 133 Pa, so a blood pressure of 120 mmHg is about 16 kPa above the air pressure. A fluid's pressure acts equally in all directions at a given point.

## Pressure with depth

The fluid above you has weight. At depth $h$ in a liquid of density $\rho$:

$$p = p_0 + \rho g h$$

The extra part $\rho g h$ is the **gauge pressure**, what a tyre or blood pressure gauge shows; $p$ itself is the **absolute pressure**. Water has $\rho = 1000$ kg/m³, so every 10 m of depth adds about 98 kPa, roughly one more atmosphere. The shape of the container doesn't matter, only the depth.

## Pascal's principle and hydraulics

A pressure change in a closed fluid spreads undiminished to every part of it. In a hydraulic press, a small piston of area $A_1$ pushed with $F_1$ makes a pressure $F_1/A_1$, and the large piston of area $A_2$ feels the same pressure:

$$F_2 = F_1 \frac{A_2}{A_1}$$

The force is multiplied, but the large piston moves a shorter distance: energy is not created. Car brakes, lifts and excavators use this.

## Buoyancy

A submerged object is pushed up by the fluid with the **buoyant force**, equal to the weight of the fluid it displaces (Archimedes' principle):

$$F_b = \rho_{fluid}\, V\, g$$

An object floats if it is less dense than the fluid. A floating object sinks until it displaces its own weight, so the fraction under the surface is $\rho_{object}/\rho_{fluid}$. Ice ($\rho = 920$ kg/m³) floats with 92 % under water.

## Worked example

A diver at 15 m depth feels a gauge pressure of $1000 \cdot 9.8 \cdot 15 = 147$ kPa, and an absolute pressure of $101 + 147 = 248$ kPa.

## Recap

- $p = F/A$; air at sea level ≈ 101 kPa; 1 mmHg ≈ 133 Pa.
- $p = p_0 + \rho g h$; gauge pressure is the $\rho g h$ part.
- Hydraulics: $F_2 = F_1 A_2/A_1$.
- Buoyant force = weight of the fluid displaced; floating fraction $= \rho_{obj}/\rho_{fluid}$.

## Check yourself

### Two tanks of water are 3 m deep; one is narrow, the other wide. Where is the pressure at the bottom larger?
- [ ] In the wide tank
- [ ] In the narrow tank
- [x] It is the same in both
Why: $p = p_0 + \rho g h$ depends only on the depth, not on the shape.

### What does Pascal's principle say?
- [x] A pressure change in a closed fluid reaches every part of it
- [ ] Fluids cannot be pushed
- [ ] Pressure is largest at the top
Why: That is why a hydraulic press works.

### An object is denser than water. What happens when you let go of it under water?
- [ ] It floats up
- [x] It sinks
- [ ] It stays where it is
Why: Its weight is larger than the buoyant force from the water it displaces.

## Final test

### What is the gauge pressure $[[h]]$ m under the surface of water ($\rho = 1000$ kg/m³, $g = 9.8$)?
Given: h = 1..30
- [x] $[[round(9.8*h, 1)]]$ kPa
- [ ] $[[round(9.8*h + 101, 1)]]$ kPa
- [ ] $[[h]]$ kPa
- [ ] $[[round(98*h)]]$ kPa
Why: $\rho g h = 1000 \times 9.8 \times [[h]] = [[round(9800*h)]]$ Pa $\approx [[round(9.8*h, 1)]]$ kPa. Adding 101 kPa gives the absolute pressure.

### A hydraulic press has pistons of $[[A1]]$ cm² and $[[A2]]$ cm². A $[[F1]]$ N force pushes the small one. What force does the large one give?
Given: F1 = 50..300 step 50; A1 = one of 2, 4, 5; A2 = one of 100, 200, 400
- [x] $[[F1*A2/A1]]$ N
- [ ] $[[round(F1*A1/A2, 3)]]$ N
- [ ] $[[F1]]$ N
- [ ] $[[round(F1*sqrt(A2/A1), 1)]]$ N
Why: Same pressure on both: $F_2 = F_1 \dfrac{A_2}{A_1} = [[F1]] \times \dfrac{[[A2]]}{[[A1]]} = [[F1*A2/A1]]$ N.

### An object of $[[V]]$ litres is fully under water. What buoyant force acts on it ($g = 9.8$)?
Given: V = 1..20
- [x] $[[round(9.8*V, 1)]]$ N
- [ ] $[[V]]$ N
- [ ] $[[round(9800*V)]]$ N
- [ ] $[[round(V/9.8, 2)]]$ N
Why: It displaces $[[V]]$ L $= [[V/1000]]$ m³ of water, of mass $[[V]]$ kg: $F_b = [[V]] \times 9.8 \approx [[round(9.8*V, 1)]]$ N.

### A block of density $[[r]]$ kg/m³ floats in water. What fraction of it is under the surface?
Given: r = one of 600, 700, 800, 900, 920, 250
- [x] $[[r/10]]$ %
- [ ] $[[100 - r/10]]$ %
- [ ] $100$ %
- [ ] $0$ %
Why: The fraction under water is $\rho_{obj}/\rho_{water} = [[r]]/1000 = [[r/10]]$ %.

### A blood pressure of $[[p]]$ mmHg. What is that in kPa (1 mmHg ≈ 133 Pa)?
Given: p = 60..160 step 10
- [x] $[[round(p*0.133, 2)]]$ kPa
- [ ] $[[p]]$ kPa
- [ ] $[[round(p/0.133, 1)]]$ kPa
- [ ] $[[round(p*1.33, 1)]]$ kPa
Why: $[[p]] \times 133 = [[p*133]]$ Pa $\approx [[round(p*0.133, 2)]]$ kPa.

### A $[[m]]$ kg crate rests on a base of $[[A]]$ m². What pressure does it put on the floor ($g = 9.8$)?
Given: m = 50..500 step 50; A = one of 0.2, 0.25, 0.5, 2
- [x] $[[round(m*9.8/A, 1)]]$ Pa
- [ ] $[[round(m/A, 1)]]$ Pa
- [ ] $[[round(m*9.8*A, 1)]]$ Pa
- [ ] $[[round(m*9.8, 1)]]$ Pa
Why: $p = \dfrac{F}{A} = \dfrac{[[m]] \times 9.8}{[[A]]} \approx [[round(m*9.8/A, 1)]]$ Pa. Pressure uses the weight, not the mass.

### What is pressure?
- [ ] Force times area
- [x] Force per unit area
- [ ] Mass per volume
- [ ] Weight of a fluid
Why: $p = F/A$, in N/m² = Pa.

### What is the difference between gauge and absolute pressure?
- [x] Gauge pressure leaves out the air pressure; absolute pressure includes it
- [ ] They are always equal
- [ ] Gauge pressure is always larger
- [ ] Absolute pressure is measured in mmHg only
Why: $p_{abs} = p_0 + p_{gauge}$.

### About how much pressure does 10 m of water add?
- [ ] About 10 Pa
- [ ] About 1 kPa
- [x] About 98 kPa, roughly one atmosphere
- [ ] About 1 MPa
Why: $\rho g h = 1000 \times 9.8 \times 10 = 98\,000$ Pa.

### What does Archimedes' principle say?
- [ ] Heavy objects always sink
- [x] The buoyant force equals the weight of the fluid displaced
- [ ] Pressure is the same at all depths
- [ ] Fluids can't push upward
Why: The fluid pushes up with the weight of the fluid the object pushed out of the way.

### A hydraulic press multiplies force. What is the catch?
- [ ] It needs electricity
- [x] The large piston moves a shorter distance, so no energy is gained
- [ ] It only works with air
- [ ] The pressure is lost
Why: Work = force × distance stays the same (minus losses).

### When does an object float?
- [x] When it is less dense than the fluid
- [ ] When it is small
- [ ] When it is light, whatever its density
- [ ] Never in water
Why: Fully under water, the buoyant force would then be larger than its weight, so it rises until it displaces its own weight.

### In which directions does pressure act at a point in a fluid at rest?
- [ ] Only downward
- [ ] Only upward
- [x] Equally in all directions
- [ ] Only sideways
Why: That is why a dam wall feels the water pushing sideways.

### Why are dams built thicker at the bottom?
- [ ] To look stable
- [x] The water pressure grows with depth
- [ ] The water is colder at the bottom
- [ ] Air pressure is higher at the bottom
Why: $\rho g h$ is largest at the bottom, so the wall must resist the most force there.
