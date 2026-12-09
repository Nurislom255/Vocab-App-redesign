---
title: Electrical fundamentals
word: current
week: 1
topic: Electrical fundamentals
tier: full
minutes: 7
---
## Core idea

Every machine on a factory floor runs on electricity, so an industrial engineer must read its basic quantities and work with it safely. Four of them describe almost everything: **charge**, **current**, **voltage** and **power**.

## The quantities

- **Charge** Q, in coulombs (C). An electron carries 1.6 × 10⁻¹⁹ C.
- **Current** I = dQ/dt, in amperes (A): the rate at which charge flows. By convention, current flows from + to −.
- **Voltage** V, in volts (V): the energy per unit charge between two points (1 V = 1 J/C). It is the "push" that drives current.
- **Resistance** R, in ohms (Ω): opposition to current.
- **Power** P = VI, in watts (W): the rate at which energy is delivered or used.
- **Energy** E = Pt, in joules, or in **kilowatt-hours** (kWh) on electricity bills: 1 kWh = 3.6 MJ.

## DC and AC

**Direct current** (DC) flows one way: batteries, electronics, control circuits (24 V DC is the industrial standard). **Alternating current** (AC) reverses many times a second: mains supply, 230 V at 50 Hz in most of Europe and Asia, 120 V at 60 Hz in North America.

## Electrical safety

- Current through the body causes harm: about 1 mA can be felt, 10 mA causes muscle lock ("can't let go"), 50–100 mA across the chest can cause ventricular fibrillation.
- Body resistance varies widely (≈ 1 kΩ wet to 100 kΩ dry), so even 50 V can be dangerous.
- Protection: insulation, **earthing** (grounding) of metal cases, **fuses** and **circuit breakers** (protect cables from overcurrent), **RCDs**/GFCIs (trip at ~30 mA leakage, protect people).
- **Lockout/tagout** (LOTO): isolate, lock, tag and test dead before working on equipment.

## Example

A 2 kW heater on 230 V draws I = 2000/230 ≈ 8.7 A. Run for 5 hours a day for 30 days, it uses 2 × 5 × 30 = 300 kWh; at 0.15 per kWh that costs 45.

## Recap

- Q (C), I = dQ/dt (A), V = J/C (V), R (Ω).
- P = VI; E = Pt; 1 kWh = 3.6 MJ.
- DC vs AC; mains 230 V/50 Hz or 120 V/60 Hz.
- Safety: current harms; earthing, fuses, RCDs (30 mA), lockout/tagout.

## Check yourself

### What protects people from electric shock by detecting leakage current?
- [ ] A fuse
- [x] An RCD (residual current device)
- [ ] A transformer
Why: It trips at about 30 mA of imbalance.

### What is 1 volt?
- [x] 1 joule per coulomb
- [ ] 1 coulomb per second
- [ ] 1 watt per ampere squared
Why: Energy per unit charge.

## Final test

### A [[P]] W appliance runs on [[V]] V. What current does it draw?
Given: P = one of 60, 100, 500, 1000, 2000, 3000; V = one of 12, 24, 120, 230
- [x] [[round(P/V, 3)]] A
- [ ] [[round(P*V, 0)]] A
- [ ] [[round(V/P, 4)]] A
- [ ] [[round(P/V^2, 4)]] A
Why: $I = P/V = [[P]]/[[V]]$.

### A [[P]] kW machine runs [[h]] hours a day for [[d]] days. Energy costs [[c]] per kWh. What is the cost?
Given: P = one of 0.5, 1, 2, 5, 7.5, 11; h = 1..16; d = one of 20, 22, 30; c = one of 0.1, 0.15, 0.2, 0.25
- [x] [[round(P*h*d*c, 2)]]
- [ ] [[round(P*h*d, 1)]]
- [ ] [[round(P*h*c, 2)]]
- [ ] [[round(P*1000*h*d*c, 0)]]
Why: Energy = [[P]] × [[h]] × [[d]] = [[round(P*h*d, 1)]] kWh; × [[c]].

### A charge of [[Q]] C flows past a point in [[t]] s. What is the current?
Given: Q = 1..100; t = one of 2, 4, 5, 10, 20
- [x] [[round(Q/t, 3)]] A
- [ ] [[Q*t]] A
- [ ] [[round(t/Q, 4)]] A
- [ ] [[Q]] A
Why: $I = Q/t$.

### How many megajoules is [[E]] kWh?
Given: E = one of 0.5, 1, 2, 5, 10, 25, 100
- [x] [[round(E*3.6, 2)]] MJ
- [ ] [[round(E/3.6, 3)]] MJ
- [ ] [[round(E*3600, 0)]] MJ
- [ ] [[round(E*60, 1)]] MJ
Why: 1 kWh = 1000 W × 3600 s = 3.6 MJ.

### A person touches [[V]] V with a body resistance of [[R]] kΩ. What current flows?
Given: V = one of 50, 120, 230, 400; R = one of 1, 2, 5, 10, 50
- [x] [[round(V/R, 2)]] mA
- [ ] [[round(V*R, 0)]] mA
- [ ] [[round(V/R/1000, 5)]] mA
- [ ] [[round(R/V*1000, 2)]] mA
Why: $I = V/R = [[V]]/[[R*1000]]$ A = [[round(V/R, 2)]] mA.

### What is electric current?
- [x] The rate of flow of electric charge
- [ ] The energy per charge
- [ ] The opposition to flow
- [ ] Power per second
Why: I = dQ/dt.

### What is the unit of power?
- [x] Watt
- [ ] Joule
- [ ] Coulomb
- [ ] Ohm
Why: 1 W = 1 J/s.

### What does a fuse protect?
- [x] Cables and equipment from overcurrent
- [ ] People from small leakage currents
- [ ] Against lightning only
- [ ] Against low voltage
Why: People need an RCD.

### What is lockout/tagout?
- [x] Isolating, locking and tagging energy sources before work, then testing dead
- [ ] Turning a machine off at its switch
- [ ] A type of fuse
- [ ] A wiring colour code
Why: Prevents unexpected re-energising.

### Why are metal equipment cases earthed?
- [x] So a fault current flows to earth and trips protection instead of through a person
- [ ] To improve efficiency
- [ ] To reduce noise only
- [ ] It is decorative
Why: The case stays at a safe potential.

### What is standard industrial control voltage?
- [x] 24 V DC
- [ ] 230 V AC
- [ ] 5 kV
- [ ] 1.5 V
Why: Safe to touch and widely supported.

### Which current through the body can cause ventricular fibrillation?
- [x] About 50–100 mA
- [ ] About 1 µA
- [ ] About 1 mA
- [ ] Only above 10 A
Why: Small currents are dangerous.

### What is mains frequency in Europe?
- [x] 50 Hz
- [ ] 60 Hz
- [ ] 1 kHz
- [ ] 0 Hz
Why: North America uses 60 Hz.

### What is a kilowatt-hour?
- [x] A unit of energy: 1 kW for 1 hour
- [ ] A unit of power
- [ ] A unit of current
- [ ] A unit of charge
Why: 3.6 MJ.

### What drives current around a circuit?
- [x] Voltage (potential difference)
- [ ] Resistance
- [ ] Power
- [ ] Charge alone
Why: Without a potential difference, no current flows.
