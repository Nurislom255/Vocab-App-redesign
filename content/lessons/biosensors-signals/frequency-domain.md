---
title: Frequency-domain analysis
word: power spectrum
week: 5
topic: Frequency-domain analysis
tier: full
minutes: 7
---
## Core idea

Any signal can be built from sine waves of different frequencies. The **Fourier transform** finds how much of each frequency is present. Looking at a biosignal this way reveals things the time trace hides: EEG rhythms, mains interference, tremor frequency, muscle fatigue.

## From time to frequency

A periodic signal is a sum of harmonics of its fundamental frequency f₀ (a **Fourier series**). A general signal has a continuous spectrum (**Fourier transform**). For sampled data we use the **discrete Fourier transform** (DFT), computed quickly by the **FFT** algorithm (N log N operations instead of N²).

## Frequency resolution

N samples at rate fₛ cover a duration T = N/fₛ. The DFT gives N frequency bins spaced
$$\Delta f = \frac{f_s}{N} = \frac{1}{T}$$
from 0 up to the Nyquist frequency fₛ/2 (the upper half mirrors the lower for real signals). Bin k corresponds to frequency k × Δf. **Longer recordings give finer resolution**; sampling faster doesn't.

**Zero-padding** interpolates the spectrum but doesn't add true resolution.

## The power spectrum

The **power spectral density** (PSD) shows power per frequency (e.g. µV²/Hz). Total power in a band = area under the PSD in that band. **Welch's method** averages spectra of overlapping segments for a smoother estimate.

**Leakage**: a recording that doesn't contain whole cycles smears a pure tone into neighbouring bins. Multiplying by a **window** (Hann, Hamming) before the FFT reduces leakage at a small cost in resolution.

## Spectrograms

Biosignals change over time. A **spectrogram** (short-time Fourier transform) computes spectra of short successive windows and plots frequency against time with colour for power. Window length trades time resolution against frequency resolution.

## Uses

- EEG band power: delta, theta, alpha, beta (week 8).
- EMG median frequency falls as a muscle fatigues.
- Finding interference: a sharp peak at 50 Hz (and 100, 150 Hz harmonics).
- HRV frequency measures: LF (0.04–0.15 Hz) and HF (0.15–0.4 Hz, linked to breathing).

## In Python

```python
import numpy as np
X = np.fft.rfft(x * np.hanning(len(x)))
f = np.fft.rfftfreq(len(x), d=1/fs)
power = np.abs(X)**2
```

`scipy.signal.welch` and `scipy.signal.spectrogram` do the rest.

## Example

A 4 s EEG at 256 Hz has N = 1024 samples: Δf = 0.25 Hz, bins up to 128 Hz. A peak at bin 40 is at 10 Hz: alpha rhythm, eyes closed and relaxed.

## Recap

- Signals = sums of sines; FFT computes the DFT fast.
- Δf = fₛ/N = 1/T; bin k → k Δf; up to fₛ/2.
- PSD, band power, Welch averaging; windows reduce leakage.
- Spectrograms show how the spectrum changes over time.

## Check yourself

### How do you get finer frequency resolution?
- [ ] Sample faster
- [x] Record for longer
- [ ] Use fewer bits
Why: Δf = 1/T.

### What does a window function reduce?
- [x] Spectral leakage
- [ ] Sampling rate
- [ ] Signal amplitude permanently
Why: It tapers the ends of the segment.

## Final test

### [[N]] samples are taken at [[fs]] Hz. What is the frequency resolution?
Given: N = one of 256, 512, 1000, 1024, 2048, 4096; fs = one of 100, 250, 256, 500, 1000
- [x] [[round(fs/N, 4)]] Hz
- [ ] [[round(N/fs, 4)]] Hz
- [ ] [[fs/2]] Hz
- [ ] [[round(fs/(2*N), 4)]] Hz
Why: $\Delta f = [[fs]] / [[N]] \approx [[round(fs/N, 4)]]$ Hz.

### A spectrum from [[N]] samples at [[fs]] Hz. What frequency is bin [[k]]?
Given: N = one of 256, 512, 1024, 2048; fs = one of 128, 256, 512, 1024; k = 1..100
- [x] [[round(k*fs/N, 3)]] Hz
- [ ] [[k]] Hz
- [ ] [[round(k*N/fs, 2)]] Hz
- [ ] [[round(k*fs/N/2, 3)]] Hz
Why: $[[k]] \times [[fs]]/[[N]] \approx [[round(k*fs/N, 3)]]$ Hz.

