---
title: Noise and artefacts
word: signal-to-noise ratio
week: 3
topic: Noise and artefacts
tier: full
minutes: 7
---
## Core idea

Every real recording is the wanted signal plus things you don't want. **Noise** is random (thermal noise in resistors, electrode noise); **interference** comes from other sources (50/60 Hz mains, radio); **artefacts** come from the patient or the setup (movement, breathing, muscle activity, a loose electrode). The **signal-to-noise ratio** (SNR) measures how much of a recording is useful.

## Signal-to-noise ratio

Using RMS (root-mean-square) amplitudes or powers:
$$\text{SNR}_{dB} = 20 \log_{10}\frac{A_{signal}}{A_{noise}} = 10 \log_{10}\frac{P_{signal}}{P_{noise}}$$

20 dB = 10× amplitude; 40 dB = 100×; 0 dB = equal. Higher is better.

## Sources

| Source | Character | Typical fix |
|---|---|---|
| **Power-line interference** | 50 Hz (Uzbekistan, Europe) or 60 Hz and harmonics | differential amplifier, shielding, twisted leads, notch filter |
| **Baseline wander** | < 1 Hz drift from breathing, electrode changes | high-pass filter (~0.5 Hz) |
| **Motion artefact** | large, slow-to-mid frequency jumps from cable/electrode movement | secure electrodes, gel, adaptive filtering, accelerometer reference |
| **Muscle (EMG) noise** | 20–500 Hz on an ECG | relax patient, low-pass filter |
| **Electrode contact noise** | spikes when contact changes | skin prep, good gel |
| **Thermal (Johnson) noise** | white, all frequencies; grows with resistance, bandwidth and temperature | limit bandwidth, low-noise amplifier |
| **Quantisation** | from the ADC | more bits, more gain |

Thermal noise voltage: $v_n = \sqrt{4kTRB}$. It grows with the square root of bandwidth, so recording only the band you need cuts noise.

## Reducing noise by averaging

If the signal repeats exactly and the noise is random and uncorrelated, averaging N repetitions keeps the signal and shrinks the noise by √N: SNR improves by **10 log₁₀ N dB**. This is how **evoked potentials** (tiny brain responses to a flash or click, < 1 µV) are seen beneath ~50 µV of EEG.

## Differential measurement

Mains interference appears almost equally on both electrodes (**common-mode**). A **differential amplifier** amplifies only the difference, rejecting common-mode voltage; its quality is the **common-mode rejection ratio** (CMRR), often 100–120 dB in medical amplifiers.

## Example

An ECG with a 1 mV R-wave has 0.1 mV RMS mains interference: SNR = 20 log(1/0.1) = 20 dB. A notch filter cuts the 50 Hz by a factor of 100: noise becomes 0.001 mV and SNR rises to 60 dB.

## Recap

- Noise (random), interference (external), artefacts (patient/setup).
- SNR_dB = 20 log(A_s/A_n); +20 dB = ×10 amplitude.
- Mains → differential amplifier, notch; wander → high-pass; motion → secure electrodes.
- Averaging N repeats improves SNR by √N (10 log N dB).

## Check yourself

### What does an SNR of 0 dB mean?
- [x] Signal and noise are equal
- [ ] No noise
- [ ] No signal
Why: log(1) = 0.

### What frequency is mains interference in Uzbekistan?
- [x] 50 Hz
- [ ] 60 Hz
- [ ] 100 kHz
Why: Like Europe; North America uses 60 Hz.

## Final test

### Signal RMS [[s]] mV, noise RMS [[n]] mV. What is the SNR?
Given: s = one of 0.5, 1, 2, 5, 10; n = one of 0.01, 0.02, 0.05, 0.1, 0.2
- [x] [[round(20*log10(s/n), 1)]] dB
- [ ] [[round(10*log10(s/n), 1)]] dB
- [ ] [[round(s/n, 1)]] dB
- [ ] [[round(20*log10(n/s), 1)]] dB
Why: $20 \log_{10}([[s]]/[[n]]) \approx [[round(20*log10(s/n), 1)]]$ dB.

### A recording's SNR is [[d]] dB. What is the ratio of signal to noise amplitude?
Given: d = one of 0, 6, 10, 20, 26, 30, 40, 60
- [x] [[round(10^(d/20), 2)]]
- [ ] [[round(10^(d/10), 2)]]
- [ ] [[d]]
- [ ] [[round(d/20, 2)]]
Why: $10^{[[d]]/20} \approx [[round(10^(d/20), 2)]]$.

