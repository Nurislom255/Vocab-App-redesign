---
title: The ECG
word: QRS complex
week: 7
topic: The ECG
tier: full
minutes: 7
---
## Core idea

The **electrocardiogram** records the heart's electrical activity from the skin. Each beat produces a characteristic sequence of waves, and their timing and shape reveal heart rate, rhythm, conduction problems and damage. It is the most common biosignal in medicine and in wearables.

## Cardiac electrophysiology

The heartbeat starts in the **sinoatrial (SA) node**, the natural pacemaker (60–100 beats/min at rest). The impulse spreads across the atria, is delayed at the **atrioventricular (AV) node** (letting the ventricles fill), then races down the **bundle of His**, bundle branches and **Purkinje fibres** so the ventricles contract together. Cardiac cells have long action potentials (~300 ms) with a plateau, which prevents tetanus.

## The waves

| Feature | Meaning | Typical duration |
|---|---|---|
| **P wave** | atrial depolarisation | < 120 ms |
| **PR interval** | atria to ventricles (AV delay) | 120–200 ms |
| **QRS complex** | ventricular depolarisation (big, sharp) | < 120 ms |
| **ST segment** | ventricles fully depolarised | flat normally |
| **T wave** | ventricular repolarisation | |
| **QT interval** | whole ventricular activity | ~350–450 ms (rate-dependent) |

Atrial repolarisation is hidden in the QRS. ST elevation suggests an acute heart attack; a long QT predicts dangerous arrhythmias.

**Corrected QT** (Bazett): $QT_c = QT / \sqrt{RR}$ (RR in seconds).

## Leads

