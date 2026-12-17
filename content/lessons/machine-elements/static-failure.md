---
title: Static failure theories
word: von Mises stress
week: 3
topic: Static failure theories
tier: full
minutes: 9
---
## Core idea

A tensile test gives one number, the strength, for a single, simple stress state. Real parts have combined stresses. A **failure theory** turns any stress state into one value we can compare with the tensile test. **Ductile** materials (most steels, aluminium) fail by yielding, driven by shear; **brittle** materials (cast iron, ceramics) fracture, driven by normal stress, and are often much stronger in compression than tension.

## Ductile materials

- **Maximum shear stress (Tresca)**: yielding starts when τ_max = S_y/2. With principal stresses σ₁ ≥ σ₂ ≥ σ₃: n = S_y / (σ₁ − σ₃). Simple and slightly conservative.
- **Distortion energy (von Mises)**: yielding starts when the von Mises stress reaches S_y:
  - σ' = √(σ₁² − σ₁σ₂ + σ₂²) for plane stress, or
  - σ' = √(σx² − σxσy + σy² + 3τxy²).
  - For a shaft surface (σ, τ): σ' = √(σ² + 3τ²). n = S_y / σ'.
  - Best fit to test data for ductile metals; predicts shear yield at S_sy = 0.577 S_y (Tresca says 0.5 S_y).

Remember the third principal stress: in plane stress it's zero, so if σ₁ and σ₂ have the **same sign**, Tresca uses the largest of |σ₁|, |σ₂| (the 0 is σ₃ or σ₁).

## Brittle materials

- **Coulomb–Mohr (brittle)**, with tensile strength S_ut and compressive strength S_uc (both positive), for σ_A ≥ 0 ≥ σ_B: 1/n = σ_A/S_ut − σ_B/S_uc.
- If both principal stresses are tensile: n = S_ut/σ_A. If both compressive: n = −S_uc/σ_B.
- **Modified Mohr** is a slightly less conservative variant, closer to cast-iron data.

## Choosing a theory

Ductile (elongation ≥ ~5%): von Mises for analysis, Tresca for a quick conservative check. Brittle (elongation < ~5%): Coulomb–Mohr or modified Mohr. Stress concentrations are usually applied for brittle materials but not for ductile ones under static load.

## Example

Shaft surface: σ = 75.5 MPa, τ = 56.6 MPa, S_y = 420 MPa.
- von Mises: σ' = √(75.5² + 3·56.6²) = √(5700 + 9611) = 123.7 MPa → n = 3.40.
- Tresca: σ₁ − σ₃ = 2·√(37.75² + 56.6²) = 136.1 MPa → n = 3.09.

## Recap

- Ductile: Tresca n = S_y/(σ₁ − σ₃); von Mises σ' = √(σ² + 3τ²) (shaft), n = S_y/σ'.
- S_sy = 0.577 S_y (von Mises) vs 0.5 S_y (Tresca).
- Include σ₃ = 0 in plane stress.
- Brittle: Coulomb–Mohr 1/n = σ_A/S_ut − σ_B/S_uc.

## Check yourself

### Which theory predicts shear yield strength of 0.577 S_y?
- [x] Von Mises (distortion energy)
- [ ] Tresca
- [ ] Coulomb–Mohr
Why: Tresca predicts 0.5 S_y.

### Which theory suits grey cast iron?
- [x] Coulomb–Mohr or modified Mohr
- [ ] Von Mises
- [ ] Tresca
Why: It's brittle and stronger in compression.

## Final test

### A shaft surface has σ = [[s]] MPa and τ = [[t]] MPa. S_y = [[sy]] MPa. What is the von Mises factor of safety?
Given: s = one of 40, 60, 80, 100, 150; t = one of 20, 30, 50, 70; sy = one of 250, 350, 420, 530
- [x] [[round(sy/sqrt(s^2 + 3*t^2), 3)]]
- [ ] [[round(sy/sqrt(s^2 + 4*t^2), 3)]]
- [ ] [[round(sy/(s + t), 3)]]
- [ ] [[round(sy/sqrt(s^2 + t^2), 3)]]
Why: σ' = √(σ² + 3τ²) = [[round(sqrt(s^2 + 3*t^2), 2)]] MPa.

### A shaft surface has σ = [[s]] MPa and τ = [[t]] MPa. S_y = [[sy]] MPa. What is the Tresca factor of safety?
Given: s = one of 40, 60, 80, 100, 150; t = one of 20, 30, 50, 70; sy = one of 250, 350, 420, 530
- [x] [[round(sy/sqrt(s^2 + 4*t^2), 3)]]
- [ ] [[round(sy/sqrt(s^2 + 3*t^2), 3)]]
- [ ] [[round(sy/2/sqrt(s^2 + 4*t^2), 3)]]
- [ ] [[round(sy/(s + 2*t), 3)]]
Why: σ₁ − σ₃ = 2√((σ/2)² + τ²) = √(σ² + 4τ²) = [[round(sqrt(s^2 + 4*t^2), 2)]] MPa.

