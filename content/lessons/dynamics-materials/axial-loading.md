---
title: Axial loading
word: thermal stress
week: 10
topic: Axial loading
tier: full
minutes: 7
---
## Core idea

Rods, cables, columns, bolts and long bones are often loaded along their axis. Combining stress (σ = F/A) with Hooke's law (σ = Eε) gives the **deformation**; adding compatibility (how parts must fit together) solves problems that equilibrium alone can't.

## Deformation

$$\delta = \frac{F L}{A E}$$
For several segments, add them: $\delta = \sum \frac{F_i L_i}{A_i E_i}$. **AE/L** is the axial stiffness (N/mm), like a spring constant.

## Thermal strain and stress

Temperature change causes strain $\varepsilon_T = \alpha\,\Delta T$ (α: coefficient of thermal expansion; steel ≈ 12 × 10⁻⁶/°C, aluminium ≈ 23 × 10⁻⁶/°C, PMMA ≈ 70 × 10⁻⁶/°C).

- If free to expand: δ = αΔT L, no stress.
- If fully restrained: $\sigma = -E\alpha\,\Delta T$ (compressive when heated).

Thermal mismatch between bonded materials (a ceramic crown on metal, a coating on an implant, solder joints) causes stress on heating or cooling.

## Statically indeterminate members

When there are more unknown forces than equilibrium equations:

1. **Equilibrium**: write what you can.
2. **Compatibility**: how deformations relate (e.g. both parts stretch the same amount, or total length is fixed).
3. **Force–deformation**: δ = FL/(AE).
Solve together.

Example: two materials side by side (a composite rod, a bone with a plate) share a load in proportion to their stiffness AE:
$$F_1 = F \frac{A_1E_1}{A_1E_1 + A_2E_2}$$
This is exactly stress shielding: a stiff plate takes most of the load.

## Stress concentrations

Holes, notches and fillets raise local stress: $\sigma_{max} = K_t\,\sigma_{nom}$. A small circular hole in a wide plate has K_t ≈ 3. Generous fillets lower K_t. Screw holes in bone and implants are where cracks start.

## Example

A 316L plate (A = 60 mm², E = 193 GPa) is screwed to a femur segment (A = 370 mm², E = 17 GPa) and both carry 1500 N together. Stiffnesses: plate 60 × 193 = 11,580; bone 370 × 17 = 6290 (kN). Plate share = 11,580/17,870 ≈ 65 %: the plate carries 970 N and the bone only 530 N.

## Recap

- δ = FL/(AE); add segments; AE/L is axial stiffness.
- Thermal: ε = αΔT; restrained σ = −EαΔT.
- Indeterminate: equilibrium + compatibility + force–deformation.
- Parallel members share load by AE; K_t raises stress at holes.

## Check yourself

### What happens to a fully restrained bar when it is heated?
- [x] It develops compressive stress
- [ ] It develops tensile stress
- [ ] Nothing
Why: It wants to expand but can't.

### How do two parallel members share an axial load?
- [x] In proportion to their axial stiffness AE
- [ ] Equally always
- [ ] In proportion to their length
Why: They stretch by the same amount.

## Final test

### A [[L]] m steel rod (E = 200 GPa) of area [[A]] mm² carries [[F]] kN. How much does it stretch?
Given: L = one of 0.5, 1, 2, 3, 5; A = one of 50, 100, 200, 500; F = 5..100 step 5
- [x] [[round(F*1000*L*1000/(A*200000), 3)]] mm
- [ ] [[round(F*1000*L*1000/(A*200000)*10, 3)]] mm
- [ ] [[round(F*1000*L*1000/(A*200000)/10, 4)]] mm
- [ ] [[round(F*1000*L*1000/(A*200000)*2, 3)]] mm
Why: $\delta = FL/(AE) = [[F*1000]] \times [[L*1000]]/([[A]] \times 200000)$ mm.