A standard **12-lead ECG** uses 10 electrodes: limb leads I, II, III (Einthoven's triangle: II = I + III), augmented leads aVR, aVL, aVF, and chest leads V1–V6. Each views the heart from a different angle. Wearables usually record one lead.

On paper at 25 mm/s, one small square (1 mm) = 40 ms and one large square (5 mm) = 200 ms; 10 mm = 1 mV. Quick rate: **HR ≈ 300 / number of large squares between R waves**.

## QRS detection: Pan–Tompkins

A classic real-time algorithm (1985):

1. **Band-pass** 5–15 Hz (keeps QRS energy, removes wander, T waves and noise).
2. **Differentiate** (slopes).
3. **Square** (all positive, emphasises big slopes).
4. **Moving-window integration** (~150 ms window).
5. **Adaptive thresholds** with a 200 ms refractory period and search-back for missed beats.

It still underlies many detectors; it reaches > 99 % sensitivity on standard databases.

## Example

R waves 4 large squares apart: HR ≈ 300/4 = 75 bpm (RR = 0.8 s). QT = 400 ms: QTc = 0.400/√0.8 ≈ 447 ms, upper normal.

## Recap

- SA node → atria → AV delay → His–Purkinje → ventricles.
- P, PR, QRS, ST, T, QT; ST elevation and long QT matter.
- 12 leads from 10 electrodes; 25 mm/s, small square 40 ms.
- Pan–Tompkins: band-pass, differentiate, square, integrate, adaptive threshold.

## Check yourself

### What does the QRS complex represent?
- [x] Ventricular depolarisation
- [ ] Atrial depolarisation
- [ ] Ventricular repolarisation
Why: The big, fast spike.

### Where does a normal heartbeat start?
- [ ] AV node
- [x] SA node
- [ ] Purkinje fibres
Why: The natural pacemaker.

## Final test

### On ECG paper at 25 mm/s, R waves are [[n]] large squares apart. What is the heart rate?
Given: n = one of 1.5, 2, 2.5, 3, 4, 5, 6, 7.5
- [x] [[round(300/n, 1)]] bpm
- [ ] [[round(n*300, 0)]] bpm
- [ ] [[round(1500/n, 0)]] bpm
- [ ] [[round(60/n, 1)]] bpm
Why: 300 / [[n]] ≈ [[round(300/n, 1)]] bpm (each large square is 0.2 s).

### A PR interval spans [[k]] small squares at 25 mm/s. How long is it, and is it normal (120–200 ms)?
Given: k = 2..8
- [x] [[40*k]] ms, [[if(40*k >= 120 and 40*k <= 200, "normal", if(40*k > 200, "prolonged", "short"))]]
- [ ] [[200*k]] ms, [[if(40*k >= 120 and 40*k <= 200, "prolonged", "normal")]]
- [ ] [[4*k]] ms, short
Why: Each small square is 40 ms.

### QT = [[qt]] ms and RR = [[rr]] s. What is the corrected QT (Bazett)?
Given: qt = 320..480 step 20; rr = one of 0.6, 0.75, 0.8, 1.2, 1.5
- [x] [[round(qt/sqrt(rr), 0)]] ms
- [ ] [[round(qt*sqrt(rr), 0)]] ms
- [ ] [[round(qt/rr, 0)]] ms
- [ ] [[qt]] ms
Why: $[[qt]] / \sqrt{[[rr]]} \approx [[round(qt/sqrt(rr), 0)]]$ ms.

### Lead I has amplitude [[a]] mV and lead III [[b]] mV. What is lead II (Einthoven)?
Given: i = -10..15; k = -10..15; a = i/10; b = k/10
- [x] [[round(a + b, 2)]] mV
- [ ] [[round(a - b, 2)]] mV
- [ ] [[round(b - a, 2)]] mV
- [ ] [[round((a + b)/2, 3)]] mV
Why: II = I + III = [[a]] + [[b]].

### Pan–Tompkins uses a [[w]] ms integration window at [[fs]] Hz. How many samples is that?
Given: w = one of 120, 150, 160, 200; fs = one of 200, 250, 360, 500
- [x] [[round(w*fs/1000, 0)]]
- [ ] [[w]]
- [ ] [[round(w/fs, 3)]]
- [ ] [[round(w*fs/100, 0)]]
Why: $[[w]] \text{ ms} \times [[fs]] / 1000 = [[round(w*fs/1000, 0)]]$ samples.

### What does the P wave represent?
- [x] Atrial depolarisation
- [ ] Ventricular repolarisation
- [ ] AV node delay
- [ ] Ventricular depolarisation
Why: It comes first in each beat.

### What does the T wave represent?
- [x] Ventricular repolarisation
- [ ] Atrial depolarisation
- [ ] Ventricular depolarisation
- [ ] Atrial repolarisation
Why: Atrial repolarisation hides in the QRS.

### Why does the AV node delay the impulse?
- [x] So the ventricles fill before they contract
- [ ] To save energy
- [ ] To speed up the heart
- [ ] It doesn't
Why: Atria must finish first.

### What does ST elevation suggest?
- [x] An acute heart attack (myocardial infarction)
- [ ] Normal exercise
- [ ] A fast heart rate only
- [ ] Atrial fibrillation
Why: Injured muscle shifts the ST segment.

### How many electrodes does a standard 12-lead ECG use?
- [ ] 12
- [x] 10
- [ ] 3
- [ ] 6
Why: Leads are combinations of electrode voltages.

### Why does Pan–Tompkins band-pass at 5–15 Hz?
- [x] Most QRS energy is there, while wander, T waves and noise are mostly outside
- [ ] It is the heart rate range
- [ ] To remove the QRS
- [ ] To match mains frequency
Why: It isolates the complex to detect.

### Why does Pan–Tompkins square the signal?
- [x] To make all values positive and emphasise large slopes
- [ ] To remove noise entirely
- [ ] To find the T wave
- [ ] To reduce sampling rate
Why: Large derivatives become dominant.

### What is the normal duration of a QRS complex?
- [x] Less than 120 ms
- [ ] About 400 ms
- [ ] About 1 s
- [ ] Exactly 200 ms
Why: Wider means a conduction block.

### What is the standard ECG paper speed?
- [x] 25 mm/s
- [ ] 50 cm/s
- [ ] 1 mm/s
- [ ] 100 mm/s
Why: Small square 40 ms.

### Why is a long QT interval dangerous?
- [x] It predisposes to life-threatening ventricular arrhythmias
- [ ] It means a slow heart
- [ ] It means dehydration only
- [ ] It isn't
Why: Many drugs prolong QT.
