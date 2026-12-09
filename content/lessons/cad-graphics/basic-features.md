---
title: Basic features
word: extrude
week: 3
topic: Basic features
tier: full
minutes: 6
---
## Core idea

A **feature** turns a sketch into 3D geometry. Three basic ones build most parts: **extrude** (push a profile straight), **cut** (remove material), and **revolve** (spin a profile around an axis). **Reference planes** let you sketch where there is no flat face.

## Extrude

An **extruded boss/base** sweeps a closed profile perpendicular to its plane. End conditions:

- **Blind**: a given depth.
- **Mid-plane**: half the depth each side of the sketch plane (keeps symmetry about it).
- **Up to vertex / surface**: stops at chosen geometry.
- **Through all** (for cuts).

Options: draft angle, thin feature (a wall of set thickness from an open or closed sketch).

Volume of an extrusion = profile area × depth.

## Cut

An **extruded cut** removes material with the same end conditions. Cuts are how you make pockets, slots and holes (although the Hole Wizard is better for standard holes).

## Revolve

A **revolved boss** spins a profile around a centre line (360° or a set angle). The profile must lie entirely on one side of the axis. Ideal for shafts, pulleys, bottles and anything axisymmetric. A **revolved cut** makes grooves.

Volume of a revolved region (Pappus): **V = 2π × r̄ × A**, where A is the profile area and r̄ the distance from the axis to its centroid.

## Reference geometry

Three default planes (front, top, right) meet at the origin. Add **reference planes** offset from a face, at an angle, through points, or tangent to a cylinder; plus reference axes and points. They give sketches a home on curved or angled parts.

## Building order

Start with the biggest, simplest base feature; add bosses, then cuts, then fillets and chamfers last. Choose the sketch plane so the part sits naturally in front/top views; this saves work in drawings.

## Example

A flanged bushing: revolve a stepped L-shaped profile around a vertical centre line to get the body; extruded cut through all for four bolt holes in the flange. Two features plus a pattern.

## Recap

- Extrude: blind, mid-plane, up to, through all; V = A × d.
- Cut removes material; revolve spins about an axis.
- Pappus: V = 2π r̄ A.
- Reference planes for sketching anywhere; base first, details last.

## Check yourself

### Which feature makes a shaft most simply?
- [ ] Extrude
- [x] Revolve
- [ ] Shell
Why: Shafts are axisymmetric.

### What does the mid-plane end condition do?
- [x] Extrudes half the depth each side of the sketch plane
- [ ] Extrudes to the middle of the part
- [ ] Cuts through all
Why: It keeps the part symmetric about the plane.

## Final test

### A [[w]] × [[h]] mm rectangle is extruded [[d]] mm. What volume is that?
Given: w = 10..100 step 5; h = 10..80 step 5; d = 5..50 step 5
- [x] [[w*h*d]] mm³
- [ ] [[w*h]] mm³
- [ ] [[2*(w*h + w*d + h*d)]] mm³
- [ ] [[w + h + d]] mm³
Why: $[[w]] \times [[h]] \times [[d]] = [[w*h*d]]$ mm³.

### A ⌀[[D]] mm circle is extruded [[L]] mm. What is the volume?
Given: D = 10..60 step 5; L = 10..100 step 10
- [x] [[round(pi*D^2/4*L, 0)]] mm³
- [ ] [[round(pi*D^2*L, 0)]] mm³
- [ ] [[round(pi*D*L, 0)]] mm³
- [ ] [[D*L]] mm³
Why: $\pi \times [[D]]^2/4 \times [[L]] \approx [[round(pi*D^2/4*L, 0)]]$ mm³.

### A [[a]] × [[b]] mm rectangle whose near edge is [[r0]] mm from the axis is revolved 360°. What volume does it make?
Given: a = 5..20; b = 10..40 step 5; r0 = 0..30 step 5
- [x] [[round(2*pi*(r0 + a/2)*a*b, 0)]] mm³
- [ ] [[round(2*pi*r0*a*b, 0)]] mm³
- [ ] [[round(pi*(r0 + a/2)*a*b, 0)]] mm³
- [ ] [[a*b]] mm³
Why: Pappus: centroid at [[r0 + a/2]] mm; $V = 2\pi \times [[r0 + a/2]] \times [[a*b]] \approx [[round(2*pi*(r0 + a/2)*a*b, 0)]]$ mm³.

### A block [[w]] × [[h]] × [[d]] mm has a [[c]] × [[c]] mm square pocket cut [[p]] mm deep. What volume remains?
Given: w = 40..100 step 10; h = 40..100 step 10; d = 10..30 step 5; c = 10..30 step 5; p = 2..9
- [x] [[w*h*d - c*c*p]] mm³
- [ ] [[w*h*d]] mm³
- [ ] [[w*h*d - c*c*d]] mm³
- [ ] [[c*c*p]] mm³
Why: $[[w*h*d]] - [[c]]^2 \times [[p]] = [[w*h*d - c*c*p]]$ mm³.

### A [[d]] mm mid-plane extrusion is drawn on the front plane. How far does it reach on each side?
Given: d = 10..100 step 4
- [x] [[d/2]] mm each side
- [ ] [[d]] mm each side
- [ ] [[d]] mm on one side only
- [ ] [[d*2]] mm each side
Why: Mid-plane splits the depth: [[d]] / 2 = [[d/2]].

### Which end condition makes a cut pass through the whole part, whatever its size later?
- [ ] Blind
- [x] Through all
- [ ] Mid-plane
- [ ] Up to vertex
Why: It updates if the part grows.

### What must be true of a revolve profile?
- [x] It lies entirely on one side of the axis
- [ ] It crosses the axis
- [ ] It is open
- [ ] It is a circle
Why: Crossing the axis would make self-intersecting geometry.

### What is a reference plane for?
- [x] Giving sketches and features a place where there is no suitable flat face
- [ ] Printing the part
- [ ] Hatching sections
- [ ] Storing materials
Why: Offset, angled or tangent planes.

### What is a thin feature?
- [x] An extrusion of a wall of set thickness from a sketch
- [ ] A very short extrusion
- [ ] A cut
- [ ] A sketch with thin lines
Why: Useful for brackets and shells from open profiles.

### Which features should usually come last in the tree?
- [ ] The base extrusion
- [x] Fillets and chamfers
- [ ] Reference planes
- [ ] Sketches
Why: Cosmetic details depend on finished edges.

### What is the best first feature?
- [x] The largest, simplest base shape
- [ ] The smallest fillet
- [ ] A hole
- [ ] A pattern
Why: Everything else builds on it.

### Why choose the sketch plane carefully for the base feature?
- [x] It sets the part's orientation in standard views and drawings
- [ ] It changes the material
- [ ] It sets the units
- [ ] It doesn't matter
Why: The front view should be the most descriptive.

### What does Pappus' theorem give?
- [x] The volume of a revolved shape from profile area and centroid distance
- [ ] The area of a sketch
- [ ] The mass of a part
- [ ] The number of features
Why: V = 2π r̄ A.

### What tool is better than a plain cut for standard holes?
- [x] The Hole Wizard (hole feature)
- [ ] Revolve
- [ ] Fillet
- [ ] Loft
Why: It knows standard sizes, counterbores and threads.

### What are the three default planes?
- [x] Front, top and right
- [ ] Left, back and bottom
- [ ] X, Y and W
- [ ] Sketch, part and assembly
Why: They meet at the origin.
