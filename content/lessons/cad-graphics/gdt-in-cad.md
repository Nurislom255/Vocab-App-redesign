---
title: GD&T in CAD
word: datum
week: 11
topic: GD&T in CAD
tier: full
minutes: 7
---
## Core idea

Size tolerances (±) say how big a feature may be, but not where it is or what shape it has. **Geometric dimensioning and tolerancing** (GD&T, ASME Y14.5 / ISO GPS) controls form, orientation and location relative to **datums**: the reference features a part is located from when it is measured and assembled.

## Datums

A **datum feature** is a real surface or hole marked with a datum symbol (a letter in a box on a triangle). The **datum reference frame** is built in order: **A** (primary, usually the biggest flat face: 3 points of contact), **B** (secondary: 2 points), **C** (tertiary: 1 point). Together they lock all 6 degrees of freedom, like setting the part on a fixture.

## The feature control frame

`⌖ | ⌀0.1 Ⓜ | A | B | C` reads: position, cylindrical tolerance zone ⌀0.1, at maximum material condition, relative to datums A, B, C. Location is given by **basic dimensions** (in boxes): exact theoretical values with no ± tolerance of their own.

## Main characteristics

| Type | Symbols | Datum needed? |
|---|---|---|
| Form | flatness ⏥, straightness ⏤, circularity ○, cylindricity ⌭ | no |
| Orientation | perpendicularity ⊥, parallelism ∥, angularity ∠ | yes |
| Location | position ⌖, concentricity, symmetry | yes |
| Runout | circular ↗, total runout | yes (an axis) |
| Profile | of a line ⌒, of a surface ⌓ | optional |

## Position and bonus tolerance

Position is the most used control. A cylindrical zone of diameter T around the true position: an actual hole centre that is off by (Δx, Δy) has a **position error** of $2\sqrt{\Delta x^2 + \Delta y^2}$, which must be ≤ T.

With **Ⓜ** (maximum material condition, smallest hole), the hole earns **bonus tolerance** as it gets bigger: allowed = T + (actual size − MMC size). This matches function: a bigger hole leaves more room for the bolt.

A square ± zone of ±0.05 allows corners at 0.0707 from centre; a ⌀0.14 circular zone contains that square and gives 57 % more area, so more good parts pass.

## In CAD

Add datum symbols and feature control frames as drawing annotations, or as 3D annotations in the model (**MBD**, model-based definition), where tolerances live with the geometry and inspection software can read them.

## Example

Four ⌀6.6–6.8 holes: `⌖ ⌀0.2 Ⓜ A B C`, basic spacing 50. A hole measured at ⌀6.75 (0.15 over MMC) may be off position by a zone of ⌀0.35. Its centre is 0.1 and 0.12 off: error = 2√(0.01 + 0.0144) ≈ 0.31 ≤ 0.35, so it passes.

## Recap

- Datums A, B, C build the reference frame in order.
- Feature control frame: symbol, zone, modifier, datums.
- Basic dimensions + position give location.
- Position error = 2√(Δx² + Δy²); MMC adds bonus tolerance.

## Check yourself

### Which control needs no datum?
- [x] Flatness
- [ ] Position
- [ ] Perpendicularity
Why: Form controls compare a feature with itself.

### What is a basic dimension?
- [x] An exact theoretical value, shown in a box, with no ± tolerance of its own
- [ ] The nominal size of a bolt
- [ ] The largest dimension on a drawing
Why: The feature control frame gives the tolerance.

## Final test

### A hole's centre is off by Δx = [[x]] and Δy = [[y]] mm. What is its position error (diameter)?
Given: i = 0..15; k = 0..15; x = i/100; y = k/100
Require: i + k > 0
- [x] ⌀[[round(2*sqrt(x^2 + y^2), 3)]]
- [ ] ⌀[[round(sqrt(x^2 + y^2), 3)]]
- [ ] ⌀[[round(x + y, 3)]]
- [ ] ⌀[[round(2*(x + y), 3)]]
Why: $2\sqrt{[[x]]^2 + [[y]]^2} \approx [[round(2*sqrt(x^2 + y^2), 3)]]$.

### Position ⌀[[T]] Ⓜ on a hole of MMC ⌀[[m]]. The hole is made at ⌀[[a]]. What position tolerance applies?
Given: T = one of 0.05, 0.1, 0.2, 0.25; m = one of 6.6, 8.4, 10.5; b = 1..20; a = m + b/100
- [x] ⌀[[round(T + a - m, 3)]]
- [ ] ⌀[[T]]
- [ ] ⌀[[round(T + 2*(a - m), 3)]]
- [ ] ⌀[[round(T + (a - m)/2, 3)]]
Why: Bonus = [[a]] − [[m]] = [[round(a - m, 3)]], so $[[T]] + [[round(a - m, 3)]] = [[round(T + a - m, 3)]]$.

