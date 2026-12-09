---
title: Network theorems
word: Thévenin equivalent
week: 4
topic: Network theorems
tier: full
minutes: 8
---
## Core idea

Often you care about one part of a circuit, say a load, a sensor input or a motor, and the rest is just "what it's connected to". **Network theorems** replace that rest with something simple. They work for any **linear** circuit (resistors, linear sources).

## Superposition

With several independent sources, the response (any current or voltage) is the **sum of the responses to each source acting alone**. To "switch off" the others: replace voltage sources with **short circuits** and current sources with **open circuits**. Superposition does not apply to power (power is not linear).

## Thévenin's theorem

Any linear network seen from two terminals behaves like a **voltage source V_Th in series with a resistance R_Th**.

- **V_Th** = the open-circuit voltage at the terminals.
- **R_Th** = the resistance seen at the terminals with independent sources switched off; or V_oc / I_sc.

Then the load current is simply $I_L = \frac{V_{Th}}{R_{Th} + R_L}$, and you can try many loads quickly. A real battery or power supply is a Thévenin source: R_Th is its internal resistance, which is why its voltage sags under load.

## Norton's theorem

The same network as a **current source I_N in parallel with R_N**: I_N = short-circuit current, R_N = R_Th. Convert between them with V_Th = I_N R_Th. Sensors with current outputs (4–20 mA loops) are naturally Norton sources.

## Maximum power transfer

A source delivers maximum power to a load when **R_L = R_Th**:
$$P_{max} = \frac{V_{Th}^2}{4R_{Th}}$$
Efficiency at that point is only 50 %. Matching matters in signal and RF circuits (audio amplifiers, antennas, 50 Ω cables); power systems instead keep R_L ≫ R_Th for high efficiency.

## Example

A sensor circuit has open-circuit voltage 6 V and short-circuit current 2 mA. R_Th = 6/0.002 = 3 kΩ. Connected to a 27 kΩ input: V = 6 × 27/30 = 5.4 V (10 % loading error). Maximum power goes to a 3 kΩ load: 6²/(4 × 3000) = 3 mW.

## Recap

- Superposition: sum one source at a time (V source → short, I source → open).
- Thévenin: V_oc in series with R_Th; Norton: I_sc in parallel with R_Th.
- R_Th = V_oc/I_sc.
- Max power at R_L = R_Th: V²/(4R), 50 % efficiency.

## Check yourself

### To switch off a voltage source for superposition, replace it with:
- [x] A short circuit
- [ ] An open circuit
- [ ] A resistor equal to the load
Why: Zero volts across it.

### What is the efficiency at maximum power transfer?
- [ ] 100 %
- [x] 50 %
- [ ] 25 %
Why: Half the power is lost in R_Th.

## Final test

### A network has V_oc = [[V]] V and I_sc = [[I]] mA. What is R_Th?
Given: V = one of 3, 5, 6, 9, 12, 24; I = one of 1, 2, 4, 5, 10, 20
- [x] [[round(V/I, 3)]] kΩ
- [ ] [[round(V*I, 1)]] kΩ
- [ ] [[round(I/V, 3)]] kΩ
- [ ] [[round(V/I*1000, 0)]] kΩ
Why: $R_{Th} = V_{oc}/I_{sc} = [[V]]/[[I/1000]]$ Ω.

### V_Th = [[V]] V, R_Th = [[R]] Ω, load [[L]] Ω. What is the load current?
Given: V = one of 5, 9, 12, 24; R = one of 1, 2, 5, 10, 50; L = one of 10, 20, 47, 100
- [x] [[round(V/(R + L), 4)]] A
- [ ] [[round(V/L, 4)]] A
- [ ] [[round(V/R, 3)]] A
- [ ] [[round(V/(R*L), 5)]] A
Why: $I = V_{Th}/(R_{Th} + R_L)$.

