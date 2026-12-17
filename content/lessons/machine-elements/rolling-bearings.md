---
title: Rolling-contact bearings
word: bearing life
week: 10
topic: Rolling-contact bearings
tier: full
minutes: 9
---
## Core idea

Rolling bearings support rotating shafts with balls or rollers between hardened rings, giving low friction from zero speed. Their contacts see enormous, repeated stresses, so they eventually fail by **surface fatigue** (spalling). Bearings are not designed but **selected from catalogues** using a life equation: given the load and the life you need, find the required **dynamic load rating**.

## Types

- **Deep-groove ball bearing**: most common; radial plus moderate axial load.
- **Angular contact ball**: larger axial loads in one direction; used in pairs.
- **Cylindrical roller**: high radial load, little or no axial.
- **Tapered roller**: high combined radial and axial (wheel hubs, gearboxes); used in pairs.
- **Spherical roller / self-aligning ball**: tolerate shaft misalignment.
- **Needle**: very small radial space.
- **Thrust bearings**: axial load only.

## Life equation

The **L10 life** (rating life) is the number of revolutions that 90% of a group of bearings survive.

L10 = (C/P)^a × 10⁶ revolutions, with a = 3 for ball bearings and 10/3 for roller bearings.

- C: **basic dynamic load rating** from the catalogue (the load giving 10⁶ revolutions).
- P: equivalent dynamic load.
- In hours: L10h = L10 / (60·n).
- Required rating for a desired life L_D (revolutions): C = P·(L_D/10⁶)^(1/a).

Doubling the load cuts ball-bearing life by 2³ = 8 times.

## Equivalent load

For combined radial F_r and axial F_a: P = X·F_r + Y·F_a, with X and Y from the catalogue (for a deep-groove ball bearing, if F_a/F_r is small, P = F_r; otherwise e.g. X = 0.56 and Y ≈ 1–2). An **application factor** (1.0–1.2 smooth, up to 3 heavy shock) multiplies P.

## Reliability and other adjustments

For reliabilities above 90%, multiply life by a₁ (e.g. 0.62 at 95%, 0.21 at 99%). Modern methods (ISO 281 a_ISO) also adjust for lubrication and contamination: clean, well-lubricated bearings can last many times L10.

## Static rating and mounting

The **static load rating** C₀ limits permanent dents under heavy loads at low or no speed. Mount with an interference fit on the rotating ring, locate one bearing axially, let the other float (week 5), and seal against dirt.

## Example

A ball bearing carries P = 3 kN at 1450 rpm for 20 000 h. L_D = 20 000·60·1450 = 1.74 × 10⁹ rev. C = 3·(1740)^(1/3) = 3 × 12.03 = 36.1 kN: choose a bearing with C ≥ 36.1 kN.

## Recap

- Types: deep-groove, angular contact, cylindrical, tapered, spherical, needle, thrust.
- L10 = (C/P)^a ×10⁶; a = 3 ball, 10/3 roller; hours = L/(60n).
- Required C = P (L_D/10⁶)^(1/a).
- P = X F_r + Y F_a, × application factor.
- Reliability factor a₁; static rating C₀; fits and float.

## Check yourself

### What does L10 life mean?
- [x] The life that 90% of identical bearings reach or exceed
- [ ] The life of 10% of bearings
- [ ] 10 million revolutions
Why: 10% may fail earlier.

### How does ball-bearing life change if the load doubles?
- [x] It falls to 1/8
- [ ] It halves
- [ ] It falls to 1/4
Why: Life ∝ (1/P)³.

## Final test

### A [[pick(t, "ball", "roller")]] bearing has C = [[c]] kN and carries P = [[p]] kN at [[n]] rpm. What is its L10 life in hours?
Given: t = 0..1; c = one of 15, 25, 36, 50, 80; p = one of 2, 3, 5, 8; n = one of 500, 960, 1450, 2900
Require: c > p
- [x] [[round((c/p)^pick(t, 3, 10/3)*1000000/(60*n), 0)]] h
- [ ] [[round((c/p)^pick(t, 10/3, 3)*1000000/(60*n), 0)]] h
- [ ] [[round((c/p)^pick(t, 3, 10/3)*1000000/n, 0)]] h
- [ ] [[round((c/p)*1000000/(60*n), 0)]] h
Why: L10 = (C/P)^[[pick(t, "3", "10/3")]] × 10⁶ rev, ÷ (60 × [[n]]).

