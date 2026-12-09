---
title: Bioinstrumentation electronics
word: instrumentation amplifier
week: 13
topic: Bioinstrumentation electronics
tier: full
minutes: 7
---
## Core idea

Between the electrode and the ADC sits analogue electronics that must amplify microvolt signals, reject much larger interference, not load the source, and above all keep the patient safe. The key building blocks are the **op-amp** and the **instrumentation amplifier**.

## Op-amps

An ideal **operational amplifier** has infinite gain and input impedance and zero output impedance. With **negative feedback** it settles so the two inputs are at the same voltage and draw no current. Standard circuits:

| Circuit | Gain | Notes |
|---|---|---|
| **Inverting** | −R_f / R_in | input impedance = R_in |
| **Non-inverting** | 1 + R_f / R_g | very high input impedance |
| **Voltage follower (buffer)** | 1 | isolates a high-impedance source |
| **Difference amplifier** | R_f / R_in × (V₂ − V₁) | needs well-matched resistors |

Gain in dB = 20 log₁₀ |gain|. Real op-amps have limited **gain–bandwidth product** (GBW): bandwidth ≈ GBW / gain.

## Instrumentation amplifiers

Biopotentials are tiny differences between electrodes, while both electrodes carry large common-mode voltages (mains pickup, electrode offsets of up to ±300 mV). The **instrumentation amplifier** (in-amp: two buffered input stages plus a difference stage) gives:

- very high input impedance (> 1 GΩ), so electrode impedance (kΩ to MΩ) doesn't matter;
- high **CMRR** (100–120 dB);
- gain set by one resistor, e.g. G = 1 + 49.4 kΩ / R_G (AD620).

Typical ECG front end: in-amp with modest gain (≈ 10, to avoid saturating on electrode offset) → high-pass → second gain stage → low-pass/anti-alias → ADC. A **driven right leg** circuit feeds inverted common-mode voltage back to the body, further reducing interference.

## Electrode interface

Skin–electrode contact behaves like a resistor and capacitor with a **half-cell potential** (offset). Ag/AgCl wet-gel electrodes are stable and low-noise; dry electrodes (wearables) have higher, changing impedance and more motion artefact. Skin preparation lowers impedance.

## Patient safety

Current through the body is dangerous: about **1 mA** at 50 Hz is perceptible, ~**10–20 mA** prevents letting go, **~100 mA** across the chest can cause ventricular fibrillation. Through a catheter directly to the heart (**microshock**), as little as **~10–100 µA** can be fatal.

Standards (IEC 60601) limit **leakage currents**: e.g. ≤ 10 µA patient leakage for cardiac-connected (**CF**) equipment in normal conditions. Protection: **isolation** (isolated power supplies, optocouplers or digital isolators between patient side and mains side), current-limiting resistors, defibrillation protection, battery power.

## Example

An ECG needs an overall gain of 1000. Stage 1 in-amp G = 10: R_G = 49.4 kΩ / 9 ≈ 5.49 kΩ. Stage 2 non-inverting G = 100: R_f/R_g = 99, e.g. R_f = 99 kΩ, R_g = 1 kΩ. Total 10 × 100 = 1000 (60 dB).

## Recap

- Op-amp rules with feedback; inverting, non-inverting, follower, difference.
- In-amps: high input impedance, high CMRR, gain from one resistor.
- Electrode offsets limit first-stage gain; driven right leg.
- Safety: macroshock vs microshock; leakage limits; isolation.

## Check yourself

### What is the gain of a non-inverting amplifier with R_f = 9 kΩ and R_g = 1 kΩ?
- [ ] 9
- [x] 10
- [ ] −9
Why: 1 + 9/1.

### Why is the first ECG gain stage kept modest?
- [x] Electrode offsets of hundreds of mV could saturate a high-gain stage
- [ ] To save power only
- [ ] ECG signals are large
Why: Remove DC with a high-pass before more gain.

## Final test

### An inverting amplifier has R_in = [[a]] kΩ and R_f = [[b]] kΩ. What is its gain?
Given: a = one of 1, 2, 4.7, 10; b = one of 10, 22, 47, 100, 220
- [x] [[round(-b/a, 3)]]
- [ ] [[round(1 + b/a, 3)]]
- [ ] [[round(b/a, 3)]]
- [ ] [[round(-a/b, 4)]]
Why: $-R_f/R_{in} = -[[b]]/[[a]] \approx [[round(-b/a, 3)]]$.

