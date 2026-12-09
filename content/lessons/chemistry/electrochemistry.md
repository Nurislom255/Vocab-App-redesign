---
title: Electrochemistry
word: redox reaction
week: 12
topic: Electrochemistry
tier: full
minutes: 7
---
## Core idea

In a **redox reaction** electrons move from one substance to another. If the two halves are separated and the electrons are made to flow through a wire, the reaction produces a current: a **galvanic cell**, the basis of batteries and of many medical sensors.

## Oxidation and reduction

- **Oxidation** is loss of electrons (the oxidation number goes up).
- **Reduction** is gain of electrons (it goes down).
- Memory aid: **OIL RIG**, oxidation is loss, reduction is gain.
- The **reducing agent** is oxidised; the **oxidising agent** is reduced.

Zn + Cu²⁺ → Zn²⁺ + Cu: zinc loses 2 e⁻ (oxidised), copper ions gain them (reduced).

## Galvanic cells

Two half-cells joined by a wire and a **salt bridge** (which lets ions move to keep each side neutral).

- **Anode**: oxidation happens here; it is the negative terminal in a galvanic cell.
- **Cathode**: reduction happens here; positive terminal.
- Electrons flow anode → cathode through the wire.

## Standard potentials

Each half-reaction has a **standard reduction potential** E° (V), measured against the hydrogen electrode (0 V). The higher E°, the stronger the tendency to be reduced.

$$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$$

A positive E°cell means the reaction runs on its own. Zn/Cu: 0.34 − (−0.76) = 1.10 V.

## The Nernst equation

Away from standard (1 M) concentrations:

$$E = E^\circ - \frac{0.0592}{n}\log Q \quad (25\ ^\circ\text{C})$$

with n the electrons transferred. The potential depends on concentration, which is exactly what **electrochemical sensors** use: a pH electrode gives about **59 mV per pH unit**; a glucose meter's enzyme electrode produces a current proportional to glucose.

## Batteries and electrolysis

Batteries are galvanic cells: alkaline (Zn/MnO₂), lithium-ion (Li⁺ shuttling between graphite and a metal oxide), pacemaker lithium–iodine cells. **Electrolysis** runs a cell backwards with an external voltage: charging a battery, electroplating, making chlorine.

## Example

A pH electrode reads 0 mV at pH 7. At pH 4.6 it reads (7 − 4.6) × 59 ≈ +142 mV. That slope is the Nernst equation with n = 1.

## Recap

- OIL RIG; reducing agent is oxidised.
- Anode: oxidation (−); cathode: reduction (+); electrons anode → cathode.
- E°cell = E°cathode − E°anode; positive → spontaneous.
- Nernst: E depends on concentration; 59 mV/decade at 25 °C.

## Check yourself

### In Zn + Cu²⁺ → Zn²⁺ + Cu, which is oxidised?
- [x] Zn
- [ ] Cu²⁺
- [ ] Neither
Why: Zinc loses electrons.

### Where does reduction happen?
- [ ] Anode
- [x] Cathode
- [ ] Salt bridge
Why: Red cat: reduction at the cathode.

## Final test

### A cell has cathode E° = [[c]] V and anode E° = [[a]] V. What is E°cell, and is it spontaneous?
Given: j = 0..6; k = 0..6; c = pick(j, 0.8, 0.34, 1.36, 0, -0.44, 0.54, 1.23); a = pick(k, -0.76, -0.44, 0, 0.34, -2.37, -3.04, 0.8)
Require: c != a
- [x] [[round(c - a, 2)]] V, [[if(c > a, "yes", "no")]]
- [ ] [[round(c + a, 2)]] V, [[if(c + a > 0, "yes", "no")]]
- [ ] [[round(a - c, 2)]] V, [[if(a > c, "yes", "no")]]
Why: $E^\circ_{cell} = [[c]] - ([[a]]) = [[round(c - a, 2)]]$ V; positive means spontaneous.

### By the Nernst slope of 59 mV per decade, how much does a pH electrode's voltage change from pH [[p1]] to pH [[p2]]?
Given: p1 = 2..12; d = 1..5; p2 = if(p1 + d <= 14, p1 + d, p1 - d)
- [x] [[59*abs(p2 - p1)]] mV
- [ ] [[59]] mV
- [ ] [[round(59/abs(p2 - p1), 1)]] mV
- [ ] [[592*abs(p2 - p1)]] mV
Why: [[abs(p2 - p1)]] pH units × 59 mV = [[59*abs(p2 - p1)]] mV.

