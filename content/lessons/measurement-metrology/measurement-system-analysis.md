---
title: Measurement system analysis
word: gauge R&R
week: 14
topic: Measurement system analysis
tier: full
minutes: 8
---
## Core idea

Every measured value is the part's true value plus the measurement system's error. If the gauge's variation is large compared to the parts or the tolerance, good parts get rejected, bad parts get accepted, and control charts show gauge noise instead of the process. **Measurement system analysis (MSA)** quantifies this, mainly through a **gauge repeatability and reproducibility (R&R)** study.

## What a measurement system includes

Instrument, operator, method, fixture, environment and the software. Its properties: **bias** (week 2), **linearity** (bias across the range), **stability** (bias over time), **repeatability** and **reproducibility**.

## The gauge R&R study

Typically **10 parts** spanning the process range, **3 operators**, **2–3 trials** each, parts measured in random order without the operators seeing earlier results.
- **Repeatability (EV, equipment variation)**: variation when one operator measures the same part repeatedly.
- **Reproducibility (AV, appraiser variation)**: variation between operators' averages.
- **GRR** = √(EV² + AV²).
- **Part variation (PV)** from the spread of part averages; **total variation** TV = √(GRR² + PV²).
Analysed by the average-and-range method or by **ANOVA** (which also finds operator × part interaction).

## Acceptance criteria (AIAG)

- **%GRR** = 100 × GRR/TV (or GRR/(tolerance/6) for inspection use):
  - under 10%: acceptable;
  - 10–30%: may be acceptable depending on the application and cost;
  - over 30%: unacceptable; improve the system.
- **Number of distinct categories** ndc = 1.41 × PV/GRR (rounded down) should be **≥ 5**: the gauge can split the process spread into at least five groups.

Big repeatability → instrument problem (maintenance, fixture, resolution). Big reproducibility → operator method (training, clearer procedure, a fixture).

## Quality standards: ISO 9001

ISO 9001 is the quality management standard used by most manufacturers. Clause 7.1.5 requires monitoring and measuring resources to be suitable, maintained, **calibrated or verified** against traceable standards, identified, protected and investigated if found unfit. Automotive (IATF 16949) explicitly requires MSA studies for measurement systems in control plans.

## Example

EV = 0.012, AV = 0.005, PV = 0.080 mm. GRR = √(0.012² + 0.005²) = 0.013; TV = √(0.013² + 0.080²) = 0.081. %GRR = 16% (marginal). ndc = 1.41 × 0.080/0.013 = 8.7 → 8. Repeatability dominates: look at the instrument or fixture.

## Recap

- Measurement system = instrument + operator + method + environment.
- Bias, linearity, stability, repeatability (EV), reproducibility (AV).
- GRR = √(EV² + AV²); TV = √(GRR² + PV²).
- %GRR < 10% good, 10–30% marginal, > 30% bad; ndc ≥ 5.
- ISO 9001 §7.1.5: calibrated, traceable measuring resources.

## Check yourself

### Large repeatability variation usually points to:
- [x] The instrument or fixture
- [ ] The operators' technique
- [ ] The parts
Why: One operator, same part, still varies.

### What is the minimum recommended number of distinct categories?
- [x] 5
- [ ] 1
- [ ] 2
Why: The gauge must resolve the process spread.

## Final test

### A study gives EV = [[ev]] mm and AV = [[av]] mm. What is GRR?
Given: ev = one of 0.005, 0.008, 0.012, 0.02; av = one of 0.002, 0.005, 0.01, 0.015
- [x] [[round(sqrt(ev^2 + av^2), 5)]] mm
- [ ] [[ev + av]] mm
- [ ] [[round((ev + av)/2, 5)]] mm
- [ ] [[round(sqrt(ev*av), 5)]] mm
Why: Root-sum-square.

### GRR = [[g]] mm and PV = [[p]] mm. What are TV and %GRR, and what's the verdict?
Given: g = one of 0.004, 0.008, 0.012, 0.02, 0.03; p = one of 0.04, 0.06, 0.08, 0.1
- [x] TV = [[round(sqrt(g^2 + p^2), 5)]] mm; %GRR = [[round(100*g/sqrt(g^2 + p^2), 1)]]%: [[if(100*g/sqrt(g^2 + p^2) < 10, "acceptable", if(100*g/sqrt(g^2 + p^2) <= 30, "marginal", "unacceptable"))]]
- [ ] TV = [[g + p]] mm; %GRR = [[round(100*g/(g + p), 1)]]%: [[if(100*g/(g + p) < 10, "acceptable", if(100*g/(g + p) <= 30, "marginal", "unacceptable"))]]
- [ ] TV = [[round(sqrt(g^2 + p^2), 5)]] mm; %GRR = [[round(100*g/p, 1)]]%: [[if(100*g/p < 10, "acceptable", if(100*g/p <= 30, "marginal", "unacceptable"))]]
- [ ] TV = [[round(sqrt(g^2 + p^2), 5)]] mm; %GRR = [[round(100*p/sqrt(g^2 + p^2), 1)]]%: unacceptable
Why: TV = √(GRR² + PV²).

