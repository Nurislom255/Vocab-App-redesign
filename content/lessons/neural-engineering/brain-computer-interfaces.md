---
title: Brain–computer interfaces
word: brain–computer interface
week: 10
topic: Brain–computer interfaces
tier: full
minutes: 9
---
## Core idea

A **brain–computer interface (BCI)** lets a person control a device directly with brain activity, bypassing muscles. It is a closed loop: **record** → **decode** (week 9) → **act** (move a cursor, type, drive a robotic arm) → **feedback** to the user, who learns to adjust. BCIs mainly help people with paralysis, ALS or locked-in syndrome communicate and act.

## Non-invasive BCIs (EEG)

- **Motor imagery**: imagining left- vs right-hand movement lowers mu/beta power over the opposite motor cortex (event-related desynchronisation). Needs training; typically 2–4 classes.
- **P300 speller**: rows and columns of a letter grid flash; the target letter's flash evokes a P300 (week 7). Several repetitions are averaged per choice. Works for most people with little training.
- **SSVEP**: targets flicker at different frequencies (e.g. 8, 10, 12, 15 Hz); looking at one makes the visual cortex follow that frequency, detected in the spectrum. Fast and reliable, but needs gaze control.

EEG BCIs are safe and cheap but slow (often 5–50 bits/min) and sensitive to noise.

## Invasive BCIs

- **Intracortical** arrays (week 6) record spikes from motor cortex. People with tetraplegia have controlled cursors, robotic arms and, with speech-cortex arrays, produced text at tens of words per minute.
- **ECoG** grids on the cortex surface: better signal than EEG with less tissue damage than penetrating arrays.
- **Endovascular** electrodes (stent-electrodes placed through a blood vessel) avoid open brain surgery.

Invasive BCIs give much higher performance but carry surgical risk and signal loss over time.

## Design issues

- **Calibration**: decoders drift as signals change day to day; adaptive decoders retrain on the fly.
- **Latency**: feedback delays above ~100–200 ms make control feel sluggish.
- **Speed–accuracy trade-off**: more P300 repetitions = higher accuracy but fewer selections per minute; ITR (week 9) captures both.
- **BCI illiteracy**: 15–30% of people can't reliably control motor-imagery BCIs.

## Example

A P300 speller with a 6 × 6 grid flashes 12 rows/columns per round at 175 ms each (2.1 s/round). With 5 rounds per letter plus 3 s pause: 13.5 s per letter, about 4.4 letters/min.

## Recap

- BCI loop: record → decode → act → feedback.
- EEG: motor imagery (ERD), P300 speller, SSVEP; safe but slow.
- Invasive: intracortical, ECoG, endovascular; faster but riskier.
- Issues: calibration drift, latency, speed vs accuracy, BCI illiteracy.

## Check yourself

### Which EEG BCI uses targets flickering at different frequencies?
- [x] SSVEP
- [ ] P300 speller
- [ ] Motor imagery
Why: The visual cortex follows the flicker frequency.

### Why are invasive BCIs faster than EEG BCIs?
- [x] They record much richer, less noisy signals close to neurons
- [ ] They need no decoder
- [ ] They use no electricity
Why: Single-neuron and ECoG signals carry more information.

## Final test

### A P300 speller has a [[r]] × [[c]] grid. Each row and column flashes once per round for [[t]] ms. With [[k]] rounds per letter and a [[p]] s pause, how long does one letter take?
Given: r = one of 5, 6, 8; c = one of 6, 8, 9; t = one of 125, 150, 175, 200; k = one of 3, 5, 8, 10; p = one of 2, 3, 4
- [x] [[round((r + c)*t*k/1000 + p, 2)]] s
- [ ] [[round(r*c*t*k/1000 + p, 2)]] s
- [ ] [[round((r + c)*t/1000 + p, 2)]] s
- [ ] [[round((r + c)*t*k/1000, 2)]] s
Why: ([[r]] + [[c]]) flashes × [[t]] ms × [[k]] rounds + [[p]] s.

### A speller takes [[s]] s per letter. How many letters per minute is that?
Given: s = one of 6, 8, 10, 12, 15, 20, 30
- [x] [[round(60/s, 2)]]
- [ ] [[round(s/60, 3)]]
- [ ] [[60*s]]
- [ ] [[round(60/s/2, 2)]]
Why: 60 ÷ [[s]].

