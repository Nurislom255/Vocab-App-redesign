---
title: Angular measurement
word: sine bar
week: 6
topic: Angular measurement
tier: full
minutes: 8
---
## Core idea

Tapers, chamfers, dovetails and machine slides all have angles that must be measured and set. Angles can be measured directly with **protractors**, built up precisely from known lengths with a **sine bar**, or checked to fractions of a second of arc optically with an **autocollimator**.

## Units

1° = 60′ (minutes), 1′ = 60″ (seconds). 1 rad = 57.2958°. 1″ ≈ 4.85 µrad, which is a 4.85 µm rise over 1 m. Small angles: tan θ ≈ sin θ ≈ θ (in radians).

## Bevel protractor

A universal **vernier bevel protractor** has a main scale in degrees and a vernier of 12 divisions spanning 23°, giving a least count of **5′**. Optical and digital protractors read to 1′ or better. Good for general angles; limited by blade length and alignment.

## Sine bar

A hardened, precise bar with two rollers of equal diameter at a known centre distance L (typically 100, 200 or 250 mm). One roller sits on a surface plate, the other on a **gauge block stack** of height h:

sin θ = h / L

To **set** an angle, build h = L·sin θ. To **check** a part's angle, set the nominal angle, put the part on the bar and run a dial indicator along the top: a reading difference Δ over length l means an angle error ≈ Δ/l (rad).

Sine bars become inaccurate above about 45° (a small error in h causes a large angle error as cos θ shrinks: dθ = dh/(L·cos θ)). **Sine centres** hold conical parts between centres; **sine tables** carry heavy parts.

## Angle gauges

Blocks of fixed angles (e.g. 1°, 3°, 9°, 27°, 41°, plus minutes and seconds) that can be **added or subtracted** (turned round) to build any angle, like gauge blocks for angles.

## Autocollimator

An optical instrument that projects a collimated beam onto a mirror and measures the angle of the reflected beam. A mirror tilt θ deflects the beam by 2θ. Resolution down to 0.1″. Used to check **straightness** of slideways (moving a mirror along and summing slope × step) and flatness, and to calibrate rotary tables and angle gauges with polygons.

## Example

Setting 30° with a 200 mm sine bar: h = 200 × sin 30° = 100.000 mm. If the stack is off by 2 µm, dθ = 0.002/(200 × cos 30°) = 1.15 × 10⁻⁵ rad = 2.4″.

## Recap

- 1° = 60′ = 3600″; 1″ ≈ 4.85 µm/m.
- Bevel protractor: 5′ least count.
- Sine bar: sin θ = h/L; avoid > 45°; dθ = dh/(L cos θ).
- Angle gauges add and subtract.
- Autocollimator: beam deflects 2θ; straightness and flatness checks.

## Check yourself

### Why are sine bars poor above about 45°?
- [x] A small error in stack height produces a larger angle error as cos θ falls
- [ ] The rollers slip
- [ ] Gauge blocks can't stack that high
Why: dθ = dh/(L cos θ).

### By how much is a reflected beam deflected when an autocollimator's mirror tilts by θ?
- [x] 2θ
- [ ] θ
- [ ] θ/2
Why: Law of reflection.

## Final test

### What gauge block stack height sets a [[l]] mm sine bar to [[a]]°?
Given: l = one of 100, 200, 250; a = one of 5, 10, 15, 20, 25, 30, 35, 40
- [x] [[round(l*sin(a*pi/180), 3)]] mm
- [ ] [[round(l*cos(a*pi/180), 3)]] mm
- [ ] [[round(l*tan(a*pi/180), 3)]] mm
- [ ] [[round(l*a/90, 3)]] mm
Why: h = L sin θ.

### A [[l]] mm sine bar rests on a [[round(l*sin(a*pi/180), 3)]] mm stack. What angle does it set?
Given: l = one of 100, 200, 250; a = one of 5, 10, 12, 15, 20, 25, 30, 35, 40
- [x] [[a]]°
- [ ] [[90 - a]]°
- [ ] [[round(l*sin(a*pi/180)/l*90, 2)]]°
- [ ] [[a + 5]]°
Why: sin θ = h/L = [[round(sin(a*pi/180), 5)]], so θ = [[a]]°.

