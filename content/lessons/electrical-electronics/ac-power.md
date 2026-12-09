---
title: AC power
word: power factor
week: 8
topic: AC power
tier: full
minutes: 7
---
## Core idea

In AC circuits with inductive loads (motors, transformers), current and voltage are out of step. Some of the current does no useful work, yet the supply must still carry it. Factories pay for this through penalties and oversized cables, so engineers measure and correct the **power factor**.

## Three kinds of power

For RMS voltage V, RMS current I and phase angle θ between them:

| Quantity | Formula | Unit | Meaning |
|---|---|---|---|
| Real (active) power P | VI cos θ | W | Does useful work, becomes heat or motion |
| Reactive power Q | VI sin θ | var | Flows back and forth to fields in L and C |
| Apparent power S | VI | VA | What the supply and cables must carry |

They form the **power triangle**: $S^2 = P^2 + Q^2$.

## Power factor

$$\text{PF} = \cos\theta = \frac{P}{S}$$

- Resistive load: PF = 1.
- Inductive load (motors): PF lagging, typically 0.7–0.85.
- Capacitive: leading.

Low PF means more current for the same real power: bigger cables, more losses (I²R), larger transformers, and utility charges for reactive energy. Many utilities require PF ≥ 0.9–0.95.

## Power factor correction

Add **capacitors** in parallel with inductive loads. They supply reactive power locally, cancelling the inductive Q:
$$Q_C = P(\tan\theta_1 - \tan\theta_2), \qquad C = \frac{Q_C}{2\pi f V^2}$$
θ₁ is the original angle, θ₂ the target. Real power is unchanged; the line current falls. Large plants use automatic capacitor banks that switch steps in and out as load changes.

## Example

A workshop draws 50 kW at PF 0.75 lagging. S = 66.7 kVA, Q = 44.1 kvar. Correcting to 0.95: tan θ₂ = 0.329, Q₂ = 16.4 kvar, so the capacitor bank must supply 27.7 kvar. S drops to 52.6 kVA, a 21 % reduction in current.

## Recap

- P = VI cos θ (W); Q = VI sin θ (var); S = VI (VA); S² = P² + Q².
- PF = cos θ = P/S; motors lag.
- Low PF: more current, losses, penalties.
- Correct with parallel capacitors: Q_C = P(tan θ₁ − tan θ₂).

## Check yourself

### Which power does useful work?
- [x] Real power, in watts
- [ ] Reactive power, in var
- [ ] Apparent power, in VA
Why: Reactive power just circulates.

### How is lagging power factor usually corrected?
- [ ] Adding inductors in series
- [x] Adding capacitors in parallel
- [ ] Raising the voltage
Why: They supply reactive power locally.

## Final test

### A load draws [[I]] A at [[V]] V with PF [[pf]]. What are P and S?
Given: I = 1..50; V = one of 120, 230, 400; pf = one of 0.6, 0.7, 0.75, 0.8, 0.85, 0.9
- [x] [[round(V*I*pf/1000, 3)]] kW, [[round(V*I/1000, 3)]] kVA
- [ ] [[round(V*I/1000, 3)]] kW, [[round(V*I*pf/1000, 3)]] kVA
- [ ] [[round(V*I*pf/1000, 3)]] kW, [[round(V*I*pf/1000, 3)]] kVA (equal)
- [ ] [[round(V*I*sqrt(1 - pf^2)/1000, 3)]] kW, [[round(V*I/1000, 3)]] kVA
Why: P = VI cos θ; S = VI.

### P = [[P]] kW and Q = [[Q]] kvar. What are S and the power factor?
Given: P = 10..100 step 10; Q = 5..80 step 5
- [x] [[round(sqrt(P^2 + Q^2), 2)]] kVA, [[round(P/sqrt(P^2 + Q^2), 3)]]
- [ ] [[P + Q]] kVA, [[round(P/(P + Q), 3)]]
- [ ] [[round(sqrt(P^2 + Q^2), 2)]] kVA, [[round(sqrt(P^2 + Q^2)/P, 3)]]
- [ ] [[round(sqrt(P^2 + Q^2), 2)]] kVA, 1
Why: $S = \sqrt{P^2 + Q^2}$; PF = P/S.

