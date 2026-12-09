---
title: Sheet metal and surfaces
word: flat pattern
week: 12
topic: Sheet metal and surfaces
tier: full
minutes: 7
---
## Core idea

Brackets, enclosures and medical carts are often bent from flat sheet. **Sheet-metal** tools model the part as constant-thickness metal with real bends, and can **unfold** it into the **flat pattern** that is laser-cut before bending. **Surfacing** tools handle freeform shapes, like handles and ergonomic housings, that solid features can't make easily.

## Sheet-metal features

- **Base flange**: the first sheet from a sketch, with thickness, bend radius and **K-factor**.
- **Edge flange**: bends a new wall up from an edge.
- **Miter flange**, **hem** (folded-back edge for safety and stiffness), **jog**, **sketched bend**.
- **Bend relief**: small cut-outs where a bend meets an edge, so metal doesn't tear.
- **Forming tools**: louvres, dimples, ribs pressed into the sheet.

Rule of thumb: inside bend radius ≥ thickness; holes at least 2–3 × thickness from a bend.

## The flat pattern

Bent metal stretches on the outside and compresses on the inside. The **neutral axis** keeps its length; it sits at a fraction K (the **K-factor**, usually 0.3–0.5) of the thickness from the inside.

**Bend allowance**, the length of the neutral axis through a bend of angle θ (radians):
$$BA = \theta\,(R + K\,t)$$

Flat length = sum of the straight flange lengths (measured to the start of each bend) + all bend allowances. CAD does this automatically and exports a DXF for the laser.

## Surfaces

**Surfaces** are zero-thickness skins. Tools: extruded/revolved/swept/lofted surfaces, **boundary surface** (from curves on all sides, smoother control), **fill** (patch a hole), **trim**, **extend** and **knit** (stitch surfaces together). A closed, knitted set of surfaces can be turned into a solid; an open one can be **thickened**.

Surface quality: **G0** (edges touch), **G1** (tangent), **G2** (curvature-continuous, no visible highlight break: what designers want on visible consumer surfaces). Use **zebra stripes** to inspect.

## Example

A 1.5 mm aluminium bracket with two 90° bends, R = 1.5, K = 0.4, flanges 40, 60 and 40 mm (straight lengths): BA per bend = (π/2)(1.5 + 0.4 × 1.5) ≈ 3.30 mm. Flat length = 140 + 2 × 3.30 = 146.6 mm.

## Recap

- Sheet metal: base flange, edge flange, hem, reliefs, forming tools.
- Flat pattern from bend allowance BA = θ(R + Kt).
- Surfaces: boundary, fill, trim, knit; thicken or close into solids.
- G0/G1/G2 continuity, checked with zebra stripes.

## Check yourself

### What does the flat pattern show?
- [x] The sheet-metal part unfolded, ready for cutting
- [ ] A section view
- [ ] A render
Why: Bends are unrolled using the bend allowance.

### What does G2 continuity mean?
- [ ] Surfaces just touch
- [ ] Surfaces are tangent
- [x] Curvature is continuous across the join
Why: No visible break in reflections.

## Final test

### A [[a]]° bend has inside radius [[R]] mm, thickness [[t]] mm and K = [[K]]. What is the bend allowance?
Given: a = one of 30, 45, 60, 90, 120; R = one of 1, 1.5, 2, 3; t = one of 1, 1.5, 2, 3; K = one of 0.33, 0.4, 0.44, 0.5
- [x] [[round(a*pi/180*(R + K*t), 2)]] mm
- [ ] [[round(a*pi/180*(R + t), 2)]] mm
- [ ] [[round(a*pi/180*R, 2)]] mm
- [ ] [[round(a*(R + K*t), 2)]] mm
Why: $BA = [[round(a*pi/180, 4)]] \times ([[R]] + [[K]] \times [[t]]) \approx [[round(a*pi/180*(R + K*t), 2)]]$ mm.

### Straight flange lengths total [[s]] mm and the part has [[n]] bends, each with BA = [[b]] mm. What is the flat length?
Given: s = 80..300 step 10; n = 1..4; b = one of 2.2, 2.75, 3.3, 4.1
- [x] [[round(s + n*b, 2)]] mm
- [ ] [[s]] mm
- [ ] [[round(s - n*b, 2)]] mm
- [ ] [[round(s + b, 2)]] mm
Why: $[[s]] + [[n]] \times [[b]] = [[round(s + n*b, 2)]]$ mm.