### Position ⌀[[T]], hole off by Δx = [[x]], Δy = [[y]]. Does it pass?
Given: T = one of 0.1, 0.2, 0.3; i = 0..12; k = 0..12; x = i/100; y = k/100
Require: abs(2*sqrt(x^2 + y^2) - T) > 0.005
- [x] [[if(2*sqrt(x^2 + y^2) <= T, "Yes", "No")]], error ⌀[[round(2*sqrt(x^2 + y^2), 3)]]
- [ ] [[if(2*sqrt(x^2 + y^2) <= T, "No", "Yes")]], error ⌀[[round(2*sqrt(x^2 + y^2), 3)]]
- [ ] [[if(sqrt(x^2 + y^2) <= T, "Yes", "No")]], error ⌀[[round(sqrt(x^2 + y^2), 3)]]
Why: Error = $2\sqrt{[[x]]^2 + [[y]]^2} \approx [[round(2*sqrt(x^2 + y^2), 3)]]$ vs [[T]].

### A square ±[[t]] mm zone. What diameter of circular zone just contains it?
Given: t = one of 0.025, 0.05, 0.1, 0.15, 0.2
- [x] ⌀[[round(2*sqrt(2)*t, 3)]]
- [ ] ⌀[[2*t]]
- [ ] ⌀[[t]]
- [ ] ⌀[[round(sqrt(2)*t, 3)]]
Why: Corner at $\sqrt2 \times [[t]]$ from centre; diameter $2\sqrt2 \times [[t]] \approx [[round(2*sqrt(2)*t, 3)]]$.

### Which characteristic is [[pick(j, "flatness", "perpendicularity", "position", "circularity", "parallelism", "runout")]]?
Given: j = 0..5
- [x] [[pick(j, "Form", "Orientation", "Location", "Form", "Orientation", "Runout")]]
- [ ] [[pick(j, "Location", "Form", "Orientation", "Location", "Form", "Form")]]
- [ ] [[pick(j, "Orientation", "Location", "Form", "Runout", "Location", "Location")]]
Why: Form needs no datum; orientation and location do.

### How many points of contact does the primary datum have?
- [x] 3
- [ ] 2
- [ ] 1
- [ ] 6
Why: A plane rests on three points.

### What does the order A, B, C in a frame mean?
- [x] Primary, secondary, tertiary: the order the part is located
- [ ] Alphabetical only
- [ ] Largest to smallest tolerance
- [ ] Nothing
Why: Order changes how the part sits in the fixture.

### What does Ⓜ mean in a feature control frame?
- [x] Maximum material condition: bonus tolerance as the feature departs from MMC
- [ ] Metric units
- [ ] Measured value
- [ ] Mirror
Why: Matches assembly function.

### What is the MMC of a hole?
- [x] Its smallest allowed size
- [ ] Its largest allowed size
- [ ] Its nominal size
- [ ] Its depth
Why: Most material remains.

### Why is a circular position zone better than a square ± zone?
- [x] It matches how a round bolt fits and accepts more good parts
- [ ] It is easier to draw
- [ ] It is smaller
- [ ] Square zones are illegal
Why: About 57 % more area.

### What is model-based definition (MBD)?
- [x] Putting dimensions and tolerances as 3D annotations in the model itself
- [ ] Making drawings from sketches
- [ ] A type of material
- [ ] A rendering method
Why: Inspection software can read them.

### What does a datum feature symbol look like?
- [x] A letter in a box attached to a triangle on the feature
- [ ] A circle with a cross
- [ ] A hatched area
- [ ] A star
Why: The triangle touches the datum surface.

### Which symbol is perpendicularity?
- [ ] ∥
- [x] ⊥
- [ ] ⌖
- [ ] ○
Why: ∥ is parallelism, ⌖ position.

### Why do orientation controls need a datum?
- [x] Orientation is always relative to something
- [ ] They don't
- [ ] To set the colour
- [ ] To set the size
Why: Perpendicular to what?

### What does a position tolerance control?
- [x] Where a feature's axis or centre may be relative to its true position
- [ ] Its surface finish
- [ ] Its material
- [ ] Its colour
Why: Defined by basic dimensions from datums.
