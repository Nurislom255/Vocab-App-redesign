---
title: Patterns and modifications
word: circular pattern
week: 5
topic: Patterns and modifications
tier: full
minutes: 6
---
## Core idea

Many features repeat: bolt holes round a flange, vents in a grid, teeth on a gear. Modelling each one is slow and hard to change. **Patterns** and **mirror** copy features with rules, so changing the original or the count updates every copy. Fillets, chamfers and the **hole** feature finish the part.

## Linear pattern

Copies along one or two directions with a **spacing** and a **number of instances** (including the original). Total length covered = (n − 1) × spacing. Instances can be skipped.

## Circular pattern

Copies around an **axis** (a cylindrical face, edge or reference axis). Options: total angle with equal spacing, or a set angle between instances. For n equal instances round a full circle, the angle between them is 360° / n.

Holes on a **pitch circle diameter** (PCD) D: neighbouring centres are D·sin(180°/n) apart.

## Mirror

Copies features or bodies across a plane or planar face. Model half (or a quarter) of a symmetric part, then mirror: less work and guaranteed symmetry.

## Fillets and chamfers

- **Fillet**: rounds an edge with a radius; removes sharp corners (safer, lower stress concentration, better for moulding). Constant or variable radius; select edges, faces or whole features.
- **Chamfer**: a bevel, given as distance × distance or distance × angle (e.g. 1 × 45°). Eases assembly of pins and shafts into holes.

Add them late in the tree.

## Hole feature

The **Hole Wizard** creates standard holes from a table: simple, counterbore (for socket heads), countersink (for flat heads), tapped (with the right tap drill and thread data), and clearance holes for a given bolt and fit. The data carries into the drawing as a callout.

## Example

A flange with 8 M8 holes on a 100 mm PCD: one tapped hole with the Hole Wizard, then a circular pattern of 8 at 45° about the central axis. Change to 6 holes and they respace to 60°. Neighbouring holes are 100 × sin 22.5° ≈ 38.3 mm apart.

## Recap

- Linear pattern: spacing × (n − 1) covers the length.
- Circular pattern: 360° / n; PCD chord = D sin(180°/n).
- Mirror symmetric parts; fillets round, chamfers bevel.
- Hole Wizard: standard counterbores, countersinks, tapped holes.

## Check yourself

### A full circular pattern has 6 equal instances. What is the angle between them?
- [ ] 30°
- [x] 60°
- [ ] 72°
Why: 360° / 6.

### Which hole type suits a flat-head screw sitting flush?
- [ ] Counterbore
- [x] Countersink
- [ ] Tapped hole
Why: The conical seat matches the head.

## Final test

### A linear pattern has [[n]] instances spaced [[s]] mm. What distance separates the first and last?
Given: n = 2..12; s = 5..40 step 5
- [x] [[(n - 1)*s]] mm
- [ ] [[n*s]] mm
- [ ] [[(n + 1)*s]] mm
- [ ] [[s]] mm
Why: $([[n]] - 1) \times [[s]] = [[(n - 1)*s]]$ mm.

### A circular pattern has [[n]] equal instances round 360°. What is the angle between neighbours?
Given: n = 3..12
- [x] [[round(360/n, 2)]]°
- [ ] [[round(360/(n - 1), 2)]]°
- [ ] [[round(180/n, 2)]]°
- [ ] [[n*10]]°
Why: $360 / [[n]] \approx [[round(360/n, 2)]]°$.

### [[n]] holes on a [[D]] mm PCD. How far apart are neighbouring centres?
Given: n = 3..12; D = 40..200 step 10
- [x] [[round(D*sin(pi/n), 2)]] mm
- [ ] [[round(pi*D/n, 2)]] mm
- [ ] [[round(D/n, 2)]] mm
- [ ] [[round(D*sin(2*pi/n), 2)]] mm
Why: Chord: $[[D]] \sin(180°/[[n]]) \approx [[round(D*sin(pi/n), 2)]]$ mm (the arc length π D / n is a bit longer).

### A [[a]] × [[b]] grid pattern copies one vent. How many vents are there, and how many would you have to model by hand?
Given: a = 2..8; b = 2..8
- [x] [[a*b]] vents, 1 modelled
- [ ] [[a + b]] vents, 1 modelled
- [ ] [[a*b]] vents, [[a*b]] modelled
- [ ] [[a*b - 1]] vents, 2 modelled
Why: $[[a]] \times [[b]] = [[a*b]]$; the pattern copies the one original.

### A [[c]] × 45° chamfer is cut on the end of a ⌀[[d]] shaft. What is the diameter of the flat end face?
Given: c = one of 0.5, 1, 1.5, 2; d = 10..40 step 2
- [x] [[d - 2*c]] mm
- [ ] [[d - c]] mm
- [ ] [[d]] mm
- [ ] [[round(d - c*1.414, 2)]] mm
Why: The chamfer takes [[c]] mm off each side: $[[d]] - 2 \times [[c]] = [[d - 2*c]]$ mm.

### What does "number of instances" include in a pattern?
- [x] The original feature
- [ ] Only the copies
- [ ] The skipped instances only
- [ ] The mirror plane
Why: 5 instances = original + 4 copies.

### Why model half a symmetric part and mirror it?
- [x] Less work and guaranteed symmetry
- [ ] Mirrors make parts lighter
- [ ] It is required for drawings
- [ ] It adds draft
Why: Edit one half; the other follows.

### What does a fillet do?
- [x] Rounds an edge with a radius
- [ ] Makes a straight bevel
- [ ] Adds a hole
- [ ] Copies a feature
Why: Chamfers make bevels.

### Why fillet internal corners on a loaded part?
- [ ] It looks better only
- [x] Sharp corners concentrate stress
- [ ] It makes the part heavier
- [ ] CAD needs it
Why: A radius spreads the stress.

### What is a counterbore for?
- [x] Sinking a cylindrical screw head (such as a socket head) below the surface
- [ ] Flat-head screws
- [ ] Threads
- [ ] Draining fluid
Why: Countersinks are conical.

### What axis can a circular pattern use?
- [x] A cylindrical face, edge or reference axis
- [ ] Only the x axis
- [ ] Any sketch line, never a face
- [ ] None needed
Why: Copies rotate about it.

### What does the hole feature carry into the drawing?
- [x] A standard hole callout with size, depth and thread
- [ ] Nothing
- [ ] Only the colour
- [ ] The tool path
Why: The data is stored in the feature.

### What is a chamfer often used for?
- [ ] Reducing stiffness
- [x] Easing a pin or shaft into a hole and removing sharp edges
- [ ] Making threads
- [ ] Hollowing parts
Why: A lead-in guides assembly.

### Can a pattern skip some instances?
- [x] Yes
- [ ] No
- [ ] Only linear patterns
- [ ] Only for holes
Why: Useful where something else is in the way.

### Where should fillets and chamfers go in the tree?
- [x] Late, after the main features
- [ ] First
- [ ] In the sketch
- [ ] Before reference planes
Why: They depend on finished edges.
