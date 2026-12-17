---
title: Data acquisition and aligning scans
word: registration
week: 4
topic: Data acquisition
tier: full
minutes: 8
---
## Core idea

Data acquisition is the hands-on step: running the scanner, capturing each planned view, and **aligning** (registering) the views into one coordinate system. Most errors in a final model come from this stage: poor exposure, missed areas, or a misaligned view that bends the whole dataset.

## Running the scanner

- Warm up and **calibrate** (week 3).
- Set **exposure** for the surface: too bright saturates (holes in data), too dark loses points. HDR or multi-exposure modes help on mixed surfaces.
- Keep within the working distance; for handheld scanners move smoothly, keep the right distance indicator green, and avoid fast motion.
- Check each view as you go: holes, noise, missed edges. Rescan immediately rather than discovering gaps later.

## Alignment methods

1. **Target-based**: the software matches the targets visible in each view. Robust, fast, good for featureless surfaces.
2. **Geometry-based (feature/ICP)**: overlapping surface shapes are matched; first a **coarse alignment** (automatic or by picking 3 corresponding point pairs), then **fine alignment** with **ICP** (iterative closest point), which repeatedly pairs nearest points and moves one scan to minimise the **RMS distance**.
3. **Turntable/positioner** alignment from known rotation angles.
4. **External tracking**: optical trackers or arms report scanner position directly.

## Sequential vs global registration

Aligning views one by one accumulates small errors (**drift**): a ring of views may not close. **Global registration** optimises all views together, spreading error evenly. Long objects benefit from targets or photogrammetry frameworks to control drift.

## Checking alignment quality

- **RMS error** between overlapping views (should be near scanner noise, e.g. 0.01–0.03 mm).
- Colour deviation between overlapping scans: systematic stripes or a step at an edge mean misalignment.
- Section cuts through overlap: two lines should coincide.
- Scan a known artefact (sphere, gauge block) occasionally to check overall accuracy.

## Recording

Name files systematically, log settings (exposure, resolution, calibration), and keep the raw data. Raw data lets you reprocess when something goes wrong later.

## Example

Ten views aligned by ICP give pairwise RMS of 0.015–0.02 mm, but the last view is 0.12 mm off the first: drift. Global registration reduces the worst overlap error to 0.03 mm.

## Recap

- Calibrate, set exposure, stay in range, check each view.
- Alignment: targets, geometry (coarse → ICP fine), turntable, tracking.
- Sequential alignment drifts; global registration spreads error.
- Check RMS, overlap colour maps, sections, artefacts.
- Log settings; keep raw data.

## Check yourself

### What does ICP minimise?
- [x] The RMS distance between corresponding closest points of two scans
- [ ] The number of points
- [ ] Exposure time
Why: Iterative closest point.

### Why use global registration?
- [x] To spread alignment error across all views and stop drift
- [ ] It's faster than any other method
- [ ] It removes noise
Why: Sequential errors accumulate.

## Final test

### Overlap distances between two aligned scans at [[k]] sample points are [[a]], [[b]], [[c]] and [[d]] µm. What is the RMS error?
Given: k = 4; a = one of 5, 10, 15; b = one of 8, 12, 20; c = one of 6, 14, 18; d = one of 10, 16, 25
- [x] [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]] µm
- [ ] [[round((a + b + c + d)/4, 3)]] µm
- [ ] [[max(a, b, c, d)]] µm
- [ ] [[round(sqrt(a^2 + b^2 + c^2 + d^2), 3)]] µm
Why: Root mean square.

### Sequential alignment adds about [[e]] mm of error per view. After [[n]] views, how much drift could build up in the worst case (errors adding in one direction)?
Given: e = one of 0.005, 0.01, 0.015, 0.02; n = one of 6, 10, 15, 20
- [x] [[round(e*n, 3)]] mm
- [ ] [[e]] mm
- [ ] [[round(e*sqrt(n), 4)]] mm
- [ ] [[round(e/n, 5)]] mm
Why: Worst case: linear accumulation (random errors would give about [[round(e*sqrt(n), 4)]] mm).

