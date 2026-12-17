---
title: Fatigue failure
word: endurance limit
week: 4
topic: Fatigue failure
tier: hard
minutes: 11
---
## Core idea

Most machine parts that break do so by **fatigue**: repeated stress, well below the yield strength, slowly grows a crack until the remaining section snaps. Shafts, springs, gear teeth and bolts all see millions of load cycles. Fatigue design estimates how many cycles a part survives, or whether it can survive indefinitely.

## How fatigue happens

1. A crack starts at a surface flaw or stress concentration (fillet, keyway, scratch).
2. It grows a little each cycle, leaving **beach marks** on the fracture surface.
3. The remaining section fractures suddenly, with little warning.

## S–N curves

Plot stress amplitude S against cycles to failure N (log scales). Steels show an **endurance limit** S'e: below it, life is effectively infinite (≥ 10⁶–10⁷ cycles). Estimate for steel: S'e ≈ 0.5 S_ut (for S_ut ≤ 1400 MPa; 700 MPa above). Aluminium has no true endurance limit. Between 10³ and 10⁶ cycles: S_f = a·N^b.

## Marin factors

The test specimen is small, polished and in rotating bending. A real part is corrected:

S_e = k_a · k_b · k_c · k_d · k_e · S'e

- k_a surface (machined ≈ 0.7–0.8, as-forged much lower);
- k_b size (≈ 0.85 for a 30 mm shaft);
- k_c load (bending 1, axial 0.85, torsion 0.59);
- k_d temperature, k_e reliability (0.814 for 99%).

## Fluctuating stresses

Loads often cycle between σ_max and σ_min:
- mean σ_m = (σ_max + σ_min)/2, amplitude σ_a = (σ_max − σ_min)/2.
- Fatigue stress concentration: K_f = 1 + q(K_t − 1), where q (0–1) is notch sensitivity; apply K_f to the alternating (and usually mean) stresses.

Mean tension shortens life. Criteria for infinite life:
- **Goodman**: σ_a/S_e + σ_m/S_ut = 1/n.
- **Soderberg** (more conservative): σ_a/S_e + σ_m/S_y = 1/n.
- **Gerber** (parabola, fits data well): n σ_a/S_e + (n σ_m/S_ut)² = 1.
Also check first-cycle yielding: σ_a + σ_m ≤ S_y/n.

## Example

Steel S_ut = 600 MPa, machined shaft: S'e = 300, k_a = 0.78, k_b = 0.85, others 1: S_e = 199 MPa. With σ_a = 80 MPa and σ_m = 60 MPa: Goodman 1/n = 80/199 + 60/600 = 0.502 → n = 1.99.

## Recap

- Crack starts at a flaw, grows each cycle, sudden final fracture.
- S'e ≈ 0.5 S_ut for steel; aluminium has no endurance limit.
- Marin: S_e = k_a k_b k_c k_d k_e S'e.
- σ_m, σ_a; K_f = 1 + q(K_t − 1).
- Goodman σ_a/S_e + σ_m/S_ut = 1/n; Soderberg uses S_y; check yielding.

## Check yourself

### Where do fatigue cracks usually start?
- [x] At surface flaws or stress concentrations
- [ ] At the centre of the part
- [ ] Randomly in the bulk
Why: Peak stresses and defects are at the surface.

### Which criterion is the most conservative?
- [x] Soderberg
- [ ] Goodman
- [ ] Gerber
Why: It uses yield instead of ultimate strength.

## Final test

### Steel has S_ut = [[ut]] MPa. Marin factors: k_a = [[ka]], k_b = [[kb]], k_c = [[kc]], others 1. What is the endurance limit S_e?
Given: ut = one of 400, 500, 600, 800, 1000; ka = one of 0.7, 0.78, 0.85, 0.9; kb = one of 0.8, 0.85, 0.9; kc = one of 1, 0.85, 0.59
- [x] [[round(0.5*ut*ka*kb*kc, 1)]] MPa
- [ ] [[round(ut*ka*kb*kc, 1)]] MPa
- [ ] [[round(0.5*ut, 1)]] MPa
- [ ] [[round(0.5*ut*(ka + kb + kc)/3, 1)]] MPa
Why: S'e = 0.5 × [[ut]] = [[0.5*ut]] MPa, × [[ka]] × [[kb]] × [[kc]].

### Stress cycles between [[mx]] MPa and [[mn]] MPa. What are the mean and alternating stresses?
Given: mx = one of 100, 150, 200, 250; mn = one of -100, -50, 0, 50
- [x] σ_m = [[(mx + mn)/2]], σ_a = [[(mx - mn)/2]] MPa
- [ ] σ_m = [[(mx - mn)/2]], σ_a = [[(mx + mn)/2]] MPa
- [ ] σ_m = [[mx]], σ_a = [[mn]] MPa
- [ ] σ_m = [[(mx + mn)/2]], σ_a = [[mx - mn]] MPa
Why: Mean = average; amplitude = half the range.

