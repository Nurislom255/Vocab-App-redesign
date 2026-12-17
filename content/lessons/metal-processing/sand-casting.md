---
title: Sand casting and solidification
word: Chvorinov's rule
week: 2
topic: Sand casting
tier: full
minutes: 9
---
## Core idea

**Sand casting** pours molten metal into a cavity made in packed sand around a **pattern**. It is cheap, works for almost any metal and size (from 100 g to 100 t), and makes complex shapes like engine blocks and pump housings. The physics that matters is how metal flows in (**gating**) and how it solidifies and shrinks (**solidification**).

## Patterns and moulds

- The **pattern** is a replica of the part, slightly **oversized** for shrinkage (e.g. ~1–2% for cast iron and steel, ~1.3% for aluminium), with **draft** (taper) so it can be pulled from the sand, and machining allowance.
- The mould has two halves: **cope** (top) and **drag** (bottom), split at the **parting line**.
- **Cores** of bonded sand form internal cavities and are held by **core prints**.
- Green sand (sand + clay + water) is cheap; chemically bonded sand is stronger and more accurate.

## Gating system

Pouring cup → **sprue** (vertical channel) → **runners** → **gates** into the cavity. Design aims: fill quickly but smoothly (no turbulence that traps oxide and sand), and keep slag out.
- Velocity at the sprue base (Bernoulli): v = √(2gh).
- Continuity: Q = v·A; fill time t = V/Q.
- Sprues are tapered so the falling stream doesn't pull in air (A₁v₁ = A₂v₂).

## Solidification and risers

Metal shrinks in three stages: liquid contraction, **solidification shrinkage** (3–7% for many alloys), and solid contraction (allowed for by the pattern). **Risers** are reservoirs of liquid metal that feed shrinkage. They must solidify **after** the casting.

**Chvorinov's rule**: solidification time t = C_m·(V/A)ⁿ, usually n = 2. V/A is the **modulus** (volume over cooling surface area). C_m depends on the metal, mould and pouring temperature, and is found from a test casting. A riser should have a larger modulus than the section it feeds (commonly ~1.2×, i.e. ~1.44× time).

## Example

A 100 × 100 × 20 mm plate: V = 200 000 mm³, A = 2(10 000 + 2000 + 2000) = 28 000 mm². V/A = 7.14 mm. With C_m = 2 s/mm²: t = 2 × 7.14² = 102 s.

## Recap

- Pattern: shrinkage allowance, draft, machining allowance; cope, drag, cores.
- Gating: sprue → runner → gate; v = √(2gh); Q = vA; avoid turbulence.
- Shrinkage stages; risers feed solidification shrinkage.
- Chvorinov: t = C_m(V/A)²; riser modulus > casting modulus.

## Check yourself

### Why is a pattern made larger than the part?
- [x] To allow for the metal's shrinkage as it cools
- [ ] To save metal
- [ ] To make the mould stronger
Why: Solid contraction.

### When must a riser solidify?
- [x] After the casting section it feeds
- [ ] Before the casting
- [ ] At the same time
Why: It must stay liquid to feed shrinkage.

## Final test

### A block casting is [[a]] × [[b]] × [[c]] mm. With C_m = [[cm]] s/mm² and n = 2, what is its solidification time?
Given: a = one of 50, 80, 100, 150; b = one of 50, 60, 100; c = one of 20, 25, 40, 50; cm = one of 1.5, 2, 2.5, 3
- [x] [[round(cm*(a*b*c/(2*(a*b + a*c + b*c)))^2, 1)]] s
- [ ] [[round(cm*(a*b*c/(a*b + a*c + b*c)), 1)]] s
- [ ] [[round(cm*(a*b*c/(2*(a*b + a*c + b*c))), 2)]] s
- [ ] [[round(cm*(a*b*c/(2*(a*b + a*c + b*c)))^2/60, 3)]] s
Why: V/A = [[round(a*b*c/(2*(a*b + a*c + b*c)), 3)]] mm.

