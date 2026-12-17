---
title: Sensory neuroprosthetics
word: neuroprosthesis
week: 12
topic: Sensory neuroprosthetics
tier: full
minutes: 9
---
## Core idea

A sensory **neuroprosthesis** replaces a lost sense organ with a sensor plus electrodes that stimulate the surviving nerve or brain. It must turn the outside world into stimulation patterns the brain can interpret. The **cochlear implant** is the most successful neural interface ever; **retinal** and **cortical visual** prostheses are much harder.

## Cochlear implants

Parts: a microphone and **sound processor** behind the ear, a radio-frequency **transcutaneous link** (a coil held on by a magnet) that sends power and data through the skin, and an **electrode array** of 12–22 contacts inserted 20–30 mm into the cochlea.

Signal processing (e.g. the **CIS** strategy):
1. Split sound into as many frequency bands as electrodes (band-pass filter bank).
2. Extract each band's **envelope** (rectify + low-pass filter).
3. Compress the huge acoustic range (~100 dB) into the small electrical range (~10–20 dB between threshold and comfortable level), usually logarithmically.
4. Modulate biphasic pulse trains on each electrode, interleaved in time so that no two electrodes fire at once (avoiding current spread interaction).

Electrodes are placed **tonotopically** (Anatomy week 7): base = high, apex = low frequencies. Current spread means only about 4–8 effective channels, yet most users understand speech in quiet; music and noisy rooms remain hard. Early implantation in deaf children gives the best language outcomes.

## Visual prostheses

- **Retinal implants** (for retinitis pigmentosa, where photoreceptors die but other retinal cells survive): an **epiretinal** array on the retina's surface stimulates ganglion cells from camera input; a **subretinal** array sits where photoreceptors were. Devices have had 60 to ~1500 electrodes, giving very low resolution (acuity around 20/1260 at best for early devices).
- **Cortical visual prostheses**: electrodes in the visual cortex create spots of light (**phosphenes**), usable even if the eye or optic nerve is lost.

Resolution is limited by electrode count, current spread, and the brain's interpretation of phosphenes.

## Somatosensory feedback

Stimulating peripheral nerves or somatosensory cortex can give prosthetic-hand users a sense of touch, which improves grip control (week 13).

## Design challenges

Power and data through the skin, electrode–tissue interface stability, safe charge levels (week 11), fitting each user (setting thresholds and comfort levels per electrode), and brain plasticity: users improve over months.

## Example

A processor has 12 channels and stimulates each at 900 pulses/s, interleaved: the total pulse rate is 10 800 pulses/s, so each pulse slot is ≈ 92.6 µs, enough for two 40 µs phases plus a gap.

## Recap

- Cochlear implant: microphone → processor → RF link → 12–22 electrodes; tonotopic.
- CIS: filter bank → envelope → compression → interleaved biphasic pulses.
- ~4–8 effective channels; speech in quiet OK; music and noise hard.
- Retinal (epi/subretinal) and cortical visual prostheses: phosphenes, low resolution.
- Somatosensory feedback improves prosthetic control.

## Check yourself

### Why are CIS pulses interleaved across electrodes?
- [x] To stop simultaneous currents from interacting through current spread
- [ ] To save microphone power
- [ ] To make sound louder
Why: Only one electrode fires at a time.

### Which retinal cells does an epiretinal implant stimulate?
- [x] Ganglion cells
- [ ] Rods and cones
- [ ] Hair cells
Why: It sits on the inner retinal surface.

## Final test

### A cochlear implant has [[n]] channels, each stimulated at [[r]] pulses/s, interleaved. What is the total pulse rate and the time slot per pulse?
Given: n = one of 8, 12, 16, 22; r = one of 250, 500, 900, 1200
- [x] [[n*r]] pulses/s; [[round(1000000/(n*r), 1)]] µs
- [ ] [[r]] pulses/s; [[round(1000000/r, 1)]] µs
- [ ] [[n*r]] pulses/s; [[round(1000/(n*r), 4)]] µs
- [ ] [[n + r]] pulses/s; [[round(1000000/(n + r), 1)]] µs
Why: [[n]] × [[r]]; 1 s ÷ total.

### An array of [[n]] electrodes covers [[l]] mm of a [[c]] mm cochlea. What fraction of the cochlea is covered, and what is the electrode spacing?
Given: n = one of 12, 16, 20, 22; l = one of 16, 20, 24, 25; c = one of 32, 35
- [x] [[round(l/c*100, 1)]]%; [[round(l/(n - 1), 2)]] mm
- [ ] [[round(c/l*100, 1)]]%; [[round(l/(n - 1), 2)]] mm
- [ ] [[round(l/c*100, 1)]]%; [[round(l/n/10, 3)]] mm
- [ ] [[round(l/c*100, 1)]]%; [[round(c/(n - 1), 2)]] mm
Why: [[l]]/[[c]]; [[n]] electrodes have [[n - 1]] gaps.

