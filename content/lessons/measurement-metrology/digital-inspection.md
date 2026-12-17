---
title: 3D scanning and digital inspection
word: point cloud
week: 11
topic: 3D scanning and digital inspection
tier: full
minutes: 8
---
## Core idea

A 3D scanner captures millions of surface points in minutes, forming a **point cloud** of the whole part rather than a few features. Aligning that cloud to the CAD model and computing the distance from every point to the nominal surface gives a **colour deviation map**: an instant picture of where the part is too big, too small or warped.

## Scanners

- **Laser line scanners** (handheld, on arms or on CMMs): triangulation (week 10).
- **Structured light** (fringe projection): a projector casts patterns; cameras compute depth for every pixel at once. Fast, good for medium parts.
- **CT (computed tomography)**: X-ray images from many angles build a volume, including **internal** features and porosity.
Shiny or dark surfaces scatter light badly; a thin matting spray helps. Targets (reference dots) let separate scans be stitched.

## From scan to result

1. **Capture** several views.
2. **Register** (stitch) the views into one cloud using targets or overlapping geometry.
3. **Clean**: remove noise and outliers; optionally **mesh** the points into triangles (STL).
4. **Align** to CAD: a quick **best-fit** (iterative closest point, ICP, minimising squared distances), or a **datum alignment** (3-2-1 using the drawing's datums) for results that match the drawing. Best-fit can hide errors by sharing them out.
5. **Compare**: deviation = signed distance from each point to the CAD surface along the normal (+ is material outside, − inside).
6. **Report**: colour map with a tolerance scale (green within tolerance), annotations at critical points, and GD&T checks of fitted features.

## Quality of the data

Point spacing (resolution) and noise determine what can be resolved. Accuracy is verified with spheres and ball bars of known size. Edges and deep pockets are hard to scan (shadowing). Statistics: mean deviation shows a systematic shift; standard deviation shows scatter; percentage of points within tolerance summarises the result.

## Uses

First-article inspection of castings and moulded parts, tool and die wear checks, comparing a part before and after heat treatment (distortion), and reverse engineering (a separate course).

## Example

A cast bracket is scanned and best-fit aligned. The map shows a flange at +0.6 mm (red) against a ±0.3 mm tolerance; the rest is green. The pattern maker corrects the pattern at that flange.

## Recap

- Point clouds: laser line, structured light, CT (internal features).
- Capture → register → clean/mesh → align (best-fit ICP or datum) → compare → report.
- Deviation is signed along the normal; colour map with tolerance scale.
- Best-fit can hide errors; datum alignment matches the drawing.
- Check data quality with known artefacts.

## Check yourself

### Which scanning method can see internal features?
- [x] CT (computed tomography)
- [ ] Laser line scanning
- [ ] Structured light
Why: X-rays pass through the part.

### Why can best-fit alignment be misleading?
- [x] It spreads errors over the whole part, hiding a shift relative to the datums
- [ ] It never converges
- [ ] It uses too few points
Why: Use datum alignment to match the drawing.

## Final test

### A scan has [[n]] points; [[p]]% fall within ±[[t]] mm. How many points are out of tolerance?
Given: n = one of 200000, 500000, 1200000, 2500000; p = one of 92, 95, 97.5, 99, 99.5; t = one of 0.1, 0.2, 0.3
- [x] [[round(n*(100 - p)/100, 0)]]
- [ ] [[round(n*p/100, 0)]]
- [ ] [[round(n/(100 - p), 0)]]
- [ ] [[round(n*(100 - p), 0)]]
Why: (100 − [[p]])% of [[n]].

### A scanner captures [[r]] points per second. How long does it take to collect [[n]] points?
Given: r = one of 50000, 100000, 480000, 1000000; n = one of 2000000, 5000000, 12000000, 30000000
- [x] [[round(n/r, 2)]] s
- [ ] [[round(r/n, 4)]] s
- [ ] [[round(n/r/60, 3)]] s
- [ ] [[round(n*r/1000000, 1)]] s
Why: [[n]]/[[r]].

### A reference sphere of diameter [[d]] mm is scanned and fitted at [[m]] mm. What is the size error, and is it within the scanner's ±[[a]] mm spec?
Given: d = one of 20, 25.4, 30, 50; m = one of 19.985, 25.42, 30.035, 50.012, 25.39; a = one of 0.02, 0.03, 0.05
- [x] [[round(m - d, 3)]] mm; [[if(abs(m - d) <= a, "within", "outside")]]
- [ ] [[round(d - m, 3)]] mm; [[if(abs(m - d) <= a, "outside", "within")]]
- [ ] [[round((m - d)/2, 4)]] mm; [[if(abs(m - d)/2 <= a, "within", "outside")]]
- [ ] [[round(m - d, 3)]] mm; [[if(abs(m - d) <= a, "outside", "within")]]
Why: Measured − nominal.

### Deviations at [[k]] points are [[a]], [[b]], [[c]], [[d]] mm. What is the mean deviation (systematic shift)?
Given: k = 4; a = one of 0.12, 0.05, -0.08, 0.2; b = one of 0.1, -0.02, 0.15; c = one of 0.09, 0.18, -0.04; d = one of 0.11, 0.06, 0.14
- [x] [[round((a + b + c + d)/4, 4)]] mm
- [ ] [[round((abs(a) + abs(b) + abs(c) + abs(d))/4, 4)]] mm
- [ ] [[round(a + b + c + d, 3)]] mm
- [ ] [[max(a, b, c, d)]] mm
Why: Signed average.

### A point lies [[d]] mm from the CAD surface [[pick(s, "outside the material (in the direction of the outward normal)", "inside the material (opposite the outward normal)")]]. With tolerance ±[[t]] mm, how is it reported?
Given: d = one of 0.05, 0.12, 0.25, 0.4; s = 0..1; t = one of 0.1, 0.2, 0.3
- [x] [[pick(s, "+", "−")]][[d]] mm, [[if(d <= t, "in tolerance", "out of tolerance")]]
- [ ] [[pick(s, "−", "+")]][[d]] mm, [[if(d <= t, "in tolerance", "out of tolerance")]]
- [ ] [[pick(s, "+", "−")]][[d]] mm, [[if(d <= t, "out of tolerance", "in tolerance")]]
Why: + means excess material.

### What is a point cloud?
- [x] A large set of 3D points describing a surface
- [ ] A weather model
- [ ] A CAD drawing
- [ ] A tolerance zone
Why: Output of a 3D scanner.

### How does structured light scanning work?
- [x] Projected patterns are imaged by cameras to compute depth for every pixel
- [ ] A stylus touches the part
- [ ] X-rays pass through it
- [ ] A single laser spot only
Why: Fringe projection.

### What does registration mean in scanning?
- [x] Stitching separate scans into one coordinate system
- [ ] Signing up the scanner
- [ ] Comparing to CAD
- [ ] Printing the report
Why: Uses targets or overlapping geometry.

### What is ICP?
- [x] Iterative closest point: an algorithm that best-fits a scan to CAD
- [ ] A probe type
- [ ] A tolerance class
- [ ] A meshing format
Why: Minimises squared distances.

### Why spray shiny parts before scanning?
- [x] A thin matte coating gives a diffuse reflection the scanner can read
- [ ] To protect the scanner
- [ ] To add colour data
- [ ] To weigh them
Why: Shiny surfaces cause noise and dropouts.

### What does a colour deviation map show?
- [x] Signed distance of the scanned surface from CAD across the whole part
- [ ] Surface roughness only
- [ ] Temperature
- [ ] Material type
Why: Green in tolerance; red and blue out.

### What is an STL file?
- [x] A triangle mesh representation of a surface
- [ ] A point list only
- [ ] A drawing format
- [ ] A spreadsheet
Why: Made by meshing the point cloud.

### Why are deep pockets hard to scan?
- [x] The laser or camera can't see into them (shadowing)
- [ ] They're too hot
- [ ] They're too small to exist
- [ ] Scanners only see flat faces
Why: Line of sight is needed.

### What is first-article inspection?
- [x] A full check of the first parts from a new process or tool
- [ ] Inspecting only the last part
- [ ] Random sampling
- [ ] A paperwork check
Why: Confirms the process before production.

### What does the standard deviation of scan deviations show?
- [x] The scatter of the surface about its mean deviation
- [ ] The systematic shift
- [ ] The scanner's price
- [ ] The number of points
Why: Mean shows shift, s shows scatter.
