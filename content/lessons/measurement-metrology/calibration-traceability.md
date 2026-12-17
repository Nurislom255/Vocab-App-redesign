---
title: Calibration and traceability
word: calibration
week: 12
topic: Calibration and traceability
tier: full
minutes: 8
---
## Core idea

Instruments drift: screws wear, scales shift, electronics age. **Calibration** compares an instrument with a reference standard of known value and smaller uncertainty, records the difference (and its uncertainty), and decides whether the instrument is still fit for use. Doing this through an unbroken chain to national standards gives **traceability**.

## Calibration vs adjustment

Calibration is the **comparison** and record. **Adjustment** changes the instrument to reduce its error, after which it should be calibrated again ("as found" and "as left" results). Verification checks the results against a specification (pass/fail).

## Procedure

1. Clean and let the instrument and standards reach the lab temperature (20 °C).
2. Check at several points across the range (e.g. a 0–25 mm micrometer at 2.5, 5.1, 7.7, 10.3, 12.9, 15, 17.6, 20.2, 22.8, 25 mm: odd values exercise different parts of the screw and thimble).
3. Record readings, compute errors (reading − reference value) and uncertainty.
4. Compare with the specification; adjust if needed and repeat.
5. Issue a **certificate** and label the instrument with the next due date.

## Test uncertainty ratio

The reference must be much better than the instrument under test: a **TUR** (instrument tolerance ÷ calibration uncertainty) of at least **4:1** is a common rule.

## The certificate

Must include: identification of the instrument and lab, date, environment, method, reference standards used (with their traceability), results with **uncertainty** and coverage factor, and authorised signature. A certificate from an **ISO/IEC 17025** accredited lab shows competence has been independently assessed.

## Calibration intervals

Set from manufacturer advice, usage, environment and **history**: if an instrument is often found out of tolerance, shorten the interval; if always well within, it can be lengthened. If an instrument is found out of tolerance, investigate the **impact** on parts measured since its last good calibration (possible recall).

## ISO/IEC 17025

The standard for testing and calibration labs: impartiality, staff competence, validated methods, uncertainty evaluation, traceability, equipment control, records and quality management. Accreditation bodies (e.g. UKAS, DAkkS, A2LA) assess labs against it.

## Example

A caliper (tolerance ±0.03 mm) is calibrated with gauge blocks of uncertainty 0.5 µm and a process uncertainty of 5 µm: TUR = 30/5 = 6:1, acceptable.

## Recap

- Calibration = comparison and record; adjustment = changing the instrument; as found/as left.
- Multiple points across the range; errors = reading − reference.
- TUR ≥ 4:1.
- Certificates: results, uncertainty, traceability, conditions, signature.
- Intervals from history; impact assessment when out of tolerance.
- ISO/IEC 17025 for lab competence.

## Check yourself

### Is calibration the same as adjustment?
- [x] No: calibration is the comparison and record; adjustment changes the instrument
- [ ] Yes, always
- [ ] Calibration only means repairing
Why: "As found" and "as left".

### What should happen when an instrument is found out of tolerance?
- [x] Assess the parts measured with it since its last good calibration
- [ ] Nothing
- [ ] Throw away all records
Why: Measurements may have been wrong.

## Final test

### An instrument has tolerance ±[[t]] µm, and its calibration uncertainty is [[u]] µm. What is the TUR, and does it meet 4:1?
Given: t = one of 5, 10, 20, 30, 50; u = one of 1, 2, 4, 5, 8
- [x] [[round(t/u, 2)]]:1; [[if(t/u >= 4, "yes", "no")]]
- [ ] [[round(u/t, 3)]]:1; [[if(u/t >= 4, "yes", "no")]]
- [ ] [[round(2*t/u, 2)]]:1; [[if(2*t/u >= 4, "yes", "no")]]
- [ ] [[round(t/u, 2)]]:1; [[if(t/u >= 4, "no", "yes")]]
Why: TUR = tolerance ÷ uncertainty.

