---
title: Transients
word: time constant
week: 6
topic: Transients
tier: full
minutes: 7
---
## Core idea

When a switch closes, circuits with capacitors or inductors don't jump to their final state; they move there **exponentially**. The speed is set by the **time constant** τ. Transients set debounce times, delay timers, motor inrush, and how quickly a sensor filter responds.

## RC circuits

Charging a capacitor from a source V through R:
$$v_C(t) = V\left(1 - e^{-t/\tau}\right), \qquad \tau = RC$$
Discharging from V₀: $v_C(t) = V_0 e^{-t/\tau}$. The current is $i = \frac{V}{R}e^{-t/\tau}$ while charging.

## RL circuits

Switching a source V onto R and L:
$$i(t) = \frac{V}{R}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{L}{R}$$
The current builds up; the inductor voltage starts at V and decays.

## Rules of thumb

| Time | Fraction complete |
|---|---|
| 1τ | 63 % |
| 2τ | 86 % |
| 3τ | 95 % |
| 5τ | 99.3 %: treated as "finished" |

## General method

Any first-order transient: $x(t) = x_\infty + (x_0 - x_\infty)e^{-t/\tau}$.
1. Find the initial value x₀ (capacitor voltage and inductor current don't jump).
2. Find the final value x_∞ (capacitor = open, inductor = short).
3. Find τ = RC or L/R, with R the Thévenin resistance seen by C or L.

Time to reach a level: $t = \tau\ln\frac{x_0 - x_\infty}{x - x_\infty}$.

## Applications

- **Switch debounce**: an RC filter smooths contact bounce (a few ms).
- **Timers**: a 555 timer uses RC charging to set delays and pulse widths.
- **Inrush**: motors and transformers draw large currents briefly at switch-on.
- **Low-pass filtering**: τ sets the cutoff, f_c = 1/(2πRC).

## Example

A 10 kΩ, 100 µF delay circuit: τ = 1 s. A relay driver triggers at 63 % of supply → after 1 s; at 95 % → after about 3 s.

## Recap

- RC: τ = RC; RL: τ = L/R.
- Charging V(1 − e^(−t/τ)); decay V₀e^(−t/τ).
- 63 % at τ, 95 % at 3τ, done at 5τ.
- General: x∞ + (x₀ − x∞)e^(−t/τ); uses in debounce, timers, filters.

## Check yourself

### What fraction of the final value is reached after one time constant?
- [ ] 50 %
- [x] 63 %
- [ ] 95 %
Why: 1 − e⁻¹.

### What is the time constant of an RL circuit?
- [ ] RL
- [x] L/R
- [ ] R/L
Why: Units: H/Ω = s.

## Final test

### R = [[R]] kΩ and C = [[C]] µF. What is the time constant?
Given: R = one of 1, 2.2, 4.7, 10, 47, 100; C = one of 1, 10, 47, 100, 470
- [x] [[round(R*C, 1)]] ms
- [ ] [[round(R*C/1000, 4)]] ms
- [ ] [[round(R/C, 4)]] ms
- [ ] [[round(1/(2*pi*R*C), 6)]] ms
Why: kΩ × µF = ms: [[R]] × [[C]].

### A capacitor charges from 0 towards [[V]] V with τ = [[t]] s. What is its voltage after [[n]] s?
Given: V = one of 5, 10, 12, 24; t = one of 0.5, 1, 2, 5; k = one of 0.5, 1, 2, 3; n = t*k
- [x] [[round(V*(1 - exp(-k)), 3)]] V
- [ ] [[round(V*exp(-k), 3)]] V
- [ ] [[round(V*k/5, 3)]] V
- [ ] [[V]] V
Why: $V(1 - e^{-[[n]]/[[t]]})$.

### L = [[L]] mH, R = [[R]] Ω. What is τ, and how long to effectively reach steady state (5τ)?
Given: L = one of 10, 50, 100, 200, 500; R = one of 5, 10, 20, 50, 100
- [x] [[round(L/R, 3)]] ms; [[round(5*L/R, 2)]] ms
- [ ] [[round(R/L, 3)]] ms; [[round(5*R/L, 3)]] ms
- [ ] [[L*R]] ms; [[5*L*R]] ms
- [ ] [[round(L/R, 3)]] ms; [[round(3*L/R, 2)]] ms
Why: τ = L/R = [[L/1000]]/[[R]] s.

### A [[C]] µF capacitor at [[V]] V discharges through [[R]] kΩ. What is its voltage after [[t]] s?
Given: C = one of 10, 47, 100; V = one of 12, 24, 50; R = one of 10, 22, 47, 100; t = one of 0.5, 1, 2
- [x] [[round(V*exp(-t/(R*C/1000)), 3)]] V
- [ ] [[round(V*(1 - exp(-t/(R*C/1000))), 3)]] V
- [ ] [[round(V*exp(-t*(R*C/1000)), 3)]] V
- [ ] [[round(V*exp(-t/(R*C/1000))/2, 3)]] V
Why: τ = [[R]] kΩ × [[C]] µF = [[R*C/1000]] s; $V_0 e^{-t/\tau}$.

### An RC low-pass filter has R = [[R]] kΩ and C = [[C]] nF. What is its cutoff frequency?
Given: R = one of 1, 2.2, 4.7, 10, 47; C = one of 10, 47, 100, 220, 470
- [x] [[round(1/(2*pi*R*1000*C/1000000000), 1)]] Hz
- [ ] [[round(1/(R*1000*C/1000000000), 1)]] Hz
- [ ] [[round(2*pi*R*1000*C/1000000000, 7)]] Hz
- [ ] [[round(1/(2*pi*R*C), 5)]] Hz
Why: $f_c = 1/(2\pi RC)$.

### What is a transient?
- [x] The temporary response of a circuit as it moves from one steady state to another
- [ ] A permanent fault
- [ ] A type of resistor
- [ ] The final DC value
Why: It dies away after about 5τ.

### What is the final state of a capacitor in a DC circuit?
- [x] Fully charged, acting as an open circuit
- [ ] Shorted
- [ ] Discharged always
- [ ] Oscillating
Why: Current stops.

### What is the general first-order response?
- [x] x(t) = x∞ + (x₀ − x∞)e^(−t/τ)
- [ ] x(t) = x₀ t
- [ ] x(t) = sin(t/τ)
- [ ] x(t) = x∞ e^t
Why: Find initial, final and τ.

### Which R is used in τ = RC for a complex circuit?
- [x] The Thévenin resistance seen by the capacitor
- [ ] The largest resistor
- [ ] The sum of all resistors
- [ ] The load resistor only
Why: Sources switched off.

### What is switch bounce?
- [x] Mechanical contacts making and breaking several times as they close
- [ ] A type of transient in inductors
- [ ] A fuse blowing
- [ ] Mains noise
Why: An RC filter or software debounce fixes it.

### What is inrush current?
- [x] A brief large current drawn by motors or transformers at switch-on
- [ ] Steady-state current
- [ ] Leakage current
- [ ] Current in an open circuit
Why: It can trip breakers.

### How many time constants until a transient is treated as complete?
- [x] About 5
- [ ] 1
- [ ] 2
- [ ] 100
Why: Over 99 %.

### What does a 555 timer use to set its delays?
- [x] RC charging
- [ ] A crystal only
- [ ] An inductor
- [ ] A transformer
Why: Threshold voltages on a capacitor.

### Doubling R in an RC circuit does what to τ?
- [x] Doubles it
- [ ] Halves it
- [ ] No effect
- [ ] Quadruples it
Why: τ = RC.

### What fraction remains after 3τ of discharge?
- [x] About 5 %
- [ ] About 37 %
- [ ] About 63 %
- [ ] 0 %
Why: e⁻³ ≈ 0.05.
