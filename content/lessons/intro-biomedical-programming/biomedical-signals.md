---
title: Biomedical signals and heart rate
word: electrocardiogram
week: 11
topic: Biomedical signals
tier: full
minutes: 6
---
## Core idea

An **electrocardiogram** (ECG) records the heart's electrical activity as voltage over time. Each beat makes a tall, sharp spike, the **R peak**. Finding the R peaks in code gives the time between beats and so the **heart rate**.

## The ECG waveform

One beat has a **P wave** (atria contract), the **QRS complex** (ventricles contract; R is its tall peak) and a **T wave** (ventricles recover). The time between two R peaks is the **RR interval**.

$$\text{HR (bpm)} = \frac{60}{RR \text{ (s)}}$$

An RR interval of 0.8 s gives 75 bpm.

## Finding peaks

SciPy has a peak finder:

```python
from scipy.signal import find_peaks
peaks, _ = find_peaks(ecg, height=0.5, distance=fs * 0.3)
```

- `height`: ignore anything smaller (P and T waves are lower than R).
- `distance`: at least this many samples between peaks, because two beats can't be closer than about 0.3 s.

`peaks` holds sample **indices**. Convert to seconds by dividing by `fs`.

## From peaks to heart rate

```python
rr = np.diff(peaks) / fs       # seconds between beats
hr = 60 / rr                   # beat-by-beat heart rate
print(hr.mean())
```

`np.diff` gives the differences between neighbours: `np.diff([100, 300, 520])` is `[200, 220]`.

## Noise

Real ECGs carry **noise**: muscle activity, 50/60 Hz mains hum, baseline wander from breathing. A **filter** removes frequencies outside the useful band (roughly 0.5–40 Hz) before peak finding.

## Example

At `fs = 250` Hz, R peaks are at samples 100, 300, 500 and 700. The RR interval is 200 samples = 0.8 s, so HR = 60 / 0.8 = 75 bpm. Counting another way: 3 intervals in 2.4 s.

## Recap

- ECG: P, QRS (R peak), T; RR interval between beats.
- HR = 60 / RR.
- `find_peaks` with `height` and `distance`; indices / fs → seconds.
- Filter noise first.

## Check yourself

### The RR interval is 1.0 s. What is the heart rate?
- [x] 60 bpm
- [ ] 100 bpm
- [ ] 1 bpm
Why: 60 / 1.0 = 60.

### Why set `distance` in `find_peaks`?
- [x] So two peaks closer than one possible heartbeat aren't both counted
- [ ] To make peaks taller
- [ ] To change the sampling rate
Why: Beats can't be closer than about 0.3 s.

## Final test

### The RR interval is [[rr]] s. What is the heart rate?
Given: rr = one of 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.5
- [x] [[60/rr]] bpm
- [ ] [[rr*60]] bpm
- [ ] [[round(1/rr, 2)]] bpm
- [ ] [[100*rr]] bpm
Why: $60 / [[rr]] = [[60/rr]]$ bpm.

### At fs = [[fs]] Hz, two R peaks are [[d]] samples apart. What is the heart rate?
Given: fs = one of 250, 500; rr = one of 0.5, 0.6, 0.75, 0.8, 1, 1.2; d = rr*fs
- [x] [[60/rr]] bpm
- [ ] [[60/d]] bpm
- [ ] [[d]] bpm
- [ ] [[fs*60/d/2]] bpm
Why: $[[d]] / [[fs]] = [[rr]]$ s, so HR = $60 / [[rr]] = [[60/rr]]$.

### R peaks are found at samples [[a]], [[b]] and [[c]]. What is `np.diff(peaks)`?
Given: a = 50..150; x = 150..300; y = 150..300; b = a + x; c = b + y
- [x] `[[[x]], [[y]]]`
- [ ] `[[[a]], [[b]]]`
- [ ] `[[[x + y]]]`
- [ ] `[[[b]], [[c]]]`
Why: Differences between neighbours: [[b]] − [[a]] = [[x]], [[c]] − [[b]] = [[y]].

### A [[T]] s ECG strip contains [[n]] beats. About what is the heart rate?
Given: T = one of 10, 15, 20, 30; n = 8..30
- [x] [[n*60/T]] bpm
- [ ] [[n*T]] bpm
- [ ] [[n]] bpm
- [ ] [[60/n]] bpm
Why: [[n]] beats in [[T]] s → $[[n]] \times 60 / [[T]] = [[n*60/T]]$ per minute.

### A peak is at sample [[i]] with fs = [[fs]] Hz. At what time is it?
Given: fs = one of 100, 250, 500, 1000; k = 1..40; i = k*fs/4
- [x] [[i/fs]] s
- [ ] [[i*fs]] s
- [ ] [[i]] s
- [ ] [[fs/i]] s
Why: Time = index / fs = [[i]] / [[fs]] = [[i/fs]] s.

### What does the R peak mark?
- [x] The tall spike of the QRS complex, when the ventricles are activated
- [ ] The atria contracting
- [ ] The ventricles recovering
- [ ] Breathing
Why: R is the most visible point in each beat.

### What is the RR interval?
- [ ] The height of the R peak
- [x] The time between two consecutive R peaks
- [ ] The length of the T wave
- [ ] The number of beats per minute
Why: It is the time per beat.

### What does the P wave show?
- [x] The atria being activated
- [ ] The ventricles recovering
- [ ] Noise
- [ ] The R peak
Why: P comes before the QRS complex.

### What does the T wave show?
- [ ] The atria contracting
- [x] The ventricles recovering (repolarising)
- [ ] Mains hum
- [ ] The heartbeat starting
Why: T follows the QRS.

### What does `find_peaks` return in `peaks`?
- [ ] Times in seconds
- [x] Sample indices of the peaks
- [ ] Heart rates
- [ ] Voltages
Why: Divide by fs to get seconds.

### Why use `height` in `find_peaks`?
- [x] To ignore smaller bumps such as P and T waves
- [ ] To make the signal larger
- [ ] To set the sample rate
- [ ] To remove the R peaks
Why: R peaks are the tallest part of a normal beat.

### What is baseline wander?
- [ ] A fast heart rhythm
- [x] A slow drift of the ECG's level, often from breathing
- [ ] The R peak
- [ ] A type of electrode
Why: It is low-frequency noise.

### What causes 50 or 60 Hz noise in an ECG?
- [x] The mains electricity supply
- [ ] The heart beating fast
- [ ] Breathing
- [ ] The P wave
Why: Power lines induce hum at the mains frequency.

### Why filter an ECG before finding peaks?
- [ ] To speed up the heart
- [x] To remove noise outside the useful frequency band
- [ ] To change units
- [ ] To add more peaks
Why: Noise can create false peaks or hide real ones.

### Which formula converts an RR interval in seconds to bpm?
- [x] HR = 60 / RR
- [ ] HR = RR × 60
- [ ] HR = 1 / RR
- [ ] HR = RR / 60
Why: There are 60 seconds in a minute.
