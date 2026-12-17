---
title: Introduction to metrology
word: metrology
week: 1
topic: Introduction to metrology
tier: full
minutes: 7
---
## Core idea

**Metrology** is the science of measurement. In manufacturing, every part is made to a drawing and accepted or rejected by measuring it, so wrong measurements mean scrapped good parts or shipped bad ones. Measurements are only meaningful if they use agreed **units** and can be traced back to agreed **standards**.

## Why it matters

- **Interchangeability**: a bolt made in one country fits a nut made in another.
- **Quality control**: deciding whether parts meet tolerances.
- **Process control**: feeding measurements back to adjust machines.
- **Trade and law**: fair sale by weight or volume; safety regulations.

## SI units

Seven base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd). Since 2019 all are defined by fixed constants of nature; the metre is the distance light travels in vacuum in 1/299 792 458 s.

Prefixes: milli (10⁻³), micro (10⁻⁶, µm), nano (10⁻⁹). In dimensional metrology the **micrometre** (µm, a "micron") is the everyday unit: a human hair is about 70 µm. Inch: 1 in = 25.4 mm exactly.

## Standards hierarchy

1. **International**: the BIPM (International Bureau of Weights and Measures) coordinates the SI.
2. **National metrology institutes** (NIST in the USA, PTB in Germany, NPL in the UK, and others) realise the units with the best possible accuracy.
3. **Accredited calibration labs** compare working standards against national ones.
4. **Company** reference standards (gauge blocks, master rings) and **working** instruments on the shop floor.
Each step down adds a little uncertainty. An unbroken chain of comparisons back to the SI, each with stated uncertainty, is called **traceability** (week 12).

## The reference temperature

Materials expand with heat, so dimensional measurements are defined at **20 °C** (ISO 1). A steel part measured warm appears too big: ΔL = α·L·ΔT, with α ≈ 11.5 × 10⁻⁶ /K for steel and 23 × 10⁻⁶ /K for aluminium.

## Example

A 200 mm aluminium part measured at 26 °C: ΔL = 23×10⁻⁶ × 200 × 6 = 0.0276 mm ≈ 28 µm: larger than many tolerances.

## Recap

- Metrology underpins interchangeability, quality, process control and trade.
- SI base units are defined by constants of nature; µm is the shop-floor unit; 1 in = 25.4 mm.
- BIPM → national institutes → accredited labs → company standards → working instruments.
- Traceability: an unbroken, documented chain to SI.
- Reference temperature 20 °C; ΔL = αLΔT.

## Check yourself

### What is the reference temperature for dimensional measurement?
- [x] 20 °C
- [ ] 0 °C
- [ ] 25 °C
Why: ISO 1.

### What is traceability?
- [x] An unbroken chain of calibrations back to SI units, each with stated uncertainty
- [ ] A part's serial number
- [ ] Tracking where a part was made
Why: It links shop measurements to national standards.

## Final test

### A [[l]] mm [[pick(t, "steel", "aluminium")]] part is measured at [[tc]] °C. By how much does it appear larger than at 20 °C?
Given: l = one of 50, 100, 200, 500, 1000; t = 0..1; tc = one of 22, 23, 25, 28, 30
- [x] [[round(pick(t, 11.5, 23)*l*(tc - 20)/1000, 2)]] µm
- [ ] [[round(pick(t, 11.5, 23)*l*tc/1000, 2)]] µm
- [ ] [[round(pick(t, 23, 11.5)*l*(tc - 20)/1000, 2)]] µm
- [ ] [[round(pick(t, 11.5, 23)*(tc - 20)/1000, 4)]] µm
Why: ΔL = αLΔT with α = [[pick(t, "11.5", "23")]] × 10⁻⁶ /K.

### Convert [[x]] in to millimetres.
Given: x = one of 0.25, 0.5, 0.75, 1.25, 2, 3.5, 6
- [x] [[x*25.4]] mm
- [ ] [[round(x/25.4, 4)]] mm
- [ ] [[x*24.5]] mm
- [ ] [[x*2.54]] mm
Why: 1 in = 25.4 mm exactly.