### A [[t]] mm sheet. What is the smallest recommended inside bend radius, and the minimum hole distance from a bend (2.5 × t)?
Given: t = one of 0.8, 1, 1.2, 1.5, 2, 2.5, 3
- [x] [[t]] mm and [[2.5*t]] mm
- [ ] [[t/2]] mm and [[t]] mm
- [ ] [[2*t]] mm and [[10*t]] mm
- [ ] 0 mm and [[2.5*t]] mm
Why: Radius ≥ t; holes ≥ 2–3 t from bends to avoid distortion.

### Where is the neutral axis in a [[t]] mm sheet with K = [[K]]?
Given: t = one of 1, 1.5, 2, 3; K = one of 0.3, 0.33, 0.4, 0.44
- [x] [[round(K*t, 3)]] mm from the inside surface
- [ ] [[round((1 - K)*t, 3)]] mm from the inside surface
- [ ] [[t]] mm from the inside surface
- [ ] [[round(t/2, 3)]] mm from the inside surface
Why: $K \times t = [[K]] \times [[t]] = [[round(K*t, 3)]]$ mm.

### Which tool fits: [[pick(j, "patching a hole in a surface model", "stitching several surfaces into one", "a folded-back safe edge on a sheet", "small cut-outs so a bend doesn't tear", "making a solid from an open surface", "a smooth surface bounded by four curves")]]?
Given: j = 0..5
- [x] [[pick(j, "Fill surface", "Knit", "Hem", "Bend relief", "Thicken", "Boundary surface")]]
- [ ] [[pick(j, "Knit", "Fill surface", "Edge flange", "Hem", "Knit", "Fill surface")]]
- [ ] [[pick(j, "Thicken", "Trim", "Bend relief", "Jog", "Trim", "Extruded surface")]]
Why: [[pick(j, "Fill patches holes", "Knit joins surfaces", "A hem folds the edge back", "Reliefs prevent tearing", "Thicken gives a surface a wall", "Boundary uses curves on all sides")]].

### What is the K-factor?
- [x] The neutral axis position as a fraction of thickness from the inside
- [ ] The bend angle
- [ ] The sheet's strength
- [ ] The number of bends
Why: Usually 0.3–0.5.

### Why does a flat pattern need the bend allowance?
- [x] Metal stretches and compresses in a bend; only the neutral axis keeps its length
- [ ] To add draft
- [ ] To change the material
- [ ] It doesn't
Why: Otherwise the bent part is the wrong size.

### What is an edge flange?
- [x] A wall bent up from an existing edge
- [ ] A flat plate
- [ ] A hole
- [ ] A surface patch
Why: Builds enclosures quickly.

### What file goes to the laser cutter for a sheet-metal part?
- [x] A DXF of the flat pattern
- [ ] An STL
- [ ] A rendering
- [ ] The assembly
Why: 2D profile of the unfolded part.

### What is a surface in CAD?
- [x] A zero-thickness skin
- [ ] A thin solid
- [ ] A sketch
- [ ] A drawing view
Why: It must be thickened or closed to become solid.

### What does trim do to surfaces?
- [x] Cuts a surface back using another surface or curve
- [ ] Joins surfaces
- [ ] Adds thickness
- [ ] Unfolds them
Why: Like trimming in a sketch.

### What do zebra stripes show?
- [x] Surface continuity: breaks in the stripes reveal G0/G1 joins
- [ ] Hatching
- [ ] Mass
- [ ] Interference
Why: Smooth stripes mean G2.

### Why add forming tools like louvres?
- [x] For vents or stiffening pressed into the sheet
- [ ] To make the sheet thicker
- [ ] To add bends
- [ ] To unfold the part
Why: Standard press shapes.

### When do you need surfacing rather than solid features?
- [x] For freeform, ergonomic shapes like handles and consumer housings
- [ ] For simple blocks
- [ ] For holes
- [ ] For drawings
Why: Surfaces give finer control of shape.

### What does G1 continuity mean?
- [x] The surfaces are tangent where they meet
- [ ] They just touch
- [ ] Their curvature matches
- [ ] They overlap
Why: A visible highlight break remains.
