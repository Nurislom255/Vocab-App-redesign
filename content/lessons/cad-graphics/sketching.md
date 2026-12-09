---
title: Sketching
word: fully defined sketch
week: 2
topic: Sketching
tier: full
minutes: 6
---
## Core idea

Almost every feature starts from a 2D **sketch** on a plane or face. A good sketch is **fully defined**: every entity's size and position is fixed by **relations** (constraints) and **dimensions**, so it cannot change by accident and it updates predictably.

## Sketch entities

Lines, rectangles, circles, arcs, slots, polygons, splines, points and **construction geometry** (dashed reference lines that are not part of the profile, such as centre lines).

## Geometric relations

| Relation | Effect |
|---|---|
| Horizontal / Vertical | line aligned to an axis |
| Coincident | point lies on another entity |
| Parallel / Perpendicular | between two lines |
| Tangent | line or arc meets an arc smoothly |
| Concentric | circles share a centre |
| Equal | same length or radius |
| Symmetric | two entities mirror about a centre line |
| Fix | locks an entity in place |

Many relations are added automatically as you draw (watch the cursor icons).

## Dimensions

**Smart dimension** adds a driving dimension: length, distance, diameter, radius or angle. Dimension what matters to the design intent: hole spacing from a datum edge, not from another arbitrary point.

## Degrees of freedom

In 2D, a point has 2 degrees of freedom (x, y); a line 4; a circle 3 (centre x, y and radius). Each relation or dimension removes some. When none remain, the sketch is **fully defined**.

Status colours (SolidWorks): **blue** under-defined, **black** fully defined, **red/yellow** over-defined (conflicting constraints, which must be fixed by deleting one).

## Good sketching habits

- Anchor the sketch to the **origin**.
- Keep sketches simple: one closed profile per feature; put fillets and chamfers in features, not sketches.
- Use symmetry and equal relations instead of extra dimensions.
- No overlapping or open contours for a solid feature.

## Example

A rectangle with a centred hole: draw a centre rectangle on the origin (symmetry built in), dimension 80 × 50; draw a circle with its centre on the origin, dimension ⌀20. All black: fully defined with just three dimensions.

## Recap

- Sketch entities on a plane; construction lines for reference.
- Relations fix geometry; dimensions fix sizes.
- Fully defined = no degrees of freedom left (black).
- Anchor to the origin; keep sketches simple and closed.

## Check yourself

### What colour shows an under-defined sketch in SolidWorks?
- [x] Blue
- [ ] Black
- [ ] Red
Why: Black is fully defined, red over-defined.

### Which relation makes two circles share a centre?
- [ ] Tangent
- [x] Concentric
- [ ] Equal
Why: Equal would match their radii.

## Final test

### A sketch has [[p]] free points (2 DOF each) and [[c]] free circles (3 DOF each). How many degrees of freedom does it have in total?
Given: p = 0..6; c = 0..5
Require: p + c > 0
- [x] [[2*p + 3*c]]
- [ ] [[p + c]]
- [ ] [[3*p + 2*c]]
- [ ] [[2*p + 2*c]]
Why: $2 \times [[p]] + 3 \times [[c]] = [[2*p + 3*c]]$.

### A sketch has [[d]] degrees of freedom. You add [[r]] constraints that each remove one. How many remain, and what is its state?
Given: d = 3..12; r = 0..14
- [x] [[max(d - r, 0)]], [[if(r < d, "under-defined", if(r == d, "fully defined", "over-defined"))]]
- [ ] [[d + r]], [[if(r < d, "fully defined", "under-defined")]]
- [ ] [[max(d - r, 0)]], [[if(r < d, "fully defined", if(r == d, "over-defined", "under-defined"))]]
Why: [[d]] − [[r]] [[if(r < d, "> 0: still free", if(r == d, "= 0: fully defined", "< 0: too many constraints"))]].

