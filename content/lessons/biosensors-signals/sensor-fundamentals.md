---
title: Sensor fundamentals
word: transducer
week: 9
topic: Sensor fundamentals
tier: full
minutes: 7
---
## Core idea

A **sensor** responds to a physical, chemical or biological quantity; a **transducer** converts one form of energy into another, usually into an electrical signal. A **biosensor** adds a biological recognition element (an enzyme, antibody or DNA strand) to make it specific. Every sensor is judged by the same set of performance characteristics.

## Transduction principles

- **Resistive**: resistance changes (strain gauges, thermistors).
- **Capacitive**: capacitance changes (pressure, touch, humidity).
- **Inductive / magnetic**: position, flow.
- **Piezoelectric**: force → charge (ultrasound, heart sound microphones).
- **Electrochemical**: chemical reaction → current or voltage (glucose, pH, oxygen).
- **Optical**: light absorption, fluorescence, reflection (pulse oximetry).
- **Thermoelectric**: temperature difference → voltage (thermocouples).

## Static characteristics

- **Sensitivity**: change in output per change in input (slope), e.g. 5 µV/V/mmHg or 2 nA per mM.
- **Range** (span) and **resolution** (smallest detectable change).
- **Linearity**: how close the response is to a straight line; non-linearity as % of full scale.
- **Offset** (zero error) and **drift** (slow change over time or temperature).
- **Hysteresis**: different output for the same input depending on direction.
- **Accuracy** (closeness to the true value) vs **precision/repeatability** (spread of repeated readings).
- **Limit of detection** (LOD): commonly the mean blank + 3 × its standard deviation, converted using the sensitivity.

## Dynamic characteristics

**Response time** (e.g. time to 63 % or 90 % of a step) and **bandwidth**. A first-order sensor with time constant τ reaches 63 % after τ, 95 % after 3τ. A thermometer's slow response is fine; a blood pressure sensor must follow each heartbeat.

## Biosensor specifics

- **Specificity / selectivity**: responds to the target and not to interferents (paracetamol and vitamin C interfere with some glucose sensors).
- **Stability** of the biological element (enzymes degrade).
- **Biocompatibility** for implanted or skin-worn sensors.

## Calibration

Measure known standards, fit a line (output = m × input + c), then invert it: input = (output − c) / m. **Two-point** calibration fixes offset and gain; more points check linearity. Recalibrate when drift exceeds the allowed error.

## Example

A glucose sensor reads 12 nA at 2 mM and 52 nA at 10 mM. Sensitivity m = 40/8 = 5 nA/mM; offset c = 12 − 5 × 2 = 2 nA. A reading of 37 nA means (37 − 2)/5 = 7 mM.

## Recap

- Transducers convert energy forms; biosensors add biological recognition.
- Sensitivity, range, resolution, linearity, offset, drift, hysteresis, accuracy vs precision, LOD.
- Response time and τ; specificity and stability.
- Calibrate with standards: y = mx + c; invert to measure.

## Check yourself

### What is sensitivity?
- [x] The change in output per unit change in input
- [ ] The largest measurable input
- [ ] The time to respond
Why: The slope of the calibration line.

### What makes a biosensor different from other sensors?
- [x] A biological recognition element such as an enzyme or antibody
- [ ] It is always implanted
- [ ] It measures temperature
Why: That gives it specificity.

## Final test

### A sensor reads [[y1]] at [[x1]] mM and [[y2]] at [[x2]] mM. What are its sensitivity and offset?
Given: x1 = 1..4; x2 = 8..15; m = 2..10; c = -5..10; y1 = m*x1 + c; y2 = m*x2 + c
- [x] [[m]] per mM, offset [[c]]
- [ ] [[round(y2/x2, 3)]] per mM, offset 0
- [ ] [[m]] per mM, offset [[y1]]
- [ ] [[round((x2 - x1)/(y2 - y1), 4)]] per mM, offset [[c]]
Why: $m = ([[y2]] - [[y1]])/([[x2]] - [[x1]]) = [[m]]$; $c = [[y1]] - [[m]] \times [[x1]] = [[c]]$.

