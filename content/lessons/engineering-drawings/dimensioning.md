---
title: Dimensioning
word: dimension
week: 8
topic: Dimensioning
tier: full
minutes: 6
---
## Core idea

The views show the shape; **dimensions** give the sizes. A drawing must give every size needed to make and check the part, each **exactly once**, in a way that can't be misread.

## Parts of a dimension

- **Extension (projection) lines**: thin, starting with a small gap from the part and going 2–3 mm past the dimension line.
- **Dimension line**: thin, with **arrowheads** touching the extension lines.
- **Dimension text**: the size in mm (no unit written), placed above the line and read from the bottom or right of the sheet.
- **Leader**: a thin line from a note or a hole callout to the feature.

## Symbols

- **⌀** diameter, **R** radius, **□** square, **SR** spherical radius.
- `4× ⌀8` means four holes of 8 mm diameter.
- Circles are dimensioned by diameter; arcs smaller than a semicircle by radius.

## Placement rules

- Put dimensions **outside** the outline where possible, on the view that shows the feature's shape best.
- Smaller dimensions inside, larger ones outside, so lines don't cross.
- Don't dimension to hidden lines.
- No **redundant** dimensions: if three lengths and the total are all given, one is extra and may conflict.
- A centre line or outline must not be used as a dimension line.

## Chain vs baseline

- **Chain** dimensioning: each dimension from the end of the previous one. Easy to read, but errors (tolerances) **add up**.
- **Baseline** (parallel) dimensioning: all from one datum edge. Each feature's position is independent, so errors don't accumulate.

With chain dimensions of ±0.1 mm on four steps, the last feature could be off by ±0.4 mm from the start; with baseline it stays ±0.1.

## Example

A plate 120 × 60 has three holes ⌀10. Baseline from the left edge: 20, 60 and 100. Height from the bottom edge: 30. Callout: `3× ⌀10`. Total width 120 and height 60 are given once each.

## Recap

- Extension lines, dimension lines with arrows, text in mm.
- ⌀ for circles, R for arcs, n× for repeated features.
- Outside the outline, no hidden lines, no redundancy.
- Chain: errors accumulate; baseline: from a datum, they don't.

## Check yourself

### What does `4× ⌀6` mean?
- [x] Four holes, each 6 mm in diameter
- [ ] One hole of 24 mm
- [ ] Four holes of 6 mm radius
Why: n× means n identical features.

### Which dimensioning method stops errors adding up?
- [ ] Chain
- [x] Baseline
- [ ] Neither
Why: Every feature is measured from one datum.

## Final test

### Four chain dimensions each have a tolerance of ±[[t]] mm. What is the worst-case error at the last feature?
Given: t = one of 0.05, 0.1, 0.2, 0.25, 0.5; n = 3..6
- [x] ±[[t*4]] mm
- [ ] ±[[t]] mm
- [ ] ±[[t*2]] mm
- [ ] ±[[t/4]] mm
Why: Chain errors add: $4 \times [[t]] = [[t*4]]$ mm.

### Holes are dimensioned from the left edge (baseline) at [[a]], [[b]] and [[c]] mm. What are the chain dimensions between them?
Given: a = 10..30; x = 15..40; y = 15..40; b = a + x; c = b + y
- [x] [[a]], [[x]], [[y]]
- [ ] [[a]], [[b]], [[c]]
- [ ] [[x]], [[y]], [[c]]
- [ ] [[a]], [[x + y]], [[c]]
Why: Differences: [[b]] − [[a]] = [[x]], [[c]] − [[b]] = [[y]].

### A part has steps of [[a]], [[b]] and [[c]] mm. If the overall length is also given, how many dimensions are redundant?
Given: a = 10..50 step 5; b = 10..50 step 5; c = 10..50 step 5
- [x] 1 (the total is [[a + b + c]])
- [ ] 0
- [ ] 3
- [ ] 2
Why: Any one of the four follows from the other three; leave one step undimensioned.

### A circle has a radius of [[r]] mm. How is it dimensioned?
Given: r = 3..50
- [x] ⌀[[2*r]]
- [ ] R[[r]]
- [ ] ⌀[[r]]
- [ ] R[[2*r]]
Why: Full circles are dimensioned by diameter: 2 × [[r]] = [[2*r]].

### A plate is [[w]] wide. Holes are baseline-dimensioned at [[a]] and [[b]] mm from the left. How far is the second hole from the right edge?
Given: w = 100..200 step 10; a = 10..40; b = 50..90
- [x] [[w - b]] mm
- [ ] [[w - a]] mm
- [ ] [[b - a]] mm
- [ ] [[b]] mm
Why: $[[w]] - [[b]] = [[w - b]]$ mm.

### What does R mean before a number?
- [x] Radius
- [ ] Rough
- [ ] Repeat
- [ ] Right
Why: R15 is a 15 mm radius.

### Should dimensions point to hidden lines?
- [ ] Yes
- [x] No; dimension the feature in a view where it is visible
- [ ] Only for holes
- [ ] Only in isometric
Why: Hidden lines are hard to read accurately.

### Where should dimensions usually be placed?
- [x] Outside the outline of the view
- [ ] Inside the part
- [ ] On the title block
- [ ] Across other dimensions
Why: It keeps the shape clear.

### What is a redundant dimension?
- [ ] A dimension in mm
- [x] One that can be worked out from others and may conflict with them
- [ ] A missing dimension
- [ ] A diameter
Why: Every size should be given once.

### Why are small dimensions placed inside larger ones?
- [x] So extension and dimension lines don't cross
- [ ] To save space only
- [ ] It is random
- [ ] So they are hidden
Why: Crossing lines cause confusion.

### What is a leader line?
- [ ] A centre line
- [x] A thin line from a note or callout to the feature
- [ ] The first dimension
- [ ] A thick outline
Why: It connects text to what it describes.

### What units are normally used on engineering drawings, unless stated?
- [x] Millimetres
- [ ] Centimetres
- [ ] Inches
- [ ] Metres
Why: The unit isn't written after each number.

### Should a centre line be used as a dimension line?
- [ ] Yes
- [x] No
- [ ] Only for circles
- [ ] Only for radii
Why: Each line type has one job.

### What is a datum in baseline dimensioning?
- [x] The reference edge or surface all dimensions start from
- [ ] The largest dimension
- [ ] The title block
- [ ] A hidden edge
Why: Positions are independent of each other.

### Which view should carry a feature's dimensions?
- [x] The one that shows the feature's shape most clearly
- [ ] Always the top view
- [ ] Any view
- [ ] All views, repeated
Why: Clarity, and no repetition.