### A sprue is [[h]] mm tall. What is the metal velocity at its base?
Given: h = one of 100, 150, 200, 250, 300, 400
- [x] [[round(sqrt(2*9.81*h/1000), 3)]] m/s
- [ ] [[round(2*9.81*h/1000, 3)]] m/s
- [ ] [[round(sqrt(9.81*h/1000), 3)]] m/s
- [ ] [[round(sqrt(2*9.81*h), 2)]] m/s
Why: v = √(2gh).

### Metal leaves a sprue of base area [[a]] mm² at [[v]] m/s. How long does it take to fill a [[vol]] cm³ mould?
Given: a = one of 200, 300, 400, 500; v = one of 1.4, 1.7, 2, 2.4; vol = one of 800, 1500, 3000, 6000
- [x] [[round(vol*1000/(a*v*1000), 2)]] s
- [ ] [[round(vol/(a*v), 4)]] s
- [ ] [[round(a*v*1000/(vol*1000), 3)]] s
- [ ] [[round(vol*1000/(a*v), 0)]] s
Why: Q = vA = [[a*v*1000]] mm³/s.

### A casting takes [[t]] s to solidify. A riser must take [[k]]× as long. If C_m and n = 2 are the same, how much larger must its modulus be?
Given: t = one of 60, 120, 200, 300; k = one of 1.2, 1.25, 1.44, 1.5, 2
- [x] [[round(sqrt(k), 4)]]×
- [ ] [[k]]×
- [ ] [[k*k]]×
- [ ] [[round(k/2, 3)]]×
Why: t ∝ (V/A)², so modulus ∝ √t.

### A cast part must be [[l]] mm long. The alloy's shrinkage allowance is [[s]]%. How long is the pattern?
Given: l = one of 120, 250, 400, 800; s = one of 1, 1.3, 1.6, 2, 2.5
- [x] [[round(l*(1 + s/100), 2)]] mm
- [ ] [[round(l*(1 - s/100), 2)]] mm
- [ ] [[l + s]] mm
- [ ] [[round(l/(1 + s), 2)]] mm
Why: Oversize by [[s]]%.

### What is draft on a pattern?
- [x] A slight taper so the pattern can be pulled from the sand
- [ ] A drawing
- [ ] A gating channel
- [ ] Shrinkage allowance
Why: Prevents damaging the mould.

### What are the cope and drag?
- [x] The top and bottom halves of the mould
- [ ] Two types of pattern
- [ ] Gating parts
- [ ] Defects
Why: Split at the parting line.

### What is a core used for?
- [x] Forming internal cavities in a casting
- [ ] Feeding shrinkage
- [ ] Cooling the casting
- [ ] Pouring metal
Why: Held by core prints.

### Why avoid turbulent flow in the gating system?
- [x] It traps oxides, sand and air in the casting
- [ ] It slows filling
- [ ] It cools the metal too slowly
- [ ] It's never a problem
Why: Causes inclusions and porosity.

### What is green sand?
- [x] Sand bonded with clay and water
- [ ] Coloured sand
- [ ] Sand with resin binder only
- [ ] Unused sand
Why: Cheap and common.

### What does Chvorinov's rule state?
- [x] Solidification time is proportional to (volume/surface area) squared
- [ ] Time is proportional to temperature
- [ ] Shrinkage is constant
- [ ] Metal flows at √(2gh)
Why: Bulky sections solidify slowly.

### Why are sprues tapered?
- [x] So the accelerating stream doesn't pull away from the walls and draw in air
- [ ] To save sand
- [ ] For draft
- [ ] To slow the metal
Why: Continuity: A₁v₁ = A₂v₂.

### What is solidification shrinkage?
- [x] Volume loss as liquid turns to solid
- [ ] Contraction of the solid
- [ ] Mould erosion
- [ ] Pattern wear
Why: Fed by risers.

### Why can sand casting make very large parts?
- [x] Sand moulds are cheap and can be built to any size
- [ ] It uses no metal
- [ ] It needs no pattern
- [ ] It's always automated
Why: Low tooling cost.

### What is a machining allowance?
- [x] Extra material left on surfaces to be machined afterwards
- [ ] Shrinkage allowance
- [ ] Draft
- [ ] The riser
Why: Cast surfaces are rough.
