---
title: AC fundamentals
word: impedance
week: 7
topic: AC fundamentals
tier: full
minutes: 8
---
## Core idea

Mains electricity is **sinusoidal**. Treating sinusoids as rotating vectors, **phasors**, turns calculus into algebra: resistors, capacitors and inductors all become **impedances**, and Ohm's law works again with complex numbers.

## Sinusoids

$$v(t) = V_m \sin(\omega t + \phi), \qquad \omega = 2\pi f, \qquad T = 1/f$$
V_m is the peak (amplitude) and φ the phase.

**RMS** (root-mean-square) value: the DC value that delivers the same heating power. For a sinusoid:
$$V_{rms} = \frac{V_m}{\sqrt{2}} \approx 0.707\,V_m$$
Mains "230 V" is RMS; its peak is 325 V. Meters and nameplates quote RMS unless stated.

## Phasors

A sinusoid at a known frequency is fully described by its magnitude and phase: V = V∠φ. Adding sinusoids of the same frequency = adding phasors (vectors). Use rectangular form a + jb for adding and polar form r∠θ for multiplying and dividing (j = √−1 in engineering).

## Impedance

**Impedance** Z = V/I (ohms) generalises resistance:

| Element | Impedance | Phase of current |
|---|---|---|
| Resistor | Z = R | in phase with V |
| Inductor | Z = jωL, reactance X_L = 2πfL | lags V by 90° |
| Capacitor | Z = 1/(jωC), reactance X_C = 1/(2πfC) | leads V by 90° |

Memory aid: **ELI the ICE man** (in L, E before I; in C, I before E).

Impedances combine like resistances. A series RL circuit: Z = R + jX_L, magnitude $|Z| = \sqrt{R^2 + X_L^2}$, phase θ = arctan(X_L/R).

Inductive reactance rises with frequency; capacitive reactance falls. At **resonance** in a series RLC circuit, X_L = X_C, at $f_0 = \frac{1}{2\pi\sqrt{LC}}$.

## Example

A motor winding: R = 8 Ω, L = 19.1 mH, 230 V, 50 Hz. X_L = 2π × 50 × 0.0191 ≈ 6 Ω. |Z| = √(64 + 36) = 10 Ω. I = 23 A RMS, lagging the voltage by arctan(6/8) ≈ 36.9°.

## Recap

- v = V_m sin(ωt + φ); ω = 2πf; V_rms = V_m/√2.
- Phasors: magnitude ∠ phase; same-frequency sinusoids add as vectors.
- Z_R = R; X_L = 2πfL (I lags); X_C = 1/(2πfC) (I leads).
- |Z| = √(R² + X²); θ = arctan(X/R); resonance f₀ = 1/(2π√(LC)).

## Check yourself

### What is the peak voltage of 230 V RMS mains?
- [ ] 230 V
- [x] About 325 V
- [ ] About 163 V
Why: 230 × √2.

### In an inductor, the current:
- [x] Lags the voltage by 90°
- [ ] Leads the voltage by 90°
- [ ] Is in phase with the voltage
Why: ELI.

## Final test

### A sinusoid has a peak of [[Vm]] V. What is its RMS value?
Given: Vm = one of 10, 100, 170, 311, 325, 400, 563
- [x] [[round(Vm/sqrt(2), 2)]] V
- [ ] [[round(Vm*sqrt(2), 2)]] V
- [ ] [[round(Vm/2, 1)]] V
- [ ] [[round(2*Vm/pi, 2)]] V
Why: $V_m/\sqrt{2}$.

### What is the reactance of a [[L]] mH inductor at [[f]] Hz?
Given: L = one of 1, 10, 50, 100, 200; f = one of 50, 60, 400, 1000
- [x] [[round(2*pi*f*L/1000, 3)]] Ω
- [ ] [[round(1/(2*pi*f*L/1000), 4)]] Ω
- [ ] [[round(f*L/1000, 3)]] Ω
- [ ] [[round(2*pi*f*L, 0)]] Ω
Why: $X_L = 2\pi f L$.

