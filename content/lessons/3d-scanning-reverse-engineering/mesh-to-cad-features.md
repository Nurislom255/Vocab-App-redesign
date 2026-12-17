---
title: "Mesh to CAD I: feature extraction"
word: primitive fitting
week: 9
topic: Mesh to CAD I
tier: full
minutes: 8
---
## Core idea

A mesh is just triangles; manufacturing and design changes need a **CAD model** with real planes, cylinders, holes and dimensions. The first stage of **mesh to CAD** extracts that geometry: you set up a sensible coordinate system, segment the mesh into regions, fit **primitives**, and take **cross-sections** to sketch from.

## Align to a coordinate system

Scanned data sits wherever the scanner put it. Before modelling, align the mesh to meaningful axes using fitted features, like datums on a drawing: e.g. a fitted bottom plane → XY plane; a main bore axis → Z axis; a side face → XZ. Good alignment makes the model's dimensions clean and symmetric.

## Region segmentation

Software groups triangles into regions by **curvature**: flat (planes), constant single curvature (cylinders, cones), constant double curvature (spheres, tori), and **freeform**. You can merge, split and edit regions. Fillets show up as narrow bands of high curvature between regions.

## Primitive fitting

Least-squares fitting to each region:
- **Plane**: normal and offset; residual flatness.
- **Cylinder**: axis, radius; check roundness.
- **Cone**, **sphere**, **torus**.
Report the **fit deviation** (RMS, max): high deviation means a region is wrongly segmented or the shape is not that primitive. From the fits you read sizes: a fitted cylinder of Ø20.04 mm is probably a Ø20 hole (design intent, week 1).

**Three points** define a plane or a circle; more give a least-squares fit with a residual. A circle through three points has its centre where the perpendicular bisectors meet.

## Cross-sections and sketches

Cut the mesh with a plane to get a **polyline section**. Fit lines and arcs to it, then constrain them (horizontal, tangent, concentric, equal) and dimension with design-intent values. That sketch becomes the profile of an extrusion or revolve (week 10).

## Choosing what to model

Prismatic parts (brackets, housings) are mostly primitives and sketches; turbine blades, castings and ergonomic shapes need freeform surfaces (week 11). Many parts mix both.

## Software

Geomagic Design X, SolidWorks with ScanTo3D, Fusion with mesh workspace, FreeCAD, plus CAD plug-ins.

## Example

A pump flange mesh: bottom plane fitted (RMS 0.012 mm) → XY; bore cylinder Ø50.03 → Z axis, modelled Ø50 H7; four bolt holes fitted Ø13.98–14.05 on a 110.02 mm PCD → modelled Ø14 on 110 mm PCD.

## Recap

- Align mesh to datums from fitted features first.
- Segment by curvature: plane, cylinder, sphere, freeform.
- Fit primitives; check RMS/max deviation; round to design intent.
- Cross-sections → fitted lines/arcs → constrained sketches.

## Check yourself

### Why align the mesh to a coordinate system before modelling?
- [x] So features line up with clean, meaningful axes and dimensions
- [ ] To reduce file size
- [ ] To fill holes
Why: Like datums on a drawing.

### What does a high fit deviation suggest?
- [x] The region is wrongly segmented or isn't that primitive
- [ ] A perfect fit
- [ ] The scanner is broken
Why: Check the region.

## Final test

### Bolt holes on a scan fit at Ø[[d]] mm on a [[p]] mm PCD. What design values should be modelled?
Given: d = one of 8.96, 10.03, 11.97, 14.04, 17.98; p = one of 79.98, 100.03, 124.97, 150.04
- [x] Ø[[round(d, 0)]] on [[round(p, 0)]] mm PCD
- [ ] Ø[[d]] on [[p]] mm PCD
- [ ] Ø[[round(d, 0) + 1]] on [[round(p, 0)]] mm PCD
- [ ] Ø[[round(d, 0)]] on [[round(p, 0) + 10]] mm PCD
Why: Recover design intent.

### Three section points on a circle are ([[r]], 0), (0, [[r]]) and (−[[r]], 0) offset by ([[x]], [[y]]). Where is the centre and what is the radius?
Given: r = one of 5, 8, 12.5, 20, 25; x = one of 0, 10, 30, 50; y = one of 0, 15, 40
- [x] ([[x]], [[y]]); R = [[r]] mm
- [ ] (0, 0); R = [[r]] mm
- [ ] ([[x]], [[y]]); R = [[2*r]] mm
- [ ] ([[x + r]], [[y]]); R = [[r]] mm
Why: All three are [[r]] mm from the offset centre.

