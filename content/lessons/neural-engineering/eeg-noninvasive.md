---
title: EEG and non-invasive methods
word: electroencephalography
week: 7
topic: EEG and non-invasive methods
tier: full
minutes: 9
---
## Core idea

Non-invasive methods measure brain activity without surgery. **EEG** records tiny voltages on the scalp produced by millions of neurons acting together. **MEG** records their magnetic fields; **fMRI** and **fNIRS** track blood oxygen changes that follow neural activity. Each trades off timing precision, spatial detail, cost and portability.

## Where EEG comes from

EEG mainly reflects synchronised **synaptic currents** in the pyramidal neurons of the cortex, which line up perpendicular to the surface. Signals are about **10–100 µV**: far smaller than ECG. The skull smears them, so each electrode sees a wide area (several cm²).

## Recording

- Electrodes are placed by the **10–20 system** (positions named by region, e.g. Fz, C3, Oz; odd numbers left, even right, z the midline).
- Each channel is a difference from a **reference** electrode (e.g. linked ears, or the average of all electrodes).
- Wet gel electrodes keep impedance below about 5–10 kΩ; dry electrodes are quicker but noisier.
- Sampling at 250–1000 Hz is typical.

## Rhythms

| Band | Frequency | Typical state |
|---|---|---|
| Delta | 0.5–4 Hz | Deep sleep |
| Theta | 4–8 Hz | Drowsiness, memory |
| Alpha | 8–13 Hz | Relaxed, eyes closed (strongest over the occipital lobe) |
| Beta | 13–30 Hz | Active thinking, movement preparation |
| Gamma | 30–100 Hz | Local processing |

The motor-cortex **mu rhythm** (8–13 Hz) falls when you move or even imagine moving: **event-related desynchronisation**, used in BCIs (week 10).

## Analysis