### An AD620 in-amp (G = 1 + 49.4 kΩ/R_G) needs gain [[G]]. What R_G?
Given: G = one of 5, 10, 20, 50, 100, 200, 500, 1000
- [x] [[round(49.4/(G - 1), 4)]] kΩ
- [ ] [[round(49.4/G, 4)]] kΩ
- [ ] [[round(49.4*(G - 1), 1)]] kΩ
- [ ] [[round(G/49.4, 3)]] kΩ
Why: $R_G = 49.4/([[G]] - 1) \approx [[round(49.4/(G - 1), 4)]]$ kΩ.

### Two stages with gains [[a]] and [[b]]. What is the total gain, in dB?
Given: a = one of 5, 10, 20, 50; b = one of 10, 20, 50, 100
- [x] [[a*b]] ([[round(20*log10(a*b), 1)]] dB)
- [ ] [[a + b]] ([[round(20*log10(a + b), 1)]] dB)
- [ ] [[a*b]] ([[round(10*log10(a*b), 1)]] dB)
- [ ] [[a*b]] ([[a*b/10]] dB)
Why: Gains multiply: [[a*b]]; dB add: $20\log_{10} [[a*b]] \approx [[round(20*log10(a*b), 1)]]$ dB.

### An op-amp has GBW = [[g]] MHz and is used at gain [[G]]. About what bandwidth remains?
Given: g = one of 0.5, 1, 3, 10; G = one of 10, 100, 1000
- [x] [[round(g*1000/G, 2)]] kHz
- [ ] [[g*G]] MHz
- [ ] [[g]] MHz
- [ ] [[round(g/G, 5)]] kHz
Why: $[[g]] \text{ MHz} / [[G]] = [[round(g*1000/G, 2)]]$ kHz.

### An amplifier with CMRR [[c]] dB and differential gain [[G]] sees [[v]] mV common-mode. How much appears at the output from it?
Given: c = one of 80, 100, 120; G = one of 100, 1000; v = one of 10, 100, 500
- [x] [[round(G*v/10^(c/20)*1000, 3)]] µV
- [ ] [[round(G*v, 0)]] mV
- [ ] [[round(v/10^(c/20)*1000, 4)]] µV
- [ ] [[round(G*v/10^(c/10)*1000, 6)]] µV
Why: Common-mode gain = G / 10^(CMRR/20) = [[G]] / [[10^(c/20)]]; × [[v]] mV ≈ [[round(G*v/10^(c/20)*1000, 3)]] µV.

### What are the ideal op-amp rules with negative feedback?
- [x] The inputs sit at the same voltage and draw no current
- [ ] The output is always zero
- [ ] The inputs are shorted to ground
- [ ] Gain is always 1
Why: The basis for analysing op-amp circuits.

### What is a voltage follower used for?
- [x] Buffering a high-impedance source without loading it
- [ ] Inverting a signal
- [ ] Filtering
- [ ] Adding gain of 100
Why: Gain 1, huge input impedance.

### Why do biopotential amplifiers need very high input impedance?
- [x] So electrode impedance doesn't form a divider that loses or distorts the signal
- [ ] To increase noise
- [ ] To reduce gain
- [ ] To save power
Why: Electrodes can be kΩ to MΩ.

### What is a driven right leg circuit?
- [x] Feedback that drives the body with inverted common-mode voltage to cancel interference
- [ ] A leg electrode for EMG
- [ ] A safety fuse
- [ ] A type of ADC
Why: It improves effective CMRR.

### What is microshock?
- [x] Small current delivered directly to the heart, e.g. through a catheter, that can cause fibrillation
- [ ] A shock felt on the skin
- [ ] A static spark
- [ ] A low battery
Why: As little as ~10–100 µA can be fatal.

### Around what current across the chest can cause ventricular fibrillation?
- [ ] 1 µA
- [ ] 1 mA
- [x] About 100 mA
- [ ] 10 A only
Why: Macroshock thresholds.

### What does isolation do in medical equipment?
- [x] Breaks the conductive path between the patient side and mains
- [ ] Increases gain
- [ ] Filters 50 Hz
- [ ] Charges batteries
Why: Limits leakage current through the patient.

### Which standard governs medical electrical equipment safety?
- [x] IEC 60601
- [ ] ISO 9001
- [ ] IEEE 754
- [ ] ISO 286
Why: Including leakage current limits.

### Why are Ag/AgCl electrodes preferred for clinical ECG?
- [x] Stable, low half-cell potential and low noise
- [ ] They are reusable forever
- [ ] They need no gel
- [ ] They are the cheapest metal
Why: Non-polarisable electrode.

### What does CF classification mean?
- [x] Equipment suitable for direct cardiac connection, with the strictest leakage limits
- [ ] Equipment for children only
- [ ] Consumer fitness equipment
- [ ] Equipment with no patient contact
Why: Cardiac floating.
