---
title: Surface metrology
word: surface roughness
week: 8
topic: Surface metrology
tier: full
minutes: 8
---
## Core idea

Every machined surface has small hills and valleys left by the process. They affect friction, wear, sealing, fatigue life, coating adhesion and appearance, so drawings specify **surface texture**, usually as a roughness parameter like **Ra**. It is measured with a **profilometer** that traces the surface and computes parameters from the profile.

## Surface texture components

- **Roughness**: fine, closely spaced irregularities from the cutting tool or grit.
- **Waviness**: longer-wavelength undulations from vibration or machine deflection.
- **Form**: overall shape error (week 7).
A **cutoff filter** (λc, typically 0.8 mm) separates roughness from waviness.

## Parameters

Measured over an **evaluation length**, usually 5 × cutoff (4 mm for λc = 0.8 mm), with heights z measured from the mean line:
- **Ra**: arithmetic mean of |z|. The most common; insensitive to occasional peaks and scratches.
- **Rq**: root-mean-square of z (≈ 1.11 Ra for a sine-like profile).
- **Rz**: average of the peak-to-valley heights of 5 sampling lengths (ISO). Typically 4–7 × Ra.
- **Rt**: highest peak to lowest valley over the whole evaluation length.
- **Rsk** (skewness): negative for plateau surfaces with deep valleys that hold oil (good for engine cylinders).

Typical Ra (µm): grinding 0.1–1.6, turning/milling 0.8–6.3, sand casting 12.5–25, lapping/polishing < 0.1.

## Turning theory

A tool with nose radius r and feed f per revolution leaves cusps of theoretical height:
R_t ≈ f²/(8r), and Ra ≈ f²/(32r) (≈ R_t/4).
Halving the feed cuts roughness by four.

## Instruments

- **Stylus profilometer**: a diamond tip (radius 2–5 µm) traced across the surface; the tip radius limits detail in narrow valleys.
- **Optical** (non-contact): confocal microscopes, white-light interferometers, focus variation: 3D areal parameters (Sa, Sz) and no scratching.
- **Comparison specimens**: quick visual/fingernail check against reference samples.

## Drawing symbol

The check-mark symbol with Ra value, e.g. "Ra 1.6", plus optional process, lay direction and cutoff.

## Example

Turning with f = 0.2 mm/rev and r = 0.8 mm: R_t = 0.04/6.4 = 0.00625 mm = 6.25 µm; Ra ≈ 1.56 µm.

## Recap

- Roughness, waviness, form; cutoff λc = 0.8 mm; evaluation length 5λc.
- Ra = mean |z|; Rq = rms; Rz = mean of 5 peak-to-valleys; Rt = max.
- Turning: R_t = f²/(8r), Ra ≈ f²/(32r).
- Stylus vs optical; comparison specimens.

## Check yourself

### Which parameter is the arithmetic mean of absolute heights?
- [x] Ra
- [ ] Rz
- [ ] Rt
Why: The most widely used.

### What separates roughness from waviness?
- [x] The cutoff filter wavelength
- [ ] The stylus radius
- [ ] The measuring force
Why: Typically 0.8 mm.

## Final test

### Profile heights from the mean line are [[a]], [[b]], [[c]], [[d]] µm (mean zero is assumed). What is Ra?
Given: a = one of -2, -1.5, 1, 2.5; b = one of -3, -1, 0.5, 2; c = one of -2.5, 1.5, 3; d = one of -1, -0.5, 2
- [x] [[round((abs(a) + abs(b) + abs(c) + abs(d))/4, 3)]] µm
- [ ] [[round(abs(a + b + c + d)/4, 3)]] µm
- [ ] [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]] µm
- [ ] [[max(a, b, c, d) - min(a, b, c, d)]] µm
Why: Mean of absolute values.

### Profile heights are [[a]], [[b]], [[c]], [[d]] µm. What is Rq?
Given: a = one of -2, -1.5, 1, 2.5; b = one of -3, -1, 0.5, 2; c = one of -2.5, 1.5, 3; d = one of -1, -0.5, 2
- [x] [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]] µm
- [ ] [[round((abs(a) + abs(b) + abs(c) + abs(d))/4, 3)]] µm
- [ ] [[round((a^2 + b^2 + c^2 + d^2)/4, 3)]] µm
- [ ] [[round(sqrt(a^2 + b^2 + c^2 + d^2), 3)]] µm
Why: Root mean square.