### Principal stresses are σ₁ = [[a]] MPa and σ₂ = [[b]] MPa (plane stress). S_y = [[sy]] MPa. What is the von Mises stress and factor of safety?
Given: a = one of 80, 120, 150, 200; b = one of -100, -50, 0, 40, 80; sy = one of 300, 420
Require: a != b
- [x] [[round(sqrt(a^2 - a*b + b^2), 2)]] MPa; n = [[round(sy/sqrt(a^2 - a*b + b^2), 3)]]
- [ ] [[round(sqrt(a^2 + a*b + b^2), 2)]] MPa; n = [[round(sy/sqrt(a^2 + a*b + b^2), 3)]]
- [ ] [[round(a - b, 2)]] MPa; n = [[round(sy/(a - b), 3)]]
- [ ] [[round(sqrt(a^2 + b^2), 2)]] MPa; n = [[round(sy/sqrt(a^2 + b^2), 3)]]
Why: σ' = √(σ₁² − σ₁σ₂ + σ₂²).

### Principal stresses are σ₁ = [[a]] MPa and σ₂ = [[b]] MPa (plane stress, σ₃ = 0). What is the Tresca equivalent stress (σ_max − σ_min over all three)?
Given: a = one of 60, 100, 150, 200; b = one of -80, -40, 30, 50
- [x] [[max(a, b, 0) - min(a, b, 0)]] MPa
- [ ] [[a - b]] MPa
- [ ] [[round(sqrt(a^2 - a*b + b^2), 1)]] MPa
- [ ] [[round((a - b)/2, 1)]] MPa
Why: Include the zero third principal stress.

### A cast-iron part has σ_A = [[a]] MPa and σ_B = −[[b]] MPa. S_ut = [[ut]] MPa, S_uc = [[uc]] MPa. What is the Coulomb–Mohr factor of safety?
Given: a = one of 20, 30, 50; b = one of 40, 80, 150; ut = one of 150, 200, 250; uc = one of 600, 750, 900
- [x] [[round(1/(a/ut + b/uc), 3)]]
- [ ] [[round(1/(a/ut + b/ut), 3)]]
- [ ] [[round(ut/a, 3)]]
- [ ] [[round(uc/b, 3)]]
Why: 1/n = σ_A/S_ut − σ_B/S_uc, with σ_B negative.

### Why do ductile materials need a different theory from brittle ones?
- [x] Ductile ones fail by shear-driven yielding; brittle ones fracture under normal stress
- [ ] Brittle materials are always weaker
- [ ] Ductile materials never fail
- [ ] They have the same failure mode
Why: Different mechanisms.

### What does the Tresca theory assume?
- [x] Yielding starts when the maximum shear stress reaches S_y/2
- [ ] Yielding depends on distortion energy
- [ ] Failure depends only on the largest normal stress
- [ ] Materials never yield
Why: Maximum shear stress theory.

### Which theory best matches test data for ductile metals?
- [x] Von Mises (distortion energy)
- [ ] Maximum normal stress
- [ ] Coulomb–Mohr
- [ ] Tresca always
Why: Tresca is slightly conservative.

### What elongation threshold roughly separates ductile from brittle behaviour?
- [x] About 5%
- [ ] About 50%
- [ ] About 0.5%
- [ ] About 25%
Why: A common rule of thumb.

### Why is cast iron analysed with separate tensile and compressive strengths?
- [x] It is much stronger in compression than tension
- [ ] It has no yield point in compression
- [ ] It's the same in both
- [ ] Standards forbid one value
Why: S_uc can be 3–4 times S_ut.

### Why must the zero principal stress be considered in plane stress?
- [x] The largest shear may involve σ₃ = 0 when σ₁ and σ₂ have the same sign
- [ ] It doesn't matter
- [ ] It changes the von Mises stress formula
- [ ] It makes σ₁ negative
Why: Missing it under-predicts Tresca stress.

### What is the von Mises stress for pure shear τ?
- [x] √3·τ
- [ ] 2τ
- [ ] τ
- [ ] τ/2
Why: σ' = √(3τ²).

### Are stress concentrations usually applied for ductile materials under static load?
- [x] No, local yielding relieves them
- [ ] Yes, always doubled
- [ ] Only for Tresca
- [ ] Only in compression
Why: But they are applied for brittle materials.

### What does a factor of safety of 1 mean under a failure theory?
- [x] The part is just at the point of failure
- [ ] The part is very safe
- [ ] There is no load
- [ ] The part has already failed twice
Why: n = strength / equivalent stress.

### Which is more conservative for ductile shafts: Tresca or von Mises?
- [x] Tresca
- [ ] Von Mises
- [ ] They are always equal
- [ ] Neither applies to shafts
Why: It predicts a lower shear strength.
