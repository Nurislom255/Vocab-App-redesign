---
title: Non-ferrous alloys
word: alloy designation
week: 12
topic: Non-ferrous alloys
tier: full
minutes: 7
---
## Core idea

Steel isn't always the answer. When weight, corrosion, conductivity or high temperature matter most, engineers turn to **non-ferrous** alloys: aluminium for aircraft and cans, copper for wiring and heat exchangers, titanium for jet engines and implants, nickel for turbines. Each family has its own designation system and strengthening route.

## Aluminium alloys

Density 2.70 g/cm³ (a third of steel), good corrosion resistance (protective Al₂O₃ film), high thermal and electrical conductivity, easily extruded. FCC, so no ductile-to-brittle transition.

**Wrought designations** (4 digits, main alloying element):
- 1xxx pure Al · 2xxx Cu (aerospace, heat-treatable) · 3xxx Mn · 5xxx Mg (marine, weldable) · 6xxx Mg + Si (extrusions, 6061, 6082) · 7xxx Zn (highest strength, 7075).
- Non-heat-treatable (1xxx, 3xxx, 5xxx) are strengthened by cold work; heat-treatable (2xxx, 6xxx, 7xxx) by precipitation hardening.

**Tempers**: O (annealed), H (strain hardened, H14 etc.), T4 (solution treated + naturally aged), **T6** (solution treated + artificially aged).

Casting alloys (e.g. A356, Al–Si–Mg) for engine parts.

## Copper alloys

Excellent electrical (pure Cu 100 % IACS) and thermal conductivity, corrosion resistance, antimicrobial. Pure copper: wiring. **Brass** (Cu–Zn): fittings, valves, ammunition. **Bronze** (Cu–Sn, also Al-, Si-bronzes): bearings, marine parts. **Beryllium copper**: strongest, precipitation hardened, springs and non-sparking tools.

## Titanium alloys

Density 4.5 g/cm³, high strength-to-weight, outstanding corrosion resistance, biocompatible, usable to ~550 °C. HCP (α) at room temperature, BCC (β) above 882 °C. **Ti-6Al-4V** (α + β, grade 5) is the workhorse: aerospace, implants. Expensive, difficult to machine (low conductivity, reacts with tools).

## Nickel and others

- **Nickel superalloys** (Inconel, Hastelloy): strength and creep resistance at 700–1000 °C: turbine blades.
- **Magnesium**: lightest structural metal (1.74 g/cm³), HCP, flammable chips.
- **Zinc**: die castings, galvanising.
- Refractory metals (W, Mo) for extreme temperatures.

## Choosing between them

Compare specific strength, cost per kg (Al ≈ 2–3 ×, Ti ≈ 20–30 × plain steel), corrosion, conductivity, temperature, joining and machinability.

## Example

A bracket needs 2000 N at FoS 2 in pure tension. 6061-T6 (σ_y = 275 MPa): A = 2000 × 2/275 = 14.5 mm², mass per metre 39 g. S235 steel: A = 17.0 mm², 134 g/m. Ti-6Al-4V (880 MPa): 4.5 mm², 20 g/m, but at many times the cost.

## Recap

- Al: 2.7 g/cm³; series 1xxx–7xxx; heat-treatable 2/6/7xxx; tempers O, H, T4, T6.
- Cu: conductivity; brass (Zn), bronze (Sn), BeCu.
- Ti: 4.5 g/cm³, Ti-6Al-4V, corrosion, implants, costly.
- Ni superalloys (heat), Mg (lightest), Zn; select on specific strength and cost.

## Check yourself

### Which aluminium series is strengthened mainly by precipitation hardening?
- [ ] 1xxx, 3xxx and 5xxx
- [x] 2xxx, 6xxx and 7xxx
- [ ] All of them equally
Why: The others rely on cold work.

### What does T6 temper mean?
- [x] Solution treated and artificially aged
- [ ] Annealed
- [ ] Strain hardened
Why: Peak-aged condition.

## Final test

### A tension rod must carry [[F]] N with FoS [[n]]. It is made of [[pick(m, "6061-T6 (σ_y 275 MPa, 2.70 g/cm³)", "S355 steel (σ_y 355 MPa, 7.85 g/cm³)", "Ti-6Al-4V (σ_y 880 MPa, 4.43 g/cm³)")]]. What is its minimum mass per metre?
Given: F = 1000..10000 step 500; n = one of 1.5, 2, 3; m = 0..2
- [x] [[round(F*n/pick(m, 275, 355, 880)*pick(m, 2.7, 7.85, 4.43), 1)]] g/m
- [ ] [[round(F*n/pick(m, 275, 355, 880), 2)]] g/m
- [ ] [[round(F/(n*pick(m, 275, 355, 880))*pick(m, 2.7, 7.85, 4.43), 2)]] g/m
- [ ] [[round(F*n/pick(m, 275, 355, 880)*pick(m, 2.7, 7.85, 4.43)*1000, 0)]] g/m
Why: Area = F·n/σ_y in mm²; mass per metre = area × density (mm² × g/cm³ = g/m).