### Calibration: output = [[m]] × concentration + [[c]]. A reading is [[y]]. What is the concentration?
Given: m = 2..10; c = 1..10; x = 1..20; y = m*x + c
- [x] [[x]] mM
- [ ] [[round(y/m, 2)]] mM
- [ ] [[y*m + c]] mM
- [ ] [[round((y + c)/m, 2)]] mM
Why: $([[y]] - [[c]])/[[m]] = [[x]]$.

### A first-order sensor has τ = [[t]] s. How long until it reaches about 95 % of a step change?
Given: t = one of 0.1, 0.5, 1, 2, 5, 10, 30
- [x] [[round(3*t, 2)]] s
- [ ] [[t]] s
- [ ] [[round(t/3, 3)]] s
- [ ] [[round(5*t, 2)]] s
Why: 3τ gives 95 %: $3 \times [[t]] = [[round(3*t, 2)]]$ s.

### Blank readings have mean [[b]] nA and SD [[s]] nA; sensitivity is [[m]] nA/mM. What is the limit of detection?
Given: b = 1..10; s = one of 0.1, 0.2, 0.5, 1; m = one of 1, 2, 5, 10
- [x] [[round(3*s/m, 3)]] mM
- [ ] [[round((b + 3*s)/m, 3)]] mM
- [ ] [[round(s/m, 3)]] mM
- [ ] [[round(3*s*m, 2)]] mM
Why: Signal must exceed blank by 3 SD = [[3*s]] nA; ÷ [[m]] nA/mM = [[round(3*s/m, 3)]] mM above zero.

### A sensor's full scale is [[F]] mmHg; its largest deviation from the best straight line is [[d]] mmHg. What is the non-linearity?
Given: F = one of 100, 200, 300, 400; d = one of 0.5, 1, 2, 3, 4
- [x] [[round(100*d/F, 2)]] % FS
- [ ] [[d]] % FS
- [ ] [[round(100*F/d, 0)]] % FS
- [ ] [[round(d/F, 4)]] % FS
Why: $[[d]]/[[F]] \times 100 = [[round(100*d/F, 2)]]$ %.

### What is a transducer?
- [x] A device that converts one form of energy into another
- [ ] Only an amplifier
- [ ] A display
- [ ] A battery
Why: Usually into an electrical signal.

### What is hysteresis?
- [x] Different outputs for the same input depending on whether it is rising or falling
- [ ] Slow change over time
- [ ] A fixed offset
- [ ] Noise
Why: Common in mechanical sensors.

### What is drift?
- [x] A slow change in output over time or temperature with constant input
- [ ] A sudden spike
- [ ] The slope of the response
- [ ] The response time
Why: Needs recalibration.

### What is the difference between accuracy and precision?
- [x] Accuracy is closeness to the true value; precision is the spread of repeated readings
- [ ] They are the same
- [ ] Precision is closeness to the truth
- [ ] Accuracy is the number of decimals
Why: A sensor can be precise but biased.

### What is specificity in a biosensor?
- [x] Responding to the target and not to other substances
- [ ] High sensitivity
- [ ] Fast response
- [ ] Low cost
Why: Interferents give false readings.

### Which transduction principle converts force directly into charge?
- [x] Piezoelectric
- [ ] Resistive
- [ ] Thermoelectric
- [ ] Optical
Why: Used in ultrasound transducers.

### What does two-point calibration fix?
- [x] Offset and gain (slope)
- [ ] Only offset
- [ ] Non-linearity
- [ ] Response time
Why: Two points define a line.

### Why must a blood pressure sensor respond faster than a thermometer?
- [x] It must follow pressure changes within each heartbeat
- [ ] Blood is hotter
- [ ] It is larger
- [ ] Thermometers are digital
Why: Bandwidth must match the signal.

### What is the limit of detection?
- [x] The smallest concentration reliably distinguished from a blank
- [ ] The largest measurable concentration
- [ ] The offset
- [ ] The sensitivity
Why: Often blank + 3 SD.

### What is a capacitive sensor's principle?
- [x] A measured quantity changes the capacitance
- [ ] Light absorption
- [ ] Chemical current
- [ ] Charge from force
Why: Used in pressure and touch sensing.
