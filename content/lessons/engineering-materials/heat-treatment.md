---
title: Heat treatment of steels
word: martensite
week: 11
topic: Heat treatment of steels
tier: hard
minutes: 9
---
## Core idea

The phase diagram assumes slow cooling. Cool steel fast and carbon has no time to diffuse: austenite transforms instead to **martensite**, extremely hard and brittle. By choosing heating temperature, cooling rate and tempering, the same bar of steel can be made soft for machining or hard for a cutting edge.

## Transformation diagrams

- **TTT** (time–temperature–transformation, isothermal) diagram: hold austenite at a temperature and see when it starts and finishes transforming. The "C-curve" **nose** (~540 °C for eutectoid steel, under a second) is where transformation is fastest.
  - Above the nose: **coarse pearlite** (high T) → **fine pearlite**.
  - Below the nose: **bainite** (fine needles; strong and tough).
  - Below **M_s** (martensite start), fast enough to miss the nose: **martensite**.
- **CCT** (continuous cooling) diagrams apply to real cooling. The **critical cooling rate** is the slowest cooling that still gives fully martensitic structure.

## Martensite

A diffusionless shear transformation: FCC austenite becomes **body-centred tetragonal (BCT)** with carbon trapped. Hardness depends mainly on carbon content (up to ~65 HRC at 0.6 % C and above). It is brittle and highly stressed, so it is almost always **tempered**.

## Processes

| Process | Treatment | Result |
|---|---|---|
| **Full annealing** | Austenitise (~30–50 °C above A₃/A₁), furnace cool | Coarse pearlite; softest, best machinability |
| **Normalising** | Austenitise, air cool | Fine pearlite, refined grains; stronger than annealed |
| **Spheroidising** | Hold just below 727 °C for many hours | Cementite spheres; maximum ductility for cold forming |
| **Stress relief** | Heat to ~550–650 °C, slow cool | Removes residual stresses (after welding, machining) |
| **Quench and temper** | Austenitise, quench (water/oil/polymer), reheat 150–650 °C | Tempered martensite: strength + toughness balance |
| **Surface hardening** | Induction/flame hardening, carburising, nitriding | Hard case, tough core |

Tempering at higher temperatures → lower hardness, higher toughness. (Beware **temper embrittlement** in some steels around 375–575 °C.)

## Hardenability

The ability to form martensite **deep** in a section (not the maximum hardness). Measured by the **Jominy end-quench test**: a 25 mm bar is austenitised and quenched from one end with water; hardness is measured along its length. Alloying elements (Cr, Mo, Ni, Mn) shift the TTT nose to longer times, so thick parts can be hardened, or oil quenching can be used, reducing distortion and cracking.

Quench media severity: brine > water > polymer > oil > air.

## Example

A 40CrMo4 (4140) shaft: austenitise at 850 °C, oil quench → ~55 HRC martensite; temper at 550 °C for 2 h → ~32 HRC, UTS ≈ 1000 MPa, good toughness, suitable for gears and axles.

## Recap

- TTT/CCT diagrams: pearlite, bainite, martensite; critical cooling rate.
- Martensite: diffusionless, BCT, hard and brittle; hardness set by carbon; temper it.
- Anneal, normalise, spheroidise, stress relieve, quench and temper, surface harden.
- Hardenability = depth; Jominy test; alloying slows transformation.

## Check yourself

### Why is martensite tempered?
- [x] To reduce brittleness and internal stress while keeping much of its strength
- [ ] To make it harder
- [ ] To turn it back into austenite
Why: Tempering trades hardness for toughness.

### What does the Jominy test measure?
- [ ] Maximum possible hardness
- [x] Hardenability: how deep martensite forms
- [ ] Impact toughness
Why: Hardness along an end-quenched bar.

## Final test

### A steel is tempered at [[T]] °C. Compared with tempering at [[U]] °C, what happens?
Given: T = one of 200, 300, 400, 500, 600; U = one of 150, 250, 350, 450, 650
- [x] [[if(T > U, "Lower hardness, higher toughness", "Higher hardness, lower toughness")]]
- [ ] [[if(T > U, "Higher hardness, lower toughness", "Lower hardness, higher toughness")]]
- [ ] [[if(T > U, "Higher hardness and higher toughness", "Lower hardness and lower toughness")]]
Why: Higher tempering temperature softens martensite more.