### A tolerance of ±[[t]] mm is how many micrometres?
Given: t = one of 0.001, 0.005, 0.01, 0.025, 0.05, 0.1
- [x] ±[[t*1000]] µm
- [ ] ±[[t*100]] µm
- [ ] ±[[t*1000000]] µm
- [ ] ±[[t*10]] µm
Why: 1 mm = 1000 µm.

### A part has a tolerance band of [[tol]] µm. Thermal error from measuring at [[tc]] °C on a [[l]] mm steel part is what fraction of the band?
Given: tol = one of 10, 20, 50, 100; tc = one of 22, 24, 26; l = one of 100, 200, 300
- [x] [[round(11.5*l*(tc - 20)/1000/tol*100, 1)]]%
- [ ] [[round(11.5*l*(tc - 20)/tol, 1)]]%
- [ ] [[round(tol/(11.5*l*(tc - 20)/1000)*100, 1)]]%
- [ ] [[round(11.5*l*tc/1000/tol*100, 1)]]%
Why: Error = [[round(11.5*l*(tc - 20)/1000, 2)]] µm.

### Which level of the standards hierarchy [[pick(t, "coordinates the SI worldwide", "realises the units for a country, like NIST or PTB", "calibrates company standards under ISO/IEC 17025", "is the caliper used on the shop floor")]]?
Given: t = 0..3
- [x] [[pick(t, "The BIPM", "A national metrology institute", "An accredited calibration lab", "A working instrument")]]
- [ ] [[pick(t, "A national metrology institute", "The BIPM", "A working instrument", "An accredited calibration lab")]]
- [ ] [[pick(t, "An accredited calibration lab", "A working instrument", "The BIPM", "The BIPM")]]
Why: Each level is calibrated by the one above.

### What is metrology?
- [x] The science of measurement
- [ ] The study of weather
- [ ] Metal processing
- [ ] Machine design
Why: Not meteorology.

### How is the metre defined today?
- [x] By the distance light travels in vacuum in a fixed fraction of a second
- [ ] By a metal bar in Paris
- [ ] By the Earth's circumference
- [ ] By a pendulum
Why: Fixed speed of light.

### Why does interchangeability depend on metrology?
- [x] Parts from different makers fit only if all measure to the same standards
- [ ] It doesn't
- [ ] Only design matters
- [ ] Only materials matter
Why: Shared units and standards.

### How many SI base units are there?
- [x] Seven
- [ ] Five
- [ ] Ten
- [ ] Three
Why: m, kg, s, A, K, mol, cd.

### What does each step down the standards hierarchy add?
- [x] A little more measurement uncertainty
- [ ] Better accuracy
- [ ] Nothing
- [ ] A new unit
Why: Every comparison has uncertainty.

### Why do warm parts measure too large?
- [x] Materials expand with temperature
- [ ] Instruments shrink
- [ ] Light bends
- [ ] They don't
Why: ΔL = αLΔT.

### What is a micrometre?
- [x] One millionth of a metre (0.001 mm)
- [ ] One thousandth of a metre
- [ ] A measuring instrument only
- [ ] One billionth of a metre
Why: Also called a micron.

### Which expands more for the same temperature rise: steel or aluminium?
- [x] Aluminium (about twice as much)
- [ ] Steel
- [ ] They're equal
- [ ] Neither expands
Why: α ≈ 23 vs 11.5 × 10⁻⁶ /K.

### Name one role of measurement in manufacturing.
- [x] Deciding whether parts meet their tolerances
- [ ] Choosing paint colours
- [ ] Setting prices
- [ ] Hiring staff
Why: Also process control and trade.

### What is a national metrology institute?
- [x] The body that realises SI units most accurately for a country
- [ ] A university
- [ ] A factory
- [ ] A standards shop
Why: e.g. NIST, PTB, NPL.
