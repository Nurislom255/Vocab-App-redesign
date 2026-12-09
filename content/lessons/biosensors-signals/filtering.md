---
title: Filtering
word: band-pass filter
week: 6
topic: Filtering
tier: full
minutes: 7
---
## Core idea

A **filter** keeps the frequencies you want and removes the rest. Because each biosignal lives in a known band and most noise lives elsewhere, filtering is the single most useful tool in biosignal processing. It can be done in analogue hardware (before the ADC) or digitally in code.

## Filter types

| Type | Passes | Biomedical use |
|---|---|---|
| **Low-pass** | below f_c | anti-aliasing; remove EMG noise from ECG |
| **High-pass** | above f_c | remove baseline wander and DC offset |
| **Band-pass** | between f₁ and f₂ | ECG 0.5–40 Hz (monitoring); EMG 20–450 Hz |
| **Notch (band-stop)** | all except a narrow band | remove 50 Hz mains |

The **cut-off frequency** f_c is where the output has fallen to 1/√2 (−3 dB, half power) of the passband. Beyond it, the gain falls at a **roll-off** rate: **20 dB per decade per order** (6 dB/octave per order). Higher order = sharper but more complex, more delay, and possible ringing.

## A first-order RC filter

A resistor and capacitor make the simplest analogue filter:
$$f_c = \frac{1}{2\pi R C}$$
RC low-pass: R in series, C to ground. RC high-pass: C in series, R to ground.

## Digital filters: FIR and IIR

- **FIR** (finite impulse response): output = weighted sum of recent inputs. Always stable; can have **linear phase** (no shape distortion, constant delay of (N−1)/2 samples). Needs more coefficients for sharp cut-offs.
- **IIR** (infinite impulse response): also feeds back past outputs. Very efficient (Butterworth, Chebyshev), but nonlinear phase and possible instability.

**Zero-phase filtering** (filter forwards, then backwards: `filtfilt`) removes phase distortion for offline analysis, but can't run in real time.

A moving average of M samples is a simple FIR low-pass.

## In Python

```python
from scipy.signal import butter, filtfilt, iirnotch
b, a = butter(4, [0.5, 40], btype='bandpass', fs=500)
clean = filtfilt(b, a, ecg)
bn, an = iirnotch(50, Q=30, fs=500)
clean = filtfilt(bn, an, clean)
```

The notch's **Q** = centre frequency ÷ bandwidth: Q = 30 at 50 Hz removes about 1.7 Hz around 50 Hz.

## Cautions

Filters change signals: a high-pass above ~0.5 Hz distorts the ECG's ST segment (used to diagnose heart attack), so diagnostic ECGs use 0.05 Hz. Ringing from sharp filters can create false waves. Filter only what you must.

## Example

A wearable ECG at 250 Hz: 4th-order Butterworth band-pass 0.5–40 Hz removes wander and muscle noise; a 50 Hz notch is then barely needed because 50 Hz is already above the band, down by 4 × 20 × log₁₀(50/40) ≈ 7.8 dB more than at 40 Hz.

## Recap

- Low-pass, high-pass, band-pass, notch.
- f_c at −3 dB; roll-off 20 dB/decade per order.
- RC: f_c = 1/(2πRC).
- FIR: stable, linear phase; IIR: efficient, nonlinear phase; filtfilt for zero phase.

## Check yourself

### Which filter removes baseline wander?
- [ ] Low-pass
- [x] High-pass
- [ ] Notch at 50 Hz
Why: Wander is below about 0.5 Hz.

### What is special about FIR filters?
- [x] They are always stable and can have linear phase
- [ ] They use feedback
- [ ] They can only be analogue
Why: Output depends only on inputs.

## Final test

### An RC filter has R = [[R]] kΩ and C = [[C]] µF. What is its cut-off frequency?
Given: R = one of 1, 2.2, 4.7, 10, 22, 47, 100; C = one of 0.1, 0.47, 1, 2.2, 10
- [x] [[round(1/(2*pi*R*1000*C/1000000), 2)]] Hz
- [ ] [[round(1/(R*1000*C/1000000), 2)]] Hz
- [ ] [[round(2*pi*R*C, 3)]] Hz
- [ ] [[round(1/(2*pi*R*C), 4)]] Hz
Why: $f_c = 1/(2\pi \times [[R*1000]] \times [[C]] \times 10^{-6}) \approx [[round(1/(2*pi*R*1000*C/1000000), 2)]]$ Hz.

