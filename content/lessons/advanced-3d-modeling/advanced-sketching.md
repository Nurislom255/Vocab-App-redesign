---
title: Advanced sketching and equations
word: global variable
week: 2
topic: Advanced sketching and equations
tier: full
minutes: 7
---
## Core idea

Real products have smooth curves and dimensions that depend on each other. **Splines** model freeform shapes; **sketch blocks** reuse and animate sketch geometry; **equations** and **global variables** link dimensions so one change drives many. Together they turn a static model into a parametric one.

## Splines

A spline is a smooth curve through (or controlled by) points:
- **Through-point** splines pass through each point; **control-polygon** (style) splines are pulled towards control points, giving smoother results.
- Control the shape with **tangency handles** and **curvature**: use the fewest points you can.
- Check smoothness with **curvature combs**: a smooth comb with no sudden jumps means a good curve.
- **Continuity** between curves: G0 (touching), G1 (tangent), G2 (curvature continuous, smooth reflections, needed for visible consumer surfaces).

## Sketch blocks

Group sketch entities into a reusable **block**: insert it many times, edit once to update all. Blocks can be linked with relations to build **2D layouts** of mechanisms (linkages) and test their motion before any 3D modelling.

## Global variables and equations

- **Global variables**: named values, e.g. `"Wall" = 2.5`, `"Length" = 120`.
- **Equations** link dimensions: `"D2@Sketch1" = "Length" / 2`, `"Hole_count" = int("Length" / 25)`.
- Functions: sin, cos, int, sqrt, **IIF** (if-then-else), e.g. `IIF("Length" > 100, 4, 2)`.
- Equations can **suppress** features (e.g. hide stiffening ribs when length is short).
- Units: write them explicitly (mm, deg) to avoid surprises.

Keep a "driving" set of a few variables at the top; everything else follows. Equation errors (circular references) show as warnings in the equation manager.

## Example

A shelf bracket: global variables Width = 200, Load_class = 2. Equations: Thickness = IIF(Load_class > 1, 4, 3); Rib_count = int(Width/60) = 3; Hole_spacing = (Width − 40)/(Rib_count − 1) = 80. Changing Width to 260 gives 4 ribs and 73.3 mm spacing automatically.

## Recap

- Splines: few points, tangency handles, curvature combs; G0/G1/G2.
- Sketch blocks: reuse and 2D mechanism layouts.
- Global variables and equations drive dimensions; IIF, int; suppress features.
- A few driving variables; watch circular references and units.

## Check yourself

### What does G2 continuity mean?
- [ ] Curves only touch
- [ ] Curves share a tangent only
- [x] Curves share tangent and curvature
Why: Smooth reflections on visible surfaces.

### What do curvature combs show?
- [x] How curvature varies along a curve, revealing bumps and flat spots
- [ ] The curve's length
- [ ] The material
Why: Smooth comb = smooth curve.

## Final test

### Length = [[L]] mm. The equation is Hole_count = int(Length / [[s]]). How many holes?
Given: L = 60..400 step 10; s = one of 20, 25, 30, 40, 50
- [x] [[floor(L/s)]]
- [ ] [[floor(L/s) - 1]]
- [ ] [[floor(L/s) + 1]]
- [ ] [[floor(L/s) + 2]]
Why: $\lfloor [[L]]/[[s]] \rfloor$.

### Thickness = IIF(Load > [[t]], [[a]], [[b]]). Load = [[x]]. What is Thickness?
Given: t = one of 50, 100, 150; a = one of 4, 5, 6; b = one of 2, 3; x = 20..200 step 10
Require: x != t
- [x] [[if(x > t, a, b)]] mm
- [ ] [[if(x > t, b, a)]] mm
- [ ] [[a + b]] mm
Why: [[x]] [[if(x > t, ">", "≤")]] [[t]], so the [[if(x > t, "first", "second")]] value applies.

