---
title: Waves and sound
word: wavelength
week: 7
topic: Waves and sound
tier: hard
minutes: 6
weeks: cs=4
---
## Core idea

A **wave** carries energy from place to place without carrying matter along: the water in a ripple moves up and down, but the ripple travels outward. Sound is a wave of pressure in air; ultrasound is sound too high for us to hear.

## Describing a wave

- **Wavelength** $\lambda$: the distance between two neighbouring crests, in m.
- **Frequency** $f$: how many crests pass a point each second, in Hz. **Period** $T = 1/f$.
- **Speed** $v$: how fast the crests move.

$$v = f\lambda$$

In one period the wave moves one wavelength. The speed is set by the medium: about $343$ m/s for sound in air, about $1500$ m/s in water and soft tissue.

In a **transverse** wave (a string) the medium moves perpendicular to the wave's travel; in a **longitudinal** wave (sound) it moves along it. Waves obey the **wave equation** $\dfrac{\partial^2 y}{\partial t^2} = v^2\dfrac{\partial^2 y}{\partial x^2}$, which the labs solve step by step like the Euler method.

## Superposition

When two waves meet, their displacements **add**. Crest on crest makes a bigger wave (**constructive** interference); crest on trough cancels (**destructive** interference). Noise-cancelling headphones play the opposite wave on purpose.

## Intensity and decibels

**Intensity** is power per area, in W/m². From a small source the power spreads over a sphere of area $4\pi r^2$:

$$I = \frac{P}{4\pi r^2}$$

so doubling the distance makes the sound 4 times weaker. Loudness is measured in **decibels**: $\beta = 10\log_{10}\dfrac{I}{I_0}$ with $I_0 = 10^{-12}$ W/m². Each $+10$ dB means 10 times the intensity.

## The Doppler effect

A moving source changes the frequency you hear: higher when it approaches, lower when it moves away. For a source moving at $v_s$ toward a still listener:

$$f' = f\,\frac{v}{v - v_s}$$

and $v + v_s$ in the bottom when it moves away.

## Worked example: ultrasound

An ultrasound scanner sends a pulse into tissue ($v = 1500$ m/s) and hears the echo after $40\ \mu\text{s}$. The pulse went there **and back**, so the depth is $d = \dfrac{vt}{2} = \dfrac{1500 \cdot 40 \times 10^{-6}}{2} = 0.03$ m $= 3$ cm.

## Recap

- $v = f\lambda$; the medium sets $v$.
- Waves add (superposition): constructive or destructive interference.
- $I = P/(4\pi r^2)$; $+10$ dB = 10× intensity.
- Doppler: approaching sounds higher, $f' = f\dfrac{v}{v - v_s}$.
- Echo depth: $d = vt/2$.

## Check yourself

### A sound has frequency $343$ Hz in air ($v = 343$ m/s). What is its wavelength?
- [x] $1$ m
- [ ] $343$ m
- [ ] $117\,649$ m
Why: $\lambda = v/f = 343/343 = 1$ m.

### You move twice as far from a small sound source. How does the intensity change?
- [ ] It halves
- [x] It becomes 4 times smaller
- [ ] It stays the same
Why: $I = P/(4\pi r^2)$: doubling $r$ multiplies $r^2$ by 4.

### An ambulance drives toward you. Its siren sounds...
- [x] Higher than it really is
- [ ] Lower than it really is
- [ ] The same
Why: The crests get squeezed together as the source approaches, so more arrive per second.

## Final test

### A wave has frequency $[[f]]$ Hz and wavelength $[[L]]$ m. What is its speed?
Given: f = 10..100 step 10; L = one of 0.5, 1, 2, 3, 4
- [x] $[[f*L]]$ m/s
- [ ] $[[round(f/L, 2)]]$ m/s
- [ ] $[[round(L/f, 3)]]$ m/s
- [ ] $[[f + L]]$ m/s
Why: $v = f\lambda = [[f]] \cdot [[L]] = [[f*L]]$ m/s.

### Sound travels at $343$ m/s in air. What is the wavelength of a $[[f]]$ Hz tone?
Given: f = one of 343, 686, 1372, 171.5, 85.75
- [x] $[[343/f]]$ m
- [ ] $[[f/343]]$ m
- [ ] $[[343*f]]$ m
- [ ] $343$ m
Why: $\lambda = \dfrac{v}{f} = \dfrac{343}{[[f]]} = [[343/f]]$ m.

