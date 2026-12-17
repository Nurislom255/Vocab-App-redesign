---
title: Freeform surfaces
word: NURBS
week: 11
topic: Freeform surfaces
tier: full
minutes: 9
---
## Core idea

Turbine blades, car body panels, ergonomic handles and human anatomy can't be built from planes and cylinders. They're described by **freeform surfaces**, almost always **NURBS** (non-uniform rational B-splines): smooth mathematical patches shaped by a grid of control points. Reverse engineering fits NURBS to scanned meshes while balancing accuracy against smoothness.

## Curves first: splines

A **B-spline** curve of degree p is shaped by control points; it follows them but doesn't usually pass through them. Key properties:
- **Degree** p (order p + 1): cubic (p = 3) is most common.
- Number of **knots** = control points + degree + 1.
- **Local control**: moving a control point only changes a nearby span.
- **NURBS** add **weights** to control points (rational), so they can represent circles and conics exactly.

## Surfaces

A NURBS **surface** has a grid of control points in two directions, u and v (m × n points) and a degree in each. A surface patch is four-sided; complex shapes use many patches.

## Surface continuity

Where patches meet:
- **G0 (position)**: surfaces touch; a crease may show.
- **G1 (tangent)**: same tangent plane; smooth to touch but reflections kink.
- **G2 (curvature)**: same curvature; reflections flow smoothly. Required for Class-A car surfaces.
Check with **zebra stripes** (reflection lines) and **curvature combs** or maps.

## Fitting NURBS to scans

- **Auto-surfacing** lays a patch network over the mesh automatically (week 10).
- **Manual/guided**: draw a **patch layout** following the natural feature lines; set the number of control points per patch; fit with smoothing.
- Trade-off: more control points → lower deviation but wavy, noisy surfaces; fewer → smoother but larger deviation. Fit with the **fewest control points** that meet the tolerance.
- **Fairing** improves smoothness (minimises curvature variation).
- **Lofts** through section curves and **sweeps** along paths are alternative ways to build freeform shapes from scan sections.

## Patch layout tips

Patches roughly rectangular, following flow lines; avoid very narrow or triangular patches; place boundaries along feature lines and where curvature changes; fewer, larger patches are smoother.

## Example

A 120 mm ergonomic handle: patch layout of 12 patches, 8 × 8 control points each, deviation ±0.08 mm, G2 between patches. Increasing to 16 × 16 reduced deviation to ±0.03 mm but introduced ripples visible in zebra stripes; 10 × 10 was chosen.

## Recap

- NURBS: control points, degree, knots, weights; local control.
- Knots = control points + degree + 1.
- Surface: m × n control grid; four-sided patches.
- Continuity G0, G1, G2; zebra stripes and curvature combs.
- Fit with fewest control points meeting tolerance; fair; good patch layouts.

## Check yourself

### Why do NURBS have weights?
- [x] To represent conics such as circles exactly
- [ ] To make files heavier
- [ ] To set surface colour
Why: Rational curves.

### What does G2 continuity give that G1 doesn't?
- [x] Matching curvature, so reflections flow smoothly
- [ ] Touching surfaces
- [ ] Matching colour
Why: Class-A surfaces need it.

## Final test

### A B-spline curve has [[n]] control points and degree [[p]]. How many knots does it have?
Given: n = one of 4, 6, 8, 10, 16; p = one of 2, 3, 5
Require: n > p
- [x] [[n + p + 1]]
- [ ] [[n + p]]
- [ ] [[n*p]]
- [ ] [[n - p + 1]]
Why: Knots = n + p + 1.

### A NURBS surface patch has [[u]] × [[v]] control points. How many control points must be stored?
Given: u = one of 4, 6, 8, 10, 12; v = one of 4, 5, 8, 10
- [x] [[u*v]]
- [ ] [[u + v]]
- [ ] [[2*(u + v)]]
- [ ] [[u*v*3]]
Why: A grid of [[u]] × [[v]].

### A model uses [[p]] patches of [[c]] × [[c]] control points; each point stores x, y, z and a weight as 8-byte numbers. About how much data is that?
Given: p = one of 6, 12, 24, 50; c = one of 6, 8, 10, 16
- [x] [[round(p*c*c*32/1000, 2)]] kB
- [ ] [[round(p*c*32/1000, 3)]] kB
- [ ] [[round(p*c*c*8/1000, 3)]] kB
- [ ] [[round(p*c*c*24/1000, 3)]] kB
Why: 4 × 8 = 32 bytes per point.

### A fit with [[a]] × [[a]] control points gives ±[[d1]] mm; [[b]] × [[b]] gives ±[[d2]] mm. The tolerance is ±[[t]] mm. Which should you choose?
Given: a = one of 6, 8; b = one of 12, 16; d1 = one of 0.06, 0.09, 0.15; d2 = one of 0.02, 0.03, 0.04; t = one of 0.05, 0.1, 0.2
- [x] [[if(d1 <= t, a + " × " + a + ": fewest points that meet tolerance", if(d2 <= t, b + " × " + b + ": the coarser fit fails", "Neither; refine the patch layout"))]]
- [ ] [[if(d1 <= t, b + " × " + b + ": always use the most points", a + " × " + a + ": smoothest is best")]]
- [ ] Always the one with the smallest deviation
Why: Choose the fewest control points that meet ±[[t]] mm.

### A cubic B-spline curve has [[n]] control points. How many curve spans (segments) does it have?
Given: n = one of 4, 5, 7, 10, 20
- [x] [[n - 3]]
- [ ] [[n]]
- [ ] [[n + 3]]
- [ ] [[n - 1]]
Why: Spans = control points − degree.

### What does NURBS stand for?
- [x] Non-uniform rational B-splines
- [ ] New universal rendering basis system
- [ ] Numeric uniform ruled B-surfaces
- [ ] Nothing
Why: Standard freeform representation.

### What is local control in B-splines?
- [x] Moving one control point only changes a nearby part of the curve
- [ ] All control points move together
- [ ] The curve passes through every point
- [ ] Global smoothing
Why: Easier editing.

### What does G0 continuity mean?
- [x] Surfaces meet with no gap, but may have a crease
- [ ] Smooth tangent
- [ ] Matching curvature
- [ ] No contact
Why: Position only.

### What are zebra stripes used for?
- [x] Checking surface smoothness and continuity through reflection lines
- [ ] Marking scan targets
- [ ] Colouring parts
- [ ] Measuring size
Why: Kinks reveal discontinuity.

### Why not use as many control points as possible?
- [x] Too many make the surface wavy, following noise
- [ ] Files become too small
- [ ] It's always better
- [ ] Software can't add points
Why: Balance accuracy and smoothness.

### What is fairing?
- [x] Improving surface smoothness by reducing curvature variation
- [ ] Adding control points
- [ ] Scanning faster
- [ ] Printing
Why: Removes ripples.

### What makes a good patch layout?
- [x] Roughly rectangular patches following feature and flow lines
- [ ] Many tiny triangular patches
- [ ] Random boundaries
- [ ] One patch for everything
Why: Smooth, controllable surfaces.

### What is a loft?
- [x] A surface or solid blended through a series of section curves
- [ ] A sweep along one path only
- [ ] A hole
- [ ] An extrusion
Why: Useful from scan sections.

### What continuity do Class-A car surfaces need?
- [x] G2 (curvature) or higher
- [ ] G0 only
- [ ] None
- [ ] G1 only
Why: Visible reflections.

### What degree is most common for NURBS?
- [x] Cubic (degree 3)
- [ ] Degree 1
- [ ] Degree 10
- [ ] Degree 0
Why: Smooth with few points.
