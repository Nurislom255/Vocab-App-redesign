---
title: Sampling and digitisation
word: aliasing
week: 2
topic: Sampling and digitisation
tier: full
minutes: 7
---
## Core idea

A computer can't store a continuous signal; it stores **samples** taken at regular intervals, each rounded to one of a fixed set of levels. Sample too slowly and fast components masquerade as slow ones: **aliasing**. Use too few levels and small details are lost in rounding: **quantisation error**.

## Sampling

The **sampling rate** fₛ (samples per second, Hz) and the **sampling interval** Tₛ = 1/fₛ.

**Nyquist–Shannon sampling theorem**: to capture a signal whose highest frequency is f_max, sample at
$$f_s > 2 f_{max}$$
Half the sampling rate, fₛ/2, is the **Nyquist frequency**.

## Aliasing

A component above fₛ/2 doesn't disappear: it **folds back** and appears at a false lower frequency:
$$f_{alias} = |f - k f_s|$$
for the whole number k that brings it into 0…fₛ/2. Once aliased, it can't be removed. So an analogue **anti-aliasing low-pass filter** must cut frequencies above fₛ/2 **before** the ADC. In practice, sample at 2.5–10 × f_max to leave room for the filter's slope.

Example: 50 Hz mains sampled at 60 Hz appears at |50 − 60| = 10 Hz, right in the ECG band.

## Quantisation

An **N-bit** ADC has 2ᴺ levels across its input range V_FS. The **resolution** (LSB size) is
$$\Delta = \frac{V_{FS}}{2^N}$$
Rounding adds an error of up to ±Δ/2. For an ideal ADC the signal-to-quantisation-noise ratio of a full-scale sine is about **6.02 N + 1.76 dB**: each extra bit adds about 6 dB.

## Choosing an ADC

Match the range to the amplified signal (use most of it, but leave headroom), pick enough bits that Δ is well below the smallest detail you need, and a rate that suits the bandwidth. Medical ECGs often use 12–24 bits at 250–1000 Hz.

Data rate = channels × fₛ × bits per sample. A 12-lead ECG at 500 Hz, 16 bits: 12 × 500 × 16 = 96,000 bit/s.

## Example

An EMG with content up to 500 Hz: sample at ≥ 1000 Hz (say 2000 Hz), anti-alias filter at 500 Hz. A 12-bit ADC over 3.3 V has Δ = 3.3 / 4096 ≈ 0.8 mV; after a gain of 1000, that's 0.8 µV at the electrode, fine for EMG.

## Recap

- fₛ > 2 f_max; Nyquist frequency = fₛ/2.
- Aliasing folds f to |f − k fₛ|; prevent it with an anti-aliasing filter before the ADC.
- N bits: 2ᴺ levels; Δ = V_FS / 2ᴺ; ≈ 6 dB per bit.
- Data rate = channels × fₛ × bits.

## Check yourself

### A signal contains frequencies up to 100 Hz. What is the minimum sampling rate?
- [ ] 100 Hz
- [x] More than 200 Hz
- [ ] 50 Hz
Why: fₛ > 2 f_max.

### Where must the anti-aliasing filter go?
- [x] Before the ADC
- [ ] After the ADC, in software
- [ ] Anywhere
Why: Once aliased, the error can't be removed.

## Final test

### A signal's highest frequency is [[f]] Hz. What is the minimum sampling rate, and the sampling interval at that rate?
Given: f = one of 40, 50, 100, 150, 250, 500, 1000
- [x] [[2*f]] Hz, [[round(1000/(2*f), 3)]] ms
- [ ] [[f]] Hz, [[round(1000/f, 3)]] ms
- [ ] [[2*f]] Hz, [[2*f]] ms
- [ ] [[4*f]] Hz, [[round(1000/(4*f), 3)]] ms
Why: $2 \times [[f]] = [[2*f]]$ Hz; interval = 1/[[2*f]] s.

### A [[f]] Hz tone is sampled at [[fs]] Hz. At what frequency does it appear?
Given: fs = one of 100, 200, 250, 500; m = 55..95 step 5; f = round(fs*m/100, 0)
- [x] [[fs - f]] Hz
- [ ] [[f]] Hz
- [ ] [[f - fs/2]] Hz
- [ ] [[f + fs]] Hz
Why: Above fₛ/2 = [[fs/2]] Hz it folds to $|[[f]] - [[fs]]| = [[fs - f]]$ Hz.

