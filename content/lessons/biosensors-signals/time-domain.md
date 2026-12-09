---
title: Time-domain analysis
word: heart-rate variability
week: 4
topic: Time-domain analysis
tier: full
minutes: 7
---
## Core idea

Many clinical numbers come straight from the signal as it changes in time: heart rate from the spacing of beats, breathing rate from peaks of a chest signal, muscle effort from the size of an EMG. **Time-domain analysis** finds features (peaks, intervals, areas) and summarises them with statistics.

## Basic measures

For samples x₁…x_N:

- **Mean**: the average level (the DC offset).
- **RMS**: $\sqrt{\frac{1}{N}\sum x_i^2}$, the effective amplitude; used for EMG strength.
- **Peak-to-peak**: max − min.
- **Moving average** of width M: replaces each sample with the mean of M neighbours; smooths noise but blurs sharp features.

## Peak detection

Find local maxima above a **threshold**, with a **refractory period** (minimum gap) so one beat isn't counted twice. Thresholds can be fixed or **adaptive** (a fraction of recent peak heights), which copes with changing amplitude. Differentiating first emphasises steep edges (like the QRS complex).

From R-peak times you get **RR intervals** (seconds between beats) and the instantaneous heart rate **HR = 60 / RR** beats per minute.

## Heart-rate variability (HRV)

Healthy hearts don't beat like metronomes; the autonomic nervous system speeds and slows them beat to beat. Reduced **HRV** predicts worse outcomes after heart attack and indicates stress or fatigue.

Time-domain HRV measures (on normal-to-normal intervals):

- **SDNN**: standard deviation of the RR intervals (overall variability).
- **RMSSD**: root mean square of successive differences, $\sqrt{\frac{1}{N-1}\sum (RR_{i+1} - RR_i)^2}$ (short-term, vagal activity).
- **pNN50**: percentage of successive differences > 50 ms.

Short-term HRV is usually measured over 5 minutes.

## Ensemble averaging

Align repeated events (e.g. each heartbeat at its R peak) and average them: a clean template beat, useful for measuring wave shapes in noisy recordings. Same √N principle as before.

## Example

R peaks at 0.00, 0.80, 1.62, 2.40, 3.22 s. RR intervals: 0.80, 0.82, 0.78, 0.82 s. Mean RR 0.805 s → HR ≈ 74.5 bpm. Successive differences: 0.02, −0.04, 0.04 s; RMSSD = √((0.0004 + 0.0016 + 0.0016)/3) ≈ 0.035 s = 35 ms.

## Recap

- Mean, RMS, peak-to-peak, moving average.
- Peak detection: threshold + refractory period; adaptive thresholds.
- HR = 60 / RR; HRV: SDNN, RMSSD, pNN50.
- Ensemble averaging aligns and averages repeated events.

## Check yourself

### What is the heart rate if the RR interval is 0.75 s?
- [x] 80 bpm
- [ ] 75 bpm
- [ ] 45 bpm
Why: 60 / 0.75.

### Why use a refractory period in peak detection?
- [x] To avoid counting one beat twice
- [ ] To speed up the algorithm
- [ ] To remove mains noise
Why: A real heart can't beat again within ~200 ms.

## Final test

### The RR interval is [[r]] s. What is the heart rate?
Given: r = one of 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.5
- [x] [[round(60/r, 1)]] bpm
- [ ] [[round(r*60, 1)]] bpm
- [ ] [[round(1/r, 2)]] bpm
- [ ] [[round(60*r/2, 1)]] bpm
Why: $60 / [[r]] = [[round(60/r, 1)]]$ bpm.

### RR intervals (ms): [[a]], [[b]], [[c]]. What is the RMSSD?
Given: a = 700..900 step 10; b = 700..900 step 10; c = 700..900 step 10
Require: a != b or b != c
- [x] [[round(sqrt(((b - a)^2 + (c - b)^2)/2), 1)]] ms
- [ ] [[round(sqrt(((b - a)^2 + (c - b)^2)), 1)]] ms
- [ ] [[round((abs(b - a) + abs(c - b))/2 + 0.5, 1)]] ms
- [ ] [[round((a + b + c)/3, 1)]] ms
Why: Differences [[b - a]] and [[c - b]]; $\sqrt{([[b - a]]^2 + [[c - b]]^2)/2} \approx [[round(sqrt(((b - a)^2 + (c - b)^2)/2), 1)]]$ ms.