### V_Th = [[V]] V, R_Th = [[R]] Ω. What is the maximum power a load can draw?
Given: V = one of 5, 9, 12, 24, 48; R = one of 1, 2, 4, 8, 50
- [x] [[round(V^2/(4*R), 3)]] W
- [ ] [[round(V^2/R, 2)]] W
- [ ] [[round(V^2/(2*R), 3)]] W
- [ ] [[round(V/(4*R), 4)]] W
Why: $V^2/(4R) = [[V]]^2/(4 \times [[R]])$.

### A Norton source of [[I]] mA with R_N = [[R]] kΩ. What is the equivalent Thévenin voltage?
Given: I = one of 1, 2, 4, 10, 20; R = one of 0.5, 1, 2.2, 4.7, 10
- [x] [[round(I*R, 3)]] V
- [ ] [[round(I/R, 3)]] V
- [ ] [[round(I*R*1000, 0)]] V
- [ ] [[I]] V
Why: $V_{Th} = I_N R_N$ (mA × kΩ = V).

### A battery reads [[E]] V open-circuit and [[Vl]] V when supplying [[I]] A. What is its internal resistance?
Given: E = one of 12, 12.6, 24; I = one of 2, 5, 10, 20; d = one of 0.2, 0.4, 0.5, 1, 1.5; Vl = E - d
- [x] [[round(d/I, 4)]] Ω
- [ ] [[round(Vl/I, 3)]] Ω
- [ ] [[round(E/I, 3)]] Ω
- [ ] [[round(d*I, 2)]] Ω
Why: Drop = [[d]] V across R_int at [[I]] A.

### What does Thévenin's theorem say?
- [x] A linear two-terminal network equals a voltage source in series with a resistance
- [ ] Every circuit has maximum efficiency at matching
- [ ] Currents at a node sum to zero
- [ ] Power is linear
Why: V_Th and R_Th.

### What does Norton's theorem say?
- [x] A linear two-terminal network equals a current source in parallel with a resistance
- [ ] A voltage source in series with a resistance
- [ ] Voltages round a loop sum to zero
- [ ] Power is maximum at short circuit
Why: I_N and R_N = R_Th.

### Does superposition apply to power?
- [ ] Yes
- [x] No, power is not linear in current
- [ ] Only for AC
- [ ] Only with one source
Why: Find currents by superposition, then compute power.

### To switch off a current source for superposition, replace it with:
- [x] An open circuit
- [ ] A short circuit
- [ ] A battery
- [ ] Nothing changes
Why: Zero current through it.

### How do you find R_Th with sources switched off?
- [x] Calculate the resistance seen looking into the terminals
- [ ] Add all resistors
- [ ] Use the load resistance
- [ ] Measure the supply voltage
Why: Sources replaced by shorts/opens.

### Why does a battery's voltage drop under load?
- [x] Its internal resistance causes a voltage drop
- [ ] The charge disappears
- [ ] KCL fails
- [ ] Wires are superconducting
Why: It's a Thévenin source.

### Where is impedance matching important?
- [x] In signal and RF circuits like antennas and 50 Ω cables
- [ ] In power grids
- [ ] In lighting circuits
- [ ] Never
Why: Power grids prefer efficiency.

### Which circuits do network theorems apply to?
- [x] Linear circuits
- [ ] Only circuits with diodes
- [ ] Only AC circuits
- [ ] Any circuit at all
Why: They rely on linearity.

### Why are 4–20 mA sensors described as Norton sources?
- [x] They output a controlled current largely independent of the load
- [ ] They output a fixed voltage
- [ ] They have no resistance
- [ ] They use AC only
Why: Current loops tolerate long wires.

### What is the benefit of a Thévenin equivalent?
- [x] You can try many loads quickly without re-solving the whole circuit
- [ ] It increases power
- [ ] It removes the need for KCL forever
- [ ] It makes circuits nonlinear
Why: I_L = V_Th/(R_Th + R_L).
