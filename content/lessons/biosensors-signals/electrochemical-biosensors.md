---
title: Electrochemical biosensors
word: amperometric sensor
week: 10
topic: Electrochemical biosensors
tier: full
minutes: 7
---
## Core idea

Electrochemical biosensors turn a chemical reaction into an electrical signal. They are cheap, small and sensitive, which is why the **glucose meter**, the most successful biosensor ever (billions of strips a year), is electrochemical. Continuous glucose monitors, blood-gas analysers and lactate sensors work the same way.

## Electrodes

A three-electrode cell:

- **Working electrode** (WE): where the reaction of interest happens (gold, platinum, carbon).
- **Reference electrode** (RE): a stable potential to measure against (Ag/AgCl).
- **Counter electrode** (CE): completes the circuit and carries the current.

A **potentiostat** holds the WE at a set potential relative to the RE and measures the current.

## Measurement modes

- **Amperometric**: hold a fixed potential, measure **current**, proportional to the rate of reaction and so to concentration. Glucose meters, oxygen (Clark) electrodes.
- **Potentiometric**: measure **voltage** at (nearly) zero current; follows the Nernst equation, ~59 mV per decade at 25 °C for a singly charged ion. pH electrodes and ion-selective electrodes (K⁺, Na⁺).
- **Voltammetric**: sweep the potential, record current peaks (cyclic voltammetry), identifying species.
- **Impedimetric**: measure impedance changes when, e.g., antibodies bind a target.

Current through an electrode follows **Faraday's law**: charge Q = n F N, with F = 96,485 C/mol and n electrons per molecule.

## Enzyme glucose sensors

**Glucose oxidase** (GOx) oxidises glucose; the enzyme is then reoxidised, producing H₂O₂ (first generation, measured at the WE at ~+0.6 V) or passing electrons to a **mediator** (second generation, e.g. ferrocene, ferricyanide), which works at lower potential and is less affected by oxygen and interferents. Third-generation sensors transfer electrons directly.

Current ≈ sensitivity × glucose concentration, over a linear range (~1–30 mM for strips). A **diffusion-limiting membrane** extends the linear range and reduces interference (ascorbate, paracetamol, uric acid).

## Continuous glucose monitors (CGM)

A thin enzyme electrode under the skin measures glucose in **interstitial fluid** every 1–5 minutes for 10–14 days. Interstitial glucose lags blood by ~5–15 minutes. Accuracy is reported as **MARD** (mean absolute relative difference vs reference); modern CGMs reach ~8–10 %. Factory calibration replaces finger-stick calibration in newer devices; the foreign body response slowly degrades the signal.

## Example

A strip has sensitivity 0.5 µA/mM and offset 0.2 µA. It reads 3.7 µA: glucose = (3.7 − 0.2)/0.5 = 7.0 mM (126 mg/dL; 1 mM ≈ 18 mg/dL).

## Recap

- WE, RE, CE; a potentiostat controls the WE potential.
- Amperometric (current), potentiometric (voltage, Nernst), voltammetric, impedimetric.
- Glucose oxidase with H₂O₂ or a mediator; membranes reduce interference.
- CGM: interstitial fluid, lag, MARD.

## Check yourself

### What does an amperometric sensor measure?
- [x] Current at a fixed potential
- [ ] Voltage at zero current
- [ ] Temperature
Why: Current ∝ reaction rate ∝ concentration.

### What does the reference electrode provide?
- [x] A stable potential to measure against
- [ ] The reaction of interest
- [ ] The current path only
Why: Ag/AgCl is common.

## Final test

### A glucose sensor has sensitivity [[m]] µA/mM and offset [[c]] µA. It reads [[i]] µA. What is the glucose concentration?
Given: m = one of 0.2, 0.25, 0.5, 1; c = one of 0.1, 0.2, 0.3, 0.5; g = 2..25; i = round(m*g + c, 3)
- [x] [[g]] mM
- [ ] [[round(i/m, 2)]] mM
- [ ] [[round(i*m, 3)]] mM
- [ ] [[round((i + c)/m, 2)]] mM
Why: $([[i]] - [[c]])/[[m]] = [[g]]$ mM.

### Convert [[g]] mM glucose to mg/dL (1 mM ≈ 18 mg/dL).
Given: g = one of 3, 3.9, 4.5, 5.5, 7, 10, 15, 20
- [x] [[round(g*18, 1)]] mg/dL
- [ ] [[round(g/18, 3)]] mg/dL
- [ ] [[g*10]] mg/dL
- [ ] [[round(g*1.8, 2)]] mg/dL
Why: $[[g]] \times 18 = [[round(g*18, 1)]]$ mg/dL.