### A signal has samples [[a]], [[b]], [[c]], [[d]]. What is its RMS?
Given: a = -4..4; b = -4..4; c = -4..4; d = -4..4
Require: a*a + b*b + c*c + d*d > 0
- [x] [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]]
- [ ] [[round((a + b + c + d)/4, 3)]]
- [ ] [[round(sqrt(a^2 + b^2 + c^2 + d^2), 3)]]
- [ ] [[round((abs(a) + abs(b) + abs(c) + abs(d))/4 + 0.1, 3)]]
Why: $\sqrt{([[a^2]] + [[b^2]] + [[c^2]] + [[d^2]])/4} \approx [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]]$.

### A detector counts [[n]] R peaks in [[t]] s. What is the average heart rate?
Given: t = one of 10, 15, 20, 30, 60; n = 8..60
Require: n*60/t >= 40 and n*60/t <= 200
- [x] [[round(n*60/t, 1)]] bpm
- [ ] [[n]] bpm
- [ ] [[round(n*t/60, 1)]] bpm
- [ ] [[round(t*60/n, 1)]] bpm
Why: $[[n]] \times 60 / [[t]] = [[round(n*60/t, 1)]]$ bpm.

### A detector's refractory period is [[r]] ms. What is the highest heart rate it can count?
Given: r = one of 200, 250, 300, 350, 400
- [x] [[round(60000/r, 0)]] bpm
- [ ] [[r]] bpm
- [ ] [[round(r*60/1000, 1)]] bpm
- [ ] [[round(60000/r/2, 0)]] bpm
Why: At most one beat per [[r]] ms: $60000/[[r]] = [[round(60000/r, 0)]]$ bpm.

### What does RMS measure?
- [x] The effective amplitude, including both positive and negative swings
- [ ] The mean value
- [ ] The highest peak
- [ ] The frequency
Why: Squares make all values count positively.

### What does a moving average do?
- [x] Smooths noise but blurs sharp features
- [ ] Sharpens peaks
- [ ] Removes the DC offset only
- [ ] Increases sampling rate
Why: Each output averages several inputs.

### What is an adaptive threshold?
- [x] A threshold that follows recent peak heights
- [ ] A fixed voltage
- [ ] A frequency cut-off
- [ ] A gain setting
Why: It copes with changing signal amplitude.

### What does SDNN measure?
- [x] The standard deviation of normal RR intervals: overall HRV
- [ ] Average heart rate
- [ ] The QRS width
- [ ] Short-term beat-to-beat changes only
Why: RMSSD focuses on short-term changes.

### What does reduced HRV indicate?
- [x] Stress, fatigue or worse cardiac outcomes
- [ ] Excellent fitness always
- [ ] A broken sensor always
- [ ] Nothing
Why: The autonomic system is less responsive.

### What is pNN50?
- [x] The percentage of successive RR differences greater than 50 ms
- [ ] The heart rate at 50 years old
- [ ] 50 % of beats
- [ ] The QRS amplitude
Why: A short-term HRV measure.

### What is ensemble averaging?
- [x] Aligning repeated events and averaging them to get a clean template
- [ ] Averaging all samples into one number
- [ ] Filtering at 50 Hz
- [ ] Counting peaks
Why: Noise falls by √N.

### Why differentiate a signal before detecting QRS peaks?
- [x] It emphasises steep slopes, which the QRS has and P and T waves don't
- [ ] It removes all noise
- [ ] It slows the signal
- [ ] It converts to frequency
Why: Better separation of the QRS.

### How long is a standard short-term HRV recording?
- [x] About 5 minutes
- [ ] 5 seconds
- [ ] 24 hours always
- [ ] 1 beat
Why: Long-term HRV uses 24 h.

### What is peak-to-peak amplitude?
- [x] Maximum minus minimum
- [ ] Twice the mean
- [ ] The RMS value
- [ ] The number of peaks
Why: The full swing of the signal.
