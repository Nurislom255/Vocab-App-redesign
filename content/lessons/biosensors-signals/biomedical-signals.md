---
title: Introduction to biomedical signals
word: bioelectric potential
week: 1
topic: Introduction to biomedical signals
tier: full
minutes: 6
---
## Core idea

The body constantly produces measurable signals: electrical activity from the heart, muscles and brain, pressures, flows, temperatures, chemical concentrations. A biomedical instrument turns one of them into numbers a clinician can trust. This course follows that path from the body to the screen: the **measurement chain**.

## Kinds of signal

- **Bioelectric**: ECG (heart), EMG (muscle), EEG (brain), EOG (eye).
- **Mechanical**: blood pressure, breathing, movement, heart sounds.
- **Chemical**: glucose, oxygen saturation, pH, lactate.
- **Thermal**: body temperature.
- **Optical / acoustic**: pulse oximetry, ultrasound.

Signals are **continuous** (analogue, like the voltage on the skin) or **discrete** (sampled numbers in a computer); **deterministic** or **random**; **periodic** (roughly, like the heartbeat) or not.

## Where bioelectric potentials come from

Cells keep a **resting membrane potential** of about −70 mV (inside negative) using ion gradients built by the Na⁺/K⁺ pump. When nerve or muscle cells fire, Na⁺ rushes in and the inside briefly reaches about +30 mV: an **action potential**, about 100 mV in total, lasting ~1 ms in nerve and ~300 ms in heart muscle. Millions of cells firing together create currents in the body's conducting tissues, and electrodes on the skin pick up the tiny differences in potential they produce.

## Typical signal sizes

| Signal | Amplitude | Bandwidth |
|---|---|---|
| ECG | 0.5–4 mV | 0.05–150 Hz |
| EMG (surface) | 0.05–5 mV | 10–500 Hz |
| EEG | 10–100 µV | 0.5–100 Hz |
| Action potential (in cell) | ~100 mV | up to ~10 kHz |

These are small compared with noise from mains wiring (hundreds of mV can couple onto a body), so instruments must amplify carefully and reject interference.

## The measurement chain

**Sensor / electrode** (converts the quantity to an electrical signal) → **amplifier** (makes it larger) → **filter** (removes unwanted frequencies) → **ADC** (analogue-to-digital converter) → **processing** (detect beats, compute values) → **display, storage, alarms**. Each stage can add noise or distortion; good design keeps the signal clean all the way.

## Example

An ECG of 1 mV must reach an ADC with a 3.3 V range. A gain of 1000 makes it 1 V: large enough to use the ADC well, with room for baseline drift.

## Recap

- Bioelectric, mechanical, chemical, thermal, optical signals.
- Resting potential ≈ −70 mV; action potential ≈ 100 mV swing.
- ECG mV, EEG µV; each has a typical bandwidth.
- Chain: sensor → amplifier → filter → ADC → processing → display.

## Check yourself

### Which signal has the smallest amplitude?
- [ ] ECG
- [ ] EMG
- [x] EEG
Why: Tens of microvolts.

### What does an ADC do?
- [x] Converts an analogue voltage into digital numbers
- [ ] Amplifies the signal
- [ ] Removes noise
Why: Analogue-to-digital converter.

## Final test

### A [[s]] mV signal is amplified by a gain of [[G]]. What is the output?
Given: s = one of 0.05, 0.1, 0.5, 1, 2; G = one of 100, 200, 500, 1000, 2000
- [x] [[round(s*G/1000, 3)]] V
- [ ] [[s*G]] V
- [ ] [[round(s/G, 5)]] V
- [ ] [[round(s*G/100, 2)]] V
Why: $[[s]] \text{ mV} \times [[G]] = [[s*G]]$ mV = [[round(s*G/1000, 3)]] V.

### What gain brings a [[s]] µV EEG signal up to [[v]] V?
Given: s = one of 10, 20, 50, 100; v = one of 0.5, 1, 2
- [x] [[round(v*1000000/s, 0)]]
- [ ] [[round(v*1000/s, 0)]]
- [ ] [[round(s/v, 2)]]
- [ ] [[round(v*1000000*s, 0)]]
Why: [[v]] V ÷ [[s]] µV = [[round(v*1000000/s, 0)]].

