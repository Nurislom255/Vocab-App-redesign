---
title: Joining processes
word: arc welding
week: 11
topic: Joining processes
tier: full
minutes: 9
---
## Core idea

Most products are assemblies. **Welding** melts and fuses the parts themselves into one; **brazing** and **soldering** join with a lower-melting filler that wets the surfaces without melting them; **adhesive bonding** uses a polymer glue. Each has different strength, heat input, cost and materials it suits.

## Arc welding

An electric arc (≈ 5000 °C+) melts the base metal and usually a filler; shielding protects the hot pool from air.
- **SMAW (stick/MMA)**: flux-coated consumable electrode; portable, outdoors, slow.
- **GMAW (MIG/MAG)**: continuous wire fed through a gun with shielding gas (Ar/CO₂); fast, easily automated.
- **FCAW**: flux-cored wire.
- **GTAW (TIG)**: non-consumable tungsten electrode, separate filler; high quality on thin sheet, stainless, aluminium, titanium.
- **SAW**: arc buried under granular flux; thick plate, very high deposition.
- **Heat input** per unit length: H = η·V·I/v (η arc efficiency: ~0.8 MIG/stick, ~0.6 TIG; v travel speed). Too much heat: distortion, large HAZ, coarse grain; too little: lack of fusion.
- **Heat-affected zone (HAZ)**: base metal whose structure is altered without melting (can harden and crack in high-carbon steels: preheat).

## Resistance welding

Current through clamped sheets generates heat at the interface: H = I²·R·t. **Spot welding** joins car bodies (thousands of spots per car, about a second each); **seam** welding makes tight seams. Fast, no filler, easily automated.

## Gas and other welding

**Oxy-fuel (oxyacetylene)**: flame (~3200 °C) for welding, brazing and cutting; portable, slow. Also **laser** and **electron beam** (deep narrow welds, low distortion) and solid-state methods like **friction (stir) welding**.

## Brazing and soldering

Filler melts but the base metal doesn't; capillary action draws it into a tight joint gap (~0.025–0.1 mm). **Brazing** filler melts above 450 °C (copper, silver alloys); **soldering** below 450 °C (tin alloys; electronics). Can join dissimilar metals; lower heat, less distortion; weaker than welds; needs flux and clean surfaces.

## Adhesive bonding

Epoxies, acrylics, polyurethanes, cyanoacrylates. Spreads load over large areas, joins dissimilar materials and composites, seals and damps. Needs surface preparation and cure time; poor in peel and at high temperature. Joint strength ≈ shear strength × overlap area (lap joints).

## Example

MIG at 24 V, 200 A, η = 0.8, travel 6 mm/s: H = 0.8 × 24 × 200/6 = 640 J/mm.

## Recap

- Arc: SMAW, GMAW, FCAW, GTAW, SAW; H = ηVI/v; HAZ; preheat.
- Resistance spot: H = I²Rt; fast, automated.
- Oxy-fuel, laser, EB, friction stir.
- Brazing > 450 °C, soldering < 450 °C; capillary action; base metal unmelted.
- Adhesives: large area, dissimilar materials, weak in peel.

## Check yourself

### What distinguishes brazing from welding?
- [x] The base metal isn't melted; only the filler melts
- [ ] Brazing uses an arc
- [ ] Brazing is always stronger
Why: Capillary flow of filler.

### Which process suits high-quality welds on thin aluminium or stainless?
- [x] TIG (GTAW)
- [ ] Submerged arc
- [ ] Oxy-fuel cutting
Why: Precise control, clean weld.

## Final test

### An arc runs at [[v]] V and [[i]] A with efficiency [[e]], travelling at [[s]] mm/s. What is the heat input?
Given: v = one of 20, 24, 28, 32; i = one of 120, 180, 250, 350; e = one of 0.6, 0.8, 0.9; s = one of 3, 5, 6, 8
- [x] [[round(e*v*i/s, 1)]] J/mm
- [ ] [[round(v*i/s, 1)]] J/mm
- [ ] [[round(e*v*i*s, 0)]] J/mm
- [ ] [[round(e*v*i/s/1000, 4)]] J/mm
Why: H = ηVI/v.