### Which relation should you use: [[pick(t, "a line must be level", "a line must touch an arc smoothly", "two slots must be the same size", "two holes must mirror about a centre line", "a point must lie on a line", "two lines must meet at 90°")]]?
Given: t = 0..5
- [x] [[pick(t, "Horizontal", "Tangent", "Equal", "Symmetric", "Coincident", "Perpendicular")]]
- [ ] [[pick(t, "Parallel", "Coincident", "Concentric", "Equal", "Tangent", "Parallel")]]
- [ ] [[pick(t, "Fix", "Perpendicular", "Symmetric", "Concentric", "Symmetric", "Tangent")]]
Why: Choose the relation that states the intent.

### A centre rectangle on the origin is [[w]] × [[h]] mm with a centred ⌀[[d]] hole. What area is left in the profile?
Given: w = 40..120 step 10; h = 30..80 step 10; d = 10..20 step 2
- [x] [[round(w*h - pi*d^2/4, 1)]] mm²
- [ ] [[w*h]] mm²
- [ ] [[round(w*h - pi*d^2, 1)]] mm²
- [ ] [[round(w*h - d^2, 1)]] mm²
Why: $[[w]] \times [[h]] - \pi \times [[d]]^2 / 4 \approx [[round(w*h - pi*d^2/4, 1)]]$ mm².

### A straight slot is [[L]] mm between arc centres and [[w]] mm wide. What is its area?
Given: L = 10..60 step 5; w = 4..20 step 2
- [x] [[round(L*w + pi*w^2/4, 1)]] mm²
- [ ] [[L*w]] mm²
- [ ] [[round((L + w)*w, 1)]] mm²
- [ ] [[round(L*w + pi*w^2, 1)]] mm²
Why: Rectangle $[[L]] \times [[w]]$ plus two half-circles of ⌀[[w]]: $[[L*w]] + \pi \times [[w]]^2/4 \approx [[round(L*w + pi*w^2/4, 1)]]$ mm².

### What is a fully defined sketch?
- [x] One where every entity's size and position is fixed
- [ ] One with many dimensions
- [ ] One with no relations
- [ ] One drawn in black ink
Why: No degrees of freedom remain.

### What is construction geometry?
- [ ] The final profile
- [x] Reference entities that guide the sketch but aren't part of the feature
- [ ] A type of extrude
- [ ] The origin
Why: Centre lines are common examples.

### What does an over-defined sketch mean?
- [x] Conflicting or redundant constraints
- [ ] Too few dimensions
- [ ] The sketch is closed
- [ ] It is perfect
Why: Delete a constraint to fix it.

### Why anchor a sketch to the origin?
- [x] So it has a fixed location and mirrors/patterns work cleanly
- [ ] It looks nicer
- [ ] CAD refuses otherwise
- [ ] To make it blue
Why: Floating sketches stay under-defined.

### Where should fillets usually go?
- [ ] In the sketch
- [x] As features after the solid is made
- [ ] Nowhere
- [ ] In the drawing only
Why: Simpler sketches, easier edits.

### What does the Equal relation do?
- [x] Makes lines the same length or arcs the same radius
- [ ] Makes lines parallel
- [ ] Locks a point
- [ ] Mirrors entities
Why: One dimension then drives both.

### Why must a profile for an extrusion be closed?
- [x] An open contour can't bound a solid region
- [ ] Open contours are faster
- [ ] It is only a convention
- [ ] It changes the colour
Why: Thin features are the exception.

### How many degrees of freedom does a free line have in 2D?
- [ ] 2
- [ ] 3
- [x] 4
- [ ] 6
Why: Two endpoints, each with x and y.

### What should a dimension reflect?
- [x] The design intent, e.g. hole position from a functional datum edge
- [ ] Whatever point is nearest
- [ ] As many values as possible
- [ ] Only angles
Why: Intent makes edits behave.

### What does the Fix relation do?
- [x] Locks an entity where it is
- [ ] Repairs errors
- [ ] Makes it horizontal
- [ ] Deletes it
Why: Use sparingly; dimensions are better.

### How many dimensions fully define a centre rectangle on the origin with a concentric hole?
- [x] 3: width, height and diameter
- [ ] 6
- [ ] 2
- [ ] 8
Why: Symmetry and the origin fix the positions.
