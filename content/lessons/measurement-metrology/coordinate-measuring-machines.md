---
title: Coordinate measuring machines
word: CMM
week: 9
topic: Coordinate measuring machines
tier: full
minutes: 8
---
## Core idea

A **coordinate measuring machine (CMM)** measures parts by recording the 3D coordinates (x, y, z) of points on their surfaces. Software fits geometric features (planes, circles, cylinders) to those points and computes sizes, distances and GD&T errors. One machine can check almost any geometry, so CMMs are the workhorse of modern inspection rooms.

## Machine types

- **Bridge** (most common): a moving bridge over a granite table; good accuracy for small to medium parts.
- **Gantry**: for very large parts (car bodies, aircraft parts).
- **Cantilever** and **horizontal-arm**: easy access, e.g. sheet metal.
- **Portable arms**: articulated arms taken to the part, lower accuracy.
Accuracy is quoted as maximum permissible error, e.g. **MPE_E = 1.8 + L/300 µm** (L in mm), checked to ISO 10360.

## Probing

- **Touch-trigger probes**: a stylus deflects on contact and triggers the reading of the scales. Simple and robust.
- **Scanning probes**: stay in contact and record many points continuously, giving good form data.
- **Non-contact**: laser line or optical probes (week 10).
The software must **compensate for the stylus ball radius**: it measures the ball's centre, so the surface is offset by r along the surface normal. Styli are **qualified** on a reference sphere to find their effective radius and offsets before use.

## Feature fitting

- Minimum points: line 2, plane 3, circle 3, sphere 4, cylinder 5. Use more for a reliable fit and form estimate.
- **Least-squares** fitting (Gaussian) is standard; minimum-zone, minimum-circumscribed or maximum-inscribed fits match GD&T definitions more closely.
- From a circle fit through points you get its centre and diameter; distances and position follow.

## Programming basics

1. **Alignment**: establish the part coordinate system from datums (a plane for z, a line for rotation, a point for origin: the 3-2-1 principle).
2. Measure features (manually or by **DCC**: direct computer control, running a programme offline from CAD).
3. Construct (intersections, mid-points), evaluate tolerances, report.
Standards like DMIS allow programmes to move between systems.

## Error sources

Temperature (granite and scales near 20 °C), probe qualification, too few or badly spread points, dirt, and part clamping deflection.

## Example

A CMM with MPE_E = 2.5 + L/250 µm measures a 400 mm length: MPE = 2.5 + 1.6 = 4.1 µm.

## Recap

- CMM: points → fitted features → sizes and GD&T.
- Bridge, gantry, cantilever, arm; MPE_E = A + L/K (ISO 10360).
- Touch-trigger vs scanning probes; ball radius compensation; probe qualification.
- Minimum points: plane 3, circle 3, cylinder 5; least-squares vs minimum-zone.
- Alignment from datums → measure → construct → report.

## Check yourself

### Why must CMM software compensate for the stylus ball radius?
- [x] The machine records the ball centre, not the contact point
- [ ] The ball wears away
- [ ] To speed up measurement
Why: Offset by r along the surface normal.

### How many points define a circle at minimum?
- [x] 3
- [ ] 2
- [ ] 5
Why: Three non-collinear points fix a circle.

## Final test

### A CMM has MPE_E = [[a]] + L/[[k]] µm. What is the MPE for a [[l]] mm length?
Given: a = one of 1.5, 1.8, 2.2, 2.5, 3; k = one of 200, 250, 300, 400; l = one of 100, 250, 400, 600, 800
- [x] [[round(a + l/k, 3)]] µm
- [ ] [[round(a*l/k, 3)]] µm
- [ ] [[a]] µm
- [ ] [[round(a + k/l, 3)]] µm
Why: [[a]] + [[l]]/[[k]].