### S_e = [[se]] MPa, S_ut = [[ut]] MPa, σ_a = [[sa]] MPa, σ_m = [[sm]] MPa. What is the Goodman factor of safety?
Given: se = one of 150, 200, 250; ut = one of 500, 600, 800; sa = one of 40, 60, 80, 100; sm = one of 0, 50, 100, 150
- [x] [[round(1/(sa/se + sm/ut), 3)]]
- [ ] [[round(1/(sa/se + sm/(0.8*ut)), 3)]]
- [ ] [[round(se/sa, 3)]]
- [ ] [[round(1/(sa/ut + sm/se), 3)]]
Why: 1/n = σ_a/S_e + σ_m/S_ut.

### S_e = [[se]] MPa, S_y = [[sy]] MPa, σ_a = [[sa]] MPa, σ_m = [[sm]] MPa. What is the Soderberg factor of safety?
Given: se = one of 150, 200, 250; sy = one of 300, 400, 500; sa = one of 40, 60, 80; sm = one of 30, 60, 120
- [x] [[round(1/(sa/se + sm/sy), 3)]]
- [ ] [[round(1/(sa/sy + sm/se), 3)]]
- [ ] [[round(se/sa, 3)]]
- [ ] [[round(sy/(sa + sm), 3)]]
Why: 1/n = σ_a/S_e + σ_m/S_y.

### A shoulder has K_t = [[kt]] and notch sensitivity q = [[q]]. What is K_f, and what is the peak alternating stress for a nominal σ_a = [[sa]] MPa?
Given: kt = one of 1.5, 1.7, 2, 2.5, 3; q = one of 0.6, 0.75, 0.8, 0.9; sa = one of 40, 60, 80, 100
- [x] K_f = [[round(1 + q*(kt - 1), 3)]]; [[round((1 + q*(kt - 1))*sa, 1)]] MPa
- [ ] K_f = [[round(q*kt, 3)]]; [[round(q*kt*sa, 1)]] MPa
- [ ] K_f = [[kt]]; [[round(kt*sa, 1)]] MPa
- [ ] K_f = [[round(1 + (kt - 1)/q, 3)]]; [[round((1 + (kt - 1)/q)*sa, 1)]] MPa
Why: K_f = 1 + q(K_t − 1).

### Between 10³ and 10⁶ cycles, S_f = a·N^b with a = [[a]] MPa and b = [[b]]. What fatigue strength corresponds to N = [[n]] cycles?
Given: a = one of 900, 1100, 1300; b = one of -0.08, -0.1, -0.12; n = one of 10000, 50000, 100000, 500000
- [x] [[round(a*n^b, 1)]] MPa
- [ ] [[round(a*n*b, 1)]] MPa
- [ ] [[round(a*b*log10(n), 1)]] MPa
- [ ] [[round(a/n^b, 1)]] MPa
Why: [[a]] × [[n]]^([[b]]).

### What is fatigue failure?
- [x] Failure from repeated stress cycles below the static strength
- [ ] Failure under one large overload
- [ ] Wear of surfaces
- [ ] Corrosion only
Why: Cracks grow cycle by cycle.

### What are beach marks?
- [x] Lines on a fatigue fracture surface showing successive crack growth
- [ ] Corrosion spots
- [ ] Machining marks
- [ ] Weld defects
Why: They point back to the crack origin.

### Why does aluminium need a finite design life?
- [x] It has no true endurance limit
- [ ] It's too strong
- [ ] It can't be machined
- [ ] It's always brittle
Why: Strength keeps falling with cycles.

### What does the Marin surface factor account for?
- [x] Rougher surfaces than the polished test specimen
- [ ] Temperature
- [ ] Part size
- [ ] Reliability
Why: Rough surfaces start cracks sooner.

### Why does mean tensile stress shorten fatigue life?
- [x] It holds cracks open and helps them grow
- [ ] It reduces the alternating stress
- [ ] It has no effect
- [ ] It increases the endurance limit
Why: Compressive mean stress helps instead.

### What is notch sensitivity q?
- [x] How fully a material feels a notch's K_t in fatigue, from 0 to 1
- [ ] The notch depth
- [ ] The surface factor
- [ ] The number of notches
Why: q = 1 means full K_t.

### Why also check first-cycle yielding?
- [x] A high mean plus amplitude can yield the part even if fatigue life is infinite
- [ ] Goodman includes it already
- [ ] Yielding can't happen in fatigue
- [ ] To find the endurance limit
Why: σ_a + σ_m ≤ S_y/n.

### What is the load factor k_c for torsion?
- [x] About 0.59
- [ ] 1
- [ ] 0.85
- [ ] 2
Why: Shear endurance is lower.
