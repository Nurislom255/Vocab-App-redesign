---
title: Semiconductor devices
word: diode
week: 12
topic: Semiconductor devices
tier: full
minutes: 7
---
## Core idea

Nearly every control panel, drive and power supply converts mains AC into the DC that electronics need. The device at the heart of that conversion is the **diode**: a one-way valve for current. LEDs, solar cells and photodiodes are diodes too.

## Semiconductors and the p-n junction

Pure silicon conducts poorly. **Doping** adds impurities: n-type (extra electrons), p-type (extra "holes"). Where p and n meet, a **depletion region** forms with a built-in barrier.

- **Forward bias** (anode + relative to cathode): above about **0.7 V** for silicon (0.3 V Schottky), current flows freely.
- **Reverse bias**: almost no current, until the **breakdown** voltage.

Ratings: maximum forward current, peak reverse voltage (PIV).

## Rectifiers

- **Half-wave**: one diode passes only positive half-cycles.
- **Full-wave bridge**: four diodes; both halves come out positive. Output peak ≈ V_m − 1.4 V (two diode drops).

## Linear DC power supply

Transformer (step down) → bridge rectifier → **smoothing capacitor** → regulator (e.g. 7805 for 5 V, or a Zener).

The capacitor charges to the peak and discharges between peaks, leaving a **ripple**:
$$V_{ripple} \approx \frac{I}{2fC} \text{ (full-wave)}$$
Larger C or load current lower → smaller ripple. Modern supplies are mostly **switch-mode** (SMPS): smaller, lighter, 85–95 % efficient.

## Special diodes

- **Zener**: designed to work in reverse breakdown at a precise voltage; simple voltage reference/regulator.
- **LED**: emits light when forward biased; V_f ≈ 2 V (red) to 3.2 V (white/blue). Needs a series resistor: $R = \frac{V_s - V_f}{I}$.
- **Photodiode**: current proportional to light.
- **Flyback diode**: across inductive loads (relays, solenoids) to absorb switch-off spikes.

## Example

A 24 V supply drives a green LED (V_f = 2.1 V) at 10 mA: R = (24 − 2.1)/0.01 = 2190 Ω → 2.2 kΩ; resistor power = 0.01² × 2190 ≈ 0.22 W: use a 0.5 W resistor.

## Recap

- p-n junction; forward ~0.7 V (Si), reverse blocks until breakdown.
- Half-wave vs bridge rectifier (two diode drops).
- Supply: transformer → bridge → capacitor → regulator; ripple ≈ I/(2fC).
- Zener, LED (R = (V_s − V_f)/I), photodiode, flyback diode.

## Check yourself

### What is the forward voltage of a silicon diode?
- [ ] About 0.1 V
- [x] About 0.7 V
- [ ] About 5 V
Why: The junction barrier.

### What does the smoothing capacitor do in a power supply?
- [x] Charges to the peak and supplies current between peaks, reducing ripple
- [ ] Converts AC to DC alone
- [ ] Steps down the voltage
Why: Ripple ≈ I/(2fC).

## Final test

### An LED with V_f = [[vf]] V must run at [[I]] mA from [[V]] V. What series resistor?
Given: vf = one of 1.8, 2.1, 3.2; I = one of 5, 10, 15, 20; V = one of 5, 12, 24
- [x] [[round((V - vf)/(I/1000), 0)]] Ω
- [ ] [[round(V/(I/1000), 0)]] Ω
- [ ] [[round((V - vf)/I, 3)]] Ω
- [ ] [[round((V + vf)/(I/1000), 0)]] Ω
Why: $R = ([[V]] - [[vf]])/[[I/1000]]$.

### A bridge rectifier is fed [[V]] V RMS. What is the peak DC output (silicon diodes)?
Given: V = one of 6, 9, 12, 15, 18, 24
- [x] [[round(V*sqrt(2) - 1.4, 2)]] V
- [ ] [[round(V*sqrt(2) - 0.7, 2)]] V
- [ ] [[round(V - 1.4, 1)]] V
- [ ] [[round(V*sqrt(2), 2)]] V
Why: Peak = V√2; minus two diode drops.

