---
title: Phase diagrams
word: lever rule
week: 9
topic: Phase diagrams
tier: hard
minutes: 9
---
## Core idea

An alloy's microstructure depends on its composition and temperature. A **phase diagram** maps which phases are stable for each combination, at equilibrium. With it you can predict what forms on cooling, how much of each phase, and its composition. It is the road map for casting, soldering and heat treatment.

## Definitions

- **Component**: a pure element or compound (e.g. Cu and Ni).
- **Phase**: a region with uniform structure and composition (liquid L, solid solutions α, β).
- **Solubility limit**: the maximum amount of one component that dissolves in another.
- **Liquidus**: above it, all liquid. **Solidus**: below it, all solid. Between them, liquid + solid.

## Reading a binary diagram

At any point (composition C₀, temperature T):
1. **Which phases?** Read the region the point lies in.
2. **Compositions**: in a two-phase region, draw a horizontal **tie line** at T; its ends on the phase boundaries give each phase's composition (C_L, C_α).
3. **Amounts**: the **lever rule**:
$$W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L}, \qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L}$$
The fraction of a phase is the length of the **opposite** lever arm divided by the whole tie line.

## Isomorphous systems

Complete solubility in liquid and solid (Cu–Ni): a simple lens-shaped L + α region. Fast cooling gives **cored** grains (composition varying from centre to edge).

## Eutectic systems

Limited solid solubility (Pb–Sn solder, Al–Si casting alloys). At the **eutectic point**, liquid transforms directly to two solids at one temperature: L → α + β, forming a fine layered **eutectic microstructure**. The eutectic composition has the **lowest melting point**, ideal for solders (Sn–37Pb eutectic at 183 °C; lead-free Sn–Ag–Cu ~217 °C) and casting alloys (Al–12Si).

- **Hypoeutectic** (below eutectic composition): primary α grains plus eutectic.
- **Hypereutectic**: primary β plus eutectic.

Other invariant reactions: **eutectoid** (solid → two solids, e.g. in steel, next week), **peritectic** (L + solid → new solid).

## Gibbs phase rule

F = C − P + 1 (at constant pressure): degrees of freedom. At the eutectic in a binary system: C = 2, P = 3 → F = 0, so it happens at one fixed temperature and composition.

## Example

Cu–Ni alloy, 35 wt% Ni at 1250 °C: tie line ends at C_L = 32 % Ni and C_α = 43 % Ni. W_L = (43 − 35)/(43 − 32) = 0.73; W_α = 0.27.

## Recap

- Components, phases, solubility limit, liquidus, solidus.
- Tie line gives phase compositions; lever rule gives amounts (opposite arm).
- Isomorphous (Cu–Ni) vs eutectic (Pb–Sn, Al–Si): L → α + β at one temperature.
- Hypo/hypereutectic; eutectoid, peritectic; F = C − P + 1.

## Check yourself

### What does the tie line give in a two-phase region?
- [x] The composition of each phase
- [ ] The amount of each phase directly
- [ ] The melting point of pure metals
Why: Its ends on the phase boundaries.

### Why are eutectic alloys used as solders?
- [x] They melt at the lowest temperature, at one sharp temperature
- [ ] They are the strongest alloys
- [ ] They don't contain tin
Why: L → α + β at a single temperature.

## Final test

### An alloy has C₀ = [[c0]] %. The tie line runs from C_L = [[cl]] % to C_α = [[ca]] %. What is the fraction of liquid?
Given: cl = 20..35; ca = 40..55; c0 = 36..39
- [x] [[round((ca - c0)/(ca - cl), 3)]]
- [ ] [[round((c0 - cl)/(ca - cl), 3)]]
- [ ] [[round((ca - c0)/ca, 3)]]
- [ ] [[round(cl/ca, 3)]]
Why: $W_L = ([[ca]] - [[c0]])/([[ca]] - [[cl]])$: the opposite arm.

### C₀ = [[c0]] %, C_L = [[cl]] %, C_α = [[ca]] %. The alloy weighs [[m]] kg. How many kg of α are there?
Given: cl = 20..35; ca = 40..55; c0 = 36..39; m = one of 1, 2, 5, 10
- [x] [[round(m*(c0 - cl)/(ca - cl), 3)]] kg
- [ ] [[round(m*(ca - c0)/(ca - cl), 3)]] kg
- [ ] [[round(m*c0/100, 3)]] kg
- [ ] [[m]] kg
Why: $W_\alpha = (C_0 - C_L)/(C_\alpha - C_L)$, × [[m]] kg.

