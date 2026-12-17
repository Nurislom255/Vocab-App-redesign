---
title: Mechanical springs
word: spring rate
week: 9
topic: Springs
tier: full
minutes: 9
---
## Core idea

Springs store energy and give controlled forces: valve springs, clutch springs, suspension, balancers, return springs in switches. The most common is the **helical compression spring**, a wire coiled into a helix. Although it is pushed along its axis, the wire itself is mainly **twisted**, so design is about torsional shear stress, stiffness, space and fatigue.

## Geometry

- Wire diameter d, mean coil diameter D, **spring index** C = D/d (practical range 4–12).
- **Active coils** N_a; for squared-and-ground ends the total coils N_t = N_a + 2.
- **Solid length** L_s ≈ d·N_t (all coils touching); free length L₀.

## Stiffness

k = d⁴·G / (8·D³·N_a)

G is the shear modulus (79.3 GPa for steel spring wire). k rises steeply with d and falls steeply with D. Springs in **series** add compliance (1/k = 1/k₁ + 1/k₂); in **parallel** stiffnesses add.

## Stress

τ = K_B · 8·F·D / (π·d³), with the **Bergsträsser factor** K_B = (4C + 2)/(4C − 3), which covers direct shear and curvature (the inner side of the coil is more stressed). For C = 8, K_B = 1.17.

Spring wire is very strong but its strength depends on diameter: S_ut = A/d^m (e.g. music wire A ≈ 2211 MPa·mm^m, m = 0.145). Torsional yield S_sy ≈ 0.45 S_ut for cold-drawn and music wire. Check the stress at **solid** length: if it is below S_sy, the spring can't be overloaded by closing up.

## Other checks

- **Buckling**: long compression springs (L₀/D > about 4 with free ends) can buckle sideways; use a guide rod or tube.
- **Surge**: resonance when the load frequency approaches the spring's natural frequency; keep it 15–20 times above the forcing frequency.
- **Fatigue**: use torsional fatigue strengths (shot-peened springs last much longer) with a Goodman-type line on τ_a and τ_m.
- **Extension springs** have hooks that are highly stressed; **torsion springs** carry moments and are stressed in bending.

## Example

Steel, d = 3 mm, D = 24 mm (C = 8), N_a = 10: k = 3⁴·79 300/(8·24³·10) = 6 423 300/1 105 920 = 5.81 N/mm. At F = 150 N: τ = 1.17·8·150·24/(π·27) = 397 MPa.

## Recap

- C = D/d; N_t = N_a + 2 (squared and ground); L_s ≈ d N_t.
- k = d⁴G/(8D³N_a); series and parallel combinations.
- τ = K_B·8FD/(πd³); K_B = (4C + 2)/(4C − 3).
- S_ut = A/d^m; S_sy ≈ 0.45 S_ut; check at solid length.
- Buckling, surge, fatigue; extension hooks; torsion springs in bending.

## Check yourself

### What stress mainly acts in the wire of a compression spring?
- [x] Torsional shear stress
- [ ] Axial compression
- [ ] Bending only
Why: The coiled wire is twisted.

### Why check stress at solid length?
- [x] So the spring can't yield even if fully compressed
- [ ] It's the free length
- [ ] It sets the spring rate
Why: Overload protection.

## Final test

### A steel spring (G = 79.3 GPa) has d = [[d]] mm, D = [[dd]] mm and [[n]] active coils. What is its rate?
Given: d = one of 2, 2.5, 3, 4, 5; dd = one of 16, 20, 24, 30, 40; n = one of 6, 8, 10, 12, 15
- [x] [[round(d^4*79300/(8*dd^3*n), 3)]] N/mm
- [ ] [[round(d^3*79300/(8*dd^4*n), 3)]] N/mm
- [ ] [[round(d^4*79300/(dd^3*n), 3)]] N/mm
- [ ] [[round(d^4*79300/(8*dd^3), 3)]] N/mm
Why: k = d⁴G/(8D³N_a).

### A spring has index C = [[c]]. What is the Bergsträsser factor?
Given: c = one of 4, 5, 6, 7, 8, 10, 12
- [x] [[round((4*c + 2)/(4*c - 3), 4)]]
- [ ] [[round((4*c - 1)/(4*c - 4) + 0.615/c, 4)]]
- [ ] [[round(1 + 0.5/c, 4)]]
- [ ] [[round((4*c - 3)/(4*c + 2), 4)]]
Why: K_B = (4C + 2)/(4C − 3).

