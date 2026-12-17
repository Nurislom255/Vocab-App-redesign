---
title: Scan planning
word: resolution
week: 3
topic: Scan planning
tier: full
minutes: 8
---
## Core idea

Good scans are planned before the scanner is switched on. You need to know what **accuracy** and **resolution** the job needs, how the surface will behave in the light, how many views are needed to see everything, and how the views will be joined. A few minutes of planning saves hours of fixing holes and noise later.

## Accuracy and resolution

- **Accuracy**: how close measured points are to the true surface (e.g. ±0.03 mm). Check the spec (often given per volume, e.g. 0.02 mm + 0.03 mm/m).
- **Resolution (point spacing)**: the distance between neighbouring points. To capture a feature, spacing must be well below the feature size; a rule of thumb is at least **3–5 points across** the smallest feature you need.
- **Field of view** and resolution trade off: a camera with N pixels across a field of width W gives spacing ≈ W/N. Smaller field → finer detail, more shots.
- **Working distance** and depth of field: stay within the scanner's range for sharp data.
Choose accuracy around **¼–⅒ of the tightest tolerance** you need to check or reproduce.

## Surface preparation

- **Shiny, transparent or very dark** surfaces scatter or absorb light. A thin coat of **scanning spray** (a matt white powder, often self-vanishing) fixes this. It adds a few µm: account for it when accuracy matters.
- Clean dust, oil and loose debris.
- Mask or remove parts that don't need scanning.

## Targets and alignment aids

- **Reference targets** (retro-reflective dots) placed in a random, non-symmetric pattern on or around the part let the software locate each view. Each view should see at least **3–4 common targets** (typically 5+ for robustness).
- Don't place targets on fine features you need to capture; the software fills target holes later.
- **Turntables**, fixtures and **scale bars** (for photogrammetry) help.

## Planning the views

List the views needed to see every surface: top, bottom (flip the part), sides, pockets at an angle. Allow ~30% **overlap** between views. Plan fixturing so flipping doesn't move targets relative to the part. Hard features (deep holes, sharp internal corners) may need contact measurement.

## Environment

Stable temperature, no direct sunlight, no vibration, warm up the scanner, and **calibrate** it with its plate before the session.

## Example

Smallest feature: a 1.5 mm fillet. Need ≥ 4 points across → spacing ≤ 0.375 mm. A 2048-pixel camera at a 400 mm field gives 0.2 mm: OK.

## Recap

- Accuracy vs resolution; spacing ≈ FOV/pixels; ≥ 3–5 points across features.
- Accuracy ~¼–⅒ of the tightest tolerance.
- Matt spray for shiny or dark surfaces; clean.
- Targets: random, ≥ 3–4 shared per view; overlap ~30%.
- Plan views, flips, hard features; stable environment; calibrate.

## Check yourself

### Why use scanning spray?
- [x] To give shiny or dark surfaces a matt finish the scanner can read
- [ ] To protect the part from rust
- [ ] To add colour data
Why: Diffuse reflection.

### Why place targets in a random pattern?
- [x] So each view can be located unambiguously
- [ ] For looks
- [ ] To hide features
Why: Symmetric patterns confuse alignment.

## Final test

### A scanner has [[n]] pixels across a [[w]] mm field of view. What is the point spacing?
Given: n = one of 1280, 2048, 2448, 4096; w = one of 100, 200, 300, 500
- [x] [[round(w/n, 4)]] mm
- [ ] [[round(n/w, 3)]] mm
- [ ] [[round(w*n/1000, 1)]] mm
- [ ] [[round(w/n/2, 5)]] mm
Why: Spacing ≈ W/N.

### The smallest feature is [[f]] mm and you want [[k]] points across it. What maximum point spacing do you need?
Given: f = one of 0.5, 1, 1.5, 2, 3; k = one of 3, 4, 5
- [x] [[round(f/k, 4)]] mm
- [ ] [[f*k]] mm
- [ ] [[f]] mm
- [ ] [[round(k/f, 3)]] mm
Why: [[f]]/[[k]].

### The tightest tolerance to check is ±[[t]] mm. Using a 1:[[r]] rule, what scanner accuracy do you need?
Given: t = one of 0.05, 0.1, 0.2, 0.5; r = one of 4, 5, 10
- [x] ±[[round(t/r, 4)]] mm
- [ ] ±[[t*r]] mm
- [ ] ±[[t]] mm
- [ ] ±[[round(2*t/r, 4)]] mm
Why: Scanner accuracy should be a fraction of the tolerance.

### A scanner's spec is [[a]] mm + [[b]] mm/m. What accuracy applies over a [[l]] mm part?
Given: a = one of 0.02, 0.025, 0.03; b = one of 0.015, 0.03, 0.05; l = one of 200, 500, 1000, 2500
- [x] [[round(a + b*l/1000, 4)]] mm
- [ ] [[round(a + b*l, 2)]] mm
- [ ] [[a]] mm
- [ ] [[round((a + b)*l/1000, 4)]] mm
Why: Volumetric accuracy grows with size.

### A part needs [[v]] views at [[s]] s each, plus [[f]] flips of [[t]] min. How long does scanning take?
Given: v = one of 8, 12, 20, 30; s = one of 10, 20, 30; f = one of 1, 2, 3; t = one of 2, 5
- [x] [[round(v*s/60 + f*t, 2)]] min
- [ ] [[round(v*s + f*t, 0)]] min
- [ ] [[round(v*s/60, 2)]] min
- [ ] [[round((v + f)*s/60, 2)]] min
Why: Views [[round(v*s/60, 2)]] min plus flips.

### What is the difference between accuracy and resolution?
- [x] Accuracy is closeness to the true surface; resolution is point spacing
- [ ] They're the same
- [ ] Resolution is accuracy in mm
- [ ] Accuracy is the number of points
Why: Dense data can still be inaccurate.

### How many common targets should each view see?
- [x] At least 3–4, preferably more
- [ ] One
- [ ] None
- [ ] All of them
Why: Three points fix a position.

### Why allow overlap between scan views?
- [x] So the views can be aligned using shared geometry or targets
- [ ] To waste time
- [ ] To increase noise
- [ ] It's not needed
Why: Around 30%.

### Why shouldn't targets go on fine features?
- [x] They hide geometry that must be captured
- [ ] They fall off
- [ ] They're too expensive
- [ ] The scanner ignores them
Why: Target holes are filled later.

### Why calibrate the scanner before a session?
- [x] To ensure its measurements are accurate under current conditions
- [ ] To charge it
- [ ] To set the colour
- [ ] It's not needed
Why: Temperature and handling shift calibration.

### What effect does scanning spray have on accuracy?
- [x] It adds a few micrometres of thickness
- [ ] None at all
- [ ] It doubles the size
- [ ] It removes noise completely
Why: Matters for tight tolerances.

### Why plan how to flip the part?
- [x] To scan hidden sides while keeping alignment references
- [ ] For safety
- [ ] To cool it
- [ ] It's never needed
Why: Every surface must be seen.

### How does field of view affect detail?
- [x] A smaller field gives finer point spacing but needs more shots
- [ ] Larger field always gives more detail
- [ ] No effect
- [ ] It only changes colour
Why: Fixed pixel count.

### Which features are hard to scan optically?
- [x] Deep holes and sharp internal corners
- [ ] Flat faces
- [ ] Convex domes
- [ ] Large cylinders
Why: Line of sight.

### Why avoid direct sunlight when scanning?
- [x] It overwhelms the projected light patterns
- [ ] It heats the operator
- [ ] It changes the part's colour
- [ ] It's not a problem
Why: Ambient light noise.