### A dial indicator moved [[s]] mm along a part on a sine bar shows a difference of [[d]] µm. What is the angle error in seconds of arc?
Given: s = one of 50, 75, 100, 150; d = one of 2, 5, 8, 10, 15
- [x] [[round(d/1000/s*180/pi*3600, 1)]]″
- [ ] [[round(d/s*180/pi*3600, 0)]]″
- [ ] [[round(d/1000/s*180/pi*60, 2)]]″
- [ ] [[round(d/1000/s*3600, 3)]]″
Why: θ ≈ Δ/l = [[round(d/1000/s, 7)]] rad, × 206 265″/rad.

### A [[l]] mm sine bar set at [[a]]° has a stack height error of [[e]] µm. What angle error results?
Given: l = one of 100, 200, 250; a = one of 10, 30, 45, 60, 75; e = one of 1, 2, 5
- [x] [[round(e/1000/(l*cos(a*pi/180))*180/pi*3600, 2)]]″
- [ ] [[round(e/1000/l*180/pi*3600, 2)]]″
- [ ] [[round(e/1000/(l*sin(a*pi/180))*180/pi*3600, 2)]]″
- [ ] [[round(e/1000*cos(a*pi/180)/l*180/pi*3600, 2)]]″
Why: dθ = dh/(L cos θ).

### Convert [[d]]° [[m]]′ [[s]]″ to decimal degrees.
Given: d = 1..60; m = 1..59; s = 1..59
- [x] [[round(d + m/60 + s/3600, 5)]]°
- [ ] [[round(d + m/100 + s/10000, 5)]]°
- [ ] [[round(d + m/60 + s/60, 4)]]°
- [ ] [[round(d + m/60, 4)]]°
Why: [[d]] + [[m]]/60 + [[s]]/3600.

### What is the least count of a standard vernier bevel protractor?
- [x] 5 minutes of arc
- [ ] 1 degree
- [ ] 1 second of arc
- [ ] 0.5 degree
Why: 12 vernier divisions over 23°.

### What does a sine bar use to set angles?
- [x] Two rollers at a known distance and a gauge block stack
- [ ] A protractor scale
- [ ] A laser beam
- [ ] A spirit level only
Why: sin θ = h/L.

### How are angle gauges combined?
- [x] Added or subtracted by turning them round
- [ ] Only added
- [ ] Multiplied
- [ ] They can't be combined
Why: Like gauge blocks for angles.

### What is an autocollimator used for?
- [x] Measuring very small angle changes, e.g. straightness of slideways
- [ ] Measuring diameters
- [ ] Measuring roughness
- [ ] Measuring hardness
Why: Resolution to 0.1″.

### How many seconds of arc are in one degree?
- [x] 3600
- [ ] 60
- [ ] 360
- [ ] 100
Why: 60 × 60.

### What height corresponds to 1″ over 1 m?
- [x] About 4.85 µm
- [ ] About 1 mm
- [ ] About 0.1 µm
- [ ] About 48.5 µm
Why: 1″ ≈ 4.85 µrad.

### What are sine centres used for?
- [x] Holding conical parts between centres to check their angle
- [ ] Measuring diameters
- [ ] Holding gauge blocks
- [ ] Calibrating micrometers
Why: A sine bar variant.

### How is straightness measured with an autocollimator?
- [x] Moving a mirror along the surface in steps and adding slope × step
- [ ] Reading one angle
- [ ] Using a go/no-go gauge
- [ ] Measuring roughness
Why: Builds up the profile.

### What does a sine bar check rely on?
- [x] Setting the nominal angle and finding deviations with a dial indicator
- [ ] Reading the angle from a scale
- [ ] Measuring the part's weight
- [ ] Optical magnification
Why: A comparison method.

### For small angles, what approximation is useful?
- [x] sin θ ≈ tan θ ≈ θ in radians
- [ ] cos θ ≈ θ
- [ ] sin θ ≈ 1
- [ ] tan θ ≈ 0
Why: Simplifies error calculations.