### E° = [[E]] V, n = [[n]], Q = [[pick(q, "0.01", "0.1", "10", "100", "1000")]]. What is E at 25 °C?
Given: E = one of 0.34, 0.8, 1.1, 1.5; n = 1..2; q = 0..4; L = pick(q, -2, -1, 1, 2, 3)
- [x] [[round(E - 0.0592/n*L, 3)]] V
- [ ] [[round(E + 0.0592/n*L, 3)]] V
- [ ] [[E]] V
- [ ] [[round(E - 0.0592*n*L, 3)]] V
Why: $E = [[E]] - \frac{0.0592}{[[n]]}\times([[L]]) = [[round(E - 0.0592/n*L, 3)]]$ V.

### In [[pick(t, "Zn + Cu²⁺ → Zn²⁺ + Cu", "Mg + 2H⁺ → Mg²⁺ + H₂", "Fe + Cu²⁺ → Fe²⁺ + Cu", "Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂", "2Ag⁺ + Cu → 2Ag + Cu²⁺")]], which species is the oxidising agent?
Given: t = 0..4
- [x] [[pick(t, "Cu²⁺", "H⁺", "Cu²⁺", "Cl₂", "Ag⁺")]]
- [ ] [[pick(t, "Zn", "Mg", "Fe", "Br⁻", "Cu")]]
- [ ] [[pick(t, "Zn²⁺", "H₂", "Fe²⁺", "Br₂", "Cu²⁺")]]
Why: The oxidising agent is the one that gains electrons (is reduced).

### A battery delivers [[I]] A for [[h]] h. How much charge is that in mAh?
Given: I = one of 0.1, 0.2, 0.5, 1, 2; h = 1..10
- [x] [[I*h*1000]] mAh
- [ ] [[I*h]] mAh
- [ ] [[I*h*3600]] mAh
- [ ] [[round(I/h*1000, 1)]] mAh
Why: $[[I]] \times [[h]] = [[I*h]]$ Ah $= [[I*h*1000]]$ mAh.

### What is oxidation?
- [x] Loss of electrons
- [ ] Gain of electrons
- [ ] Gain of protons
- [ ] Loss of neutrons
Why: OIL RIG.

### What is the job of the salt bridge?
- [ ] Carry electrons
- [x] Let ions move to keep each half-cell electrically neutral
- [ ] Provide the reactants
- [ ] Measure voltage
Why: Without it, charge builds up and current stops.

### Which way do electrons flow in the external wire of a galvanic cell?
- [x] From anode to cathode
- [ ] From cathode to anode
- [ ] Both ways equally
- [ ] Through the salt bridge
Why: The anode releases them.

### What is the reference electrode for E° values?
- [ ] The zinc electrode
- [x] The standard hydrogen electrode, 0 V
- [ ] The copper electrode
- [ ] A lithium cell
Why: Every E° is relative to it.

### What does a positive E°cell mean?
- [x] The reaction is spontaneous
- [ ] It needs electricity to run
- [ ] It is at equilibrium
- [ ] It is endothermic
Why: It can deliver a current.

### What does the Nernst equation relate?
- [x] Cell potential to concentrations
- [ ] Rate to temperature
- [ ] Pressure to volume
- [ ] pH to pKa
Why: E = E° − (0.0592/n) log Q.

### What is electrolysis?
- [ ] A spontaneous cell
- [x] Using an external voltage to drive a non-spontaneous redox reaction
- [ ] A type of salt bridge
- [ ] Measuring pH
Why: Charging a battery is an example.

### How does a glucose meter strip work?
- [x] An enzyme oxidises glucose and the electrode measures the resulting current
- [ ] It weighs the blood
- [ ] It measures colour only
- [ ] It measures temperature
Why: Current is proportional to glucose.

### What is a reducing agent?
- [x] The species that gives electrons and is itself oxidised
- [ ] The species that is reduced
- [ ] The salt bridge
- [ ] The cathode
Why: It reduces the other species.

### What moves between electrodes inside a lithium-ion battery?
- [ ] Electrons through the electrolyte
- [x] Lithium ions
- [ ] Protons only
- [ ] Zinc atoms
Why: Electrons go through the external circuit.