### At constant pressure, a system of [[C]] components has [[P]] phases in equilibrium. How many degrees of freedom?
Given: C = 1..4; P = 1..4
Require: C - P + 1 >= 0
- [x] [[C - P + 1]]
- [ ] [[C - P + 2]]
- [ ] [[C - P]]
- [ ] [[C + P + 1]]
Why: F = C − P + 1 = [[C]] − [[P]] + 1.

### Pb–Sn: eutectic at 61.9 % Sn. An alloy has [[c]] % Sn. Is it hypo- or hypereutectic, and what is the primary phase?
Given: c = one of 20, 30, 40, 50, 70, 75, 80, 90
- [x] [[if(c < 61.9, "Hypoeutectic, primary α (Pb-rich)", "Hypereutectic, primary β (Sn-rich)")]]
- [ ] [[if(c < 61.9, "Hypereutectic, primary β (Sn-rich)", "Hypoeutectic, primary α (Pb-rich)")]]
- [ ] [[if(c < 61.9, "Hypoeutectic, primary β (Sn-rich)", "Hypereutectic, primary α (Pb-rich)")]]
- [ ] Eutectic, no primary phase
Why: [[c]] % is [[if(c < 61.9, "below", "above")]] the eutectic composition.

### Just below 183 °C in Pb–Sn, α has 18.3 % Sn and β has 97.8 % Sn. What is the fraction of α in an alloy with [[c]] % Sn?
Given: c = one of 20, 30, 50, 60, 70, 80
- [x] [[round((97.8 - c)/(97.8 - 18.3), 3)]]
- [ ] [[round((c - 18.3)/(97.8 - 18.3), 3)]]
- [ ] [[round(c/97.8, 3)]]
- [ ] [[round(1 - c/100, 3)]]
Why: $W_\alpha = (97.8 - [[c]])/(97.8 - 18.3)$.

### What is a phase?
- [x] A region of uniform structure and composition
- [ ] A component
- [ ] A grain
- [ ] A temperature
Why: e.g. liquid, α solid solution.

### What is the liquidus?
- [x] The line above which the alloy is completely liquid
- [ ] The line below which it is completely solid
- [ ] The eutectic line
- [ ] The solubility limit
Why: Solidus is the other boundary.

### What is the lever rule?
- [x] A way to calculate phase fractions from the tie line
- [ ] A rule for crystal structures
- [ ] A hardness conversion
- [ ] A stress formula
Why: Use the opposite arm.

### What is an isomorphous system?
- [x] Components fully soluble in each other in liquid and solid states
- [ ] Components that don't mix
- [ ] A system with a eutectic
- [ ] A pure metal
Why: e.g. Cu–Ni.

### What is a eutectic reaction?
- [x] Liquid transforms to two solids at one temperature on cooling
- [ ] One solid transforms to two solids
- [ ] Liquid + solid forms a new solid
- [ ] Two liquids separate
Why: L → α + β.

### What is a eutectoid reaction?
- [x] One solid transforms into two different solids
- [ ] Liquid → two solids
- [ ] Liquid + solid → solid
- [ ] Solid → liquid
Why: e.g. austenite → pearlite in steel.

### What is coring?
- [x] Composition varying across grains because of fast, non-equilibrium cooling
- [ ] Drilling holes
- [ ] A casting defect only in pure metals
- [ ] A phase diagram line
Why: Removed by homogenising.

### What does a hypoeutectic alloy contain at room temperature?
- [x] Primary α plus eutectic microconstituent
- [ ] Only eutectic
- [ ] Only β
- [ ] Only liquid
Why: Primary α forms before the eutectic temperature.

### Why is Al–12Si a common casting alloy?
- [x] It is near eutectic, so it melts low and flows well
- [ ] It is the strongest wrought alloy
- [ ] It contains no silicon
- [ ] It is a steel
Why: Good fluidity.

### What does the Gibbs phase rule give?
- [x] The number of variables that can change independently while keeping the phases in equilibrium
- [ ] The number of atoms
- [ ] The lever rule
- [ ] The melting point
Why: F = C − P + 1 at constant pressure.
