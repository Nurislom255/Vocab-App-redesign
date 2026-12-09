---
title: DC circuits
word: voltage divider
week: 2
topic: DC circuits
tier: full
minutes: 7
---
## Core idea

**Ohm's law**, V = IR, and the rules for combining resistors let you analyse most simple circuits: lighting strings, heater elements, sensor interfaces. Two patterns come up constantly: the **voltage divider** and the **current divider**.

## Ohm's law and power

$$V = IR, \qquad P = VI = I^2R = \frac{V^2}{R}$$
Resistors are rated for power: a 0.25 W resistor dissipating 0.5 W overheats.

## Series

Same current through every element. $R_{eq} = R_1 + R_2 + \dots$ Voltages add.

**Voltage divider**: two series resistors across V_in give
$$V_{out} = V_{in}\frac{R_2}{R_1 + R_2}$$
Used to scale a sensor or a 24 V signal down to a 5 V or 3.3 V input; a potentiometer is an adjustable divider; many sensors (thermistors, LDRs) are read this way.

## Parallel

Same voltage across every element. Currents add.
$$\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots, \qquad \text{two resistors: } R_{eq} = \frac{R_1R_2}{R_1 + R_2}$$
The equivalent is always smaller than the smallest branch. Household loads are connected in parallel so each gets full voltage.

**Current divider**: for two branches, $I_1 = I\frac{R_2}{R_1 + R_2}$: more current takes the lower-resistance path.

## Series–parallel networks

Simplify step by step from the far end: combine parallel groups, then series, until one resistor remains; then work back to find each current and voltage.

## Loading

A divider's output drops when you connect a load, because the load is in parallel with R₂. Keep the load resistance much larger (≥ 10×) than R₂, or buffer it with an op-amp (week 13).

## Example

A 24 V signal must be read by a 5 V controller input. With R₁ = 38 kΩ and R₂ = 10 kΩ: V_out = 24 × 10/48 = 5.0 V. The divider draws 0.5 mA and wastes 12 mW: acceptable.

## Recap

- V = IR; P = VI = I²R = V²/R.
- Series: R add, same current; divider V_out = V R₂/(R₁ + R₂).
- Parallel: 1/R add, same voltage; two: R₁R₂/(R₁ + R₂).
- Simplify networks step by step; watch loading.

## Check yourself

### What is the same in all elements in series?
- [x] The current
- [ ] The voltage
- [ ] The power
Why: There's only one path.

### Is the parallel equivalent of 10 Ω and 1 kΩ more or less than 10 Ω?
- [x] Less than 10 Ω
- [ ] More than 10 Ω
- [ ] Exactly 505 Ω
Why: Always below the smallest branch.

## Final test

### Resistors of [[a]] Ω and [[b]] Ω in parallel. What is the equivalent?
Given: a = one of 10, 22, 47, 100, 220, 470, 1000; b = one of 15, 33, 68, 150, 330, 680
- [x] [[round(a*b/(a + b), 2)]] Ω
- [ ] [[a + b]] Ω
- [ ] [[round((a + b)/2, 1)]] Ω
- [ ] [[round(1/a + 1/b, 4)]] Ω
Why: $ab/(a + b)$.

### A divider has R₁ = [[a]] kΩ and R₂ = [[b]] kΩ across [[V]] V. What is V_out (across R₂)?
Given: a = 1..47; b = 1..47; V = one of 5, 9, 12, 24
Require: a != b
- [x] [[round(V*b/(a + b), 3)]] V
- [ ] [[round(V*a/(a + b), 3)]] V
- [ ] [[round(V*b/a, 3)]] V
- [ ] [[round(V*(a + b)/b, 2)]] V
Why: $[[V]] \times [[b]]/([[a + b]])$.

### A [[R]] Ω resistor carries [[I]] mA. What power does it dissipate?
Given: R = one of 10, 47, 100, 220, 470, 1000; I = one of 5, 10, 20, 50, 100
- [x] [[round((I/1000)^2*R*1000, 2)]] mW
- [ ] [[round(I/1000*R*1000, 1)]] mW
- [ ] [[round((I/1000)^2*R, 5)]] mW
- [ ] [[round(R/(I/1000)/1000, 1)]] mW
Why: $P = I^2R = ([[I/1000]])^2 \times [[R]]$ W.

### [[I]] A splits between [[a]] Ω and [[b]] Ω in parallel. How much flows through the [[a]] Ω branch?
Given: I = 1..10; a = one of 2, 4, 5, 10, 20; b = one of 3, 6, 8, 15, 30
- [x] [[round(I*b/(a + b), 3)]] A
- [ ] [[round(I*a/(a + b), 3)]] A
- [ ] [[round(I*a/b, 3)]] A
- [ ] [[I]] A
Why: $I_1 = I \times R_2/(R_1 + R_2)$.

### [[n]] identical [[R]] Ω resistors are connected in series across [[V]] V. What current flows?
Given: n = 2..10; R = one of 10, 47, 100, 220; V = one of 12, 24, 120, 230
- [x] [[round(V/(n*R)*1000, 2)]] mA
- [ ] [[round(V*n/R*1000, 1)]] mA
- [ ] [[round(V/R*1000, 2)]] mA
- [ ] [[round(V/(n*R)*1000/n, 3)]] mA
Why: $R_{eq} = [[n]] \times [[R]] = [[n*R]]$ Ω; $I = [[V]]/[[n*R]]$.

### What is Ohm's law?
- [x] V = IR
- [ ] P = IV²
- [ ] V = I/R
- [ ] I = VR
Why: Voltage is proportional to current.

### What is the same across elements in parallel?
- [x] The voltage
- [ ] The current
- [ ] The resistance
- [ ] Nothing
Why: Both ends share the same nodes.

### Why are household loads connected in parallel?
- [x] Each gets full supply voltage and works independently
- [ ] To share current equally
- [ ] To reduce voltage
- [ ] To save wire only
Why: One failing doesn't affect the others.

### What is loading in a voltage divider?
- [x] The output drops when a load in parallel with R₂ draws current
- [ ] Adding more resistors in series
- [ ] Overheating
- [ ] Increasing supply voltage
Why: Keep the load ≫ R₂ or buffer it.

### What is a potentiometer?
- [x] An adjustable voltage divider
- [ ] A fixed resistor
- [ ] A capacitor
- [ ] A meter for power
Why: A wiper slides along a resistive track.

### In a current divider, which branch takes more current?
- [x] The lower-resistance branch
- [ ] The higher-resistance branch
- [ ] They always share equally
- [ ] The first one
Why: I = V/R with the same V.

### What happens if a resistor dissipates more than its power rating?
- [x] It overheats and may fail
- [ ] Nothing
- [ ] Its resistance drops to zero
- [ ] It generates voltage
Why: Choose a higher rating.

### How do you simplify a series–parallel network?
- [x] Combine parallel and series groups step by step into one equivalent
- [ ] Add all resistances
- [ ] Average them
- [ ] Ignore the parallel parts
Why: Then work back to find branch values.

### How are many sensors such as thermistors read by a controller?
- [x] In a voltage divider whose output voltage changes with resistance
- [ ] Directly as current
- [ ] As frequency only
- [ ] They can't be
Why: An ADC reads the divider voltage.

### What is P in terms of V and R?
- [x] V²/R
- [ ] VR
- [ ] V/R²
- [ ] R/V²
Why: Substitute I = V/R in P = VI.