### A full-wave supply delivers [[I]] mA at [[f]] Hz mains with a [[C]] µF capacitor. What is the ripple?
Given: I = one of 100, 200, 500, 1000; f = one of 50, 60; C = one of 470, 1000, 2200, 4700
- [x] [[round(I/1000/(2*f*C/1000000), 3)]] V
- [ ] [[round(I/1000/(f*C/1000000), 3)]] V
- [ ] [[round(I/1000*2*f*C/1000000, 6)]] V
- [ ] [[round(I/(2*f*C), 6)]] V
Why: $I/(2fC)$.

### An LED resistor of [[R]] Ω carries [[I]] mA. What power does it dissipate?
Given: R = one of 220, 470, 1000, 2200; I = one of 5, 10, 20
- [x] [[round((I/1000)^2*R*1000, 1)]] mW
- [ ] [[round(I/1000*R*1000, 0)]] mW
- [ ] [[round((I/1000)^2*R, 5)]] mW
- [ ] [[round(R/(I/1000), 0)]] mW
Why: $I^2R$.

### A diode carries [[I]] A with a [[v]] V forward drop. How much power is lost in it?
Given: I = one of 0.5, 1, 2, 5, 10; v = one of 0.3, 0.7, 1
- [x] [[round(I*v, 2)]] W
- [ ] [[round(I*v^2, 3)]] W
- [ ] [[round(I^2*v, 2)]] W
- [ ] [[round(I/v, 2)]] W
Why: $P = V_F I$.

### What does a diode do?
- [x] Lets current flow in one direction only
- [ ] Stores charge
- [ ] Amplifies signals
- [ ] Steps up voltage
Why: A one-way valve.

### What is forward bias?
- [x] Anode more positive than cathode, so current flows
- [ ] Cathode more positive than anode
- [ ] No voltage applied
- [ ] Breakdown
Why: Above about 0.7 V for silicon.

### What does a Zener diode do?
- [x] Holds a nearly constant voltage in reverse breakdown, used as a reference or regulator
- [ ] Emits light
- [ ] Rectifies high currents only
- [ ] Amplifies
Why: Designed to work in breakdown.

### What is the advantage of a bridge rectifier over half-wave?
- [x] Uses both half-cycles, giving less ripple and better transformer use
- [ ] Uses fewer diodes
- [ ] Has no voltage drop
- [ ] Produces AC
Why: Full-wave.

### What is doping?
- [x] Adding impurities to a semiconductor to create n-type or p-type material
- [ ] Coating with metal
- [ ] Cooling silicon
- [ ] Applying a voltage
Why: Creates free electrons or holes.

### Why are switch-mode supplies common today?
- [x] They are smaller, lighter and more efficient than linear supplies
- [ ] They produce no noise
- [ ] They need large transformers
- [ ] They are simpler
Why: High-frequency switching.

### Why does an LED need a series resistor?
- [x] To limit its current; otherwise it would draw too much and fail
- [ ] To make it brighter
- [ ] To convert AC to DC
- [ ] It doesn't
Why: Current rises steeply above V_f.

### What is the peak inverse voltage rating?
- [x] The maximum reverse voltage a diode can withstand
- [ ] The forward voltage
- [ ] The maximum current
- [ ] The breakdown time
Why: Exceed it and the diode may fail.

### What is a photodiode used for?
- [x] Detecting light: its current is proportional to light intensity
- [ ] Emitting light
- [ ] Regulating voltage
- [ ] Rectifying mains
Why: Used in sensors and optical encoders.

### What is the order of blocks in a linear DC power supply?
- [x] Transformer → rectifier → smoothing capacitor → regulator
- [ ] Regulator → transformer → rectifier
- [ ] Capacitor → transformer → rectifier
- [ ] Rectifier → transformer → regulator
Why: Step down, rectify, smooth, regulate.
