---
title: Introduction to CAD
word: parametric modelling
week: 1
topic: Introduction to CAD
tier: full
minutes: 6
---
## Core idea

Engineering Drawings taught you to describe a part in 2D views. 3D CAD (SolidWorks, Fusion 360, Onshape, CATIA) lets you build the part itself as a solid model, then produces the drawings, assemblies, simulations and 3D-print files from it. Most mechanical CAD is **parametric**: the model remembers how it was built, so changing one dimension updates everything.

## Where CAD is used

Product design, medical devices (implants, prosthetics, surgical guides made from patient scans), tooling, factory layouts, and manufacturing: CNC machines and 3D printers take their paths straight from the model.

## The interface

- **Graphics area**: the model; rotate, pan and zoom with the mouse.
- **Feature tree** (FeatureManager in SolidWorks, timeline in Fusion): the ordered history of sketches and features.
- **Command ribbon**: sketch, features, evaluate, drawing tools.
- **Property panel**: values for the command in use.

Views: standard orientations (front, top, right, isometric), and display modes (shaded, wireframe, hidden lines removed).

## Parametric vs direct modelling

- **Parametric (history-based)**: features built in order from dimensioned sketches. Edit a dimension and later features rebuild. Great for design intent and families of parts; history can break if you delete something later features depend on.
- **Direct modelling**: push and pull faces with no history. Fast for quick changes and imported geometry; harder to keep intent.

Most tools now offer both.

## File types

| Type | Examples | Use |
|---|---|---|
| Native part / assembly / drawing | .sldprt, .sldasm, .slddrw, .f3d | full history |
| Neutral exact geometry | **STEP** (.step/.stp), IGES | exchange between CAD systems |
| Mesh | **STL**, OBJ, 3MF | 3D printing; triangles only |
| 2D | DXF, DWG, PDF | drawings, laser cutting |

STEP keeps exact surfaces but loses the feature history; STL keeps only triangles.

## Example

A splint is modelled with a thickness parameter of 3 mm. After a test fit, the designer changes it to 2.5 mm: every hole, fillet and slot follows, and the drawing and STL update. In a direct modeller the designer would have to move each face by hand.

## Recap

- 3D CAD builds solid models from which drawings and files come.
- Feature tree = the model's build history.
- Parametric: edit dimensions, everything rebuilds; direct: push faces, no history.
- Native files keep history; STEP for exchange; STL for printing.

## Check yourself

### What does parametric modelling store?
- [x] The ordered features and dimensions used to build the part
- [ ] Only the triangles of the surface
- [ ] A 2D drawing
Why: So edits propagate through the history.

### Which file format is used to send exact geometry to a different CAD system?
- [ ] STL
- [x] STEP
- [ ] DWG
Why: STEP keeps exact surfaces; STL is a mesh.

## Final test

### Which file type fits: [[pick(t, "sending a part to a supplier using a different CAD system", "sending a part to a 3D printer", "sending a flat profile to a laser cutter", "keeping the full editable history in SolidWorks", "sharing a print-ready drawing with a customer", "sending a coloured multi-material print job")]]?
Given: t = 0..5
- [x] [[pick(t, "STEP", "STL", "DXF", "Native .sldprt", "PDF", "3MF")]]
- [ ] [[pick(t, "STL", "STEP", "STL", "STEP", "STL", "DXF")]]
- [ ] [[pick(t, "DXF", "PDF", "STEP", "STL", "STEP", "STEP")]]
Why: [[pick(t, "STEP is the neutral exact format", "Printers slice meshes", "2D cutters read DXF", "Only native files keep history", "PDF is for viewing", "3MF carries colour and materials")]].

