---
title: Mechanical properties
word: hardness
week: 6
topic: Mechanical properties
tier: full
minutes: 7
---
## Core idea

To choose or specify a material you need numbers: how stiff, how strong, how ductile, how hard, how tough. Standard tests give them in a form anyone can compare. This week covers the **tensile test** and **hardness tests**, the two most common tests in any materials lab.

## Tensile test (ISO 6892, ASTM E8)

A standard specimen is pulled at constant rate until it breaks:
- **Engineering stress** σ = F/A₀, **engineering strain** ε = ΔL/L₀.
- **Elastic modulus** E: slope of the linear part.
- **Yield strength** σ_y (0.2 % offset) and **tensile strength** (UTS).
- **Ductility**: %EL = (L_f − L₀)/L₀ × 100, and %RA = (A₀ − A_f)/A₀ × 100.
- **True stress** σ_T = F/A_i and true strain ε_T = ln(L_i/L₀) describe behaviour after necking. Before necking: σ_T = σ(1 + ε), ε_T = ln(1 + ε).
- **Resilience** (elastic energy): U_r = σ_y²/(2E); **toughness**: total area under the curve.

## Hardness

Resistance to local plastic indentation. Quick, cheap and nearly non-destructive; it also correlates with strength.

| Test | Indenter | Use |
|---|---|---|
| **Brinell** (HB) | 10 mm hard ball, 3000 kgf | Castings, soft–medium metals; large indent averages coarse structures |
| **Rockwell** (HRC, HRB) | Diamond cone (C) or ball (B); depth measured | Fast production checks; HRC for hardened steel |
| **Vickers** (HV) | Diamond pyramid, diagonals measured | All materials, thin layers, case-depth profiles |
| Knoop, micro/nano-indentation | Small loads | Coatings, phases |

Brinell: $HB = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}$. Vickers: $HV = \frac{1.854\,F}{d^2}$ (F in kgf, d in mm).

For steels, **UTS (MPa) ≈ 3.45 × HB**: a handy estimate of strength from a hardness test.

## Variability and design

Test results scatter: report the mean and standard deviation. Design uses safe values: σ_working = σ_y / N (factor of safety N, often 1.2–4).

## Example

A steel specimen: d₀ = 12.8 mm (A₀ = 128.7 mm²), L₀ = 50 mm. Yield load 35.4 kN → σ_y = 275 MPa; max load 59.2 kN → UTS = 460 MPa; final length 64 mm → %EL = 28 %. Its Brinell hardness should be about 460/3.45 ≈ 133 HB.

## Recap

- Tensile test: E, σ_y (0.2 % offset), UTS, %EL, %RA.
- True stress/strain after necking; resilience σ_y²/2E; toughness.
- Hardness: Brinell, Rockwell, Vickers; UTS ≈ 3.45 HB for steel.
- Report scatter; design with a factor of safety.

## Check yourself

### Which hardness test measures indentation depth directly and is fastest in production?
- [ ] Brinell
- [x] Rockwell
- [ ] Vickers
Why: The reading is direct.

### What does %RA measure?
- [x] Ductility, as the reduction in cross-sectional area at fracture
- [ ] Hardness
- [ ] Stiffness
Why: (A₀ − A_f)/A₀.

## Final test

### A steel has Brinell hardness [[h]] HB. Estimate its tensile strength.
Given: h = 100..400 step 10
- [x] [[round(3.45*h, 0)]] MPa
- [ ] [[round(h/3.45, 1)]] MPa
- [ ] [[h]] MPa
- [ ] [[round(9.81*h, 0)]] MPa
Why: UTS ≈ 3.45 × HB.

### A specimen of gauge length [[L]] mm breaks at [[Lf]] mm, with diameter falling from [[d0]] to [[df]] mm. What are %EL and %RA?
Given: L = one of 25, 50; e = 5..40 step 5; Lf = L*(1 + e/100); d0 = one of 10, 12.5; k = one of 0.6, 0.7, 0.8, 0.9; df = d0*k
- [x] [[e]] %, [[round((1 - k^2)*100, 1)]] %
- [ ] [[e]] %, [[round((1 - k)*100, 1)]] %
- [ ] [[round((1 - k^2)*100, 1)]] %, [[e]] %
- [ ] [[round(100*(Lf - L)/Lf, 1)]] %, [[round((1 - k^2)*100, 1)]] %
Why: %RA uses areas: 1 − ([[df]]/[[d0]])².