### A [[n]]th-order low-pass filter with f_c = [[fc]] Hz. About how much is a [[f]] Hz component attenuated relative to the passband?
Given: n = 1..6; fc = one of 10, 20, 40, 100; k = one of 10, 100; f = fc*k
- [x] [[20*n*log10(k)]] dB
- [ ] [[20*log10(k)]] dB
- [ ] [[6*n]] dB
- [ ] [[3*n]] dB
Why: [[log10(k)]] decade(s) × 20 dB × order [[n]] = [[20*n*log10(k)]] dB.

### Which filter would you use to [[pick(t, "remove 50 Hz mains", "keep ECG between 0.5 and 40 Hz", "prevent aliasing before the ADC", "remove electrode DC offset", "remove muscle noise above 40 Hz from an ECG", "keep EMG between 20 and 450 Hz")]]?
Given: t = 0..5
- [x] [[pick(t, "Notch", "Band-pass", "Low-pass", "High-pass", "Low-pass", "Band-pass")]]
- [ ] [[pick(t, "High-pass", "Notch", "High-pass", "Low-pass", "High-pass", "Notch")]]
- [ ] [[pick(t, "Low-pass", "High-pass", "Notch", "Notch", "Notch", "High-pass")]]
Why: Match the band you keep or remove.

### A notch filter at [[f]] Hz has Q = [[Q]]. What bandwidth does it remove?
Given: f = one of 50, 60; Q = one of 5, 10, 20, 25, 30, 50
- [x] [[round(f/Q, 2)]] Hz
- [ ] [[f*Q]] Hz
- [ ] [[Q]] Hz
- [ ] [[round(Q/f, 3)]] Hz
Why: Bandwidth = $[[f]] / [[Q]] \approx [[round(f/Q, 2)]]$ Hz.

### A linear-phase FIR filter has [[N]] coefficients at [[fs]] Hz. What is its delay?
Given: N = one of 11, 21, 31, 51, 101, 201; fs = one of 250, 500, 1000
- [x] [[round((N - 1)/2/fs*1000, 2)]] ms
- [ ] [[round(N/fs*1000, 2)]] ms
- [ ] [[(N - 1)/2]] ms
- [ ] 0 ms
Why: $(N-1)/2 = [[(N - 1)/2]]$ samples ÷ [[fs]] Hz ≈ [[round((N - 1)/2/fs*1000, 2)]] ms.

### What is the cut-off frequency of a filter?
- [x] The frequency where output power falls to half (−3 dB)
- [ ] The frequency where output is zero
- [ ] The sampling rate
- [ ] The highest frequency in the signal
Why: Amplitude 1/√2 of the passband.

### What does a higher filter order give?
- [x] A sharper roll-off, at the cost of complexity and delay
- [ ] A wider passband
- [ ] No change
- [ ] Less attenuation
Why: 20 dB/decade per order.

### What is an IIR filter?
- [x] A filter that uses past outputs as well as inputs (feedback)
- [ ] A filter with only input weights
- [ ] An analogue RC filter only
- [ ] A notch only
Why: Efficient but nonlinear phase.

### What does filtfilt do?
- [x] Filters forwards and backwards to cancel phase distortion
- [ ] Filters twice as fast
- [ ] Removes all noise
- [ ] Converts to frequency
Why: Zero phase, offline only.

### Why do diagnostic ECGs use a 0.05 Hz high-pass rather than 0.5 Hz?
- [x] A higher cut-off distorts the ST segment used to diagnose heart attack
- [ ] It removes more noise
- [ ] It is cheaper
- [ ] 0.5 Hz is illegal
Why: Low-frequency content matters diagnostically.

### What is a moving-average filter?
- [x] A simple FIR low-pass filter
- [ ] A high-pass IIR filter
- [ ] A notch filter
- [ ] An ADC
Why: Equal weights over M samples.

### What can very sharp filters cause?
- [x] Ringing that may look like false waves
- [ ] Higher sampling rate
- [ ] Better phase
- [ ] Nothing harmful
Why: Abrupt cut-offs oscillate in time.

### What does an RC high-pass look like?
- [x] Capacitor in series, resistor to ground
- [ ] Resistor in series, capacitor to ground
- [ ] Two resistors
- [ ] Two capacitors
Why: The capacitor blocks DC.

### How fast does a first-order filter roll off?
- [x] 20 dB per decade
- [ ] 6 dB per decade
- [ ] 40 dB per decade
- [ ] 3 dB per decade
Why: That is 6 dB per octave.

### Why should you filter only as much as necessary?
- [x] Filters also distort and remove parts of the real signal
- [ ] Filters are expensive
- [ ] Filters add noise
- [ ] It doesn't matter
Why: Each filter changes shape and timing.
