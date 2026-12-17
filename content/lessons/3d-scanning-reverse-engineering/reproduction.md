---
title: Reproduction by 3D printing or CNC
word: additive manufacturing
week: 13
topic: Reproduction
tier: full
minutes: 8
---
## Core idea

The last step of reverse engineering is making the part. **Additive manufacturing (3D printing)** builds it layer by layer straight from the model, great for complex shapes, prototypes and one-offs. **CNC machining** cuts it from solid stock for accuracy, surface finish and real engineering materials. Many reproductions use both: print a pattern, then cast; or print near-net and machine critical faces.

## Preparing for 3D printing

- Export a **watertight**, correctly oriented mesh (STL, 3MF) at a resolution finer than the printer can show.
- **Slicer** software cuts the model into layers and generates toolpaths: layer height, wall count, **infill** density and pattern, supports, orientation.
- **Orientation** affects strength (layers are weakest in Z), supports, surface finish and time.
- **Overhangs** beyond ~45° need **supports** (FDM).
- Allow for **shrinkage** and **fit clearances** (e.g. 0.2–0.4 mm for FDM sliding fits); print a test piece for critical fits.

## Common processes

- **FDM/FFF**: extruded thermoplastic filament (PLA, PETG, ABS, nylon, CF composites). Cheap; visible layers; anisotropic.
- **SLA/DLP**: UV-cured resin. Fine detail and smooth finish; brittle unless engineering resins.
- **SLS/MJF**: powder-bed fused nylon. No supports, strong functional parts.
- **Metal powder bed (LPBF/DMLS)**: metal parts with complex internal features; needs supports, stress relief and machining of critical surfaces.

## Build time and material

Material volume = part volume × infill factor (plus walls and supports). FDM time is roughly extruded volume ÷ volumetric flow rate (e.g. 10–15 mm³/s), or estimated by the slicer. Cost = material + machine time + post-processing.

## CNC reproduction

From the rebuilt **parametric** model (not the mesh), CAM generates toolpaths (Metal Processing week 10). Choose when you need tolerances below ~0.05 mm, good finish, metal properties, or quantities where printing is slow. Freeform surfaces need 3- to 5-axis machining with ball-end mills; **scallop height** h ≈ s²/(8R) for step-over s and tool radius R.

## Verify

Scan the reproduced part and compare it with the model and the original (week 12). Check fit in the real assembly.

## Example

A replacement knob: 25 cm³ solid volume, printed in PETG with 3 walls and 30% infill ≈ 12 cm³ extruded. At 12 mm³/s: 12 000/12 = 1000 s ≈ 17 min plus travel moves.

## Recap

- Watertight mesh → slicer: layers, infill, supports, orientation.
- FDM, SLA, SLS/MJF, metal LPBF; pick for detail, strength, material.
- Clearances, shrinkage, test prints.
- CNC from parametric CAD for accuracy and material; scallop h = s²/(8R).
- Scan and compare reproductions.

## Check yourself

### Why is an FDM part weakest in the Z direction?
- [x] Layers bond to each other less strongly than material within a layer
- [ ] Z is always shorter
- [ ] Infill only runs in Z
Why: Anisotropy.

### When is CNC preferred over printing?
- [x] When tight tolerances, good finish or metal properties are needed
- [ ] For very complex internal channels
- [ ] For quick plastic prototypes
Why: Machining accuracy.

## Final test

### A ball-end mill of radius [[r]] mm uses a step-over of [[s]] mm. What is the scallop height?
Given: r = one of 1, 2, 3, 5; s = one of 0.1, 0.2, 0.3, 0.5
- [x] [[round(s^2/(8*r)*1000, 3)]] µm
- [ ] [[round(s/(8*r)*1000, 2)]] µm
- [ ] [[round(s^2/(2*r)*1000, 2)]] µm
- [ ] [[round(s^2/(8*r), 6)]] µm
Why: h ≈ s²/(8R).

