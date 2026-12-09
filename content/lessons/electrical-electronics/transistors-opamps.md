---
title: Transistors and op-amps
word: op-amp
week: 13
topic: Transistors and op-amps
tier: full
minutes: 8
---
## Core idea

A controller output pin can supply only a few milliamps, yet it must switch relays, solenoids, lamps and motors. **Transistors** let a small signal control a large current. **Op-amps** amplify, buffer and compare sensor signals. Together they connect sensors and controllers to the real world.

## Transistors as switches

- **BJT** (bipolar junction transistor): a small **base current** controls a larger collector current, I_C = β I_B (β, or h_FE, typically 50–300). As a switch, drive the base hard into **saturation**: V_CE ≈ 0.2 V. Base resistor: $R_B = \frac{V_{in} - 0.7}{I_B}$, with I_B chosen a few times larger than I_C/β to make sure it saturates.
- **MOSFET**: the **gate voltage** controls the channel; the gate draws almost no current. When fully on, it behaves like a small resistance R_DS(on) (milliohms to ohms), so power loss = I²R_DS(on). Use "logic-level" MOSFETs for 3.3–5 V drive. MOSFETs dominate power switching (drives, SMPS, PWM motor control).
- Inductive loads need a **flyback diode**. **Low-side switching**: the transistor sits between the load and ground.

## Op-amps

A high-gain differential amplifier. With **negative feedback**, two golden rules (ideal op-amp) apply:
1. No current flows into the inputs.
2. The output adjusts to make the two inputs equal (V₊ = V₋).

Standard circuits:

| Circuit | Gain |
|---|---|
| Inverting amplifier | $-R_f/R_{in}$ |
| Non-inverting amplifier | $1 + R_f/R_1$ |
| Voltage follower (buffer) | 1, very high input impedance |
| Summing, difference amplifiers | add/subtract signals |

**Comparator** (no feedback): output swings to one rail when V₊ > V₋, the other when V₋ > V₊: used for thresholds, alarms and PWM. Adding positive feedback (**Schmitt trigger**) gives hysteresis so noise doesn't cause chattering.

Real op-amps have limits: output can't exceed the supply rails, finite bandwidth (gain × bandwidth ≈ constant), input offset voltage.

## Example

A thermocouple amplifier needs gain 101: non-inverting with R_f = 100 kΩ and R₁ = 1 kΩ. A 2 mV signal becomes 202 mV.

## Recap

- BJT: I_C = βI_B; saturate as a switch; R_B = (V_in − 0.7)/I_B.
- MOSFET: gate voltage controls; loss I²R_DS(on); flyback diode for coils.
- Op-amp rules: no input current; V₊ = V₋ with negative feedback.
- Inverting −R_f/R_in; non-inverting 1 + R_f/R₁; buffer; comparator; Schmitt trigger.

## Check yourself

### Why use a transistor to drive a relay from a controller pin?
- [x] The pin can't supply enough current for the coil
- [ ] To convert AC to DC
- [ ] To slow the relay down
Why: A small signal controls a larger current.

### What does an op-amp do with negative feedback?
- [x] Adjusts its output so the two inputs are equal
- [ ] Saturates at the rail
- [ ] Draws large input current
Why: The second golden rule.

## Final test

### An inverting amplifier has R_in = [[a]] kΩ and R_f = [[b]] kΩ. Input [[v]] V. What is the output?
Given: a = one of 1, 2, 5, 10; b = one of 10, 20, 47, 100; v = one of 0.05, 0.1, 0.2, 0.5
- [x] [[round(-b/a*v, 3)]] V
- [ ] [[round(b/a*v, 3)]] V
- [ ] [[round((1 + b/a)*v, 3)]] V
- [ ] [[round(-a/b*v, 4)]] V
Why: Gain $= -[[b]]/[[a]]$.