### A spring with d = [[d]] mm and D = [[dd]] mm carries [[f]] N. Using K_B, what is the shear stress?
Given: d = one of 2, 3, 4, 5; dd = one of 16, 20, 24, 30; f = one of 50, 100, 150, 250
- [x] [[round((4*dd/d + 2)/(4*dd/d - 3)*8*f*dd/(pi*d^3), 1)]] MPa
- [ ] [[round(8*f*dd/(pi*d^3), 1)]] MPa
- [ ] [[round((4*dd/d + 2)/(4*dd/d - 3)*16*f*dd/(pi*d^3), 1)]] MPa
- [ ] [[round((4*dd/d + 2)/(4*dd/d - 3)*8*f/(pi*d^2), 2)]] MPa
Why: C = [[round(dd/d, 3)]], K_B = [[round((4*dd/d + 2)/(4*dd/d - 3), 4)]]; τ = K_B·8FD/(πd³).

### Two springs of [[k1]] and [[k2]] N/mm are combined in [[pick(t, "series", "parallel")]]. What is the combined rate?
Given: k1 = one of 2, 4, 5, 8, 10; k2 = one of 3, 6, 10, 12, 20; t = 0..1
- [x] [[pick(t, round(k1*k2/(k1 + k2), 3), k1 + k2)]] N/mm
- [ ] [[pick(t, k1 + k2, round(k1*k2/(k1 + k2), 3))]] N/mm
- [ ] [[round((k1 + k2)/2, 2)]] N/mm
- [ ] [[k1*k2]] N/mm
Why: [[pick(t, "Series: 1/k = 1/k₁ + 1/k₂", "Parallel: rates add")]].

### A squared-and-ground spring has [[n]] active coils of [[d]] mm wire. What is its solid length?
Given: n = 5..20; d = one of 1.5, 2, 2.5, 3, 4
- [x] [[(n + 2)*d]] mm
- [ ] [[n*d]] mm
- [ ] [[(n + 1)*d]] mm
- [ ] [[(n + 2)*d*2]] mm
Why: N_t = N_a + 2 = [[n + 2]] coils, each [[d]] mm.

### What is the spring index?
- [x] The ratio of mean coil diameter to wire diameter, D/d
- [ ] The number of coils
- [ ] The spring rate
- [ ] The free length
Why: Practical range 4–12.

### What does the Bergsträsser factor account for?
- [x] Direct shear and the extra stress from coil curvature
- [ ] Buckling
- [ ] Fatigue only
- [ ] Temperature
Why: The inner side of the coil is more stressed.

### How does spring rate change if the wire diameter doubles?
- [x] It rises 16 times
- [ ] It doubles
- [ ] It halves
- [ ] It rises 8 times
Why: k ∝ d⁴.

### Why does spring wire strength depend on diameter?
- [x] Thin wire is drawn more and becomes stronger
- [ ] Thick wire is always stronger
- [ ] It doesn't
- [ ] Coating thickness
Why: S_ut = A/d^m.

### When can a compression spring buckle?
- [x] When it is long relative to its diameter, e.g. L₀/D above about 4
- [ ] When it is short and fat
- [ ] Only in tension
- [ ] Never
Why: Use a guide rod.

### What is spring surge?
- [x] Resonance of the coils when the load frequency nears the spring's natural frequency
- [ ] A sudden overload
- [ ] Wire breakage
- [ ] Coil clash
Why: Keep the natural frequency well above forcing.

### Why are springs shot-peened?
- [x] To add compressive surface stress and improve fatigue life
- [ ] To make them shinier
- [ ] To reduce stiffness
- [ ] To remove coils
Why: Cracks start less easily.

### Which part of an extension spring is often most highly stressed?
- [x] The hooks at its ends
- [ ] The middle coils
- [ ] The free length
- [ ] The active coils equally
Why: Bending and torsion at the bend.

### What stress acts in a torsion spring's wire?
- [x] Bending stress
- [ ] Torsional shear
- [ ] Axial compression
- [ ] No stress
Why: The coils are bent as it winds.

### What is the shear modulus of steel spring wire?
- [x] About 79 GPa
- [ ] About 207 GPa
- [ ] About 7.9 GPa
- [ ] About 790 GPa
Why: G, not E, appears in the rate formula.
