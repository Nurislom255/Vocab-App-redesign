---
title: Mechanical and thermal sensors
word: strain gauge
week: 12
topic: Mechanical and thermal sensors
tier: full
minutes: 7
---
## Core idea

Much of physiology is mechanical or thermal: blood pressure, breathing, movement, gait, force, body temperature. Sensors turn these into electrical changes, most often a change of **resistance** read with a **Wheatstone bridge**, or a change of capacitance or charge.

## Strain gauges

A thin metal foil grid bonded to a surface stretches with it. Its resistance changes by
$$\frac{\Delta R}{R} = GF \cdot \varepsilon$$
where ε is **strain** (ΔL/L) and **GF** the **gauge factor** (≈ 2 for metal foil; 50–200 for semiconductor gauges, which are more sensitive but temperature-sensitive). Strains are tiny (microstrain, µε = 10⁻⁶), so ΔR is tiny.

## Wheatstone bridge

Four resistors in a diamond, excited by V_ex. Balanced, its output is zero; a small ΔR gives
$$V_{out} \approx \frac{V_{ex}}{4}\cdot\frac{\Delta R}{R}$$
for one active gauge (**quarter bridge**). Two active gauges (half bridge) double it; four (full bridge) quadruple it and cancel temperature effects. Bridges turn tiny resistance changes into measurable voltages.

## Pressure sensors

A **diaphragm** deflects under pressure; strain gauges (piezoresistive silicon) or a capacitor plate sense it. **Invasive blood pressure** uses a disposable transducer connected through a saline-filled line to an arterial catheter; sensitivity is typically **5 µV/V/mmHg**. It must be zeroed to atmosphere at heart level: each 1.36 cm height error ≈ 1 mmHg. Non-invasive cuffs use the **oscillometric** method (pressure oscillations as the cuff deflates).

## Accelerometers and IMUs

MEMS **accelerometers** measure acceleration (including gravity: 1 g = 9.81 m/s²) with a tiny proof mass on springs and capacitive sensing. Combined with **gyroscopes** (angular rate) and magnetometers in an **IMU**: step counting, fall detection, gait analysis, tremor measurement, posture.

## Temperature sensors

- **Thermistor** (NTC): resistance falls sharply with temperature; very sensitive; non-linear (Steinhart–Hart or the β equation). Most clinical thermometers.
- **RTD** (platinum, Pt100): nearly linear, R = R₀(1 + αT), α ≈ 0.00385 /°C; accurate and stable.
- **Thermocouple**: two metals make a voltage (~40 µV/°C for type K); wide range.
- **Infrared** thermometers (ear, forehead) measure emitted IR; fast, but technique-dependent.

## Example

A Pt100 reads 114.6 Ω: T = (114.6/100 − 1)/0.00385 ≈ 37.9 °C, a mild fever.

## Recap

- Strain gauge: ΔR/R = GF × ε; GF ≈ 2 for metal.
- Wheatstone bridge: V_out ≈ (V_ex/4)(ΔR/R) per active arm.
- Pressure: diaphragm + gauges; invasive BP 5 µV/V/mmHg; zero at heart level.
- Accelerometers/IMUs; thermistor, RTD (α 0.00385), thermocouple, IR.

## Check yourself

### What does a Wheatstone bridge do?
- [x] Converts small resistance changes into a measurable voltage
- [ ] Amplifies current
- [ ] Filters noise
Why: Balanced output is zero.

### What does an NTC thermistor's resistance do as temperature rises?
- [ ] Rises
- [x] Falls
- [ ] Stays the same
Why: Negative temperature coefficient.

## Final test

### A strain gauge (GF = [[G]], R = [[R]] Ω) sees [[u]] µε. What is ΔR?
Given: G = one of 2, 2.1; R = one of 120, 350, 1000; u = 100..2000 step 100
- [x] [[round(G*u*R/1000000, 4)]] Ω
- [ ] [[round(G*u*R/1000, 2)]] Ω
- [ ] [[round(u*R/1000000, 4)]] Ω
- [ ] [[round(G*u/1000000, 6)]] Ω
Why: $\Delta R = GF \cdot \varepsilon \cdot R = [[G]] \times [[u]] \times 10^{-6} \times [[R]] \approx [[round(G*u*R/1000000, 4)]]$ Ω.

