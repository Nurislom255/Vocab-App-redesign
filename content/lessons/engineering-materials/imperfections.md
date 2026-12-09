---
title: Imperfections in solids
word: dislocation
week: 4
topic: Imperfections in solids
tier: full
minutes: 7
---
## Core idea

No real crystal is perfect, and that is good news. **Defects** control many of the properties engineers care about. Dislocations make metals ductile, grain boundaries make them stronger, and dissolved atoms turn soft iron into steel. Engineering metals is largely the engineering of their defects.

## Point defects (0D)

- **Vacancy**: an empty lattice site. Their number rises steeply with temperature:
  $$N_v = N\,e^{-Q_v/kT}$$
  (Q_v: activation energy, k = 8.62 × 10⁻⁵ eV/K, T in kelvin). Vacancies enable diffusion (week 5).
- **Self-interstitial**: an extra atom squeezed between sites (rare in metals).
- **Impurities**: **substitutional** (replaces a host atom, e.g. Ni in Cu, Cr in Fe) or **interstitial** (small atoms in the gaps, e.g. C, N, H in Fe). **Hume-Rothery rules** for wide substitutional solubility: atomic radii within ~15 %, same crystal structure, similar electronegativity and valence.

## Line defects (1D): dislocations

A **dislocation** is an extra half-plane of atoms (edge) or a spiral shift (screw), described by its **Burgers vector** b. Plastic deformation happens by dislocations gliding on **slip planes**, breaking and reforming only a line of bonds at a time. That's why real metals yield at about 1/1000 of the theoretical strength of a perfect crystal. Anything that blocks dislocation motion makes a metal stronger (week 7).

## Planar defects (2D)

- **Grain boundaries**: where crystals of different orientation meet. They block dislocations.
- **Twin boundaries**, **stacking faults**, **phase boundaries**, free surfaces.

**Grain size** is measured by line-intercept methods or the **ASTM grain size number** G: the number of grains per square inch at 100× magnification is $N = 2^{G-1}$. Higher G = finer grains = stronger and tougher.

## Volume defects (3D)

Pores, cracks, inclusions (e.g. oxides, sulfides), precipitates. Pores and inclusions start fatigue cracks; precipitates can be beneficial (precipitation hardening).

## Observing defects

Optical microscopy of polished and **etched** samples (grain boundaries etch faster), scanning electron microscopy, transmission electron microscopy (dislocations).

## Example

Copper at 1000 °C (1273 K), Q_v = 0.9 eV: N_v/N = e^(−0.9/(8.62 × 10⁻⁵ × 1273)) = e^(−8.20) ≈ 2.7 × 10⁻⁴: about one site in 3700 is empty, versus about one in 10¹⁵ at room temperature.

## Recap

- Point: vacancies (N_v = N e^(−Q/kT)), interstitials, substitutional/interstitial impurities.
- Line: edge and screw dislocations; slip explains low real strength.
- Planar: grain boundaries; ASTM G: N = 2^(G−1).
- Volume: pores, inclusions, precipitates; seen by etching and microscopy.

## Check yourself

### Why do real metals yield far below the theoretical strength?
- [x] Dislocations let planes slip a line of bonds at a time
- [ ] Real metals have no bonds
- [ ] Grain boundaries make them weak
Why: Slip needs far less stress than shearing a perfect crystal.

### What kind of impurity is carbon in iron?
- [ ] Substitutional
- [x] Interstitial
- [ ] A vacancy
Why: It is small enough to fit between iron atoms.

## Final test

### Q_v = [[Q]] eV, T = [[T]] °C. What fraction of sites are vacant? (k = 8.62 × 10⁻⁵ eV/K)
Given: Q = one of 0.7, 0.9, 1.1, 1.4; T = one of 500, 700, 900, 1000
- [x] [[round(exp(-Q/(0.0000862*(T + 273)))*1000000, 3)]] × 10⁻⁶
- [ ] [[round(exp(-Q/(0.0000862*T))*1000000, 3)]] × 10⁻⁶
- [ ] [[round((1 - exp(-Q/(0.0000862*(T + 273))))*1000000, 0)]] × 10⁻⁶
- [ ] [[round(exp(Q/(0.0000862*(T + 273)))/1000000, 3)]] × 10⁻⁶
Why: $e^{-[[Q]]/(8.62 \times 10^{-5} \times [[T + 273]])}$, with T in kelvin.