### An [[N]]-bit ADC has a [[V]] V range. What is its resolution (LSB)?
Given: N = one of 8, 10, 12, 16; V = one of 1, 2.5, 3.3, 5
- [x] [[round(V*1000/2^N, 4)]] mV
- [ ] [[round(V*1000/N, 2)]] mV
- [ ] [[round(V*1000/2^(N - 1), 4)]] mV
- [ ] [[round(V*1000/(2*N), 2)]] mV
Why: $[[V]] / 2^{[[N]]} = [[V]] / [[2^N]] \approx [[round(V*1000/2^N, 4)]]$ mV.

### What is the ideal signal-to-quantisation-noise ratio of an [[N]]-bit ADC?
Given: N = 8..24
- [x] [[round(6.02*N + 1.76, 2)]] dB
- [ ] [[round(6.02*N, 2)]] dB
- [ ] [[round(3.01*N + 1.76, 2)]] dB
- [ ] [[N]] dB
Why: $6.02 \times [[N]] + 1.76 = [[round(6.02*N + 1.76, 2)]]$ dB.

### [[c]] channels sampled at [[fs]] Hz with [[b]]-bit samples. What is the data rate?
Given: c = one of 1, 3, 8, 12, 32, 64; fs = one of 250, 500, 1000, 2000; b = one of 12, 16, 24
- [x] [[c*fs*b]] bit/s
- [ ] [[c*fs]] bit/s
- [ ] [[fs*b]] bit/s
- [ ] [[round(c*fs*b/8, 0)]] bit/s
Why: $[[c]] \times [[fs]] \times [[b]] = [[c*fs*b]]$ bit/s (= [[c*fs*b/8]] bytes/s).

### What is the Nyquist frequency?
- [x] Half the sampling rate
- [ ] Twice the sampling rate
- [ ] The highest frequency in the signal
- [ ] 50 Hz
Why: The highest frequency that can be represented.

### What is aliasing?
- [x] High-frequency components appearing at false lower frequencies after sampling
- [ ] Noise from electrodes
- [ ] Rounding error
- [ ] Amplifier saturation
Why: They fold back below fₛ/2.

### Why can't aliasing be fixed after sampling?
- [x] The aliased component is indistinguishable from a real low-frequency one
- [ ] Computers are too slow
- [ ] Filters can't run in software
- [ ] It can always be fixed
Why: The information is lost.

### What is quantisation error?
- [x] The rounding error from representing a voltage with a finite number of levels
- [ ] Sampling too slowly
- [ ] Electrode noise
- [ ] Clipping
Why: Up to ±half an LSB.

### How many levels does an N-bit ADC have?
- [x] 2ᴺ
- [ ] N
- [ ] 2N
- [ ] N²
Why: Each bit doubles the count.

### Why sample faster than exactly 2 f_max in practice?
- [x] Real anti-aliasing filters roll off gradually and need room
- [ ] It saves memory
- [ ] The theorem is wrong
- [ ] Faster is always cheaper
Why: 2.5–10 × is common.

### What does each extra ADC bit add to SQNR?
- [x] About 6 dB
- [ ] About 1 dB
- [ ] About 20 dB
- [ ] Nothing
Why: Halving the step size.

### What happens if the signal exceeds the ADC range?
- [x] It clips: values stick at the maximum or minimum
- [ ] It aliases
- [ ] It is quantised more finely
- [ ] Nothing
Why: Leave headroom.

### What is the sampling interval?
- [x] The time between samples, 1/fₛ
- [ ] The number of bits
- [ ] The range of the ADC
- [ ] The total recording time
Why: 500 Hz → 2 ms.

### Why is aliasing of 50 Hz mains a particular worry for ECG?
- [x] Undersampling can fold it into the ECG band, where it can't be removed
- [ ] It changes the heart rate
- [ ] It damages the ADC
- [ ] It is always above Nyquist
Why: E.g. sampled at 60 Hz it appears at 10 Hz.