### A cell's membrane potential goes from [[a]] mV to [[b]] mV. How big is the change?
Given: a = -90..-60 step 5; b = 20..40 step 5
- [x] [[b - a]] mV
- [ ] [[b + a]] mV
- [ ] [[b]] mV
- [ ] [[a]] mV
Why: $[[b]] - ([[a]]) = [[b - a]]$ mV.

### Which signal is described: [[pick(t, "0.5–4 mV from the heart", "10–100 µV from the scalp", "0.05–5 mV from contracting muscle", "light absorption at a fingertip", "a pressure in mmHg in an artery", "glucose concentration in blood")]]?
Given: t = 0..5
- [x] [[pick(t, "ECG", "EEG", "EMG", "Optical (pulse oximetry)", "Mechanical (blood pressure)", "Chemical")]]
- [ ] [[pick(t, "EEG", "ECG", "ECG", "Chemical", "Optical (pulse oximetry)", "Optical (pulse oximetry)")]]
- [ ] [[pick(t, "EMG", "EMG", "EEG", "Mechanical (blood pressure)", "Chemical", "Mechanical (blood pressure)")]]
Why: Match the source and size.

### A heart rate of [[h]] beats per minute. What is the beat period and frequency?
Given: h = 40..180 step 5
- [x] [[round(60/h, 3)]] s and [[round(h/60, 3)]] Hz
- [ ] [[round(h/60, 3)]] s and [[round(60/h, 3)]] Hz
- [ ] [[h]] s and [[round(1/h, 4)]] Hz
- [ ] [[round(60/h, 3)]] s and [[h]] Hz
Why: Period = 60 / [[h]]; frequency = [[h]] / 60.

### What is the resting membrane potential of a typical neuron?
- [x] About −70 mV
- [ ] About +70 mV
- [ ] About −7 V
- [ ] 0 mV
Why: Inside negative relative to outside.

### What causes the rising phase of an action potential?
- [x] Na⁺ rushing into the cell
- [ ] K⁺ rushing in
- [ ] Water entering the cell
- [ ] ATP breakdown
Why: Voltage-gated sodium channels open.

### Why must bioelectric signals be amplified?
- [x] They are tiny (µV to mV) compared with the ADC range and noise
- [ ] They are too large
- [ ] To change their frequency
- [ ] To sterilise them
Why: Gain makes them usable.

### What is the order of the measurement chain?
- [x] Sensor, amplifier, filter, ADC, processing, display
- [ ] ADC, sensor, filter, display
- [ ] Display, processing, sensor
- [ ] Filter, sensor, ADC, amplifier
Why: Condition the signal before digitising.

### Which is a mechanical biomedical signal?
- [x] Blood pressure
- [ ] ECG
- [ ] Glucose level
- [ ] EEG
Why: A force per area.

### What is a periodic signal?
- [x] One that repeats at regular intervals
- [ ] One that never repeats
- [ ] A random signal
- [ ] A digital signal
Why: The ECG is roughly periodic.

### What is the typical ECG bandwidth?
- [x] About 0.05–150 Hz
- [ ] 10–500 kHz
- [ ] Only 50 Hz
- [ ] 1–2 Hz
Why: Diagnostic ECG standards.

### Where do skin electrodes' signals come from?
- [x] Currents from many cells firing together, conducted through tissue
- [ ] Single cells only
- [ ] The electrode itself
- [ ] Mains wiring
Why: Summed activity reaches the skin.

### Why is mains interference a problem for biosignals?
- [x] It can couple far larger voltages onto the body than the signals themselves
- [ ] It changes heart rate
- [ ] It is always filtered automatically
- [ ] It doesn't affect them
Why: Hundreds of mV vs µV–mV signals.

### What is a discrete signal?
- [x] A sequence of samples at separate time points
- [ ] A continuous voltage
- [ ] A private signal
- [ ] A random signal
Why: What a computer stores.