### A steel has ASTM grain size G = [[G]]. How many grains per square inch at 100×?
Given: G = 1..10
- [x] [[2^(G - 1)]]
- [ ] [[2^G]]
- [ ] [[2^(G - 1)*100]]
- [ ] [[2*G]]
Why: $N = 2^{G-1}$.

### Two metals have atomic radii [[a]] nm and [[b]] nm. What is the size difference, and does it meet the 15 % Hume-Rothery rule?
Given: a = one of 0.124, 0.125, 0.128, 0.143, 0.144; b = one of 0.124, 0.137, 0.145, 0.162, 0.175
Require: a != b and abs(abs(b - a)/a*100 - 15) > 0.5
- [x] [[round(abs(b - a)/a*100, 1)]] %, [[if(abs(b - a)/a*100 <= 15, "yes", "no")]]
- [ ] [[round(abs(b - a)/a*100, 1)]] %, [[if(abs(b - a)/a*100 <= 15, "no", "yes")]]
- [ ] [[round(abs(b - a)*100, 1)]] %, [[if(abs(b - a)*100 <= 15, "yes", "no")]]
Why: |[[b]] − [[a]]| / [[a]] × 100.

### Grain size A is G = [[g1]] and B is G = [[g2]]. How many times more grains per area does the finer one have?
Given: g1 = 1..9; g2 = 1..9
Require: g1 != g2
- [x] [[2^abs(g1 - g2)]]
- [ ] [[abs(g1 - g2)]]
- [ ] [[2^(abs(g1 - g2) + 1)]]
- [ ] [[10^abs(g1 - g2)]]
Why: Each step of G doubles N: $2^{|[[g1]] - [[g2]]|}$.

### What is a vacancy?
- [x] An empty lattice site
- [ ] An extra atom between sites
- [ ] A grain boundary
- [ ] A crack
Why: Enables diffusion.

### What is a dislocation?
- [x] A line defect where atoms are out of position, allowing slip
- [ ] An empty site
- [ ] A pore
- [ ] A grain boundary
Why: Edge or screw type.

### What is the Burgers vector?
- [x] The magnitude and direction of lattice distortion of a dislocation
- [ ] The grain size
- [ ] A diffusion coefficient
- [ ] A Miller index of a plane
Why: Characterises the dislocation.

### Why do grain boundaries strengthen metals?
- [x] They block dislocation motion
- [ ] They add mass
- [ ] They make metals amorphous
- [ ] They remove vacancies
Why: Dislocations pile up at them.

### What is a substitutional impurity?
- [x] A foreign atom replacing a host atom on a lattice site
- [ ] An atom in an interstitial gap
- [ ] A vacancy
- [ ] A pore
Why: e.g. Ni in Cu.

### How are grain boundaries revealed for an optical microscope?
- [x] Polishing and etching, since boundaries etch faster
- [ ] Painting
- [ ] Heating to melting
- [ ] X-ray only
Why: Metallography.

### Which defects often start fatigue cracks?
- [x] Pores and inclusions
- [ ] Vacancies only
- [ ] Twin boundaries only
- [ ] None
Why: Stress concentrators.

### How does vacancy concentration change with temperature?
- [x] It rises exponentially
- [ ] It falls
- [ ] It is constant
- [ ] It drops to zero at high temperature
Why: N_v = N e^(−Q/kT).

### What does a higher ASTM grain size number mean?
- [x] Finer grains
- [ ] Coarser grains
- [ ] No grains
- [ ] More vacancies
Why: More grains per area.

### What do the Hume-Rothery rules predict?
- [x] Whether two metals can form a wide substitutional solid solution
- [ ] Grain size
- [ ] Crack growth
- [ ] Melting point
Why: Size, structure, electronegativity, valence.

### What instrument shows individual dislocations?
- [x] Transmission electron microscope
- [ ] Optical microscope
- [ ] Ruler
- [ ] Hardness tester
Why: Very high resolution.

### What is an interstitial impurity?
- [x] A small foreign atom sitting in the gaps between host atoms
- [ ] An atom replacing a host atom
- [ ] An empty site
- [ ] A grain boundary
Why: e.g. carbon or nitrogen in iron.
