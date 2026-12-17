---
title: Sensory systems
word: cochlea
week: 7
topic: Sensory systems
tier: full
minutes: 8
---
## Core idea

Every sense works the same way: a **receptor** converts one kind of energy (light, sound, pressure) into electrical signals, a process called **transduction**, and nerves carry them to a specific area of the cortex. When receptors fail, a device can sometimes take over by stimulating the nerve directly: **cochlear implants** and **retinal prostheses**.

## Vision

- The **cornea** and **lens** focus light on the **retina**; the lens changes shape to focus near or far (**accommodation**).
- The retina has **rods** (dim light, no colour, mostly at the edges) and **cones** (colour in three types: red, green, blue; packed in the central **fovea** for sharp vision).
- Signals leave through the **optic nerve** to the occipital lobe. Where the nerve leaves there are no receptors: the **blind spot**.
- Common faults: short sight (myopia: image focused in front of the retina, corrected with a diverging lens) and long sight (hyperopia: behind it, converging lens).

## Hearing

- Sound waves vibrate the **eardrum**; three tiny bones (**ossicles**: malleus, incus, stapes) pass and amplify the vibration to the fluid-filled **cochlea**.
- Inside, the **basilar membrane** vibrates; **hair cells** bend and fire. High frequencies excite the base of the cochlea, low frequencies the tip: the cochlea is a mechanical frequency analyser (**tonotopy**).
- Humans hear about 20 Hz to 20 kHz. Loudness is measured in **decibels**: +10 dB = 10× the intensity.
- The inner ear also has the **vestibular system** for balance.

## Touch

Skin mechanoreceptors (week 2) respond to pressure and vibration; thermoreceptors to temperature; **nociceptors** to damage (pain). Fingertips have many more receptors than the back, so their **two-point discrimination** is much finer.

## Neural prostheses

- **Cochlear implant**: when hair cells are lost, an electrode array threaded into the cochlea stimulates the auditory nerve directly. Each electrode sits at a place matching a frequency band, using tonotopy.
- **Retinal prosthesis**: a camera and an electrode grid on the retina stimulate surviving retinal cells; today's devices give coarse, low-resolution vision.

## Example

A 70 dB sound is 10⁷ times more intense than 0 dB, the hearing threshold. Long exposure to 85 dB and above damages hair cells, which do not regrow.

## Recap

- Receptors transduce energy into nerve signals.
- Eye: cornea + lens focus; rods (dim), cones (colour, fovea); optic nerve; blind spot.
- Ear: eardrum → ossicles → cochlea; hair cells; base = high, tip = low frequency.
- dB: +10 dB = 10× intensity.
- Implants stimulate nerves when receptors are lost.

## Check yourself

### Which receptors give colour vision?
- [x] Cones
- [ ] Rods
- [ ] Hair cells
Why: Three types of cones.

### Which part of the cochlea responds to high frequencies?
- [x] The base
- [ ] The tip
- [ ] The whole cochlea equally
Why: Tonotopy: high at the base, low at the tip.

## Final test

### A sound is [[d]] dB louder than another. How many times more intense is it?
Given: d = one of 10, 20, 30, 40, 50, 60
- [x] [[10^(d/10)]]
- [ ] [[d]]
- [ ] [[d/10]]
- [ ] [[2^(d/10)]]
Why: Every 10 dB multiplies intensity by 10.

### A cochlear implant has [[n]] electrodes spread over [[l]] mm of the cochlea. About how far apart are they?
Given: n = one of 12, 16, 20, 22, 24; l = one of 20, 24, 25, 30
- [x] [[round(l/(n - 1), 2)]] mm
- [ ] [[round(n/l, 2)]] mm
- [ ] [[l*n]] mm
- [ ] [[round(l/n/10, 3)]] mm
Why: [[n]] electrodes have [[n - 1]] gaps over [[l]] mm.

