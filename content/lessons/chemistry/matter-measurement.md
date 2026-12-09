---
title: Matter and measurement
word: significant figures
week: 1
topic: Matter and measurement
tier: full
minutes: 6
---
## Core idea

Chemistry studies **matter**: anything with mass that takes up space. Every result in the lab is a measurement, and a measurement means nothing without its **unit** and an honest number of **significant figures**, the digits that are actually known.

## States of matter

- **Solid**: fixed shape and volume; particles vibrate in place.
- **Liquid**: fixed volume, takes the container's shape; particles slide past each other.
- **Gas**: fills its container; particles move freely and far apart.

Changes: melting, freezing, boiling (vaporisation), condensation, sublimation (solid → gas). A **physical change** keeps the substance (ice → water); a **chemical change** makes new substances (iron → rust).

## SI units

| Quantity | Unit | Note |
|---|---|---|
| mass | kilogram (kg) | 1 g = 10⁻³ kg |
| length | metre (m) | |
| time | second (s) | |
| temperature | kelvin (K) | K = °C + 273.15 |
| amount | mole (mol) | |

Volume: 1 L = 1 dm³ = 1000 mL = 1000 cm³. **Density** ρ = m / V (g/cm³ or g/mL).

## Significant figures

- Non-zero digits count; zeros between them count (205 → 3).
- Leading zeros don't count (0.0042 → 2).
- Trailing zeros after a decimal point count (2.50 → 3).
- **Multiply/divide**: answer has as many sig figs as the least precise input.
- **Add/subtract**: answer has as many decimal places as the input with the fewest.

**Accuracy** is closeness to the true value; **precision** is closeness of repeated results to each other.

## Lab safety

Goggles and lab coat always; know the eyewash and fire extinguisher; read the **safety data sheet** (SDS) and hazard pictograms before using a chemical; add acid to water, never water to acid.

## Example

A metal block has mass 27.0 g and volume 10.0 cm³: ρ = 2.70 g/cm³ (3 sig figs), which matches aluminium. In kelvin, 25 °C is 298 K.

## Recap

- Solid, liquid, gas; physical vs chemical change.
- SI units; K = °C + 273.15; ρ = m/V.
- Sig figs: least precise input sets the result.
- Accuracy ≠ precision; read the SDS; acid into water.

## Check yourself

### How many significant figures does 0.00520 have?
- [ ] 2
- [x] 3
- [ ] 5
Why: Leading zeros don't count; the trailing zero after the decimal does.

### Which is a chemical change?
- [ ] Ice melting
- [x] Iron rusting
- [ ] Water boiling
Why: Rust is a new substance.

## Final test

### A sample has mass [[m]] g and volume [[V]] cm³. What is its density?
Given: V = 2..20; r = one of 0.8, 1, 1.2, 2.7, 7.9, 8.9; m = round(r*V, 1)
- [x] [[round(m/V, 2)]] g/cm³
- [ ] [[round(V/m, 2)]] g/cm³
- [ ] [[round(m*V, 1)]] g/cm³
- [ ] [[round(m - V, 1)]] g/cm³
Why: $\rho = [[m]] / [[V]] \approx [[round(m/V, 2)]]$ g/cm³.

### What is [[c]] °C in kelvin?
Given: c = -50..150 step 5
- [x] [[c + 273.15]] K
- [ ] [[c - 273.15]] K
- [ ] [[c + 100]] K
- [ ] [[c]] K
Why: $K = [[c]] + 273.15 = [[c + 273.15]]$.

### How many significant figures does [[pick(t, "0.0042", "205", "2.50", "100.0", "0.0300", "6.022")]] have?
Given: t = 0..5
- [x] [[pick(t, 2, 3, 3, 4, 3, 4)]]
- [ ] [[pick(t, 4, 2, 2, 1, 5, 3)]]
- [ ] [[pick(t, 5, 1, 1, 2, 1, 1)]]
Why: [[pick(t, "Leading zeros don't count", "The zero between non-zero digits counts", "Trailing zero after the point counts", "All zeros after a non-zero count here, with the point", "Leading zeros don't count; trailing ones after the point do", "All four digits count")]].

### A liquid has density [[r]] g/mL. What is the mass of [[V]] mL?
Given: r = one of 0.79, 0.88, 1, 1.03, 1.26, 13.6; V = 5..100 step 5
- [x] [[round(r*V, 2)]] g
- [ ] [[round(V/r, 2)]] g
- [ ] [[round(r/V, 3)]] g
- [ ] [[V]] g
Why: $m = \rho V = [[r]] \times [[V]] = [[round(r*V, 2)]]$ g.

### How many mL are in [[L]] L, and how many cm³?
Given: L = one of 0.25, 0.5, 1.5, 2, 2.5, 3.75
- [x] [[L*1000]] mL and [[L*1000]] cm³
- [ ] [[L*100]] mL and [[L*1000]] cm³
- [ ] [[L*1000]] mL and [[L*100]] cm³
- [ ] [[L*10]] mL and [[L*10]] cm³
Why: 1 L = 1000 mL = 1000 cm³.

### What is matter?
- [x] Anything that has mass and takes up space
- [ ] Only solids
- [ ] Only things you can see
- [ ] Energy
Why: Air is matter too.

### Which state has a fixed volume but no fixed shape?
- [ ] Solid
- [x] Liquid
- [ ] Gas
- [ ] Plasma
Why: Liquids take the shape of their container.

### What is sublimation?
- [ ] Liquid to gas
- [x] Solid straight to gas
- [ ] Gas to liquid
- [ ] Liquid to solid
Why: Dry ice sublimes.

### What is the SI unit of amount of substance?
- [ ] Gram
- [ ] Litre
- [x] Mole
- [ ] Kelvin
Why: The mole counts particles.

### What does precision describe?
- [ ] Closeness to the true value
- [x] Closeness of repeated measurements to each other
- [ ] The number of units
- [ ] Safety
Why: Results can be precise but inaccurate.

### When multiplying, how many sig figs should the answer have?
- [x] As many as the least precise input
- [ ] As many as the most precise input
- [ ] Always 3
- [ ] As many as the calculator shows
Why: You can't know more than your weakest measurement.

### What should you always read before using a new chemical?
- [x] Its safety data sheet (SDS)
- [ ] Its price
- [ ] The textbook index
- [ ] Nothing
Why: It lists hazards and first aid.

### When diluting an acid, what is the safe order?
- [ ] Water into acid
- [x] Acid into water
- [ ] Both at once
- [ ] It doesn't matter
Why: Adding water to concentrated acid can boil and spatter.

### Is boiling water a physical or a chemical change?
- [x] Physical
- [ ] Chemical
- [ ] Nuclear
- [ ] Neither
Why: Steam is still H₂O.

### How many decimal places should 12.1 + 3.456 have?
- [x] One (15.6)
- [ ] Three
- [ ] Two
- [ ] None
Why: Add/subtract: fewest decimal places.
