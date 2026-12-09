---
title: Surface modelling
word: boundary surface
week: 4
topic: Surface modelling
tier: full
minutes: 7
---
## Core idea

Extrudes and revolves make prismatic parts. Consumer products, like mice, handles, bottles and car panels, need flowing, doubly curved shapes. **Surface modelling** builds these from zero-thickness surfaces that you trim, join and finally turn into a solid. It gives full control over the shape and how smoothly faces blend.

## Surfaces vs solids

A solid is a closed, watertight volume. A **surface** is a skin with no thickness. Solids are built from faces, so surface tools let you control each face directly, then make a solid when the skin is closed.

## Creating surfaces

- **Extruded, revolved, swept** surfaces: like their solid versions.
- **Loft**: blends between two or more profiles, optionally along guide curves.
- **Boundary surface**: defined by curves in two directions, with tangency or curvature conditions at each edge. Usually the best quality for complex shapes.
- **Filled surface**: patches a hole bounded by edges, with continuity control.
- **Planar surface**: fills a flat closed boundary.
- **Offset surface**: a parallel copy at a distance.

## Editing and finishing

- **Trim** and **extend** surfaces; **untrim** to recover.
- **Knit** surfaces into one; if the result is closed, it can become a **solid**.
- **Thicken** a surface into a solid wall (one or both sides).
- **Replace face** and **delete face** to repair or modify solids.

## Quality

- Use the curve continuity from week 2 at surface edges: G1 for hidden areas, **G2 (curvature)** for visible, reflective surfaces.
- Check with **zebra stripes** (stripes should flow smoothly across edges) and **curvature** analysis.
- Fewer, simpler boundary curves → cleaner surfaces. Avoid tiny sliver faces.

## Ergonomic shapes

Start from a few key sections taken from hand measurements or a scan, plus a centre line. Build boundary surfaces across them, mirror the half model, and check fit with a printed prototype.

## Example

A computer mouse: a top boundary surface from three cross-sections and two side curves, a planar base, and side surfaces with G2 to the top. After knitting the closed skin into a solid, it is shelled to 1.8 mm and split into shell and base (multibody, week 3).

## Recap

- Surfaces: zero-thickness faces for freeform shapes.
- Loft, boundary (best), filled, offset, planar.
- Trim, extend, knit → solid; thicken; replace/delete face.
- G1/G2 continuity; zebra stripes; simple curves.

## Check yourself

### What does Knit do?
- [x] Joins surfaces into one; a closed set can become a solid
- [ ] Thickens a surface
- [ ] Splits a solid
Why: Edges must meet.

### What do zebra stripes reveal?
- [x] Continuity between surfaces: kinks show as broken or jumping stripes
- [ ] The material
- [ ] The mesh density
Why: Smooth flow = G2.

## Final test

### A surface is thickened by [[t]] mm on [[pick(s, "one side", "both sides")]]. What is the total wall thickness?
Given: t = one of 0.8, 1, 1.5, 2, 2.5, 3; s = 0..1
- [x] [[pick(s, t, 2*t)]] mm
- [ ] [[pick(s, 2*t, t)]] mm
- [ ] [[pick(s, t/2, t/2)]] mm
Why: Thicken adds [[t]] mm to [[pick(s, "one side", "each side")]].

### A handle is lofted between [[n]] sections. How many loft segments (spans) are there?
Given: n = 2..8
- [x] [[n - 1]]
- [ ] [[n]]
- [ ] [[n + 1]]
- [ ] [[2*n]]
Why: Each span joins two neighbouring sections.

### A half model has surface area [[A]] cm². After mirroring and thickening to [[t]] mm, roughly what volume of material?
Given: A = 20..200 step 10; t = one of 1, 1.5, 2, 2.5
- [x] [[round(2*A*t/10, 1)]] cm³
- [ ] [[round(A*t/10, 1)]] cm³
- [ ] [[round(2*A*t, 0)]] cm³
- [ ] [[round(2*A/(t/10), 0)]] cm³
Why: Area × thickness = [[2*A]] cm² × [[t/10]] cm.

### A shell is [[t]] mm thick with an offset surface [[o]] mm inside it. How far is the offset from the outer skin?
Given: t = one of 1.5, 2, 2.5, 3; o = one of 0.5, 1, 1.5
- [x] [[t + o]] mm
- [ ] [[o]] mm
- [ ] [[2*t + o]] mm
- [ ] [[t*o]] mm
Why: [[t]] mm wall + [[o]] mm offset.

### What is a surface in CAD?
- [x] A zero-thickness skin
- [ ] A solid body
- [ ] A sketch
- [ ] A drawing view
Why: Surfaces have area but no volume.

### Which surface type is usually best for complex shapes?
- [x] Boundary surface
- [ ] Planar surface
- [ ] Extruded surface
- [ ] Offset surface
Why: Curves in two directions with edge conditions.

### What does a filled surface do?
- [x] Patches a hole bounded by edges, with continuity control
- [ ] Fills a solid with material
- [ ] Thickens a surface
- [ ] Creates a hole
Why: Useful for repairs and corners.

### What does Thicken do?
- [x] Turns a surface into a solid wall of given thickness
- [ ] Knits surfaces
- [ ] Scales a part
- [ ] Adds fillets
Why: One or both sides.

### When is G2 continuity needed?
- [x] On visible, reflective surfaces where kinks in reflections would show
- [ ] Only on hidden internal faces
- [ ] Never
- [ ] Only on flat faces
Why: Consumer products and car panels.

### What does Trim do?
- [x] Cuts away part of a surface using another surface, plane or curve
- [ ] Joins surfaces
- [ ] Adds thickness
- [ ] Extends surfaces
Why: Shapes the surface boundary.

### Why are surfaces useful for repairing imported models?
- [x] You can delete and replace faulty faces, then knit back into a solid
- [ ] Imports are always perfect
- [ ] Surfaces can't be imported
- [ ] They change the material
Why: Delete face, filled surface, knit.

### What is a loft?
- [x] A shape that blends between two or more profiles
- [ ] A revolve about an axis
- [ ] A hole
- [ ] A mate
Why: Guide curves control it.

### Why avoid tiny sliver faces?
- [x] They cause poor quality, failed fillets and meshing problems
- [ ] They look nice
- [ ] They improve rendering
- [ ] They are needed for G2
Why: Keep surfaces clean.

### How do you start an ergonomic handle shape?
- [x] From a few key sections based on hand measurements, then boundary surfaces
- [ ] From a cube
- [ ] From the drawing
- [ ] From a random spline
Why: Then test with a printed prototype.

### What does curvature analysis show?
- [x] How curvature varies over a surface, as colours
- [ ] Mass
- [ ] Rebuild time
- [ ] Hole sizes
Why: Reveals flat spots and bumps.

### What does an offset surface create?
- [x] A parallel copy of a surface at a set distance
- [ ] A mirrored surface
- [ ] A trimmed surface
- [ ] A planar patch
Why: Useful for wall thickness and inner skins.