### Engineering stress [[s]] MPa at engineering strain [[e]]. What are true stress and true strain (before necking)?
Given: s = 200..600 step 50; e = one of 0.02, 0.05, 0.1, 0.15, 0.2
- [x] [[round(s*(1 + e), 1)]] MPa, [[round(ln(1 + e), 4)]]
- [ ] [[round(s*(1 - e), 1)]] MPa, [[round(ln(1 + e), 4)]]
- [ ] [[round(s*(1 + e), 1)]] MPa, [[e]]
- [ ] [[s]] MPa, [[round(ln(1 + e), 4)]]
Why: σ_T = σ(1 + ε); ε_T = ln(1 + ε).

### A Vickers test uses [[F]] kgf and gives a mean diagonal of [[d]] mm. What is HV?
Given: F = one of 10, 20, 30, 50; d = one of 0.2, 0.3, 0.4, 0.5, 0.6
- [x] [[round(1.854*F/d^2, 0)]] HV
- [ ] [[round(1.854*F/d, 0)]] HV
- [ ] [[round(F/d^2, 0)]] HV
- [ ] [[round(1.854*F*d^2, 3)]] HV
Why: $HV = 1.854F/d^2$.

### A material has σ_y = [[y]] MPa and E = [[E]] GPa. What is its modulus of resilience?
Given: y = one of 200, 275, 350, 500, 880; E = one of 70, 110, 200, 210
- [x] [[round(y^2/(2*E*1000)*1000, 1)]] kJ/m³
- [ ] [[round(y^2/(E*1000)*1000, 1)]] kJ/m³
- [ ] [[round(y/(2*E*1000)*1000, 3)]] kJ/m³
- [ ] [[round(y*E/2, 0)]] kJ/m³
Why: $\sigma_y^2/(2E)$ in MPa = MJ/m³.

### What is hardness?
- [x] Resistance to localised plastic indentation
- [ ] Stiffness
- [ ] Toughness
- [ ] Density
Why: Measured by indentation tests.

### Which hardness test suits coarse-grained castings?
- [x] Brinell, because its large indent averages the structure
- [ ] Knoop
- [ ] Nano-indentation
- [ ] Vickers microhardness
Why: 10 mm ball.

### Which test is used for case-depth hardness profiles?
- [x] Vickers (micro)hardness
- [ ] Brinell
- [ ] Charpy
- [ ] Tensile test
Why: Small indents across a section.

### What is true stress?
- [x] Force divided by the instantaneous area
- [ ] Force divided by the original area
- [ ] Strain times modulus always
- [ ] Hardness × 3.45
Why: Keeps rising through necking.

### What does a tensile test measure?
- [x] E, yield strength, UTS and ductility
- [ ] Only hardness
- [ ] Impact energy
- [ ] Fatigue life
Why: The full stress–strain curve.

### Why report standard deviation with test results?
- [x] Material properties scatter between specimens
- [ ] It looks scientific
- [ ] It's always zero
- [ ] To hide errors
Why: Design must allow for scatter.

### What is HRC used for?
- [x] Hardened steels
- [ ] Soft aluminium
- [ ] Polymers
- [ ] Rubber
Why: Diamond cone, 150 kgf.

### Why is hardness testing popular in production?
- [x] It is fast, cheap, nearly non-destructive and relates to strength
- [ ] It measures toughness directly
- [ ] It needs a large specimen
- [ ] It destroys the part
Why: Checks heat treatment.

### What is the 0.2 % offset yield strength?
- [x] The stress where a line parallel to the elastic slope, offset by 0.002 strain, meets the curve
- [ ] The maximum stress
- [ ] The fracture stress
- [ ] The stress at 2 % strain
Why: For gradual yielding.

### What is %EL?
- [x] Percent elongation at fracture, a measure of ductility
- [ ] Elastic limit
- [ ] Energy loss
- [ ] Elastic modulus
Why: (L_f − L₀)/L₀ × 100.