### A quarter bridge with V_ex = [[V]] V has ΔR/R = [[x]] × 10⁻³. What is V_out?
Given: V = one of 2.5, 3.3, 5, 10; x = one of 0.5, 1, 2, 4
- [x] [[round(V/4*x, 4)]] mV
- [ ] [[round(V*x, 3)]] mV
- [ ] [[round(V/2*x, 4)]] mV
- [ ] [[round(V/4*x/1000, 7)]] mV
Why: $V_{ex}/4 \times \Delta R/R = [[V/4]] \times [[x]] \times 10^{-3}$ V = [[round(V/4*x, 4)]] mV.

### An invasive BP transducer (5 µV/V/mmHg) is excited at [[V]] V. What is the output at [[p]] mmHg?
Given: V = one of 2.5, 5, 6, 10; p = 40..200 step 10
- [x] [[round(5*V*p/1000, 3)]] mV
- [ ] [[round(5*p/1000, 3)]] mV
- [ ] [[5*V*p]] mV
- [ ] [[round(5*V/p, 3)]] mV
Why: $5 \times [[V]] \times [[p]] = [[5*V*p]]$ µV = [[round(5*V*p/1000, 3)]] mV.

### A pressure transducer is [[h]] cm below heart level. By about how much does it misread (1 mmHg per 1.36 cm)?
Given: h = 5..30 step 5
- [x] Reads [[round(h/1.36, 1)]] mmHg too high
- [ ] Reads [[round(h/1.36, 1)]] mmHg too low
- [ ] Reads [[round(h*1.36, 1)]] mmHg too high
- [ ] No error
Why: The fluid column adds pressure: $[[h]] / 1.36 \approx [[round(h/1.36, 1)]]$ mmHg.

### A Pt100 RTD reads [[R]] Ω. What is the temperature (α = 0.00385/°C)?
Given: R = one of 100, 107.7, 113.9, 114.2, 114.6, 115.4, 119.4
- [x] [[round((R/100 - 1)/0.00385, 1)]] °C
- [ ] [[round(R - 100, 1)]] °C
- [ ] [[round((R - 100)*0.385, 2)]] °C
- [ ] [[round(R/3.85, 1)]] °C
Why: $(R/100 - 1)/0.00385 = ([[R]]/100 - 1)/0.00385 \approx [[round((R/100 - 1)/0.00385, 1)]]$ °C.

### What is strain?
- [x] Relative change in length, ΔL/L
- [ ] Force per area
- [ ] Resistance per length
- [ ] Temperature change
Why: Dimensionless; often in µε.

### What is the gauge factor of a typical metal foil strain gauge?
- [x] About 2
- [ ] About 100
- [ ] About 0.01
- [ ] About 1000
Why: Semiconductor gauges are 50–200.

### Why use a full bridge with four active gauges?
- [x] Four times the output and temperature compensation
- [ ] It is cheaper
- [ ] It needs no excitation
- [ ] It measures temperature
Why: Opposite arms cancel common effects.

### Why must an invasive pressure line be zeroed at heart level?
- [x] Height differences add or subtract hydrostatic pressure
- [ ] To warm the saline
- [ ] To calibrate the ECG
- [ ] To remove air bubbles
Why: About 1 mmHg per 1.36 cm.

### What does an accelerometer at rest on a table read?
- [x] 1 g (gravity), in the vertical direction
- [ ] Zero in all directions
- [ ] 9.81 g
- [ ] It can't measure at rest
Why: It senses the reaction to gravity.

### What does an IMU combine?
- [x] Accelerometers, gyroscopes and often magnetometers
- [ ] Thermistors and RTDs
- [ ] ECG and EEG
- [ ] Pressure and flow
Why: Used for gait and fall detection.

### What is the oscillometric method?
- [x] Non-invasive BP from pressure oscillations as a cuff deflates
- [ ] Invasive BP through a catheter
- [ ] Temperature by IR
- [ ] Heart rate by PPG
Why: Used by automatic cuffs.

### Which temperature sensor is nearly linear and very stable?
- [ ] Thermistor
- [x] Platinum RTD
- [ ] Infrared sensor
- [ ] Strain gauge
Why: R = R₀(1 + αT).

### What is a thermocouple?
- [x] Two different metals joined, producing a voltage that depends on temperature
- [ ] A resistor that changes with temperature
- [ ] An infrared camera
- [ ] A capacitor
Why: The Seebeck effect.

### Why are semiconductor strain gauges used in pressure sensors?
- [x] Much higher gauge factor gives more signal from small diaphragms
- [ ] They are insensitive to temperature
- [ ] They are larger
- [ ] They need no bridge
Why: GF 50–200, but they need compensation.
