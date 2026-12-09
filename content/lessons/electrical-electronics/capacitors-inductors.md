---
title: Capacitors and inductors
word: capacitance
week: 5
topic: Capacitors and inductors
tier: full
minutes: 7
---
## Core idea

Resistors turn energy into heat. **Capacitors** and **inductors** store it: a capacitor in an electric field, an inductor in a magnetic field. They smooth power supplies, filter noise, time events, start motors and correct power factor.

## Capacitors

Two conductors separated by an insulator (dielectric). Charge stored is proportional to voltage:
$$Q = CV, \qquad i = C\frac{dv}{dt}, \qquad E = \tfrac12 CV^2$$
Capacitance C in farads (F); practical values are µF, nF, pF. For parallel plates: C = ε₀ε_r A/d.

Key behaviour: a capacitor's **voltage cannot change instantly** (that would need infinite current). In steady DC it carries no current: it acts as an **open circuit**.

Types: ceramic (small, stable), electrolytic (large values, **polarised**: wrong way round they can fail violently), film (motor-run and power-factor capacitors). Every capacitor has a voltage rating.

## Inductors

A coil of wire, often on an iron or ferrite core:
$$v = L\frac{di}{dt}, \qquad E = \tfrac12 LI^2$$
Inductance L in henries (H). An inductor's **current cannot change instantly**: interrupting it produces a large voltage spike (sparks at relay contacts; motor and solenoid coils need a **flyback diode**). In steady DC an ideal inductor is a **short circuit**.

Motors, transformers, relays and solenoids are all inductive loads.

## Combinations

| | Series | Parallel |
|---|---|---|
| Capacitors | 1/C = 1/C₁ + 1/C₂ | C = C₁ + C₂ |
| Inductors | L = L₁ + L₂ | 1/L = 1/L₁ + 1/L₂ |

Capacitors combine "the opposite way" to resistors; inductors combine like resistors.

## Example

A 4700 µF smoothing capacitor charged to 35 V stores ½ × 0.0047 × 35² ≈ 2.9 J, enough to give a nasty spark: discharge supply capacitors through a resistor before working on equipment.

## Recap

- Capacitor: Q = CV, i = C dv/dt, E = ½CV²; open circuit at DC; voltage can't jump.
- Inductor: v = L di/dt, E = ½LI²; short circuit at DC; current can't jump; flyback diodes.
- Capacitors: parallel add; inductors: series add.
- Electrolytics are polarised; discharge before work.

## Check yourself

### How does a capacitor behave in steady DC?
- [x] As an open circuit
- [ ] As a short circuit
- [ ] As a resistor of 1 Ω
Why: Once charged, no current flows.

### Why does a relay coil need a flyback diode?
- [x] Switching off its current causes a large voltage spike
- [ ] To make it switch faster on
- [ ] To convert AC to DC
Why: v = L di/dt.

## Final test

### A [[C]] µF capacitor is charged to [[V]] V. How much energy does it store?
Given: C = one of 10, 100, 470, 1000, 2200, 4700; V = one of 5, 12, 25, 35, 50
- [x] [[round(0.5*C/1000000*V^2, 4)]] J
- [ ] [[round(C/1000000*V^2, 4)]] J
- [ ] [[round(0.5*C/1000000*V, 5)]] J
- [ ] [[round(0.5*C*V^2, 0)]] J
Why: $\frac12 CV^2 = \frac12 \times [[C]] \times 10^{-6} \times [[V]]^2$.

### Capacitors of [[a]] µF and [[b]] µF are connected in [[pick(t, "series", "parallel")]]. What is the total?
Given: a = one of 1, 2.2, 4.7, 10, 22; b = one of 3.3, 6.8, 15, 33, 47; t = 0..1
- [x] [[round(pick(t, a*b/(a + b), a + b), 3)]] µF
- [ ] [[round(pick(t, a + b, a*b/(a + b)), 3)]] µF
- [ ] [[round((a + b)/2, 3)]] µF
- [ ] [[round(a*b, 2)]] µF
Why: Capacitors in parallel add; in series combine as reciprocals.

### A [[C]] µF capacitor is charged to [[V]] V. What charge does it hold?
Given: C = one of 1, 10, 47, 100, 470; V = one of 5, 9, 12, 24
- [x] [[C*V]] µC
- [ ] [[round(C/V, 3)]] µC
- [ ] [[round(V/C, 4)]] µC
- [ ] [[round(0.5*C*V^2, 1)]] µC
Why: $Q = CV$.

### The current in a [[L]] mH inductor changes by [[d]] A in [[t]] ms. What voltage appears across it?
Given: L = one of 1, 10, 50, 100, 500; d = one of 0.1, 0.5, 1, 2; t = one of 0.1, 1, 10
- [x] [[round(L/1000*d/(t/1000), 3)]] V
- [ ] [[round(L*d*t, 3)]] V
- [ ] [[round(L/1000*d, 4)]] V
- [ ] [[round(L/1000*d*(t/1000), 7)]] V
Why: $v = L\,\Delta i/\Delta t = [[L/1000]] \times [[d]]/[[t/1000]]$.

### A [[L]] mH inductor carries [[I]] A. How much energy does it store?
Given: L = one of 1, 10, 50, 100, 500; I = one of 0.5, 1, 2, 5, 10
- [x] [[round(0.5*L/1000*I^2, 5)]] J
- [ ] [[round(L/1000*I^2, 5)]] J
- [ ] [[round(0.5*L/1000*I, 5)]] J
- [ ] [[round(0.5*L*I^2, 1)]] J
Why: $\frac12 LI^2$.

### What is capacitance?
- [x] The charge stored per volt, C = Q/V
- [ ] Resistance to AC
- [ ] Energy per second
- [ ] Magnetic flux per amp
Why: Measured in farads.

### What is inductance?
- [x] The property that opposes changes in current, v = L di/dt
- [ ] Charge per volt
- [ ] Resistance per length
- [ ] A type of capacitance
Why: Measured in henries.

### What cannot change instantly in a capacitor?
- [x] Its voltage
- [ ] Its current
- [ ] Its resistance
- [ ] Its colour
Why: That would need infinite current.

### What cannot change instantly in an inductor?
- [x] Its current
- [ ] Its voltage
- [ ] Its capacitance
- [ ] Nothing
Why: That would need infinite voltage.

### How does an ideal inductor behave in steady DC?
- [x] As a short circuit
- [ ] As an open circuit
- [ ] As a capacitor
- [ ] As a battery
Why: di/dt = 0 → v = 0.

### What is special about electrolytic capacitors?
- [x] They are polarised and must be connected the right way round
- [ ] They have tiny values only
- [ ] They are inductors
- [ ] They never fail
Why: Reverse voltage can make them fail.

### How do inductors combine in series?
- [x] They add, like resistors
- [ ] Reciprocals add
- [ ] They cancel
- [ ] They multiply
Why: L = L₁ + L₂.

### Why should supply capacitors be discharged before work?
- [x] They can hold dangerous energy after power is off
- [ ] They become inductors
- [ ] It improves their capacitance
- [ ] They leak acid otherwise
Why: E = ½CV².

### Which of these is an inductive load?
- [x] A motor
- [ ] An incandescent lamp only
- [ ] A capacitor
- [ ] A resistor heater
Why: Motors have windings.

### What sets parallel-plate capacitance?
- [x] Plate area, gap and dielectric: C = ε₀ε_r A/d
- [ ] Only the voltage
- [ ] The current
- [ ] The wire length
Why: Bigger plates and thinner gaps store more.