### Averaging [[N]] repeated sweeps with random noise improves SNR by how much?
Given: N = one of 4, 16, 25, 64, 100, 256, 400, 1000
- [x] [[round(10*log10(N), 1)]] dB (noise ÷ [[round(sqrt(N), 2)]])
- [ ] [[round(20*log10(N), 1)]] dB (noise ÷ [[N]])
- [ ] [[N]] dB (noise ÷ [[N]])
- [ ] [[round(10*log10(N)/2, 1)]] dB (noise ÷ [[round(sqrt(N)/2, 2)]])
Why: Noise falls by $\sqrt{[[N]]}$: $20\log_{10}\sqrt{[[N]]} = 10 \log_{10} [[N]]$.

### A [[s]] µV evoked response sits in [[n]] µV of EEG noise. How many sweeps give an amplitude SNR of 1 (noise ÷ √N = signal)?
Given: s = one of 0.5, 1, 2, 5; n = one of 10, 20, 50
- [x] [[ceil((n/s)^2)]]
- [ ] [[ceil(n/s)]]
- [ ] [[ceil(2*n/s)]]
- [ ] [[ceil((n/s)^2/10)]]
Why: Need $\sqrt N \ge [[n]]/[[s]] = [[n/s]]$, so N ≥ [[ceil((n/s)^2)]].

### Thermal noise is proportional to √bandwidth. The bandwidth is cut from [[b1]] Hz to [[b2]] Hz. By what factor does the noise fall?
Given: b1 = one of 1000, 2000, 5000, 10000; k = one of 4, 10, 25, 100; b2 = b1/k
- [x] [[round(sqrt(k), 2)]]
- [ ] [[k]]
- [ ] [[round(k/2, 2)]]
- [ ] [[round(k^2, 0)]]
Why: $\sqrt{[[b1]]/[[b2]]} = \sqrt{[[k]]} \approx [[round(sqrt(k), 2)]]$.

### What causes baseline wander?
- [x] Breathing and slow electrode changes
- [ ] Mains power
- [ ] Muscle activity
- [ ] The ADC
Why: It is below about 1 Hz.

### Which filter removes baseline wander?
- [ ] Low-pass at 40 Hz
- [x] High-pass at about 0.5 Hz
- [ ] Notch at 50 Hz
- [ ] No filter can
Why: It removes slow drift.

### What is a motion artefact?
- [x] A disturbance caused by movement of the patient, electrodes or cables
- [ ] Mains interference
- [ ] Thermal noise
- [ ] Quantisation error
Why: Common in wearables.

### Why does a differential amplifier reject mains interference?
- [x] The interference is almost the same on both inputs, and only the difference is amplified
- [ ] It filters out 50 Hz
- [ ] It has high gain
- [ ] It uses batteries
Why: Common-mode rejection.

### What does CMRR measure?
- [x] How well an amplifier rejects signals common to both inputs
- [ ] The gain
- [ ] The sampling rate
- [ ] The SNR of the signal
Why: Often 100–120 dB in medical amplifiers.

### What kind of noise is thermal (Johnson) noise?
- [x] White: spread across all frequencies
- [ ] Only at 50 Hz
- [ ] Only below 1 Hz
- [ ] Periodic
Why: Random motion of charge carriers.

### Why does averaging only work for repeated, time-locked signals?
- [x] The signal must line up identically each time while the noise varies randomly
- [ ] Averaging adds noise
- [ ] It only works for EEG
- [ ] It removes the signal
Why: The signal adds coherently; noise doesn't.

### How do you reduce muscle noise on an ECG?
- [x] Ask the patient to relax and use a low-pass filter
- [ ] Increase gain
- [ ] Use a notch filter at 0.5 Hz
- [ ] Sample slower
Why: EMG is mostly above 20 Hz.

### What does +20 dB of SNR mean?
- [x] 10 times higher signal-to-noise amplitude ratio
- [ ] 20 times higher
- [ ] 2 times higher
- [ ] 100 times higher amplitude
Why: 20 log₁₀ 10 = 20.

### Why twist electrode leads together?
- [x] To reduce the loop area that picks up magnetic interference
- [ ] To make them stronger
- [ ] To shorten them
- [ ] For colour coding
Why: Less induced mains voltage.
