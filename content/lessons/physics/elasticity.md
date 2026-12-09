---
title: Stress, strain and elasticity
word: Young's modulus
week: 5
topic: Elasticity
tier: full
minutes: 5
majors: be
---
## Core idea

Bones, tendons, implants and the steel in a hospital bed all stretch or squash a little under load. **Elasticity** describes how much. To compare materials fairly, physics uses **stress** (force per area) and **strain** (relative change in length) instead of raw force and stretch, and one number per material, **Young's modulus**, links them.

## Stress and strain

$$\sigma = \frac{F}{A} \qquad \varepsilon = \frac{\Delta L}{L}$$

- **Stress** $\sigma$ is force per cross-section area, in pascals (1 Pa = 1 N/m²). Engineers often use MPa (10⁶ Pa). Mind the units: 1 cm² = 10⁻⁴ m².
- **Strain** $\varepsilon$ is the change in length divided by the original length. It has no unit; it is often given as a percentage.

A thick rod under the same force has less stress than a thin one, which is why load-bearing bones are wide.

## Young's modulus

For small strains most materials obey Hooke's law: stress is proportional to strain,

$$\sigma = E\,\varepsilon$$

$E$ is **Young's modulus**, the material's stiffness, in Pa (usually GPa = 10⁹ Pa). Rearranging gives the stretch of a rod: $\Delta L = \dfrac{FL}{AE}$.

Typical values: steel about 200 GPa, cortical bone about 17 GPa, tendon about 1 GPa, rubber about 0.01 GPa. A higher $E$ means a stiffer material.

## Beyond the elastic region

Up to the **elastic limit** the material springs back fully when unloaded. Past it, **plastic** deformation is permanent. At the **ultimate strength** it breaks. Cortical bone breaks at roughly 170 MPa in compression but only about 130 MPa in tension. Biological tissues are also **viscoelastic**: their response depends on how fast they are loaded.

## Worked example

A femur shaft with a cross-section of 4 cm² carries three times the body weight of a 70 kg person while running: $F = 3 \cdot 70 \cdot 9.8 \approx 2058$ N. The stress is $\sigma = 2058 / (4 \times 10^{-4}) \approx 5.1$ MPa, far below the breaking stress. The strain is $\varepsilon = \sigma / E = 5.1 \times 10^6 / 17 \times 10^9 \approx 0.0003$, or 0.03 %.

## Recap

- Stress $\sigma = F/A$ (Pa); strain $\varepsilon = \Delta L/L$ (no unit).
- Hooke's law $\sigma = E\varepsilon$; $\Delta L = FL/(AE)$.
- Bigger $E$, stiffer material: steel 200 GPa, bone 17 GPa, tendon 1 GPa.
- Elastic limit, then plastic deformation, then fracture at the ultimate strength.

## Check yourself

### Two rods of the same material carry the same force. Rod B has twice the cross-section of rod A. How does B's stress compare?
- [ ] Twice as large
- [x] Half as large
- [ ] The same
Why: $\sigma = F/A$; doubling $A$ halves the stress.

### What unit does strain have?
- [ ] Pa
- [ ] N
- [x] None
Why: It is a length divided by a length.

### Which is stiffer?
- [x] Steel
- [ ] Bone
- [ ] Tendon
Why: Steel's Young's modulus (about 200 GPa) is the largest of the three.

## Final test

### A $[[F]]$ N force acts on a rod of cross-section $[[A]]$ cm². What is the stress?
Given: F = 100..2000 step 100; A = one of 0.5, 2, 4, 5
- [x] $[[round(F/(A*100), 3)]]$ MPa
- [ ] $[[round(F/A, 3)]]$ MPa
- [ ] $[[round(F*A/100, 3)]]$ MPa
- [ ] $[[round(F/(A*10000), 5)]]$ MPa
Why: $A = [[A]] \times 10^{-4}$ m², so $\sigma = \dfrac{[[F]]}{[[A]] \times 10^{-4}} = [[round(F/A*10000)]]$ Pa $\approx [[round(F/(A*100), 3)]]$ MPa.

### A $[[L]]$ m wire stretches by $[[d]]$ mm. What is the strain, as a percentage?
Given: L = one of 0.5, 2, 2.5, 4; d = 1..10
- [x] $[[round(d/(10*L), 3)]]$ %
- [ ] $[[round(10*d/L, 2)]]$ %
- [ ] $[[round(d/L, 3)]]$ %
- [ ] $[[round(10*L/d, 2)]]$ %
Why: $\varepsilon = \dfrac{\Delta L}{L} = \dfrac{[[d]] \times 10^{-3}}{[[L]]} = [[d/L]] \times 10^{-3} = [[round(d/(10*L), 3)]]$ %. Convert mm to m first.