### A spot weld passes [[i]] kA through [[r]] µΩ for [[t]] ms. How much heat is generated?
Given: i = one of 8, 10, 12, 15; r = one of 50, 80, 100, 150; t = one of 100, 200, 300
- [x] [[round((i*1000)^2*r/1000000*t/1000, 1)]] J
- [ ] [[round(i*1000*r/1000000*t/1000, 3)]] J
- [ ] [[round((i*1000)^2*r/1000000, 0)]] J
- [ ] [[round((i*1000)^2*r*t, 0)]] J
Why: H = I²Rt.

### An adhesive lap joint has overlap [[w]] × [[l]] mm and adhesive shear strength [[s]] MPa. What load can it carry?
Given: w = one of 20, 25, 40, 50; l = one of 10, 12.5, 20, 25; s = one of 10, 15, 20, 30
- [x] [[round(w*l*s/1000, 2)]] kN
- [ ] [[round((w + l)*s/1000, 3)]] kN
- [ ] [[w*l*s]] kN
- [ ] [[round(w*s/1000, 3)]] kN
Why: Strength × area.

### A [[l]] mm weld runs at [[s]] mm/s with [[n]] passes. How long is the total arc time?
Given: l = one of 300, 500, 1200, 2000; s = one of 3, 4, 6, 8; n = one of 1, 2, 3, 5
- [x] [[round(l*n/s/60, 2)]] min
- [ ] [[round(l/s/60, 2)]] min
- [ ] [[round(l*n*s/60, 0)]] min
- [ ] [[round(l*n/s, 0)]] min
Why: [[l*n]] mm at [[s]] mm/s.

### A car body has [[n]] spot welds; each takes [[t]] s and the line uses [[r]] robots in parallel. What is the minimum welding time per body?
Given: n = one of 3000, 4000, 5000; t = one of 1, 1.5, 2; r = one of 50, 80, 100
- [x] [[round(n*t/r/60, 3)]] min
- [ ] [[round(n*t/60, 1)]] min
- [ ] [[round(n/r, 0)]] min
- [ ] [[round(n*t*r/60, 0)]] min
Why: Work shared across robots.

### What is the heat-affected zone?
- [x] Base metal whose microstructure is changed by heat without melting
- [ ] The weld bead
- [ ] The electrode tip
- [ ] The shielding gas
Why: Can be harder and more brittle.

### Why preheat high-carbon steel before welding?
- [x] To slow cooling and avoid a hard, crack-prone HAZ
- [ ] To clean it
- [ ] To save electricity
- [ ] To make it melt faster
Why: Prevents martensite and hydrogen cracking.

### What does the shielding gas do in MIG welding?
- [x] Protects the molten pool from oxygen and nitrogen in the air
- [ ] Cools the gun
- [ ] Adds filler
- [ ] Cuts metal
Why: Prevents porosity and oxidation.

### What is the main advantage of stick (SMAW) welding?
- [x] Simple, portable equipment usable outdoors
- [ ] Highest speed
- [ ] Best for thin aluminium
- [ ] Fully automatic
Why: Flux coating provides shielding.

### What is resistance spot welding mainly used for?
- [x] Joining overlapping sheet metal, like car bodies
- [ ] Thick plate
- [ ] Pipes in the field
- [ ] Electronics
Why: Fast and automated.

### What is the temperature boundary between brazing and soldering?
- [x] About 450 °C
- [ ] 100 °C
- [ ] 1000 °C
- [ ] The base metal's melting point
Why: Brazing above, soldering below.

### Why is the joint gap in brazing kept small?
- [x] Capillary action draws the filler into a narrow gap
- [ ] To save filler only
- [ ] It must be zero
- [ ] Larger is stronger
Why: ~0.025–0.1 mm.

### What is a weakness of adhesive joints?
- [x] Poor resistance to peel and high temperature
- [ ] They can't join dissimilar materials
- [ ] They concentrate stress at points
- [ ] They're too heavy
Why: Design for shear.

### What is friction stir welding?
- [x] A solid-state process where a rotating tool stirs softened metal together
- [ ] Arc welding with friction
- [ ] Gluing
- [ ] Brazing
Why: No melting; good for aluminium.

### What causes welding distortion?
- [x] Uneven heating and contraction of the weld and surrounding metal
- [ ] Too little current
- [ ] The shielding gas
- [ ] Clean surfaces
Why: Reduce heat input, clamp, balance welds.