### A [[L]] m [[pick(j, "steel (α = 12 × 10⁻⁶/°C)", "aluminium (α = 23 × 10⁻⁶/°C)")]] bar warms by [[d]] °C, free to expand. How much does it lengthen?
Given: L = 1..20; d = 10..80 step 10; j = 0..1; a = pick(j, 12, 23)
- [x] [[round(a*d*L/1000, 3)]] mm
- [ ] [[round(a*d*L/1000000, 6)]] mm
- [ ] [[round(a*d/1000, 3)]] mm
- [ ] 0 mm
Why: $\alpha\Delta T L = [[a]] \times 10^{-6} \times [[d]] \times [[L*1000]]$ mm.

### A steel bar (E = 200 GPa, α = 12 × 10⁻⁶/°C) is fully restrained and heated by [[d]] °C. What stress develops?
Given: d = 5..100 step 5
- [x] [[round(-200000*12*d/1000000, 1)]] MPa (compression)
- [ ] [[round(200000*12*d/1000000, 1)]] MPa (tension)
- [ ] 0 MPa
- [ ] [[round(-200*12*d/1000000, 4)]] MPa
Why: $\sigma = -E\alpha\Delta T = -200000 \times 12 \times 10^{-6} \times [[d]]$.

### Two members in parallel: A₁E₁ = [[k1]] kN and A₂E₂ = [[k2]] kN share [[F]] N. How much does member 1 carry?
Given: k1 = 1000..20000 step 1000; k2 = 1000..20000 step 1000; F = 500..5000 step 500
Require: k1 != k2
- [x] [[round(F*k1/(k1 + k2), 1)]] N
- [ ] [[round(F*k2/(k1 + k2), 1)]] N
- [ ] [[F/2]] N
- [ ] [[round(F*k1/k2, 1)]] N
Why: $F_1 = F \times [[k1]]/([[k1 + k2]])$.

### A plate with a small hole (K_t = 3) has nominal stress [[s]] MPa. What is the peak stress at the hole?
Given: s = 10..150 step 10
- [x] [[3*s]] MPa
- [ ] [[s]] MPa
- [ ] [[round(s/3, 2)]] MPa
- [ ] [[s + 3]] MPa
Why: $K_t \sigma_{nom} = 3 \times [[s]]$.

### What is axial stiffness?
- [x] AE/L: force per unit of axial deformation
- [ ] E alone
- [ ] The cross-sectional area
- [ ] The yield strength
Why: Like a spring constant.

### What is compatibility in indeterminate problems?
- [x] A condition on how deformations must fit together geometrically
- [ ] Equilibrium of forces
- [ ] Material choice
- [ ] Safety factor
Why: It supplies the missing equations.

### What is a stress concentration factor?
- [x] The ratio of peak local stress to nominal stress at a hole or notch
- [ ] The safety factor
- [ ] The modulus
- [ ] A type of strain
Why: σ_max = K_t σ_nom.

### How do you reduce stress concentration at a shoulder?
- [x] Use a generous fillet radius
- [ ] Make the corner sharper
- [ ] Add a hole
- [ ] Use a stiffer material
Why: Smooth transitions spread stress.

### Why do bonded materials with different α develop stress on cooling?
- [x] They try to shrink by different amounts but are held together
- [ ] Cooling always causes tension
- [ ] They expand
- [ ] They don't
Why: Thermal mismatch.

### Which material has a high coefficient of thermal expansion?
- [ ] Steel
- [ ] Titanium
- [x] PMMA (acrylic)
- [ ] Ceramic
Why: Polymers expand much more than metals.

### What does a bone plate's high stiffness do to load sharing?
- [x] The plate carries most of the load, shielding the bone
- [ ] The bone carries most of the load
- [ ] They share equally
- [ ] Neither carries load
Why: Load splits by AE.

### For a stepped bar, how is total elongation found?
- [x] Sum FL/(AE) for each segment
- [ ] Use the largest area only
- [ ] Average the areas
- [ ] It can't be found
Why: Segments act in series.

### Is a freely expanding heated bar stressed?
- [ ] Yes, in compression
- [x] No
- [ ] Yes, in tension
- [ ] Only at its ends
Why: Stress arises only if expansion is restrained.

### What K_t does a small circular hole in a wide plate under tension have?
- [x] About 3
- [ ] About 1
- [ ] About 10
- [ ] About 0.5
Why: The classic Kirsch result.