### A bore's fitted centre is at ([[x]], [[y]]) mm; nominal is ([[nx]], [[ny]]) mm. What is the diametral position error?
Given: x = one of 25.012, 25.03, 24.985, 25.021; y = one of 40.008, 39.975, 40.025; nx = 25; ny = 40
- [x] Ø[[round(2*sqrt((x - nx)^2 + (y - ny)^2), 4)]] mm
- [ ] Ø[[round(sqrt((x - nx)^2 + (y - ny)^2), 4)]] mm
- [ ] Ø[[round(2*(abs(x - nx) + abs(y - ny)), 4)]] mm
- [ ] Ø[[round(abs(x - nx) + abs(y - ny), 4)]] mm
Why: 2√(dx² + dy²).

### A probe with a [[d]] mm ball touches a flat face. The ball centre is recorded at z = [[z]] mm, approaching downward. Where is the surface?
Given: d = one of 1, 2, 3, 4, 6; z = one of 10.5, 15.25, 20, 32.75
- [x] z = [[z - d/2]] mm
- [ ] z = [[z - d]] mm
- [ ] z = [[z]] mm
- [ ] z = [[z + d/2]] mm
Why: Surface = centre − radius along the normal.

### Three probed points on a circle are ([[r]], 0), (0, [[r]]) and (−[[r]], 0) mm around (0, 0). What is the circle's diameter?
Given: r = one of 5, 7.5, 10, 12.5, 15, 20
- [x] [[2*r]] mm
- [ ] [[r]] mm
- [ ] [[round(r*sqrt(2), 3)]] mm
- [ ] [[round(pi*r, 3)]] mm
Why: All points are [[r]] mm from the centre.

### A CMM measures [[n]] points per feature at [[t]] s each. How long do [[f]] features take?
Given: n = one of 4, 8, 12, 16, 25; t = one of 1.5, 2, 3; f = one of 10, 20, 35, 50
- [x] [[round(n*t*f/60, 2)]] min
- [ ] [[round(n*t*f, 1)]] min
- [ ] [[round(n*t/60, 2)]] min
- [ ] [[round(n*f/60, 2)]] min
Why: [[n]] × [[t]] × [[f]] = [[n*t*f]] s.

### What does a CMM record?
- [x] 3D coordinates of points on the part's surface
- [ ] Surface roughness directly
- [ ] Hardness
- [ ] Weight
Why: Features are fitted to the points.

### What is a touch-trigger probe?
- [x] A probe whose stylus triggers a reading when it deflects on contact
- [ ] A laser scanner
- [ ] A camera
- [ ] A micrometer
Why: The most common CMM probe.

### What advantage do scanning probes have?
- [x] They collect many points continuously, giving good form data
- [ ] They never touch the part
- [ ] They're always cheaper
- [ ] They need no calibration
Why: Better roundness and profile.

### What is probe qualification?
- [x] Measuring a reference sphere to find the stylus's effective radius and offset
- [ ] Buying a probe
- [ ] Cleaning the probe
- [ ] Certifying the operator
Why: Needed before measuring.

### What is the first step in a CMM programme?
- [x] Aligning the part coordinate system to its datums
- [ ] Printing the report
- [ ] Measuring roughness
- [ ] Choosing a fit
Why: All results are relative to the datums.

### What is DCC?
- [x] Direct computer control: the CMM runs a programme automatically
- [ ] A probe type
- [ ] A tolerance standard
- [ ] A cleaning method
Why: Programmes can be written offline from CAD.

### Which CMM type suits car bodies?
- [x] Gantry or horizontal-arm
- [ ] Small bridge
- [ ] A micrometer
- [ ] A profilometer
Why: Large working volumes.

### Which standard covers CMM acceptance tests?
- [x] ISO 10360
- [ ] ISO 286
- [ ] ISO 9001
- [ ] ISO 1101
Why: Defines MPE tests.

### Why use more than the minimum number of points?
- [x] For a more reliable fit and to estimate form error
- [ ] To slow the machine down
- [ ] It's never useful
- [ ] To use more memory
Why: Minimum points give no form information.

### How does least-squares fitting differ from minimum-zone fitting?
- [x] Least-squares averages the points; minimum-zone matches the GD&T tolerance zone definition
- [ ] They're identical
- [ ] Minimum-zone uses fewer points
- [ ] Least-squares is only for planes
Why: They can give slightly different form errors.