### A K⁺ ion-selective electrode reads [[v]] mV at [[c1]] mM. What does it read at [[c2]] mM (59 mV per decade)?
Given: v = 50..150 step 10; c1 = one of 1, 2, 4, 5; k = one of 10, 0.1, 100, 0.01; c2 = c1*k
- [x] [[round(v + 59*log10(k), 1)]] mV
- [ ] [[round(v - 59*log10(k), 1)]] mV
- [ ] [[round(v*k, 1)]] mV
- [ ] [[round(v + 59*k, 1)]] mV
Why: [[round(log10(k), 0)]] decade(s) × 59 mV: $[[v]] + 59 \times [[round(log10(k), 0)]] = [[round(v + 59*log10(k), 1)]]$ mV.

### An electrode passes [[I]] µA for [[t]] s with n = 2 electrons per glucose. How many nmol of glucose reacted? (F = 96,485 C/mol)
Given: I = one of 1, 2, 5, 10, 20; t = one of 5, 10, 30, 60
- [x] [[round(I*t/(2*96485)*1000, 4)]] nmol
- [ ] [[round(I*t/96485*1000, 4)]] nmol
- [ ] [[round(I*t*2/96485*1000, 4)]] nmol
- [ ] [[I*t]] nmol
Why: Q = [[I*t]] µC; $N = Q/(nF) = [[I*t]] \times 10^{-6}/(2 \times 96485)$ mol ≈ [[round(I*t/(2*96485)*1000, 4)]] nmol.

### A CGM reads [[a]], [[b]], [[c]] mM against reference values [[ra]], [[rb]], [[rc]] mM. What is its MARD?
Given: ra = one of 4, 5, 8, 10; rb = one of 5, 6, 10, 12; rc = one of 4, 8, 15, 20; ea = -1..1; eb = -1..1; ec = -2..2; a = ra + ea; b = rb + eb; c = rc + ec
Require: ea != 0 or eb != 0 or ec != 0
- [x] [[round(100*(abs(ea)/ra + abs(eb)/rb + abs(ec)/rc)/3, 1)]] %
- [ ] [[round((abs(ea) + abs(eb) + abs(ec))/3, 2)]] %
- [ ] [[round(100*(abs(ea)/ra + abs(eb)/rb + abs(ec)/rc), 1)]] %
Why: Average of |error| ÷ reference: ([[abs(ea)]]/[[ra]] + [[abs(eb)]]/[[rb]] + [[abs(ec)]]/[[rc]]) / 3.

### What are the three electrodes in an electrochemical cell?
- [x] Working, reference and counter
- [ ] Anode, cathode and ground
- [ ] Input, output and shield
- [ ] Positive, negative and neutral
Why: Each has a distinct job.

### What does a potentiostat do?
- [x] Holds the working electrode at a set potential versus the reference and measures current
- [ ] Measures temperature
- [ ] Amplifies EEG
- [ ] Stores data
Why: The core instrument for amperometry.

### What does a potentiometric sensor measure?
- [x] Voltage at nearly zero current
- [ ] Current at fixed voltage
- [ ] Resistance
- [ ] Light
Why: pH electrodes are potentiometric.

### What does glucose oxidase do in a glucose sensor?
- [x] Oxidises glucose specifically, generating the electrons or H₂O₂ that are measured
- [ ] Reduces oxygen only
- [ ] Measures temperature
- [ ] Stores glucose
Why: It gives the sensor its specificity.

### Why use a mediator in second-generation glucose sensors?
- [x] It shuttles electrons at a lower potential, reducing interference and oxygen dependence
- [ ] It makes the strip cheaper only
- [ ] It replaces the enzyme
- [ ] It measures pH
Why: Ferrocene and ferricyanide are common.

### What does a CGM measure?
- [x] Glucose in interstitial fluid under the skin
- [ ] Glucose in capillary blood directly
- [ ] Glucose in urine
- [ ] Insulin
Why: Hence the 5–15 minute lag.

### What is MARD?
- [x] Mean absolute relative difference from reference values
- [ ] A type of electrode
- [ ] A filter
- [ ] The sensor's battery life
Why: Lower is more accurate.

### Why add a diffusion-limiting membrane to a glucose sensor?
- [x] To extend the linear range and block interferents
- [ ] To make it faster
- [ ] To add colour
- [ ] To hold the battery
Why: The enzyme is no longer saturated.

### Which substances can interfere with glucose sensors?
- [x] Ascorbate (vitamin C), paracetamol and uric acid
- [ ] Water
- [ ] Sodium only
- [ ] Oxygen never
Why: They oxidise at similar potentials.

### What is the Clark electrode used for?
- [x] Measuring oxygen amperometrically
- [ ] Measuring pH
- [ ] Measuring temperature
- [ ] Measuring ECG
Why: The ancestor of enzyme electrodes.