### What is the reactance of a [[C]] µF capacitor at [[f]] Hz?
Given: C = one of 1, 10, 47, 100, 470; f = one of 50, 60, 400, 1000
- [x] [[round(1/(2*pi*f*C/1000000), 3)]] Ω
- [ ] [[round(2*pi*f*C/1000000, 5)]] Ω
- [ ] [[round(1/(f*C/1000000), 2)]] Ω
- [ ] [[round(1/(2*pi*f*C), 6)]] Ω
Why: $X_C = 1/(2\pi f C)$.

### A series circuit has R = [[R]] Ω and X = [[X]] Ω. What are |Z| and the power factor cos θ = R/|Z|?
Given: R = 1..30; X = 1..30
Require: R != X
- [x] [[round(sqrt(R^2 + X^2), 2)]] Ω, [[round(R/sqrt(R^2 + X^2), 3)]]
- [ ] [[R + X]] Ω, [[round(R/(R + X), 3)]]
- [ ] [[round(sqrt(R^2 + X^2), 2)]] Ω, [[round(X/sqrt(R^2 + X^2), 3)]]
- [ ] [[round(sqrt(R^2 + X^2), 2)]] Ω, 1
Why: $|Z| = \sqrt{[[R]]^2 + [[X]]^2}$; cos θ = R/|Z|.

### L = [[L]] mH and C = [[C]] µF. What is the resonant frequency?
Given: L = one of 1, 10, 47, 100; C = one of 0.1, 1, 10, 47
- [x] [[round(1/(2*pi*sqrt(L/1000*C/1000000)), 1)]] Hz
- [ ] [[round(1/sqrt(L/1000*C/1000000), 1)]] Hz
- [ ] [[round(1/(2*pi*L/1000*C/1000000), 0)]] Hz
- [ ] [[round(2*pi*sqrt(L/1000*C/1000000), 6)]] Hz
Why: $f_0 = 1/(2\pi\sqrt{LC})$.

### What is the RMS value of an AC voltage?
- [x] The DC value that would deliver the same heating power
- [ ] The peak value
- [ ] The average value, which is zero
- [ ] Peak-to-peak value
Why: V_m/√2 for a sinusoid.

### What is a phasor?
- [x] A complex number (magnitude and phase) representing a sinusoid at a fixed frequency
- [ ] A type of meter
- [ ] A resistor
- [ ] The instantaneous voltage
Why: Turns differential equations into algebra.

### What is impedance?
- [x] The ratio of voltage phasor to current phasor, generalising resistance
- [ ] DC resistance only
- [ ] Capacitance
- [ ] Power
Why: Z = V/I in ohms.

### How does capacitive reactance change with frequency?
- [x] It falls as frequency rises
- [ ] It rises with frequency
- [ ] It is constant
- [ ] It is zero at DC
Why: X_C = 1/(2πfC); infinite at DC.

### In a capacitor, the current:
- [x] Leads the voltage by 90°
- [ ] Lags by 90°
- [ ] Is in phase
- [ ] Lags by 180°
Why: ICE.

### What happens at series resonance?
- [x] X_L = X_C, so the impedance is just R and current is maximum
- [ ] Current is zero
- [ ] Impedance is infinite
- [ ] Frequency is zero
Why: The reactances cancel.

### What is ω?
- [x] Angular frequency, 2πf, in rad/s
- [ ] Resistance
- [ ] The period
- [ ] The phase
Why: 50 Hz → 314 rad/s.

### Which form is easiest for multiplying phasors?
- [x] Polar form (magnitudes multiply, angles add)
- [ ] Rectangular form
- [ ] Time-domain form
- [ ] None
Why: Rectangular is easier for adding.

### What do meters and nameplates usually quote for AC?
- [x] RMS values
- [ ] Peak values
- [ ] Average values
- [ ] Instantaneous values
Why: RMS compares directly with DC power.

### What is the period of 50 Hz mains?
- [x] 20 ms
- [ ] 50 ms
- [ ] 2 ms
- [ ] 1 s
Why: T = 1/f.