### An SSVEP BCI is sampled at [[fs]] Hz with [[w]] s windows. Targets flicker at [[f1]] and [[f2]] Hz. What is the frequency resolution, and can the two be separated (resolution ≤ their difference)?
Given: fs = one of 250, 256, 500; w = one of 0.5, 1, 2, 4; f1 = one of 8, 10, 12; f2 = one of 8.5, 11, 12.5, 15
Require: f2 > f1
- [x] [[round(1/w, 3)]] Hz; [[if(1/w <= f2 - f1, "yes", "no")]]
- [ ] [[round(1/w, 3)]] Hz; [[if(1/w <= f2 - f1, "no", "yes")]]
- [ ] [[round(fs*w, 1)]] Hz; [[if(1/w <= f2 - f1, "yes", "no")]]
- [ ] [[round(fs/w, 1)]] Hz; [[if(1/w <= f2 - f1, "yes", "no")]]
Why: Resolution = 1/window = 1/[[w]] s; the difference is [[f2 - f1]] Hz.

### A typist using a speech BCI produces [[w]] words per minute at [[c]] characters per word. Each character carries about [[b]] bits. What is the information rate?
Given: w = one of 15, 30, 60, 75; c = one of 5, 6; b = one of 4, 4.7
- [x] [[round(w*c*b, 1)]] bits/min
- [ ] [[round(w*b, 1)]] bits/min
- [ ] [[round(w*c*b/60, 2)]] bits/min
- [ ] [[w*c]] bits/min
Why: [[w]] × [[c]] characters × [[b]] bits.

### A BCI loop has recording delay [[a]] ms, decoding [[b]] ms and display [[c]] ms. What is the total latency, and is it under 150 ms?
Given: a = one of 10, 25, 50, 100; b = one of 5, 20, 50, 80; c = one of 16, 33, 50
- [x] [[a + b + c]] ms; [[if(a + b + c < 150, "yes", "no")]]
- [ ] [[a + b + c]] ms; [[if(a + b + c < 150, "no", "yes")]]
- [ ] [[max(a, b, c)]] ms; [[if(a + b + c < 150, "yes", "no")]]
- [ ] [[round((a + b + c)/3, 1)]] ms; [[if(a + b + c < 150, "yes", "no")]]
Why: Delays add.

### What is a brain–computer interface?
- [x] A system that lets brain activity control a device directly, bypassing muscles
- [ ] A computer that models the brain
- [ ] A brain scanner
- [ ] A keyboard for disabled users
Why: Record, decode, act, feedback.

### What does motor imagery change in the EEG?
- [x] It lowers mu/beta power over the opposite motor cortex
- [ ] It raises the P300
- [ ] It creates SSVEPs
- [ ] It adds blink artifacts
Why: Event-related desynchronisation.

### Why does a P300 speller repeat flashes several times?
- [x] Averaging repetitions makes the small P300 detectable
- [ ] To tire the user
- [ ] To raise the flicker frequency
- [ ] To train the user's muscles
Why: Single-trial P300s are noisy.

### What is a disadvantage of SSVEP BCIs?
- [x] They need the user to direct their gaze
- [ ] They need surgery
- [ ] They are very slow
- [ ] They need months of training
Why: Some paralysed users can't move their eyes reliably.

### What is an endovascular BCI?
- [x] Electrodes placed through a blood vessel, avoiding open brain surgery
- [ ] Electrodes on the scalp
- [ ] A Utah array
- [ ] An fMRI scanner
Why: A stent-electrode near the motor cortex.

### Why do decoders need recalibration?
- [x] Neural signals drift from day to day
- [ ] The user forgets letters
- [ ] Computers slow down
- [ ] Electrodes become more sensitive
Why: Adaptive decoders retrain on the fly.

### What is "BCI illiteracy"?
- [x] Some people can't reliably control a particular BCI type
- [ ] Not knowing how to read
- [ ] A software bug
- [ ] A type of artifact
Why: 15–30% for motor imagery.

### Why does feedback matter in a BCI?
- [x] Users learn to adjust their brain activity to control the device better
- [ ] It removes noise
- [ ] It stimulates the brain
- [ ] It is required by law
Why: The loop includes the user's learning.

### Who benefits most from current BCIs?
- [x] People with severe paralysis, ALS or locked-in syndrome
- [ ] Healthy gamers
- [ ] Athletes
- [ ] People with mild hearing loss
Why: They restore communication and control.

### What is the main trade-off of invasive BCIs?
- [x] Higher performance but surgical risk and signal loss over time
- [ ] Lower performance but no risk
- [ ] No decoding needed
- [ ] Only works in a shielded room
Why: Implants penetrate or sit on the brain.
