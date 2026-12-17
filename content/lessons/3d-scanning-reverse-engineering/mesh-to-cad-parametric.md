---
title: "Mesh to CAD II: rebuilding parametric models"
word: parametric model
week: 10
topic: Mesh to CAD II
tier: full
minutes: 8
---
## Core idea

With the mesh aligned and features fitted (week 9), you rebuild the part as a **parametric solid**: sketches, extrudes, revolves, holes, fillets and patterns, each driven by dimensions. The result is light, editable and manufacturable, unlike the mesh. The skill is reproducing the **design intent** while staying within an agreed **deviation** from the scan.

## Two approaches

- **Parametric (history-based) rebuild**: model as a designer would, using the scan as a reference. Clean, editable, standard dimensions; the shape is idealised (wear and casting variation removed). Best for prismatic parts and when the model will be changed or manufactured.
- **Auto-surfacing**: the software covers the mesh with a patchwork of NURBS surfaces (week 11) and stitches them into a solid. Fast, follows the scan closely, but not editable by dimensions. Good for organic shapes, archiving, CFD/FEA of as-built shapes.
Hybrid models combine both: parametric base with an auto-surfaced freeform region.

## Typical parametric workflow

1. Set the coordinate system (week 9).
2. Take a section on a key plane; fit and constrain a **sketch**; **extrude** or **revolve** the main body.
3. Add features in the order a designer would: pockets, bosses, holes (use the **hole wizard** for standard sizes and threads), ribs.
4. **Patterns** and **mirrors** for repeated and symmetric features (check symmetry on the scan first).
5. **Draft** on cast faces, then **fillets** and **chamfers** last (sized from fitted radii, rounded to standard values).
6. Compare the solid with the mesh continuously: a **deviation map** while modelling shows where you're off.

## Live transfer

Tools like Geomagic Design X can **transfer the feature tree** to SolidWorks, Creo, NX or Inventor, so the model stays parametric in the company's CAD system. Otherwise export **STEP** (solid) for neutral exchange. Avoid exporting as STL: it loses the parametric features.

## Deviation targets

Agree a tolerance with the customer: e.g. **±0.1 mm** for functional surfaces, looser for cosmetic. Some deviation is expected and correct: the scan contains wear and manufacturing variation that the idealised model removes. Document intentional differences.

## Example

A worn gearbox cover: the base plate is extruded from a fitted section (deviation ±0.04 mm), bosses are cylinders Ø20 at 85 mm centres (fitted 19.97 and 85.03), the cast outer wall gets 2° draft, and fillets R3 and R5 follow fitted radii 2.9 and 5.2. Overall the solid is within ±0.12 mm except a worn sealing face (0.3 mm), which is modelled flat by intent.

## Recap

- Parametric rebuild: editable, idealised; auto-surfacing: fast, follows the scan, not editable.
- Sketch from sections → extrude/revolve → features → patterns → draft → fillets.
- Check deviation continuously; agree tolerances.
- Live transfer of feature trees; export STEP, not STL, for solids.
- Document intentional differences (wear removed).

## Check yourself

### When is auto-surfacing a better choice than parametric rebuild?
- [x] For organic shapes or as-built archiving where editability isn't needed
- [ ] For prismatic parts that will be redesigned
- [ ] Never
Why: Fast and close to the scan.

### Why add fillets last?
- [x] They depend on edges from earlier features and complicate later edits
- [ ] They're the most important
- [ ] Software requires it
Why: Standard modelling practice.

## Final test

### Two bosses fit at centres [[a]] mm and [[b]] mm along X from a datum. What centre distance should be modelled, using whole millimetres?
Given: a = one of 14.97, 20.02, 24.98, 30.04; b = one of 84.98, 100.03, 119.96, 150.02
- [x] [[round(b, 0) - round(a, 0)]] mm
- [ ] [[round(b - a, 2)]] mm
- [ ] [[round(b, 0) + round(a, 0)]] mm
- [ ] [[round(b, 0)]] mm
Why: Each centre rounds to its design value: [[round(a, 0)]] and [[round(b, 0)]].