### A micrometer reads [[r]] mm on a [[g]] mm gauge block. Its tolerance is ±[[t]] µm. What is the error and is it within tolerance?
Given: g = one of 5.1, 10.3, 15, 20.2, 25; r = one of 0.001, 0.002, -0.001, 0.003, -0.004; t = one of 2, 3, 4
- [x] [[round(r*1000, 0)]] µm; [[if(abs(r*1000) <= t, "within", "outside")]]
- [ ] [[round(-r*1000, 0)]] µm; [[if(abs(r*1000) <= t, "outside", "within")]]
- [ ] [[round(r*1000, 0)]] µm; [[if(abs(r*1000) <= t, "outside", "within")]]
Why: Reading [[round(g + r, 3)]] − reference [[g]].

### An instrument has been found out of tolerance in [[a]] of its last [[n]] calibrations at a [[m]]-month interval. Following a simple rule (shorten by half if more than 1 failure, else lengthen by 50%), what is the new interval?
Given: a = 0..3; n = one of 5, 6, 8; m = one of 6, 12, 24
- [x] [[if(a > 1, m/2, m*1.5)]] months
- [ ] [[if(a > 1, m*1.5, m/2)]] months
- [ ] [[m]] months
- [ ] [[if(a > 1, m - 1, m + 1)]] months
Why: More failures, shorter interval.

### A gauge block certificate gives U = [[u]] µm at k = 2. What standard uncertainty do you use in your budget?
Given: u = one of 0.05, 0.1, 0.2, 0.5, 1
- [x] [[u/2]] µm
- [ ] [[u]] µm
- [ ] [[u*2]] µm
- [ ] [[round(u/sqrt(3), 4)]] µm
Why: u = U/k.

### A lab calibrates [[n]] instruments a year; each takes [[h]] hours. How many full-time staff (1600 h/year of bench work) are needed?
Given: n = one of 800, 1200, 2000, 3500; h = one of 0.5, 1, 1.5, 2
- [x] [[round(n*h/1600, 2)]]
- [ ] [[round(n/1600, 2)]]
- [ ] [[round(n*h, 0)]]
- [ ] [[round(1600/(n*h), 3)]]
Why: Total hours ÷ hours per person.

### What is calibration?
- [x] Comparing an instrument with a reference standard and recording the difference
- [ ] Repairing an instrument
- [ ] Buying a new instrument
- [ ] Cleaning an instrument
Why: With uncertainty.

### What is ISO/IEC 17025?
- [x] The standard for the competence of testing and calibration labs
- [ ] A quality standard for factories
- [ ] A GD&T standard
- [ ] A fit standard
Why: Basis for lab accreditation.

### Why calibrate at several points across a range?
- [x] Errors vary across the range
- [ ] One point is always enough
- [ ] To take longer
- [ ] Only the zero matters
Why: E.g. screw pitch errors.

### Why choose odd values like 5.1 and 7.7 mm for micrometer checks?
- [x] They test different positions of the screw and thimble
- [ ] They're cheaper
- [ ] They're easier to read
- [ ] It's random
Why: Catches periodic errors.

### What does "as found" mean on a certificate?
- [x] The results before any adjustment
- [ ] After adjustment
- [ ] The lab's address
- [ ] Lost and found
Why: Shows the condition when received.

### What must a calibration certificate include?
- [x] Results with uncertainty, traceability, conditions and authorisation
- [ ] Only a pass stamp
- [ ] Only the price
- [ ] Only the date
Why: Without uncertainty it isn't complete.

### What does accreditation show?
- [x] An independent body has assessed the lab's competence
- [ ] The lab is the cheapest
- [ ] The lab is government-owned
- [ ] Nothing
Why: e.g. UKAS, A2LA.

### Why must instruments reach lab temperature before calibration?
- [x] Thermal expansion would otherwise cause errors
- [ ] To dry them
- [ ] To charge batteries
- [ ] It's a tradition
Why: 20 °C reference.

### What decides calibration intervals?
- [x] Manufacturer advice, usage, environment and past results
- [ ] Only the purchase price
- [ ] A fixed one year for everything
- [ ] The operator's preference
Why: History is the best guide.

### What should a calibration label show?
- [x] The instrument's ID and next due date
- [ ] The operator's name only
- [ ] The price
- [ ] Nothing
Why: Prevents use of overdue instruments.