### A turntable rotates [[a]]° between shots. How many shots cover a full turn?
Given: a = one of 10, 15, 20, 30, 45, 60
- [x] [[360/a]]
- [ ] [[a]]
- [ ] [[round(180/a, 1)]]
- [ ] [[360/a + 1]]
Why: 360°/[[a]]°.

### A handheld scanner covers [[w]] mm wide strips with [[o]]% overlap. How many passes cover a [[l]] mm wide surface?
Given: w = one of 100, 150, 200, 250; o = one of 20, 30, 40; l = one of 500, 800, 1200
- [x] [[ceil((l - w)/(w*(1 - o/100))) + 1]]
- [ ] [[ceil(l/w)]]
- [ ] [[ceil(l/(w*o/100))]]
- [ ] [[ceil(l*(1 - o/100)/w)]]
Why: Each new pass adds [[w*(1 - o/100)]] mm.

### A reference sphere of [[d]] mm is scanned and fitted at [[m]] mm. Is the error within the scanner's ±[[t]] mm accuracy?
Given: d = one of 25, 30, 38.1; m = one of -0.04, -0.02, 0.015, 0.03, 0.05; t = one of 0.02, 0.03, 0.05
- [x] Error [[m]] mm: [[if(abs(m) <= t, "yes", "no")]]
- [ ] Error [[-m]] mm: [[if(abs(m) <= t, "no", "yes")]]
- [ ] Error [[m]] mm: [[if(abs(m) <= t, "no", "yes")]]
Why: Measured [[d + m]] mm vs [[d]] mm.

### What does exposure control in scanning?
- [x] How much light the camera collects, affecting saturation and missing data
- [ ] The scan resolution
- [ ] Alignment
- [ ] Part temperature
Why: Too bright or too dark loses points.

### What is target-based alignment?
- [x] Matching reference targets seen in each view
- [ ] Matching surface curvature only
- [ ] Using a turntable
- [ ] Manual drawing
Why: Robust on featureless surfaces.

### What is coarse alignment?
- [x] A rough initial placement, e.g. from 3 picked point pairs, before ICP refinement
- [ ] The final alignment
- [ ] Mesh smoothing
- [ ] Target placement
Why: ICP needs a good start.

### Why check each view while scanning?
- [x] To rescan gaps or noise immediately instead of later
- [ ] To slow down
- [ ] It's not useful
- [ ] To delete data
Why: Revisiting set-ups is costly.

### What does a step in an overlap colour map indicate?
- [x] Misalignment between scans
- [ ] Good alignment
- [ ] Surface roughness
- [ ] Scanner calibration
Why: Overlaps should coincide.

### What is drift in registration?
- [x] Accumulating error as views are aligned one after another
- [ ] Scanner movement
- [ ] Temperature change only
- [ ] Data compression
Why: Ring of views fails to close.

### What does external tracking do?
- [x] Reports the scanner's position directly from a tracker or arm
- [ ] Follows the operator
- [ ] Tracks file names
- [ ] Measures temperature
Why: Alignment without targets.

### Why keep raw scan data?
- [x] So it can be reprocessed if later steps go wrong
- [ ] It's not needed
- [ ] For decoration
- [ ] To fill storage
Why: Processing choices can be revisited.

### What RMS overlap error is typical for good alignment?
- [x] Near the scanner's noise level, e.g. 0.01–0.03 mm
- [ ] 1–5 mm
- [ ] Exactly zero
- [ ] 10 mm
Why: Can't be better than the data.

### Why move a handheld scanner smoothly?
- [x] Fast or jerky motion causes tracking loss and blur
- [ ] To save battery
- [ ] For style
- [ ] It doesn't matter
Why: Stable frames.