### A fitted draft angle on a cast wall is [[d]]°. Which standard draft would you model?
Given: d = one of 0.94, 1.08, 1.96, 2.07, 2.94, 3.05
- [x] [[round(d, 0)]]°
- [ ] [[d]]°
- [ ] [[round(d, 0) + 5]]°
- [ ] 0°
Why: Round to the intended standard value.

### A model's surfaces deviate from the scan by up to [[m]] mm; the agreed tolerance is ±[[t]] mm. One area deviates [[w]] mm because of wear. Does the model pass?
Given: m = one of 0.04, 0.08, 0.12, 0.18; t = one of 0.1, 0.15, 0.2; w = one of 0.3, 0.5, 0.8
- [x] [[if(m <= t, "Yes, if the worn area is documented as intentional", "No, other areas exceed the tolerance")]]
- [ ] [[if(m <= t, "No, other areas exceed the tolerance", "Yes, if the worn area is documented as intentional")]]
- [ ] No, the worn area always fails
Why: Max deviation [[m]] vs ±[[t]]; wear removed by intent.

### A part has [[n]] holes in a circular pattern on a [[p]] mm PCD. What is the angle between holes and the straight-line distance between neighbours?
Given: n = one of 3, 4, 5, 6, 8, 12; p = one of 60, 80, 100, 150
- [x] [[round(360/n, 3)]]°, [[round(p*sin(pi/n), 3)]] mm
- [ ] [[round(360/n, 3)]]°, [[round(pi*p/n, 3)]] mm
- [ ] [[round(180/n, 3)]]°, [[round(p*sin(pi/n), 3)]] mm
- [ ] [[round(360/n, 3)]]°, [[round(p/n, 3)]] mm
Why: Chord = D sin(180°/n).

### Rebuilding takes [[h]] h for a [[f]]-feature part. At the same rate, how long would a [[g]]-feature part take?
Given: h = one of 4, 6, 8, 12; f = one of 10, 15, 20, 30; g = one of 25, 40, 60
- [x] [[round(h*g/f, 2)]] h
- [ ] [[round(h*f/g, 2)]] h
- [ ] [[h + g - f]] h
- [ ] [[h]] h
Why: [[round(h/f, 3)]] h per feature.

### What is a parametric model?
- [x] A CAD model built from features driven by editable dimensions and constraints
- [ ] A triangle mesh
- [ ] A point cloud
- [ ] A photo
Why: Change a dimension and the model updates.

### What is auto-surfacing?
- [x] Covering a mesh automatically with NURBS patches stitched into a solid
- [ ] Sketching by hand
- [ ] Printing a part
- [ ] Decimating a mesh
Why: Fast, not editable by dimensions.

### Why export STEP rather than STL from a rebuilt model?
- [x] STEP keeps exact solid geometry; STL is only triangles
- [ ] STL is larger
- [ ] STEP stores colour only
- [ ] They're identical
Why: Neutral solid format.

### What does live transfer do?
- [x] Sends the feature tree to another CAD system so it stays parametric
- [ ] Streams video
- [ ] Prints the part
- [ ] Scans faster
Why: e.g. Design X to SolidWorks.

### Why check symmetry on the scan before mirroring?
- [x] The original may not be truly symmetric
- [ ] Mirroring is slow
- [ ] Scans are always symmetric
- [ ] It's not needed
Why: Don't assume.

### Why is some deviation from the scan expected?
- [x] The scan includes wear and manufacturing variation the idealised model removes
- [ ] Scanners are always wrong
- [ ] CAD can't be accurate
- [ ] It isn't
Why: Model design intent.

### What is a hybrid model?
- [x] A parametric base combined with auto-surfaced freeform regions
- [ ] A model in two files
- [ ] A mesh only
- [ ] A drawing
Why: Best of both.

### Why use a deviation map while modelling?
- [x] To see where the CAD model departs from the scan as you work
- [ ] To colour the part
- [ ] To align scans
- [ ] To print
Why: Continuous checking.

### Why use the hole wizard for holes?
- [x] It creates standard sizes and threads with correct data
- [ ] It's random
- [ ] It's faster to print
- [ ] It removes holes
Why: Design intent and documentation.

### What is the usual first feature of a parametric rebuild?
- [x] An extrude or revolve of the main body from a sketched section
- [ ] Fillets
- [ ] Chamfers
- [ ] Text
Why: Base feature.