### Width = [[W]] mm, edge margin [[m]] mm each side, [[n]] holes equally spaced. What is the hole spacing?
Given: W = 100..400 step 20; m = one of 10, 15, 20, 25; n = 3..8
- [x] [[round((W - 2*m)/(n - 1), 2)]] mm
- [ ] [[round((W - 2*m)/n, 2)]] mm
- [ ] [[round(W/(n - 1), 2)]] mm
- [ ] [[round((W - m)/(n - 1), 2)]] mm
Why: $([[W]] - 2 \times [[m]])/([[n]] - 1)$.

### A bolt circle of diameter [[D]] mm has [[n]] holes. The equation for hole x-position is (D/2)·cos(360°·k/n). What is the x-position of hole k = [[k]]?
Given: D = 40..200 step 20; n = one of 4, 6, 8, 12; k = 1..3
- [x] [[round(D/2*cos(2*pi*k/n), 2)]] mm
- [ ] [[round(D*cos(2*pi*k/n), 2)]] mm
- [ ] [[round(D/2*cos(360*k/n), 2)]] mm (angle taken as radians)
- [ ] [[round(D/2*cos(k/n), 2)]] mm
Why: Angle = 360° × [[k]]/[[n]] = [[round(360*k/n, 1)]]°.

### What is a spline?
- [x] A smooth freeform curve defined by points or a control polygon
- [ ] A straight line
- [ ] A circle
- [ ] A dimension
Why: Used for ergonomic and styled shapes.

### What is a sketch block?
- [x] A group of sketch entities that can be reused and edited once to update all instances
- [ ] A solid feature
- [ ] A type of mate
- [ ] A file format
Why: Also used for 2D mechanism layouts.

### What is a global variable?
- [x] A named value that can drive dimensions through equations
- [ ] A system setting
- [ ] A material property only
- [ ] A drawing note
Why: e.g. "Wall" = 2.5.

### What does an IIF function do in equations?
- [x] Chooses one value or another depending on a condition
- [ ] Integrates a function
- [ ] Rounds a number
- [ ] Suppresses the whole part
Why: If-then-else.

### What does G1 continuity mean?
- [x] Curves meet with a shared tangent direction
- [ ] They only touch
- [ ] They share curvature
- [ ] They don't meet
Why: Smooth to the touch, but reflections kink.

### What is a circular reference in equations?
- [x] Two or more equations that depend on each other in a loop
- [ ] A circle dimension
- [ ] A spline loop
- [ ] A bolt circle
Why: It can't be solved.

### Why use as few spline points as possible?
- [x] Fewer points give smoother, more controllable curves
- [ ] More points are slower to draw only
- [ ] Splines need exactly two points
- [ ] It doesn't matter
Why: Many points cause wiggles.

### What can equations do besides set dimensions?
- [x] Suppress or unsuppress features
- [ ] Change file names
- [ ] Print drawings
- [ ] Render the model
Why: e.g. hide ribs for short versions.

### Why specify units in equations?
- [x] To avoid wrong values when units differ from the document default
- [ ] Units are ignored
- [ ] To make them slower
- [ ] Only for angles
Why: e.g. 25mm vs 25in.

### What is a control-polygon spline?
- [x] A spline whose shape is pulled towards control points rather than passing through them
- [ ] A polygon
- [ ] A spline with no points
- [ ] A 3D curve only
Why: Usually smoother.

### Why build a 2D layout with sketch blocks before modelling a mechanism?
- [x] To check motion and geometry quickly before investing in 3D parts
- [ ] Because 3D can't show motion
- [ ] To make drawings
- [ ] It is required by law
Why: Cheap to change.

### Where should the few "driving" variables of a parametric model live?
- [x] At the top, as global variables everyone can find
- [ ] Hidden inside individual sketches
- [ ] In the drawing title block only
- [ ] In a separate text file nobody reads
Why: Everything else follows from them.