### Residuals of a plane fit at [[k]] points are [[a]], [[b]], [[c]], [[d]] µm. What is the RMS residual and the flatness (max − min)?
Given: k = 4; a = one of -8, -5, -3; b = one of 2, 4, 6; c = one of -2, 1, 3; d = one of 5, 7, 9
- [x] RMS [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]] µm; flatness [[max(a, b, c, d) - min(a, b, c, d)]] µm
- [ ] RMS [[round((a + b + c + d)/4, 3)]] µm; flatness [[max(a, b, c, d)]] µm
- [ ] RMS [[round(sqrt(a^2 + b^2 + c^2 + d^2), 3)]] µm; flatness [[max(a, b, c, d) - min(a, b, c, d)]] µm
- [ ] RMS [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 3)]] µm; flatness [[max(a, b, c, d) + min(a, b, c, d)]] µm
Why: RMS of residuals; flatness is their range.

### A fitted cylinder has radius [[r]] mm. Which ISO metric thread or standard bore is most likely, by diameter?
Given: r = one of 2.98, 4.02, 5.01, 6.03, 7.98, 9.97, 12.04
- [x] Ø[[round(2*r, 0)]] mm
- [ ] Ø[[round(r, 0)]] mm
- [ ] Ø[[round(2*r, 2)]] mm
- [ ] Ø[[round(2*r, 0) + 2]] mm
Why: Diameter = 2R = [[round(2*r, 2)]] mm.

### A section has a fitted arc of chord [[c]] mm and sagitta (height) [[s]] mm. What is its radius (R = c²/(8s) + s/2)?
Given: c = one of 20, 30, 40, 60; s = one of 2, 3, 5, 8
- [x] [[round(c^2/(8*s) + s/2, 3)]] mm
- [ ] [[round(c^2/(8*s), 3)]] mm
- [ ] [[round(c/2, 2)]] mm
- [ ] [[round(c/(2*s), 3)]] mm
Why: Chord–sagitta relation.

### What is mesh-to-CAD?
- [x] Rebuilding an editable CAD model from a scanned mesh
- [ ] Printing a mesh
- [ ] Converting CAD to STL
- [ ] Scanning a CAD file
Why: Parametric output.

### What is region segmentation?
- [x] Grouping mesh triangles into regions by curvature type
- [ ] Cutting the mesh into pieces physically
- [ ] Removing noise
- [ ] Aligning scans
Why: Each region gets a fitted shape.

### What does a cross-section give you?
- [x] A polyline profile you can fit lines and arcs to for a sketch
- [ ] A volume
- [ ] A texture
- [ ] An alignment
Why: Basis for extrusions and revolves.

### Why constrain fitted sketch entities?
- [x] To capture design intent like tangency, symmetry and standard dimensions
- [ ] To make the file larger
- [ ] To match noise exactly
- [ ] It's not useful
Why: Clean, editable geometry.

### How do fillets appear in segmentation?
- [x] As narrow bands of high curvature between flat or cylindrical regions
- [ ] As holes
- [ ] As planes
- [ ] They don't appear
Why: Modelled as fillet features.

### Which shapes are primitives?
- [x] Planes, cylinders, cones, spheres and tori
- [ ] Turbine blades
- [ ] Faces of statues
- [ ] Car bodies
Why: Simple analytic surfaces.

### What do you fit to a region of constant single curvature?
- [x] A cylinder or cone
- [ ] A plane
- [ ] A sphere
- [ ] A freeform surface
Why: Curved in one direction only.

### Which parts are mostly primitives?
- [x] Prismatic parts like brackets and housings
- [ ] Turbine blades
- [ ] Human faces
- [ ] Car styling models
Why: Freeform needs NURBS.

### What is the first step before fitting features?
- [x] Aligning the mesh to datums
- [ ] Printing it
- [ ] Decimating to 10 triangles
- [ ] Adding colour
Why: Consistent coordinate system.

### Name software used for mesh-to-CAD.
- [x] Geomagic Design X
- [ ] Microsoft Word
- [ ] Meshroom only
- [ ] A slicer
Why: Also SolidWorks ScanTo3D.