### Which part of the eye or ear [[pick(t, "detects dim light without colour", "passes vibrations from the eardrum to the cochlea", "focuses light and changes shape for near objects", "converts sound vibration into nerve signals", "has no receptors where the nerve leaves", "gives the sharpest central vision")]]?
Given: t = 0..5
- [x] [[pick(t, "Rods", "Ossicles", "Lens", "Hair cells", "Blind spot", "Fovea")]]
- [ ] [[pick(t, "Cones", "Basilar membrane", "Cornea", "Ossicles", "Fovea", "Blind spot")]]
- [ ] [[pick(t, "Hair cells", "Optic nerve", "Retina", "Rods", "Lens", "Rods")]]
Why: Each structure has its own job.

### A person has [[pick(t, "myopia (short sight)", "hyperopia (long sight)", "myopia", "hyperopia")]]. Where does the eye focus distant (or near) images, and what lens corrects it?
Given: t = 0..3
- [x] [[pick(t, "In front of the retina; a diverging lens", "Behind the retina; a converging lens", "In front of the retina; a diverging lens", "Behind the retina; a converging lens")]]
- [ ] [[pick(t, "Behind the retina; a converging lens", "In front of the retina; a diverging lens", "Behind the retina; a converging lens", "In front of the retina; a diverging lens")]]
- [ ] On the retina; no lens needed
Why: The lens moves the focus onto the retina.

### A sound wave in air (speed 343 m/s) has frequency [[f]] Hz. What is its wavelength?
Given: f = one of 20, 100, 250, 1000, 4000, 20000
- [x] [[round(343/f, 4)]] m
- [ ] [[round(f/343, 3)]] m
- [ ] [[343*f]] m
- [ ] [[round(343/f/2, 4)]] m
Why: λ = v / f.

### What is transduction?
- [x] Converting one form of energy into nerve signals
- [ ] Sending signals across a synapse
- [ ] Focusing light
- [ ] Amplifying sound
Why: Done by receptors.

### What do the ossicles do?
- [x] Pass and amplify vibrations from the eardrum to the cochlea
- [ ] Detect balance
- [ ] Turn sound into nerve signals
- [ ] Focus light
Why: Malleus, incus, stapes.

### What is the range of human hearing?
- [x] About 20 Hz to 20 kHz
- [ ] About 1 Hz to 100 Hz
- [ ] About 20 kHz to 200 kHz
- [ ] Any frequency
Why: It narrows with age.

### What does a cochlear implant stimulate?
- [x] The auditory nerve, directly
- [ ] The eardrum
- [ ] The ossicles
- [ ] The visual cortex
Why: It replaces lost hair cells.

### How does a cochlear implant use tonotopy?
- [x] Each electrode sits at a place matching a frequency band
- [ ] It plays all frequencies from one electrode
- [ ] It amplifies sound into the eardrum
- [ ] It stimulates the vestibular system
Why: Base electrodes for high, tip for low.

### Why are fingertips better at two-point discrimination than the back?
- [x] They have many more touch receptors
- [ ] The skin is thicker
- [ ] They have more muscle
- [ ] They are warmer
Why: Denser receptors give finer detail.

### What do nociceptors detect?
- [x] Tissue damage (pain)
- [ ] Light
- [ ] Sound
- [ ] Balance
Why: They signal harm.

### What does the vestibular system do?
- [x] Senses balance and head movement
- [ ] Hears speech
- [ ] Sees colour
- [ ] Smells
Why: Part of the inner ear.

### Why does loud noise cause permanent hearing loss?
- [x] It damages hair cells, which don't regrow
- [ ] It breaks the ossicles every time
- [ ] It damages the optic nerve
- [ ] It removes the cochlea
Why: Above about 85 dB for long periods.

### What do today's retinal prostheses give?
- [x] Coarse, low-resolution vision
- [ ] Perfect vision
- [ ] Colour vision only
- [ ] Hearing
Why: Few electrodes compared with millions of receptors.