### You need [[d]] Hz resolution. How long must the recording be?
Given: d = one of 0.01, 0.05, 0.1, 0.25, 0.5, 1
- [x] [[round(1/d, 2)]] s
- [ ] [[d]] s
- [ ] [[round(2/d, 2)]] s
- [ ] [[round(1/(2*d), 2)]] s
Why: $T = 1/\Delta f = 1/[[d]] = [[round(1/d, 2)]]$ s.

### A PSD is flat at [[p]] µV²/Hz from [[f1]] to [[f2]] Hz. What is the power in that band?
Given: p = one of 0.5, 1, 2, 5, 10; f1 = 4..8; f2 = 10..14
- [x] [[p*(f2 - f1)]] µV²
- [ ] [[p]] µV²
- [ ] [[p*f2]] µV²
- [ ] [[round(p/(f2 - f1), 3)]] µV²
Why: Area = $[[p]] \times ([[f2]] - [[f1]]) = [[p*(f2 - f1)]]$ µV².

### Mains at [[f]] Hz has a harmonic number [[n]]. Sampled at [[fs]] Hz, where does that harmonic show up in the spectrum?
Given: f = one of 50, 60; n = 2..5; fs = one of 250, 500
- [x] [[if(f*n <= fs/2, "At " + f*n + " Hz", "Aliased to " + abs(f*n - fs) + " Hz")]]
- [ ] [[if(f*n <= fs/2, "Aliased to " + abs(f*n - fs) + " Hz", "At " + f*n + " Hz")]]
- [ ] At [[f]] Hz
Why: The [[n]]th harmonic is $[[n]] \times [[f]] = [[f*n]]$ Hz; Nyquist is [[fs/2]] Hz.

### What does the FFT compute?
- [x] The discrete Fourier transform, quickly
- [ ] A filter
- [ ] The heart rate directly
- [ ] The time-domain mean
Why: N log N instead of N² operations.

### What does a power spectrum show?
- [x] How much power the signal has at each frequency
- [ ] The signal against time
- [ ] The ADC resolution
- [ ] The electrode impedance
Why: Peaks reveal rhythms and interference.

### What is spectral leakage?
- [x] Energy of a pure tone smearing into neighbouring frequency bins
- [ ] Electrode gel drying
- [ ] Signal clipping
- [ ] Aliasing
Why: Caused by not having whole cycles in the window.

### What is a spectrogram?
- [x] A plot of frequency content against time
- [ ] A single spectrum
- [ ] A time trace
- [ ] An ECG lead
Why: Short-time Fourier transforms of successive windows.

### Does zero-padding improve true frequency resolution?
- [ ] Yes, greatly
- [x] No, it only interpolates the spectrum
- [ ] Yes, but only for EEG
- [ ] It halves it
Why: No new information is added.

### What does Welch's method do?
- [x] Averages the spectra of overlapping segments for a smoother estimate
- [ ] Filters at 50 Hz
- [ ] Detects peaks
- [ ] Increases sampling rate
Why: Less variance, slightly less resolution.

### What happens to EMG median frequency as a muscle fatigues?
- [x] It falls
- [ ] It rises
- [ ] It stays the same
- [ ] It becomes 50 Hz
Why: Conduction velocity drops.

### What is the highest frequency an FFT of sampled data shows?
- [x] fₛ/2, the Nyquist frequency
- [ ] fₛ
- [ ] 2 fₛ
- [ ] Unlimited
Why: The upper half mirrors the lower.

### What is the trade-off in spectrogram window length?
- [x] Longer windows give finer frequency resolution but coarser time resolution
- [ ] Longer windows give better everything
- [ ] Window length has no effect
- [ ] Shorter windows give finer frequency resolution
Why: Δf = 1/T for each window.

### What HRV band is linked to breathing?
- [x] HF, 0.15–0.4 Hz
- [ ] LF, 0.04–0.15 Hz
- [ ] 50 Hz
- [ ] Alpha, 8–13 Hz
Why: Respiratory sinus arrhythmia.