### Sound spans [[a]] dB, mapped onto an electrical range of [[e]] dB. What compression ratio is that?
Given: a = one of 60, 80, 100; e = one of 10, 15, 20
- [x] [[round(a/e, 2)]] : 1
- [ ] [[round(e/a, 3)]] : 1
- [ ] [[a - e]] : 1
- [ ] [[a*e]] : 1
Why: [[a]] ÷ [[e]] dB.

### A retinal implant is a [[r]] × [[c]] grid. What is the electrode count, and how does it compare with roughly 1.2 million optic nerve fibres?
Given: r = one of 6, 10, 20, 32, 40; c = one of 10, 20, 32, 40
- [x] [[r*c]] electrodes; about 1 per [[round(1200000/(r*c), 0)]] fibres
- [ ] [[r + c]] electrodes; about 1 per [[round(1200000/(r + c), 0)]] fibres
- [ ] [[r*c]] electrodes; about 1 per [[round(120000/(r*c), 0)]] fibres
- [ ] [[r*c*2]] electrodes; about 1 per [[round(600000/(r*c), 0)]] fibres
Why: 1 200 000 ÷ [[r*c]].

### Which part of a cochlear implant [[pick(t, "splits sound into frequency bands", "sends power and data through the skin", "stimulates the auditory nerve", "picks up sound", "holds the external coil in place")]]?
Given: t = 0..4
- [x] [[pick(t, "Sound processor", "RF transcutaneous link", "Electrode array", "Microphone", "Magnet")]]
- [ ] [[pick(t, "Electrode array", "Microphone", "Sound processor", "Electrode array", "Microphone")]]
- [ ] [[pick(t, "Microphone", "Electrode array", "Microphone", "RF transcutaneous link", "Electrode array")]]
Why: Each part has its job.

### What is a sensory neuroprosthesis?
- [x] A device that replaces a lost sense by stimulating the surviving nerve or brain
- [ ] A hearing aid that amplifies sound
- [ ] A prosthetic limb
- [ ] A brain scanner
Why: e.g. cochlear and retinal implants.

### What is the envelope in CIS processing?
- [x] The slowly varying amplitude of each frequency band
- [ ] The microphone housing
- [ ] The highest frequency
- [ ] The pulse width
Why: Rectify and low-pass filter.

### Why is compression needed in a cochlear implant?
- [x] The electrical dynamic range is much smaller than the acoustic range
- [ ] To save battery only
- [ ] To remove speech
- [ ] To increase the number of electrodes
Why: About 100 dB into 10–20 dB.

### Why do implants have only about 4–8 effective channels?
- [x] Current spreads and stimulates overlapping groups of nerve fibres
- [ ] Only 8 electrodes are allowed
- [ ] The brain ignores the rest
- [ ] Batteries limit channels
Why: Current spread blurs frequency places.

### What are phosphenes?
- [x] Spots of light perceived when the visual system is stimulated
- [ ] Sounds from a cochlear implant
- [ ] Electrode materials
- [ ] Retinal diseases
Why: The building blocks of prosthetic vision.

### Which disease are retinal implants designed for?
- [x] Retinitis pigmentosa, where photoreceptors die
- [ ] Glaucoma with a dead optic nerve
- [ ] Cataracts
- [ ] Short sight
Why: Other retinal cells survive.

### Why can a cortical visual prosthesis help when a retinal one can't?
- [x] It bypasses the eye and optic nerve entirely
- [ ] It has fewer electrodes
- [ ] It needs no surgery
- [ ] It stimulates hair cells
Why: It works if the eye or optic nerve is lost.

### Why does touch feedback help prosthetic hand users?
- [x] It lets them control grip force without watching the hand
- [ ] It makes the hand stronger
- [ ] It removes the need for EMG
- [ ] It charges the battery
Why: Closed-loop sensory control.

### Why do cochlear implant users improve over months?
- [x] Brain plasticity: they learn to interpret the new signals
- [ ] The electrodes grow
- [ ] Hair cells regrow
- [ ] The battery gets stronger
Why: Rehabilitation matters.

### Why is early implantation recommended for deaf children?
- [x] It gives the best spoken-language outcomes during the critical period of brain development
- [ ] Surgery is impossible in adults
- [ ] Children's cochleas are bigger
- [ ] It is cheaper
Why: Auditory pathways develop early.
