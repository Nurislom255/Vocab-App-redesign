---
title: Stress and strain
word: stress
week: 8
topic: Stress and strain
tier: full
minutes: 7
---
## Core idea

The second half of the course asks what loads do **inside** a part. Two parts carrying the same force behave very differently if one is thinner: what matters is force per area, **stress**, and the deformation it causes per unit length, **strain**. These two let you compare any part with any material's strength.

## Normal stress

A force perpendicular to a cross-section of area A:
$$\sigma = \frac{F}{A}$$
Units: pascals (N/m²); engineers use **MPa** (= N/mm²). Tension positive, compression negative. This average value is accurate away from load points, holes and sudden changes of section (Saint-Venant's principle).

## Shear stress

A force parallel to the area:
$$\tau = \frac{V}{A}$$
Examples: a pin in a hinge (in **single shear** the pin carries the load on one plane; in **double shear**, on two planes, so τ = F/(2A)), a bolted joint, glue lines, a hole being punched (shear area = perimeter × thickness).

**Bearing stress**: contact pressure between a pin and its hole, σ_b = F/(d t).

## Strain

- **Normal strain**: $\varepsilon = \frac{\Delta L}{L_0}$ (dimensionless; often in % or microstrain µε).
- **Shear strain** γ: the change in a right angle, in radians.

## Allowable stress and factor of safety

Design so the working stress stays below the material's strength divided by a **factor of safety** (FS):
$$\sigma_{allow} = \frac{\sigma_{fail}}{FS}, \qquad A_{required} = \frac{F}{\sigma_{allow}}$$
FS covers uncertainty in loads, material, manufacture and the cost of failure; medical implants and aircraft use carefully justified values.

## Example (biomechanics)

The femur shaft has about 3.7 cm² of cortical bone. Walking can load the hip at ~3 times body weight: 3 × 700 N = 2100 N, average axial stress ≈ 2100 / 370 mm² ≈ 5.7 MPa, far below cortical bone's ~150–200 MPa compressive strength (bending adds more, week 12). A bone screw in a plate is loaded in shear: 500 N on a 3.5 mm screw (core ≈ 2.5 mm, area 4.9 mm²) gives τ ≈ 100 MPa.

## Recap

- σ = F/A (MPa = N/mm²); tension +, compression −.
- τ = V/A; double shear halves it; bearing σ = F/(dt).
- ε = ΔL/L₀; γ = change of angle.
- σ_allow = σ_fail / FS; A = F / σ_allow.

## Check yourself

### What is 1 MPa?
- [x] 1 N/mm²
- [ ] 1 N/m²
- [ ] 1 kN/m²
Why: 10⁶ N/m² = 1 N/mm².

### Why does a pin in double shear carry half the stress?
- [x] The load is shared by two shear planes
- [ ] It is twice as long
- [ ] Shear stress halves with thickness
Why: τ = F/(2A).

## Final test

### A rod of diameter [[d]] mm carries [[F]] kN in tension. What is the stress?
Given: d = 5..30; F = 1..50
- [x] [[round(F*1000/(pi*d^2/4), 2)]] MPa
- [ ] [[round(F*1000/(pi*d^2), 2)]] MPa
- [ ] [[round(F/(pi*d^2/4), 4)]] MPa
- [ ] [[round(F*1000/d^2, 2)]] MPa
Why: $\sigma = [[F*1000]] / (\pi \times [[d]]^2/4) \approx [[round(F*1000/(pi*d^2/4), 2)]]$ MPa.

### A pin of diameter [[d]] mm in [[pick(t, "single", "double")]] shear carries [[F]] kN. What is the shear stress?
Given: d = 5..25; F = 1..40; t = 0..1
- [x] [[round(F*1000/((t + 1)*pi*d^2/4), 2)]] MPa
- [ ] [[round(F*1000/((2 - t)*pi*d^2/4), 2)]] MPa
- [ ] [[round(F*1000/(pi*d^2), 2)]] MPa
- [ ] [[round(F*1000/(pi*d), 2)]] MPa
Why: τ = F/([[t + 1]] × A), with A = π[[d]]²/4.

### A [[L]] mm bar stretches [[dL]] mm. What is the strain, in µε?
Given: L = 100..2000 step 100; dL = one of 0.05, 0.1, 0.2, 0.5, 1
- [x] [[round(dL/L*1000000, 1)]] µε
- [ ] [[round(dL/L, 6)]] µε
- [ ] [[round(L/dL, 0)]] µε
- [ ] [[round(dL/L*1000, 3)]] µε
Why: $[[dL]]/[[L]] = [[round(dL/L, 6)]]$ = [[round(dL/L*1000000, 1)]] × 10⁻⁶.

### A member must carry [[F]] kN. The material fails at [[s]] MPa and FS = [[n]]. What minimum area is needed?
Given: F = 5..100 step 5; s = one of 250, 300, 400, 500, 900; n = one of 1.5, 2, 2.5, 3, 4
- [x] [[round(F*1000*n/s, 1)]] mm²
- [ ] [[round(F*1000/s, 1)]] mm²
- [ ] [[round(F*1000/(s*n), 1)]] mm²
- [ ] [[round(F*n/s, 4)]] mm²
Why: σ_allow = [[s]]/[[n]] = [[round(s/n, 1)]] MPa; A = [[F*1000]] / [[round(s/n, 1)]] ≈ [[round(F*1000*n/s, 1)]] mm².

### A punch makes a ⌀[[d]] mm hole in [[t]] mm sheet with shear strength [[s]] MPa. What force is needed?
Given: d = 5..30; t = one of 1, 1.5, 2, 3; s = one of 200, 300, 400
- [x] [[round(pi*d*t*s/1000, 2)]] kN
- [ ] [[round(pi*d^2/4*s/1000, 2)]] kN
- [ ] [[round(d*t*s/1000, 2)]] kN
- [ ] [[round(pi*d*s/1000, 2)]] kN
Why: Shear area = π × [[d]] × [[t]]; F = area × [[s]].

### What is stress?
- [x] Internal force per unit area
- [ ] Total force
- [ ] Change in length
- [ ] Energy per volume
Why: σ = F/A.

### What is normal strain?
- [x] Change in length divided by original length
- [ ] Force per area
- [ ] Change in angle
- [ ] Total elongation in mm
Why: Dimensionless.

### What is shear strain?
- [x] The change in a right angle, in radians
- [ ] Change in length
- [ ] Shear force per area
- [ ] A type of stress
Why: γ.

### What is bearing stress?
- [x] The contact pressure between a pin and the hole it sits in
- [ ] Stress in a ball bearing only
- [ ] Shear stress
- [ ] Thermal stress
Why: σ_b = F/(dt).

### What is a factor of safety?
- [x] The ratio of failure strength to allowable working stress
- [ ] The weight of a part
- [ ] A type of load
- [ ] The strain at failure
Why: Covers uncertainty.

### When is σ = F/A inaccurate?
- [x] Near load points, holes and sudden changes in cross-section
- [ ] Never
- [ ] Always
- [ ] Only in compression
Why: Stress concentrates there.

### What is the sign convention for normal stress?
- [x] Tension positive, compression negative
- [ ] Compression positive
- [ ] Always positive
- [ ] It depends on the material
Why: The common engineering convention.

### Where does a single-shear pin carry its load?
- [x] On one cross-section plane
- [ ] On two planes
- [ ] In tension only
- [ ] On its surface only
Why: Double shear uses two.

### Why do implants use carefully justified safety factors?
- [x] Failure is very costly and loads vary between patients
- [ ] To make them heavier
- [ ] Because bone is weak
- [ ] It isn't required
Why: Regulators review the justification.

### What are the units of strain?
- [x] None (dimensionless), often given in % or µε
- [ ] MPa
- [ ] mm
- [ ] N
Why: Length over length.