### A non-inverting amplifier has R₁ = [[a]] kΩ and R_f = [[b]] kΩ. What is its gain?
Given: a = one of 1, 2, 5, 10; b = one of 10, 22, 47, 100
- [x] [[round(1 + b/a, 2)]]
- [ ] [[round(b/a, 2)]]
- [ ] [[round(-b/a, 2)]]
- [ ] [[round(1 + a/b, 3)]]
Why: $1 + R_f/R_1$.

### A BJT with β = [[B]] must switch [[I]] mA. What is the minimum base current?
Given: B = one of 50, 100, 150, 200; I = one of 50, 100, 200, 500
- [x] [[round(I/B, 3)]] mA
- [ ] [[I*B]] mA
- [ ] [[round(B/I, 3)]] mA
- [ ] [[I]] mA
Why: $I_B = I_C/\beta$ (then drive a few times more to saturate).

### A [[V]] V output drives a BJT base with [[I]] mA. What base resistor is needed?
Given: V = one of 3.3, 5, 12, 24; I = one of 1, 2, 5, 10
- [x] [[round((V - 0.7)/(I/1000), 0)]] Ω
- [ ] [[round(V/(I/1000), 0)]] Ω
- [ ] [[round((V + 0.7)/(I/1000), 0)]] Ω
- [ ] [[round((V - 0.7)/I, 3)]] Ω
Why: $R_B = (V - 0.7)/I_B$.

### A MOSFET with R_DS(on) = [[R]] mΩ carries [[I]] A. How much power does it dissipate?
Given: R = one of 5, 10, 25, 50, 100; I = one of 1, 2, 5, 10, 20
- [x] [[round(I^2*R/1000, 3)]] W
- [ ] [[round(I^2*R/100, 2)]] W
- [ ] [[round(I^2*R, 0)]] W
- [ ] [[round(R/1000/I, 5)]] W
Why: $I^2 R_{DS(on)} = [[I]]^2 \times [[R/1000]]$.

### What does a voltage follower do?
- [x] Buffers a signal with gain 1 and very high input impedance
- [ ] Doubles the voltage
- [ ] Inverts the signal
- [ ] Converts AC to DC
Why: Prevents loading of sensors.

### What is a comparator?
- [x] An op-amp without negative feedback whose output switches depending on which input is larger
- [ ] An amplifier with gain 1
- [ ] A transistor
- [ ] A filter
Why: Thresholds and alarms.

### What does a Schmitt trigger add to a comparator?
- [x] Hysteresis, to stop noisy inputs causing chatter
- [ ] More gain
- [ ] Negative feedback
- [ ] A clock
Why: Two different switching thresholds.

### What controls a MOSFET?
- [x] The gate voltage
- [ ] The base current
- [ ] The drain current
- [ ] Temperature
Why: The gate draws almost no steady current.

### What is saturation in a BJT switch?
- [x] Fully on, with a small collector–emitter voltage
- [ ] Fully off
- [ ] Linear amplification
- [ ] Breakdown
Why: Minimises power loss.

### What are the ideal op-amp golden rules?
- [x] No current into inputs; output makes the inputs equal (with negative feedback)
- [ ] Infinite output current; zero gain
- [ ] Inputs draw large current
- [ ] Output equals input always
Why: They make analysis simple.

### Can an op-amp's output exceed its supply rails?
- [ ] Yes
- [x] No
- [ ] Only with negative feedback
- [ ] Only for AC
Why: It saturates near the rails.

### Why are MOSFETs preferred for power switching?
- [x] Low on-resistance, fast switching and almost no gate current
- [ ] They need large base current
- [ ] They are only for small signals
- [ ] They can't switch DC
Why: Drives, SMPS, PWM.

### What is a logic-level MOSFET?
- [x] One that turns fully on with 3.3–5 V at its gate
- [ ] One that needs 20 V gate drive
- [ ] A digital logic gate
- [ ] A BJT
Why: Can be driven directly from a microcontroller.

### What is the gain–bandwidth trade-off in op-amps?
- [x] Higher gain means lower bandwidth (their product is roughly constant)
- [ ] Gain and bandwidth both increase together
- [ ] Bandwidth is infinite
- [ ] Gain doesn't affect bandwidth
Why: Gain–bandwidth product.
