---
title: Inspection and deviation analysis
word: deviation analysis
week: 12
topic: Inspection and deviation analysis
tier: full
minutes: 8
---
## Core idea

The same scanning tools used to rebuild parts can check them. **Deviation analysis** compares a scan of a manufactured part (or the scan used for RE) with its CAD model, showing every difference as a colour map. In reverse engineering it verifies that the rebuilt model matches the original; in production it checks that new parts match the design.

## The comparison workflow

1. **Import** the CAD (nominal) and the scan (actual: mesh or points).
2. **Align**:
   - **Best-fit (ICP)**: minimises overall distance; shows shape error but may hide a location error by sharing it out.
   - **Datum / RPS alignment**: uses the drawing's datums (3-2-1) or reference points, matching how the part is functionally located.
   - Pre-alignment by picking points, then refine.
3. **3D compare**: shortest distance from each scan point to the CAD surface along the normal: positive = material outside (too much), negative = inside (too little). Points beyond a max distance are ignored (they aren't the same surface).
4. **Colour map** with a scale: green within tolerance, yellow/red over, cyan/blue under. Choose the scale range sensibly (e.g. ±2× tolerance).
5. **Annotations** (call-outs) at critical points; **2D sections** with whisker plots of deviation along a cut.
6. **GD&T and dimensions**: fit features on the scan and evaluate flatness, position, profile, hole sizes against the drawing.
7. **Report**: summary statistics and pass/fail, saved as PDF or interactive 3D.

## Statistics

- **Mean deviation**: overall shift (systematic).
- **Standard deviation**: spread.
- **Max/min**: extremes, sensitive to noise.
- **% within tolerance**: simple pass indicator.
Watch for noise and edge artefacts that inflate max values; filter or use percentiles.

## Profile of a surface

GD&T **profile of a surface** tolerance (e.g. 0.4 mm, so ±0.2 about nominal) is the natural tolerance for freeform shapes: all points must lie within a zone of total width t centred on the CAD. Checked directly by the colour map with limits ±t/2.

## Uses in RE

- Check the rebuilt CAD against the original scan (model accuracy).
- Compare reproduced parts with the original (week 13).
- Compare worn vs new parts to quantify wear.

## Example

A cast housing scanned and datum-aligned: 96.8% of points within ±0.5 mm profile; a flange is +0.9 mm (too thick, red). Best-fit alignment would have shown 99% within tolerance by shifting the whole part 0.3 mm, hiding a location error.

## Recap

- Align (best-fit vs datum/RPS), compare along normals, colour map, sections, GD&T, report.
- + outside (excess material), − inside.
- Mean (shift), SD (spread), max/min, % in tolerance.
- Profile of a surface: zone width t → ±t/2.
- RE uses: model accuracy, reproduction checks, wear.

## Check yourself

### What does a positive deviation mean?
- [x] Excess material: the actual surface is outside the nominal
- [ ] Missing material
- [ ] Perfect match
Why: Signed along the outward normal.

### Why can best-fit alignment mislead?
- [x] It can spread a location error across the whole part, hiding it
- [ ] It's always wrong
- [ ] It ignores the scan
Why: Use datum alignment for functional checks.

## Final test

### A profile of a surface tolerance is [[t]] mm. What colour-map limits correspond to it?
Given: t = one of 0.1, 0.2, 0.3, 0.5, 0.8, 1
- [x] ±[[t/2]] mm
- [ ] ±[[t]] mm
- [ ] ±[[t*2]] mm
- [ ] 0 to [[t]] mm
Why: Zone of total width t centred on nominal.

### Deviations at five points are [[a]], [[b]], [[c]], [[d]], [[e]] mm. What are the mean deviation and the range?
Given: a = one of 0.12, -0.05, 0.3; b = one of 0.08, 0.15, -0.1; c = one of -0.02, 0.2, 0.05; d = one of 0.1, -0.15, 0.25; e = one of 0.04, 0.18, -0.06
- [x] Mean [[round((a + b + c + d + e)/5, 4)]] mm; range [[round(max(a, b, c, d, e) - min(a, b, c, d, e), 3)]] mm
- [ ] Mean [[round((abs(a) + abs(b) + abs(c) + abs(d) + abs(e))/5, 4)]] mm; range [[round(max(a, b, c, d, e), 3)]] mm
- [ ] Mean [[round(a + b + c + d + e, 3)]] mm; range [[round(max(a, b, c, d, e) - min(a, b, c, d, e), 3)]] mm
- [ ] Mean [[round((a + b + c + d + e)/5, 4)]] mm; range [[round(max(a, b, c, d, e) + min(a, b, c, d, e), 3)]] mm
Why: Signed average; max − min.

### A scan has [[n]] points; [[k]] lie outside ±[[t]] mm. What percentage is within tolerance?
Given: n = one of 500000, 1000000, 2500000; k = one of 1200, 8000, 25000, 60000; t = one of 0.1, 0.2, 0.5
- [x] [[round((n - k)/n*100, 3)]]%
- [ ] [[round(k/n*100, 3)]]%
- [ ] [[round((n - k)/k, 1)]]%
- [ ] [[round(n/k, 1)]]%
Why: ([[n]] − [[k]])/[[n]].

### A point is [[d]] mm from the CAD surface, [[pick(s, "outside the material", "inside the material")]]. The profile tolerance is [[t]] mm. How is it shown and does it pass?
Given: d = one of 0.05, 0.12, 0.2, 0.35; s = 0..1; t = one of 0.2, 0.3, 0.5
- [x] [[pick(s, "+", "−")]][[d]] mm; [[if(d <= t/2, "pass", "fail")]]
- [ ] [[pick(s, "−", "+")]][[d]] mm; [[if(d <= t/2, "pass", "fail")]]
- [ ] [[pick(s, "+", "−")]][[d]] mm; [[if(d <= t/2, "fail", "pass")]]
- [ ] [[pick(s, "−", "+")]][[d]] mm; [[if(d <= t/2, "fail", "pass")]]
Why: Limits ±[[t/2]] mm.

### A worn part's scan shows a face [[w]] mm below the new part's CAD after [[h]] operating hours. What is the wear rate, and when will it reach the [[l]] mm limit?
Given: w = one of 0.12, 0.2, 0.35, 0.5; h = one of 1000, 2000, 5000; l = one of 0.8, 1, 1.5
- [x] [[round(w/h*1000, 4)]] mm per 1000 h; after about [[round(l/w*h, 0)]] h total
- [ ] [[round(w*h/1000, 2)]] mm per 1000 h; after about [[round(l*h, 0)]] h total
- [ ] [[round(w/h*1000, 4)]] mm per 1000 h; after about [[round(l/w, 2)]] h total
- [ ] [[round(h/w, 0)]] mm per 1000 h; after about [[round(w/l*h, 0)]] h total
Why: Assuming linear wear.

### What is deviation analysis?
- [x] Comparing a scan with a CAD model to show differences across the surface
- [ ] Measuring statistics of a class
- [ ] Scanning speed tests
- [ ] Mesh decimation
Why: Colour maps.

### What is datum (RPS) alignment?
- [x] Aligning the scan using the drawing's datums or reference points
- [ ] Random alignment
- [ ] Best-fit of all points
- [ ] No alignment
Why: Matches functional location.

### Why set a maximum distance in a 3D compare?
- [x] To ignore points that belong to other surfaces or noise
- [ ] To speed up printing
- [ ] To increase deviation
- [ ] It's not needed
Why: Avoids false matches.

### What does a whisker plot on a section show?
- [x] Deviation along a 2D cut through the part
- [ ] Scanner speed
- [ ] Point density
- [ ] Colour texture
Why: Detailed profile check.

### What does the mean deviation reveal?
- [x] A systematic shift of the surface
- [ ] The spread
- [ ] Noise only
- [ ] The scanner model
Why: Standard deviation shows spread.

### Why can max deviation be misleading?
- [x] Noise and edge artefacts can inflate it
- [ ] It's always zero
- [ ] It ignores outliers
- [ ] It's the average
Why: Use percentiles or filtering.

### What does profile of a surface control?
- [x] All points of a surface within a zone around the true CAD shape
- [ ] A hole's diameter
- [ ] Roughness
- [ ] Colour
Why: Natural for freeform shapes.

### How is deviation analysis used in reverse engineering?
- [x] To verify the rebuilt CAD matches the original scan
- [ ] To scan faster
- [ ] To set IP rights
- [ ] To clean meshes
Why: Model accuracy check.

### Why choose a sensible colour scale range?
- [x] Too wide hides problems; too narrow makes everything look red
- [ ] For decoration
- [ ] It doesn't matter
- [ ] To match a logo
Why: Around ±2 × tolerance.

### What can you check besides surface deviation?
- [x] Fitted features against GD&T: flatness, position, hole sizes
- [ ] Only colours
- [ ] Only weight
- [ ] Nothing
Why: Full inspection report.