### PV = [[p]] mm and GRR = [[g]] mm. What is ndc, and is it adequate?
Given: p = one of 0.03, 0.05, 0.08, 0.1; g = one of 0.006, 0.01, 0.015, 0.025
- [x] [[floor(1.41*p/g)]]; [[if(floor(1.41*p/g) >= 5, "adequate", "not adequate")]]
- [ ] [[floor(p/g)]]; [[if(floor(p/g) >= 5, "adequate", "not adequate")]]
- [ ] [[floor(1.41*g/p)]]; not adequate
- [ ] [[floor(1.41*p/g)]]; [[if(floor(1.41*p/g) >= 5, "not adequate", "adequate")]]
Why: ndc = 1.41 PV/GRR, rounded down; need ≥ 5.

### For inspection use, %GRR is measured against tolerance: 100 × GRR/(tolerance/6). With GRR = [[g]] mm and tolerance [[t]] mm, what is it?
Given: g = one of 0.002, 0.004, 0.006, 0.01; t = one of 0.1, 0.2, 0.3, 0.5
- [x] [[round(100*g/(t/6), 2)]]%
- [ ] [[round(100*g/t, 2)]]%
- [ ] [[round(100*g/(t/5.15), 2)]]%
- [ ] [[round(100*g/(t/3), 2)]]%
Why: Tolerance/6 plays the role of TV.

### A study uses [[p]] parts, [[o]] operators and [[t]] trials. How many measurements are taken?
Given: p = one of 5, 10, 15; o = one of 2, 3, 4; t = one of 2, 3
- [x] [[p*o*t]]
- [ ] [[p + o + t]]
- [ ] [[p*o]]
- [ ] [[p*t]]
Why: Every operator measures every part each trial.

### What is repeatability?
- [x] Variation when one operator measures the same part repeatedly with the same gauge
- [ ] Variation between operators
- [ ] Bias over time
- [ ] Bias across the range
Why: Equipment variation.

### What is reproducibility?
- [x] Variation between different operators' average measurements
- [ ] Variation within one operator
- [ ] The part variation
- [ ] The tolerance
Why: Appraiser variation.

### What is linearity in MSA?
- [x] How bias changes across the measuring range
- [ ] How bias changes over time
- [ ] Repeatability
- [ ] A straight-line part
Why: Compared at several reference values.

### What is stability in MSA?
- [x] How bias changes over time
- [ ] Repeatability
- [ ] The tolerance
- [ ] Part variation
Why: Checked by measuring a master regularly.

### Why should operators not see earlier results in a gauge R&R study?
- [x] To avoid bias from remembering previous readings
- [ ] To save paper
- [ ] It's not important
- [ ] To speed up the study
Why: Blind, random order.

### Why should study parts span the process range?
- [x] So part variation reflects the real process and %GRR is meaningful
- [ ] To use up stock
- [ ] Only identical parts are allowed
- [ ] To reduce operators
Why: Narrow samples inflate %GRR.

### What does large reproducibility suggest?
- [x] Operators use different methods; train them or add a fixture
- [ ] The gauge is broken
- [ ] The parts are bad
- [ ] Nothing
Why: Method differences.

### What does ISO 9001 require of measuring equipment?
- [x] It must be suitable, maintained and calibrated or verified against traceable standards
- [ ] It must be new
- [ ] It must be digital
- [ ] Nothing
Why: Clause 7.1.5.

### What extra effect can ANOVA detect in a gauge study?
- [x] Operator × part interaction
- [ ] Surface roughness
- [ ] Temperature
- [ ] Calibration intervals
Why: Some operators struggle with certain parts.

### Why does a poor measurement system harm SPC?
- [x] Control charts end up showing gauge noise instead of process variation
- [ ] It doesn't
- [ ] It makes Cpk exact
- [ ] It removes special causes
Why: Measured variation = process + gauge.