### Turning at feed [[f]] mm/rev with nose radius [[r]] mm. What are the theoretical R_t and Ra?
Given: f = one of 0.05, 0.1, 0.15, 0.2, 0.3; r = one of 0.4, 0.8, 1.2, 1.6
- [x] R_t = [[round(f^2/(8*r)*1000, 3)]] µm, Ra = [[round(f^2/(32*r)*1000, 3)]] µm
- [ ] R_t = [[round(f^2/(32*r)*1000, 3)]] µm, Ra = [[round(f^2/(8*r)*1000, 3)]] µm
- [ ] R_t = [[round(f/(8*r)*1000, 2)]] µm, Ra = [[round(f/(32*r)*1000, 2)]] µm
- [ ] R_t = [[round(f^2/(8*r), 6)]] µm, Ra = [[round(f^2/(32*r), 6)]] µm
Why: R_t = f²/(8r); Ra ≈ R_t/4.

### A drawing needs Ra ≤ [[ra]] µm with a [[r]] mm nose radius. What is the largest feed (Ra ≈ f²/(32r))?
Given: ra = one of 0.4, 0.8, 1.6, 3.2; r = one of 0.4, 0.8, 1.2
- [x] [[round(sqrt(ra/1000*32*r), 4)]] mm/rev
- [ ] [[round(sqrt(ra/1000*8*r), 4)]] mm/rev
- [ ] [[round(ra/1000*32*r, 5)]] mm/rev
- [ ] [[round(sqrt(ra*32*r), 2)]] mm/rev
Why: f = √(32 r Ra), with Ra in mm.

### Peak-to-valley heights in five sampling lengths are [[a]], [[b]], [[c]], [[d]], [[e]] µm. What is Rz, and what is Rt?
Given: a = 4..12; b = 4..12; c = 4..12; d = 4..12; e = 4..12
- [x] Rz = [[(a + b + c + d + e)/5]] µm; Rt = [[max(a, b, c, d, e)]] µm (at least)
- [ ] Rz = [[max(a, b, c, d, e)]] µm; Rt = [[(a + b + c + d + e)/5]] µm
- [ ] Rz = [[a + b + c + d + e]] µm; Rt = [[max(a, b, c, d, e)]] µm
- [ ] Rz = [[(a + b + c + d + e)/5]] µm; Rt = [[min(a, b, c, d, e)]] µm
Why: Rz averages the five; Rt is at least the largest.

### What is waviness?
- [x] Longer-wavelength undulations, e.g. from vibration
- [ ] Fine tool marks
- [ ] Overall shape error
- [ ] Scratches
Why: Separated from roughness by the cutoff.

### What is the usual evaluation length?
- [x] Five cutoff lengths
- [ ] One cutoff length
- [ ] The whole part
- [ ] 1 µm
Why: 4 mm for λc = 0.8 mm.

### What limits a stylus profilometer's detail?
- [x] The stylus tip radius can't reach narrow valleys
- [ ] The display size
- [ ] The part's colour
- [ ] Nothing
Why: Typically 2–5 µm radius.

### Why use optical surface measurement?
- [x] It is non-contact and gives 3D areal data
- [ ] It's always cheaper
- [ ] It needs no calibration
- [ ] It measures hardness too
Why: No scratching of delicate surfaces.

### How does halving the feed affect theoretical turning roughness?
- [x] It falls to one quarter
- [ ] It halves
- [ ] It doubles
- [ ] No change
Why: Roughness ∝ f².

### Which process typically gives the smoothest surface?
- [x] Lapping or polishing
- [ ] Sand casting
- [ ] Rough milling
- [ ] Sawing
Why: Ra below 0.1 µm.

### Why is Ra insensitive to occasional scratches?
- [x] It averages over the whole profile
- [ ] It ignores valleys
- [ ] It only uses peaks
- [ ] It isn't
Why: One deep scratch barely changes the mean.

### What does negative skewness indicate?
- [x] A plateau surface with deep valleys that can hold lubricant
- [ ] A spiky surface
- [ ] A perfectly flat surface
- [ ] A wavy surface
Why: Good for cylinder liners.

### Why does surface roughness matter for fatigue?
- [x] Valleys act as small notches where cracks start
- [ ] It doesn't
- [ ] Rough surfaces are always stronger
- [ ] It changes the material
Why: Marin surface factor (Machine Elements).

### What does "Ra 1.6" on a drawing mean?
- [x] The surface's Ra must not exceed 1.6 µm
- [ ] The part is 1.6 mm thick
- [ ] Tolerance ±1.6 mm
- [ ] 1.6 mm radius
Why: Surface texture symbol.