### Aluminium alloy [[pick(k, "1100", "2024", "3003", "5083", "6061", "7075")]]: what is its main alloying element?
Given: k = 0..5
- [x] [[pick(k, "None (pure Al)", "Copper", "Manganese", "Magnesium", "Magnesium + silicon", "Zinc")]]
- [ ] [[pick(k, "Copper", "Zinc", "Silicon", "Manganese", "Copper", "Magnesium")]]
- [ ] [[pick(k, "Zinc", "Manganese", "Magnesium", "Silicon", "Zinc", "Copper")]]
Why: The first digit gives the series.

### A part weighs [[m]] kg in steel (7.85 g/cm³). What would the same volume weigh in [[pick(j, "aluminium (2.70)", "titanium (4.43)", "magnesium (1.74)")]]?
Given: m = one of 0.5, 1, 2, 5, 10; j = 0..2
- [x] [[round(m*pick(j, 2.7, 4.43, 1.74)/7.85, 3)]] kg
- [ ] [[round(m*7.85/pick(j, 2.7, 4.43, 1.74), 3)]] kg
- [ ] [[m]] kg
- [ ] [[round(m*pick(j, 2.7, 4.43, 1.74), 2)]] kg
Why: Mass ∝ density.

### Pure copper conducts at 100 % IACS. A brass conducts at [[p]] % IACS. A busbar of copper is [[A]] mm². What brass area gives the same resistance?
Given: p = one of 25, 28, 37; A = one of 50, 100, 200, 400
- [x] [[round(A*100/p, 1)]] mm²
- [ ] [[round(A*p/100, 1)]] mm²
- [ ] [[A]] mm²
- [ ] [[round(A + p, 1)]] mm²
Why: Area ∝ 1/conductivity.

### Why is aluminium corrosion resistant?
- [x] It forms a thin, protective aluminium oxide film
- [ ] It doesn't react with oxygen
- [ ] It is a noble metal
- [ ] It contains chromium
Why: Self-healing passive film.

### What is brass?
- [x] A copper–zinc alloy
- [ ] A copper–tin alloy
- [ ] An aluminium alloy
- [ ] A titanium alloy
Why: Bronze is Cu–Sn.

### Why is Ti-6Al-4V used for implants?
- [x] Biocompatible, corrosion resistant, strong and lower modulus than steel
- [ ] Cheap and easy to machine
- [ ] Magnetic
- [ ] Very dense
Why: Grade 5 titanium.

### What are nickel superalloys used for?
- [x] High-temperature parts such as turbine blades
- [ ] Food cans
- [ ] Electrical wiring
- [ ] Packaging
Why: Creep resistance at 700–1000 °C.

### What does H14 mean for an aluminium alloy?
- [x] Strain hardened to a half-hard temper
- [ ] Solution treated and aged
- [ ] Annealed
- [ ] Cast
Why: H = strain hardened.

### Which is the lightest structural metal?
- [x] Magnesium
- [ ] Aluminium
- [ ] Titanium
- [ ] Copper
Why: 1.74 g/cm³.

### Why is titanium hard to machine?
- [x] Low thermal conductivity concentrates heat at the tool, and it reacts with tools
- [ ] It is too soft
- [ ] It is magnetic
- [ ] It is brittle
Why: Requires slow speeds and coolant.

### Which aluminium series is weldable and used in marine structures?
- [x] 5xxx (Al–Mg)
- [ ] 2xxx
- [ ] 7xxx
- [ ] 1xxx
Why: Good corrosion resistance in seawater.

### What is beryllium copper used for?
- [x] Springs and non-sparking tools
- [ ] Wiring
- [ ] Cans
- [ ] Turbine blades
Why: Precipitation hardened, high strength.

### What is the crystal structure of aluminium?
- [x] FCC
- [ ] BCC
- [ ] HCP
- [ ] Amorphous
Why: So it stays ductile at low temperatures.

### What is a disadvantage of titanium?
- [x] High cost
- [ ] Poor corrosion resistance
- [ ] High density
- [ ] Brittle at room temperature
Why: Extraction and machining are expensive.

### What is bronze?
- [x] A copper alloy, traditionally with tin
- [ ] A copper–zinc alloy
- [ ] An iron alloy
- [ ] An aluminium–magnesium alloy
Why: Used for bearings and marine parts.
