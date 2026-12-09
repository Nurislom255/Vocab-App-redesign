---
title: Material behaviour
word: Young's modulus
week: 9
topic: Material behaviour
tier: full
minutes: 7
---
## Core idea

A **tensile test** pulls a standard specimen until it breaks, recording force and extension. The resulting **stress–strain curve** is a material's fingerprint: stiffness, strength, ductility and toughness all come from it. Engineers choose materials and predict failure using these numbers.

## The stress–strain curve (ductile metal)

1. **Linear elastic** region: σ = Eε (**Hooke's law**). Unloading returns to zero. **Young's modulus** E is the slope: stiffness.
2. **Yield**: permanent (plastic) deformation begins. The **yield strength** σ_y is often defined by the **0.2 % offset** method.
3. **Strain hardening** up to the **ultimate tensile strength** (UTS), the maximum engineering stress.
4. **Necking** and **fracture**.

**Ductility** = elongation at break (%) or reduction of area. **Toughness** = energy absorbed to fracture (area under the curve); **resilience** = elastic energy (area under the linear part, σ_y²/2E).

Brittle materials (ceramics, glass, cortical bone to some extent) fracture with little plastic strain.

## Poisson's ratio

Stretching a bar makes it thinner: $\nu = -\frac{\varepsilon_{lat}}{\varepsilon_{axial}}$. Metals ≈ 0.3; rubber ≈ 0.5 (volume conserved); some foams negative.

## Shear modulus

For isotropic materials: $G = \frac{E}{2(1 + \nu)}$, and τ = Gγ.

## Typical values

| Material | E (GPa) | σ_y or strength (MPa) |
|---|---|---|
| Structural steel | 200 | 250 (yield) |
| 316L stainless | 193 | 290 (yield) |
| Ti-6Al-4V | 110 | 880 (yield) |
| Aluminium 6061-T6 | 69 | 275 (yield) |
| Cortical bone | 15–20 | 130 (tension), 190 (compression) |
| UHMWPE | ~1 | ~22 |
| Tendon | ~1.2 | ~100 (tension) |

**Stress shielding**: an implant much stiffer than bone carries most of the load, so the surrounding bone, under-loaded, resorbs. Lower-modulus titanium and porous designs reduce this.

## The tensile test (lab)

Standard dog-bone specimen; gauge length L₀ and area A₀; extensometer measures strain; engineering stress = F/A₀ and strain = ΔL/L₀. (True stress uses the current area and rises through necking.)

## Example

A steel specimen (A₀ = 50 mm², L₀ = 50 mm) carries 10 kN and stretches 0.05 mm: σ = 200 MPa, ε = 0.001, E = 200 GPa. It breaks at 32 kN after stretching 12 mm: UTS = 640 MPa, elongation 24 %.

## Recap

- Elastic (σ = Eε), yield (0.2 % offset), hardening, UTS, necking, fracture.
- Ductility, toughness, resilience; ductile vs brittle.
- ν = −ε_lat/ε_axial; G = E/(2(1 + ν)).
- Bone ~17 GPa vs titanium 110 GPa: stress shielding.

## Check yourself

### What does Young's modulus measure?
- [x] Stiffness: the slope of the elastic stress–strain line
- [ ] Strength at failure
- [ ] Ductility
Why: E = σ/ε in the elastic region.

### What is the 0.2 % offset method for?
- [ ] Measuring E
- [x] Defining the yield strength when yield is gradual
- [ ] Measuring UTS
Why: A line parallel to the elastic slope from 0.2 % strain.

## Final test

### A bar under [[s]] MPa has strain [[e]] × 10⁻³. What is E?
Given: s = 50..400 step 50; e = one of 0.25, 0.5, 1, 2, 2.5
- [x] [[round(s/e, 1)]] GPa
- [ ] [[round(s/e/10, 2)]] GPa
- [ ] [[round(s/e*1000, 0)]] GPa
- [ ] [[round(e/s*1000, 3)]] GPa
Why: $E = [[s]]/([[e]] \times 10^{-3})$ MPa = [[round(s/e, 1)]] GPa.

### A bar is stretched to axial strain [[a]] × 10⁻³ with ν = [[v]]. What is the lateral strain?
Given: a = one of 0.5, 1, 1.5, 2; v = one of 0.25, 0.3, 0.33, 0.45, 0.5
- [x] [[round(-v*a, 4)]] × 10⁻³
- [ ] [[round(v*a, 4)]] × 10⁻³
- [ ] [[round(-a/v, 3)]] × 10⁻³
- [ ] [[-a]] × 10⁻³
Why: $\varepsilon_{lat} = -\nu\varepsilon_{axial}$.

### E = [[E]] GPa and ν = [[v]]. What is the shear modulus?
Given: E = one of 69, 110, 193, 200; v = one of 0.3, 0.32, 0.33, 0.34
- [x] [[round(E/(2*(1 + v)), 1)]] GPa
- [ ] [[round(E/(1 + v), 1)]] GPa
- [ ] [[round(E*2*(1 + v), 1)]] GPa
- [ ] [[round(E/2, 1)]] GPa
Why: $G = [[E]]/(2(1 + [[v]]))$.

### A specimen with L₀ = [[L]] mm breaks at a length of [[L2]] mm. What is its elongation at break?
Given: L = one of 25, 50, 80, 100; p = 2..40; L2 = L*(1 + p/100)
- [x] [[p]] %
- [ ] [[round(L2/L*100, 1)]] %
- [ ] [[round(100*(L2 - L)/L2, 1)]] %
- [ ] [[round(L2 - L, 1)]] %
Why: $([[L2]] - [[L]])/[[L]] \times 100 = [[p]]$ %.

### What is the modulus of resilience of a material with σ_y = [[s]] MPa and E = [[E]] GPa?
Given: s = one of 250, 290, 880, 275; E = one of 69, 110, 193, 200
- [x] [[round(s^2/(2*E*1000), 3)]] MJ/m³
- [ ] [[round(s^2/(E*1000), 3)]] MJ/m³
- [ ] [[round(s/(2*E), 3)]] MJ/m³
- [ ] [[round(s*E/2, 0)]] MJ/m³
Why: $\sigma_y^2/(2E) = [[s]]^2/(2 \times [[E*1000]])$ MPa = MJ/m³.

### What is Hooke's law for materials?
- [x] σ = Eε in the elastic region
- [ ] F = ma
- [ ] σ = F/A
- [ ] τ = Tr/J
Why: Stress proportional to strain.

### What is the ultimate tensile strength?
- [x] The maximum engineering stress in a tensile test
- [ ] The stress at yield
- [ ] The stress at fracture always
- [ ] The modulus
Why: Necking starts there.

### What is toughness?
- [x] Energy absorbed per volume up to fracture: area under the curve
- [ ] Stiffness
- [ ] Hardness only
- [ ] Yield strength
Why: Strong and ductile materials are tough.

### What happens after the UTS in a ductile metal?
- [x] Necking, then fracture
- [ ] Elastic recovery
- [ ] Strain hardening restarts
- [ ] Nothing
Why: Deformation localises.

### What is Poisson's ratio for rubber?
- [x] About 0.5
- [ ] About 0
- [ ] About 0.1
- [ ] About 1
Why: Rubber keeps its volume.

### What is stress shielding?
- [x] Bone loss around a stiff implant because the implant carries most of the load
- [ ] A protective coating
- [ ] Shielding from radiation
- [ ] A safety factor
Why: Bone remodels to the load it feels.

### What is engineering stress?
- [x] Force divided by the original area
- [ ] Force divided by the current area
- [ ] Strain times length
- [ ] Energy per volume
Why: True stress uses the current area.

### How does a brittle material fail?
- [x] With little plastic deformation before fracture
- [ ] After large necking
- [ ] It never fails
- [ ] Only in compression
Why: Glass and ceramics.

### Why is Ti-6Al-4V attractive for implants compared with steel?
- [x] Lower modulus (less stress shielding), high strength, biocompatible
- [ ] It is the stiffest metal
- [ ] It is the cheapest
- [ ] It is magnetic
Why: E ≈ 110 GPa vs 200 GPa.

### What is ductility?
- [x] The ability to deform plastically before fracture
- [ ] Stiffness
- [ ] Hardness
- [ ] Density
Why: Measured as elongation or reduction of area.