### An FDM printer extrudes [[q]] mm³/s. How long does it take to print [[v]] cm³ of material?
Given: q = one of 5, 8, 12, 15; v = one of 6, 12, 25, 50, 100
- [x] [[round(v*1000/q/60, 2)]] min
- [ ] [[round(v/q, 3)]] min
- [ ] [[round(v*1000/q, 0)]] min
- [ ] [[round(v*q/60, 2)]] min
Why: [[v*1000]] mm³ ÷ [[q]] mm³/s.

### A part is [[h]] mm tall and printed at [[l]] mm layer height. How many layers is that?
Given: h = one of 20, 45, 80, 120, 200; l = one of 0.1, 0.15, 0.2, 0.25, 0.3
- [x] [[ceil(h/l)]]
- [ ] [[round(h*l, 1)]]
- [ ] [[ceil(l/h)]]
- [ ] [[ceil(h/l) * 2]]
Why: [[h]]/[[l]].

### Filament costs €[[c]]/kg with density [[d]] g/cm³. What is the material cost for [[v]] cm³?
Given: c = one of 20, 25, 35, 60; d = one of 1.24, 1.27, 1.04, 1.14; v = one of 10, 25, 60, 150
- [x] €[[round(v*d/1000*c, 3)]]
- [ ] €[[round(v/1000*c, 3)]]
- [ ] €[[round(v*d*c, 1)]]
- [ ] €[[round(v/d/1000*c, 3)]]
Why: Mass [[round(v*d, 2)]] g.

### A hole must slide over a [[d]] mm pin. With an FDM clearance of [[c]] mm on diameter, what hole size do you model?
Given: d = one of 5, 8, 10, 12, 20; c = one of 0.2, 0.3, 0.4
- [x] [[d + c]] mm
- [ ] [[d]] mm
- [ ] [[d - c]] mm
- [ ] [[d + 2*c]] mm
Why: Add the clearance on diameter.

### What does a slicer do?
- [x] Cuts the model into layers and generates printer toolpaths
- [ ] Cuts metal
- [ ] Scans the part
- [ ] Aligns meshes
Why: G-code for the printer.

### What is infill?
- [x] The internal structure of a print, set as a density and pattern
- [ ] The outer wall
- [ ] Support material
- [ ] Glue
Why: Saves material and time.

### Why do overhangs need supports in FDM?
- [x] Material can't be deposited on thin air beyond ~45°
- [ ] For colour
- [ ] To speed printing
- [ ] They don't
Why: Each layer needs something below it.

### Which process prints nylon parts with no supports?
- [x] SLS or MJF powder-bed fusion
- [ ] FDM
- [ ] SLA
- [ ] CNC
Why: Unfused powder supports the part.

### Which process gives the finest detail in resin?
- [x] SLA/DLP
- [ ] FDM
- [ ] SLS
- [ ] Sand casting
Why: UV-cured layers.

### Why machine from the parametric model rather than the mesh?
- [x] CAM needs exact surfaces and features for accurate toolpaths
- [ ] Meshes are always wrong
- [ ] It's slower
- [ ] CAM can't read files
Why: Clean geometry.

### Why print a test piece for critical fits?
- [x] Printer shrinkage and clearances vary, so check before the final part
- [ ] For decoration
- [ ] It's never needed
- [ ] To use up filament
Why: Tune clearances.

### How can printing and casting be combined?
- [x] Print a pattern or investment pattern, then cast the part in metal
- [ ] They can't
- [ ] Cast the printer
- [ ] Print molten metal into sand
Why: Complex metal parts cheaply.

### What post-processing do metal LPBF parts need?
- [x] Stress relief, support removal and machining of critical surfaces
- [ ] Nothing
- [ ] Only painting
- [ ] Only washing
Why: Residual stresses and rough surfaces.

### How should a reproduced part be verified?
- [x] Scan it and compare with the model and original; test the fit
- [ ] Weigh it only
- [ ] Look at it
- [ ] No check is needed
Why: Close the loop.