### A sample under $[[s]]$ MPa of stress has a strain of $[[e]]$. What is its Young's modulus?
Given: s = 10..100 step 10; e = one of 0.001, 0.002, 0.005, 0.01
- [x] $[[s/e/1000]]$ GPa
- [ ] $[[s/e]]$ GPa
- [ ] $[[round(s*e, 4)]]$ GPa
- [ ] $[[round(e/s*1000, 5)]]$ GPa
Why: $E = \dfrac{\sigma}{\varepsilon} = \dfrac{[[s]]}{[[e]]} = [[s/e]]$ MPa $= [[s/e/1000]]$ GPa.

### A steel wire ($E = 200$ GPa), $[[L]]$ m long with a cross-section of $[[A]]$ mm², carries $[[F]]$ N. How much does it stretch?
Given: F = 1000..10000 step 1000; L = one of 1.5, 2, 3, 5; A = one of 10, 20, 50
- [x] $[[round(F*L/(A*200), 3)]]$ mm
- [ ] $[[round(F/(A*200), 3)]]$ mm
- [ ] $[[round(F*L/(A*200)*1000, 1)]]$ mm
- [ ] $[[round(A*200/(F*L), 3)]]$ mm
Why: $\Delta L = \dfrac{FL}{AE} = \dfrac{[[F]] \times [[L]]}{[[A]] \times 10^{-6} \times 200 \times 10^9}$ m $\approx [[round(F*L/(A*200), 3)]]$ mm.

### While landing from a jump, a $[[m]]$ kg person's shin bone (cross-section $[[A]]$ cm²) carries $[[n]]$ times their body weight. What is the stress ($g = 9.8$)?
Given: m = 50..90 step 5; n = 2..6; A = one of 3, 4, 5
- [x] $[[round(n*m*9.8/(A*100), 2)]]$ MPa
- [ ] $[[round(n*m*9.8/A, 1)]]$ MPa
- [ ] $[[round(m*9.8/(A*100), 2)]]$ MPa
- [ ] $[[round(n*m/(A*100), 2)]]$ MPa
Why: $F = [[n]] \times [[m]] \times 9.8 \approx [[round(n*m*9.8)]]$ N over $[[A]] \times 10^{-4}$ m²: $\sigma \approx [[round(n*m*9.8/(A*100), 2)]]$ MPa.

### A material with $E = [[E]]$ GPa is under $[[s]]$ MPa of stress. What is the strain, as a percentage?
Given: s = one of 20, 40, 60, 80, 100; E = one of 1, 17, 20, 200
- [x] $[[round(s/(10*E), 3)]]$ %
- [ ] $[[round(s/E, 3)]]$ %
- [ ] $[[round(10*s/E, 2)]]$ %
- [ ] $[[round(10*E/s, 2)]]$ %
Why: $\varepsilon = \dfrac{\sigma}{E} = \dfrac{[[s]] \times 10^6}{[[E]] \times 10^9} = \dfrac{[[s]]}{[[E*1000]]} \approx [[round(s/(10*E), 3)]]$ %.

### What is stress?
- [x] Force per unit cross-section area
- [ ] The change in length
- [ ] Force times length
- [ ] The breaking point of a material
Why: $\sigma = F/A$, in pascals.

### What does Young's modulus measure?
- [ ] How heavy a material is
- [x] How stiff a material is: the stress needed per unit strain
- [ ] How much a material can stretch before breaking
- [ ] The force on a rod
Why: $E = \sigma/\varepsilon$; a high $E$ means little strain for a given stress.

### What happens to a material loaded beyond its elastic limit?
- [ ] It springs back fully
- [x] It deforms permanently
- [ ] It gets stiffer forever
- [ ] Nothing changes
Why: Past the elastic limit, plastic deformation remains after unloading.

### What is the ultimate strength?
- [ ] The stress at the elastic limit
- [x] The largest stress the material can take before it breaks
- [ ] The material's Young's modulus
- [ ] The strain at breaking
Why: It marks fracture, the end of the stress–strain curve.

### How large is 1 cm² in m²?
- [ ] $10^{-2}$ m²
- [x] $10^{-4}$ m²
- [ ] $10^{-6}$ m²
- [ ] $10^{2}$ m²
Why: 1 cm = 10⁻² m, and squaring gives 10⁻⁴.

### What does Hooke's law say, in terms of stress and strain?
- [x] For small strains, stress is proportional to strain
- [ ] Strain is always zero
- [ ] Stress is proportional to the length
- [ ] Every material breaks at the same stress
Why: $\sigma = E\varepsilon$ in the elastic region.

### Why are tissues like tendon called viscoelastic?
- [ ] They never stretch
- [x] Their response depends on how fast they are loaded
- [ ] They conduct electricity
- [ ] They are made of metal
Why: Part of their behaviour is like a thick fluid, so the loading rate matters.

### A rod is made twice as long, with the same force, area and material. What happens to its stretch?
- [ ] It halves
- [x] It doubles
- [ ] It stays the same
- [ ] It is four times larger
Why: $\Delta L = FL/(AE)$ is proportional to $L$; the strain stays the same.