### A steel's A₃ is [[a]] °C. Full annealing austenitises 30–50 °C above it. What range should the furnace be set to?
Given: a = 730..900 step 10
- [x] [[a + 30]]–[[a + 50]] °C
- [ ] [[a - 50]]–[[a - 30]] °C
- [ ] [[a]]–[[a + 10]] °C
- [ ] [[a + 300]]–[[a + 500]] °C
Why: [[a]] + 30 to [[a]] + 50.

### Eutectoid steel is held isothermally at [[T]] °C after quenching from austenite. What forms (nose ≈ 540 °C, M_s ≈ 220 °C)?
Given: T = one of 700, 650, 600, 450, 350, 250, 150, 100
- [x] [[if(T >= 650, "Coarse pearlite", if(T > 540, "Fine pearlite", if(T > 220, "Bainite", "Martensite")))]]
- [ ] [[if(T >= 650, "Martensite", if(T > 540, "Bainite", if(T > 220, "Fine pearlite", "Coarse pearlite")))]]
- [ ] [[if(T >= 650, "Bainite", if(T > 540, "Martensite", if(T > 220, "Coarse pearlite", "Fine pearlite")))]]
- [ ] Austenite remains forever
Why: [[T]] °C is [[if(T > 540, "above", if(T > 220, "between the nose and", "below"))]] [[if(T > 540, "the nose", "M_s")]].

### A Jominy bar shows [[h]] HRC at [[x]] mm from the quenched end, falling [[r]] HRC per mm. What is the hardness at [[y]] mm?
Given: h = 50..60; x = one of 2, 3; r = one of 0.5, 1, 1.5; y = one of 8, 10, 12, 15
- [x] [[round(h - r*(y - x), 1)]] HRC
- [ ] [[round(h - r*y, 1)]] HRC
- [ ] [[round(h + r*(y - x), 1)]] HRC
- [ ] [[h]] HRC
Why: [[h]] − [[r]] × ([[y]] − [[x]]).

### Rank quench media from most to least severe. Which is position [[k]]?
Given: k = 1..5
- [x] [[pick(k - 1, "Brine", "Water", "Polymer", "Oil", "Air")]]
- [ ] [[pick(k - 1, "Air", "Oil", "Brine", "Water", "Polymer")]]
- [ ] [[pick(k - 1, "Water", "Brine", "Oil", "Air", "Oil")]]
Why: Brine > water > polymer > oil > air.

### What is martensite?
- [x] A hard, brittle BCT phase formed by fast quenching without diffusion
- [ ] A soft BCC phase
- [ ] Iron carbide
- [ ] Coarse pearlite
Why: Carbon is trapped.

### What does a TTT diagram show?
- [x] When austenite transforms at constant temperature, and into what
- [ ] Stress against strain
- [ ] Phase fractions at equilibrium
- [ ] Hardness against carbon
Why: Isothermal transformation.

### What is the critical cooling rate?
- [x] The slowest cooling that still gives fully martensitic structure
- [ ] The fastest possible cooling
- [ ] The rate for annealing
- [ ] The tempering rate
Why: Must miss the nose.

### What is normalising?
- [x] Austenitising and cooling in air to give fine pearlite and refined grains
- [ ] Furnace cooling
- [ ] Quenching in water
- [ ] Heating below 200 °C
Why: Stronger than annealed.

### What is spheroidising for?
- [x] Maximum ductility and machinability for cold forming
- [ ] Maximum hardness
- [ ] Surface hardening
- [ ] Removing carbon
Why: Cementite forms spheres.

### What is hardenability?
- [x] The ability to form martensite to a depth in a section
- [ ] The maximum hardness
- [ ] Resistance to scratching
- [ ] Tempering resistance
Why: Increased by alloying.

### How do alloying elements improve hardenability?
- [x] They slow the pearlite and bainite transformations, shifting the TTT nose to longer times
- [ ] They speed up transformation
- [ ] They remove carbon
- [ ] They raise the eutectoid temperature only
Why: Thicker sections and milder quenches can then be used.

### What is bainite?
- [x] A fine needle-like ferrite + carbide structure formed below the nose
- [ ] Coarse pearlite
- [ ] Martensite
- [ ] Austenite
Why: Strong and tough.

### Why use oil instead of water quenching where possible?
- [x] Less distortion and cracking
- [ ] It's always harder
- [ ] Oil is free
- [ ] Water can't quench
Why: Gentler cooling; needs enough hardenability.

### What is stress-relief annealing?
- [x] Heating below the transformation temperature to remove residual stresses
- [ ] Quenching
- [ ] Carburising
- [ ] Melting
Why: After welding or heavy machining.