### A [[P]] kW load at PF [[a]] is corrected to [[b]]. What capacitor kvar is needed?
Given: P = 10..200 step 10; a = one of 0.6, 0.7, 0.75, 0.8; b = one of 0.9, 0.95, 0.98
- [x] [[round(P*((sqrt(1 - a^2)/a) - (sqrt(1 - b^2)/b)), 2)]] kvar
- [ ] [[round(P*(sqrt(1 - a^2)/a), 2)]] kvar
- [ ] [[round(P*(b - a), 2)]] kvar
- [ ] [[round(P*((sqrt(1 - a^2)/a) + (sqrt(1 - b^2)/b)), 2)]] kvar
Why: $Q_C = P(\tan\theta_1 - \tan\theta_2)$.

### A load uses [[P]] kW at [[V]] V. How much current does it draw at PF [[a]] compared with PF 1?
Given: P = 5..50 step 5; V = one of 230, 400; a = one of 0.6, 0.7, 0.8
- [x] [[round(P*1000/(V*a), 2)]] A vs [[round(P*1000/V, 2)]] A
- [ ] [[round(P*1000*a/V, 2)]] A vs [[round(P*1000/V, 2)]] A
- [ ] [[round(P*1000/V, 2)]] A vs [[round(P*1000/(V*a), 2)]] A
- [ ] [[round(P*1000/V, 2)]] A in both cases
Why: $I = P/(V \cos\theta)$.

### A capacitor must supply [[Q]] kvar at [[V]] V, [[f]] Hz (single phase). What capacitance?
Given: Q = one of 1, 2, 5, 10; V = one of 230, 400; f = one of 50, 60
- [x] [[round(Q*1000/(2*pi*f*V^2)*1000000, 1)]] µF
- [ ] [[round(Q*1000/(2*pi*f*V)*1000000, 0)]] µF
- [ ] [[round(Q*1000*2*pi*f/V^2, 3)]] µF
- [ ] [[round(Q*1000/(f*V^2)*1000000, 1)]] µF
Why: $C = Q/(2\pi f V^2)$.

### What is reactive power?
- [x] Power that flows back and forth to inductors and capacitors, doing no net work
- [ ] Power lost as heat
- [ ] Power used by resistors
- [ ] Total power
Why: Measured in var.

### What is apparent power?
- [x] The product of RMS voltage and current, VI, in VA
- [ ] Real power only
- [ ] Reactive power only
- [ ] Power factor
Why: What cables and transformers must handle.

### What is the power factor of a pure resistor?
- [x] 1
- [ ] 0
- [ ] 0.5
- [ ] −1
Why: V and I are in phase.

### Why do utilities penalise low power factor?
- [x] It requires more current and capacity for the same real power
- [ ] It wastes reactive power as heat directly
- [ ] It changes frequency
- [ ] It raises voltage
Why: Bigger losses and equipment.

### Does power factor correction change real power?
- [ ] Yes, it increases it
- [x] No, it reduces current and apparent power
- [ ] It halves real power
- [ ] It makes it zero
Why: Only Q changes.

### What is the power triangle relation?
- [x] S² = P² + Q²
- [ ] S = P + Q
- [ ] P = S + Q
- [ ] Q = P × S
Why: Right-angled triangle.

### What is a typical PF for an induction motor at full load?
- [x] About 0.8–0.85 lagging
- [ ] 1.0
- [ ] 0.1
- [ ] Leading 0.5
Why: Lower when lightly loaded.

### What does an automatic capacitor bank do?
- [x] Switches capacitor steps in and out to keep PF near a target as load varies
- [ ] Stores energy for outages
- [ ] Raises the voltage
- [ ] Measures temperature
Why: Avoids over-correction.

### What is the unit of reactive power?
- [x] var (volt-ampere reactive)
- [ ] W
- [ ] VA
- [ ] J
Why: Distinguishes it from real power.

### What does a lagging power factor indicate?
- [x] An inductive load: current lags voltage
- [ ] A capacitive load
- [ ] A purely resistive load
- [ ] A fault
Why: Motors and transformers.