### At $[[r]]$ m from a small source the intensity is $[[I]]$ W/m². What is it at $[[r*k]]$ m?
Given: r = 1..5; k = 2..4; I = one of 0.4, 0.8, 1.6, 3.2, 6.4
- [x] $[[I/k^2]]$ W/m²
- [ ] $[[I/k]]$ W/m²
- [ ] $[[I*k^2]]$ W/m²
- [ ] $[[I]]$ W/m²
Why: $I \propto \dfrac{1}{r^2}$. The distance is $[[k]]$ times larger, so the intensity is $[[k^2]]$ times smaller: $[[I]] / [[k^2]] = [[I/k^2]]$ W/m².

### A sound gets $[[10*n]]$ dB louder. By what factor does its intensity grow?
Given: n = 2..6
- [x] $[[10^n]]$
- [ ] $[[10*n]]$
- [ ] $[[2^n]]$
- [ ] $[[n]]$
Why: Each $+10$ dB multiplies the intensity by 10, so $[[10*n]]$ dB is $10^{[[n]]} = [[10^n]]$ times.

### An ultrasound echo returns after $[[t]]\ \mu\text{s}$ in tissue ($v = 1500$ m/s). How deep is the reflecting surface?
Given: t = 20..200 step 20
- [x] $[[1500*t/2/10000]]$ cm
- [ ] $[[1500*t/10000]]$ cm
- [ ] $[[1500*t/4/10000]]$ cm
- [ ] $[[t/2]]$ cm
Why: The pulse goes there and back: $d = \dfrac{vt}{2} = \dfrac{1500 \cdot [[t]] \times 10^{-6}}{2} = [[1500*t/2/1000000]]$ m $= [[1500*t/2/10000]]$ cm.

### A $[[f]]$ Hz siren approaches at $[[vs]]$ m/s. Sound travels at $340$ m/s. What frequency do you hear?
Given: vs = one of 10, 20, 40, 60; f = 300..900 step 100
- [x] $[[round(f*340/(340 - vs), 1)]]$ Hz
- [ ] $[[round(f*340/(340 + vs), 1)]]$ Hz
- [ ] $[[f]]$ Hz
- [ ] $[[f + vs]]$ Hz
Why: Approaching: $f' = f\dfrac{v}{v - v_s} = [[f]] \cdot \dfrac{340}{[[340 - vs]]} \approx [[round(f*340/(340 - vs), 1)]]$ Hz, higher than $[[f]]$ Hz.

### What does a wave carry from place to place?
- [ ] Matter
- [x] Energy
- [ ] Mass
- [ ] Air molecules, all the way
Why: The medium only moves back and forth around its place; the energy travels.

### What is the wavelength?
- [x] The distance between neighbouring crests
- [ ] The height of a crest
- [ ] The number of crests per second
- [ ] The time for one cycle
Why: The height is the amplitude, crests per second is the frequency, and the time per cycle is the period.

### What sets the speed of a wave?
- [ ] Its frequency
- [ ] Its amplitude
- [x] The medium it travels in
- [ ] The listener
Why: Sound travels at the same speed in air whatever its pitch; a higher $f$ just means a shorter $\lambda$.

### What kind of wave is sound in air?
- [ ] Transverse
- [x] Longitudinal
- [ ] Electromagnetic
- [ ] It isn't a wave
Why: The air moves back and forth along the direction the sound travels, in squeezes and stretches.

### Two identical waves meet crest on trough. What happens?
- [ ] They make a wave twice as tall
- [x] They cancel (destructive interference)
- [ ] They bounce off each other
- [ ] Their frequencies add
Why: Displacements add: $+A$ and $-A$ give $0$.

### A source moves away from you. What do you hear?
- [ ] A higher frequency
- [x] A lower frequency
- [ ] The same frequency
- [ ] No sound
Why: The crests are stretched apart, so fewer arrive per second: $f' = f\dfrac{v}{v + v_s}$.

### Why is the ultrasound depth $\dfrac{vt}{2}$ and not $vt$?
- [x] The pulse travels to the surface and back, so $t$ covers twice the depth
- [ ] Tissue halves the speed
- [ ] Ultrasound has half the frequency
- [ ] Because of the Doppler effect
Why: The echo time includes the trip out and the trip back.

### How does intensity change with distance from a small source?
- [ ] It doesn't change
- [ ] As $\dfrac{1}{r}$
- [x] As $\dfrac{1}{r^2}$
- [ ] As $r^2$
Why: The same power spreads over a sphere whose area grows like $r^2$.