- **Artifacts**: eye blinks (large, frontal, < 4 Hz), muscle (broadband, high frequency), 50/60 Hz mains (removed with a notch filter). **ICA** can separate and remove blink and muscle components.
- **Power spectrum** (FFT, Welch's method) shows band power; frequency resolution = sampling rate / samples per window = 1 / window length.
- **Event-related potentials (ERPs)**: average many trials time-locked to a stimulus; the noise falls as 1/√N. The **P300** is a positive peak about 300 ms after a rare, attended stimulus.

## Other methods

| Method | Measures | Time resolution | Spatial resolution |
|---|---|---|---|
| EEG | Electric potential | ~1 ms | Several cm |
| MEG | Magnetic field | ~1 ms | ~5 mm–1 cm; needs a shielded room |
| fMRI | Blood-oxygen (BOLD) signal | ~1–2 s (blood response peaks after ~5 s) | ~1–3 mm |
| fNIRS | Blood oxygen via near-infrared light | ~0.1–1 s | ~1–3 cm, outer cortex only; portable |

## Example

A P300 is 5 µV in single trials buried in 20 µV of background EEG (SNR 0.25). Averaging 64 trials cuts the noise to 20/√64 = 2.5 µV, giving an SNR of 2.

## Recap

- EEG: synchronised cortical synaptic currents; 10–100 µV; 10–20 system; reference.
- Bands: delta, theta, alpha, beta, gamma; mu ERD with movement imagery.
- Artifacts (blinks, muscle, mains); ICA; spectra; ERPs average noise down by √N.
- EEG/MEG: millisecond timing, coarse space; fMRI: mm space, slow; fNIRS portable.

## Check yourself

### Which method has the best spatial resolution?
- [x] fMRI
- [ ] EEG
- [ ] fNIRS
Why: About 1–3 mm.

### Why average many trials to see an ERP?
- [x] Background EEG noise averages out as 1/√N
- [ ] Single trials have no signal
- [ ] Averaging removes the reference
Why: The ERP is time-locked; noise isn't.

## Final test

### An EEG peak at [[f]] Hz is in which band?
Given: f = one of 2, 3, 6, 7, 10, 11, 18, 25, 40, 60
- [x] [[if(f < 4, "Delta", if(f < 8, "Theta", if(f < 13, "Alpha", if(f < 30, "Beta", "Gamma"))))]]
- [ ] [[if(f < 4, "Theta", if(f < 8, "Alpha", if(f < 13, "Beta", if(f < 30, "Gamma", "Delta"))))]]
- [ ] [[if(f < 4, "Alpha", if(f < 8, "Delta", if(f < 13, "Theta", if(f < 30, "Alpha", "Beta"))))]]
Why: Delta < 4, theta 4–8, alpha 8–13, beta 13–30, gamma > 30 Hz.

### An ERP of [[s]] µV sits in [[n]] µV of background noise. After averaging [[k]] trials, what is the SNR?
Given: s = one of 2, 4, 5, 8; n = one of 10, 15, 20, 30; k = one of 16, 25, 36, 64, 100
- [x] [[round(s/(n/sqrt(k)), 2)]]
- [ ] [[round(s/(n/k), 2)]]
- [ ] [[round(s/n, 3)]]
- [ ] [[round(sqrt(s/n)*k, 2)]]
Why: Noise falls to [[n]]/√[[k]] = [[round(n/sqrt(k), 2)]] µV.

### An EEG is sampled at [[fs]] Hz and analysed in windows of [[n]] samples. What are the window length and frequency resolution?
Given: fs = one of 128, 250, 256, 500, 512, 1000; n = one of 256, 512, 1000, 1024, 2048
- [x] [[round(n/fs, 3)]] s; [[round(fs/n, 4)]] Hz
- [ ] [[round(fs/n, 4)]] s; [[round(n/fs, 3)]] Hz
- [ ] [[round(n/fs, 3)]] s; [[round(fs/n/2, 4)]] Hz
- [ ] [[n*fs]] s; [[fs]] Hz
Why: Resolution = fs / N = 1 / window length.

### To reach an SNR of [[target]] for an ERP of [[s]] µV in [[n]] µV of noise, how many trials must be averaged?
Given: target = one of 2, 3, 4, 5; s = one of 2, 5, 10; n = one of 10, 20, 40
- [x] [[ceil((target*n/s)^2)]]
- [ ] [[ceil(target*n/s)]]
- [ ] [[ceil((s/(target*n))^2)]]
- [ ] [[ceil(target*n*s)]]
Why: Need √N ≥ [[target]] × [[n]]/[[s]] = [[round(target*n/s, 2)]].

### Which method [[pick(t, "measures magnetic fields and needs a shielded room", "measures blood oxygen with near-infrared light and is portable", "has millimetre resolution but responds over seconds", "is cheap, portable and records voltages on the scalp")]]?
Given: t = 0..3
- [x] [[pick(t, "MEG", "fNIRS", "fMRI", "EEG")]]
- [ ] [[pick(t, "fMRI", "MEG", "EEG", "fNIRS")]]
- [ ] [[pick(t, "EEG", "fMRI", "fNIRS", "MEG")]]
Why: Each method measures something different.

### What generates most of the EEG signal?
- [x] Synchronised synaptic currents in cortical pyramidal neurons
- [ ] Single action potentials deep in the brain
- [ ] Muscle activity
- [ ] Blood flow
Why: They align perpendicular to the surface.

### What does "C3" mean in the 10–20 system?
- [x] A central electrode over the left hemisphere
- [ ] A frontal electrode on the right
- [ ] The midline occipital electrode
- [ ] A reference on the ear
Why: Odd numbers left, even right.

### Which rhythm is strongest over the occipital lobe with eyes closed?
- [x] Alpha
- [ ] Delta
- [ ] Gamma
- [ ] Beta
Why: 8–13 Hz.

### What is event-related desynchronisation of the mu rhythm?
- [x] A drop in 8–13 Hz motor-cortex power when moving or imagining movement
- [ ] A rise in delta during sleep
- [ ] The P300
- [ ] A blink artifact
Why: Used in motor-imagery BCIs.

### What does a notch filter at 50 or 60 Hz remove?
- [x] Mains electrical interference
- [ ] Eye blinks
- [ ] Alpha rhythm
- [ ] The P300
Why: Power-line hum.

### What is ICA used for in EEG?
- [x] Separating and removing artifact components like blinks
- [ ] Recording the signal
- [ ] Placing electrodes
- [ ] Stimulating the cortex
Why: Independent component analysis.

### What is the P300?
- [x] A positive ERP peak about 300 ms after a rare, attended stimulus
- [ ] A 300 Hz rhythm
- [ ] An artifact
- [ ] A type of electrode
Why: Used in spelling BCIs.

### Why is EEG spatial resolution poor?
- [x] The skull and scalp spread the currents over a wide area
- [ ] Electrodes are too small
- [ ] The sampling rate is too low
- [ ] Neurons are too fast
Why: Each electrode sees several cm².

### What does the fMRI BOLD signal measure?
- [x] Changes in blood oxygenation that follow neural activity
- [ ] Electric fields
- [ ] Magnetic fields from currents
- [ ] Neurotransmitter levels
Why: Blood-oxygen-level dependent.

### Why do EEG channels need a reference?
- [x] Each voltage is measured as a difference between two points
- [ ] To power the amplifier
- [ ] To remove the alpha rhythm
- [ ] To stimulate the scalp
Why: Linked ears or average reference.