### A plate's thickness parameter is [[t]] mm and its length and width are [[L]] × [[W]] mm. The designer changes the thickness to [[t2]] mm. What is the new volume?
Given: t = 2..10; t2 = 2..10; L = 40..120 step 10; W = 20..80 step 10
Require: t != t2
- [x] [[L*W*t2]] mm³
- [ ] [[L*W*t]] mm³
- [ ] [[L*W*(t + t2)]] mm³
- [ ] [[L*W]] mm³
Why: The model rebuilds: $[[L]] \times [[W]] \times [[t2]] = [[L*W*t2]]$ mm³.

### An STL file uses [[n]] triangles at [[b]] bytes each (binary STL) plus an 84-byte header. How big is the file?
Given: n = 1000..50000 step 1000; b = one of 50
- [x] [[84 + 50*n]] bytes
- [ ] [[50*n]] bytes
- [ ] [[84*n]] bytes
- [ ] [[84 + 3*n]] bytes
Why: $84 + 50 \times [[n]] = [[84 + 50*n]]$ bytes.

### Which approach fits: [[pick(t, "a part family where one dimension drives many features", "quickly moving a face on an imported STEP file with no history", "a design that will change many times but must keep its intent", "fixing a supplier's model that has no feature tree")]]?
Given: t = 0..3
- [x] [[pick(t, "Parametric", "Direct", "Parametric", "Direct")]]
- [ ] [[pick(t, "Direct", "Parametric", "Direct", "Parametric")]]
- [ ] Mesh editing only
Why: [[pick(t, "Parameters drive the family", "Imported files have no history", "History keeps intent", "Direct edits work without history")]].

### A feature tree has [[n]] features. You edit feature [[k]]. How many features may need to rebuild (it and all after it)?
Given: n = 5..30; k = 1..30
Require: k <= n
- [x] [[n - k + 1]]
- [ ] [[k]]
- [ ] [[n]]
- [ ] [[n - k + 2]]
Why: Features [[k]] to [[n]]: [[n - k + 1]].

### What is the feature tree?
- [x] The ordered history of sketches and features that build the model
- [ ] A list of files
- [ ] The drawing title block
- [ ] A rendering setting
Why: Rolling back shows earlier states.

### What does direct modelling lack?
- [ ] Solid geometry
- [x] A feature history
- [ ] Faces
- [ ] Dimensions on screen
Why: You push and pull faces directly.

### What does an STL file contain?
- [ ] Exact curved surfaces and history
- [x] A mesh of triangles approximating the surface
- [ ] 2D drawing views
- [ ] Material data and tolerances
Why: Printers slice meshes.

### Why can parametric models "break"?
- [x] Deleting or changing an early feature can remove geometry later features depend on
- [ ] They use too much memory
- [ ] STEP files corrupt them
- [ ] They have no history
Why: Later features reference earlier faces and edges.

### What does STEP lose compared with the native file?
- [x] The feature history
- [ ] The exact geometry
- [ ] The units
- [ ] The shape
Why: Only the final solid is exchanged.

### What does "hidden lines removed" show?
- [ ] A shaded model
- [x] Visible edges only, like a drawing view
- [ ] All edges, including hidden ones
- [ ] Only the sketch
Why: Wireframe shows all edges.

### Give a medical use of CAD.
- [x] Designing patient-specific implants or surgical guides from scans
- [ ] Writing prescriptions
- [ ] Measuring blood pressure
- [ ] Storing patient records
Why: CT and MRI data become 3D models.

### What is the main advantage of a 3D model over 2D drawings alone?
- [x] Drawings, assemblies, simulation and manufacturing files all come from one model
- [ ] It needs no dimensions
- [ ] It is always smaller
- [ ] It can't be changed
Why: One source of truth.

### Which file format keeps colour and material data for 3D printing?
- [ ] STL
- [x] 3MF
- [ ] DXF
- [ ] STEP
Why: STL is triangles only.

### What are the standard view orientations?
- [x] Front, top, right and isometric (plus the others)
- [ ] Only isometric
- [ ] Only front
- [ ] Wireframe and shaded
Why: They match orthographic projection.