### A ball bearing must last [[h]] h at [[n]] rpm under P = [[p]] kN. What dynamic load rating is required?
Given: h = one of 5000, 10000, 20000, 40000; n = one of 500, 1000, 1450, 3000; p = one of 1, 2, 3, 5
- [x] [[round(p*(h*60*n/1000000)^(1/3), 2)]] kN
- [ ] [[round(p*(h*60*n/1000000)^(3/10), 2)]] kN
- [ ] [[round(p*h*60*n/1000000, 1)]] kN
- [ ] [[round(p*(h*n/1000000)^(1/3), 2)]] kN
Why: L_D = [[h*60*n/1000000]] × 10⁶ rev; C = P × L^(1/3).

### A bearing's load rises from [[p1]] to [[p2]] kN. By what factor does a [[pick(t, "ball", "roller")]] bearing's life change?
Given: p1 = one of 2, 3, 4, 5; p2 = one of 4, 6, 8, 10; t = 0..1
Require: p2 > p1
- [x] [[round((p1/p2)^pick(t, 3, 10/3), 4)]]
- [ ] [[round(p1/p2, 4)]]
- [ ] [[round((p1/p2)^2, 4)]]
- [ ] [[round((p2/p1)^pick(t, 3, 10/3), 3)]]
Why: Life ∝ (1/P)^[[pick(t, "3", "10/3")]].

### A bearing carries F_r = [[fr]] kN and F_a = [[fa]] kN, with X = [[x]] and Y = [[y]], and an application factor of [[af]]. What is the design equivalent load?
Given: fr = one of 2, 3, 5, 8; fa = one of 0.5, 1, 2, 3; x = one of 0.56, 0.4; y = one of 1.2, 1.5, 1.8; af = one of 1, 1.2, 1.5
- [x] [[round(af*(x*fr + y*fa), 3)]] kN
- [ ] [[round(x*fr + y*fa, 3)]] kN
- [ ] [[round(af*(fr + fa), 3)]] kN
- [ ] [[round(af*(y*fr + x*fa), 3)]] kN
Why: P = a_f (X F_r + Y F_a).

### A bearing's L10 life is [[l]] h. With reliability factor a₁ = [[a]], what life is expected at the higher reliability?
Given: l = one of 8000, 12000, 20000, 30000; a = one of 0.62, 0.53, 0.44, 0.21
- [x] [[round(l*a, 0)]] h
- [ ] [[round(l/a, 0)]] h
- [ ] [[l]] h
- [ ] [[round(l*(1 - a), 0)]] h
Why: Higher reliability means a shorter guaranteed life.

### Which bearing type carries high combined radial and axial loads?
- [x] Tapered roller bearing
- [ ] Needle bearing
- [ ] Cylindrical roller bearing
- [ ] Self-aligning ball bearing
Why: Its rollers are angled.

### What is the life exponent for roller bearings?
- [x] 10/3
- [ ] 3
- [ ] 2
- [ ] 1
Why: Line contact instead of point contact.

### How do rolling bearings normally fail?
- [x] Surface fatigue (spalling) of the rolling contacts
- [ ] Sudden yielding
- [ ] Melting
- [ ] Buckling
Why: Repeated contact stress.

### What is the basic dynamic load rating C?
- [x] The load at which L10 life is one million revolutions
- [ ] The maximum static load
- [ ] The weight of the bearing
- [ ] The speed limit
Why: From the catalogue.

### What does the static load rating C₀ guard against?
- [x] Permanent dents under heavy load at low or zero speed
- [ ] Fatigue
- [ ] Overheating
- [ ] Misalignment
Why: Brinelling.

### Which bearing tolerates shaft misalignment?
- [x] Spherical roller or self-aligning ball bearing
- [ ] Cylindrical roller bearing
- [ ] Needle bearing
- [ ] Angular contact bearing
Why: Spherical outer raceway.

### Why does good lubrication and cleanliness extend bearing life?
- [x] They reduce surface stresses and damage from particles
- [ ] They raise the load rating printed in the catalogue
- [ ] They make the bearing larger
- [ ] They change the exponent to 1
Why: Modern life methods account for it.

### Which ring usually gets the interference fit?
- [x] The ring that rotates relative to the load
- [ ] Always the outer ring
- [ ] Neither
- [ ] Both always loose
Why: Prevents creep of the ring.

### What is an application factor?
- [x] A multiplier on the load for shock and vibration in service
- [ ] The bearing's efficiency
- [ ] The lubrication type
- [ ] The number of balls
Why: 1.0–1.2 smooth, higher for shock.

### What load do thrust bearings carry?
- [x] Axial load only
- [ ] Radial load only
- [ ] Both equally
- [ ] Moments only
Why: Designed for thrust.
