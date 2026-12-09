---
title: Rendering and documentation
word: rendering
week: 14
topic: Rendering and documentation
tier: full
minutes: 7
---
## Core idea

A design isn't finished until others can understand, approve and build it. Two outputs do this: **photorealistic renderings and animations** that show the product to customers and managers, and a **drawing package** that tells the factory exactly what to make.

## Rendering

A renderer (e.g. Visualize, KeyShot, PhotoView) simulates light physically:
- **Appearances/materials**: colour, roughness, metallic, transparency, texture (e.g. brushed aluminium, textured ABS). Apply at body or face level; **decals** for logos and labels.
- **Environment**: an HDRI image lights the scene and gives realistic reflections; studio setups with key, fill and rim lights.
- **Camera**: focal length (50–100 mm looks natural; wide angles distort), depth of field.
- **Quality**: resolution and number of passes/samples; more passes = less noise, longer render time. **Denoisers** help.
- Ground shadows and floor reflections to place the product.

Resolution: pixels = width × height; print needs ~300 dpi (a 20 cm wide print ≈ 2360 px).

## Animations

Turntables, exploded views, assembly sequences and motion-study results. Frames = duration × frame rate (24–30 fps for video). Render time grows with frame count, so preview at low quality first.

## Drawing package

For each manufactured part and assembly:
- **Part drawings**: views, dimensions, tolerances, GD&T, material, finish, notes, revision.
- **Assembly drawings**: views, balloons, BOM, key dimensions, torque values.
- **Weldment** and **sheet-metal** drawings with cut lists and flat patterns (weeks 5–6).
- **Exploded views** for assembly instructions.
- Export: PDF for review, DXF for laser cutting, STEP for suppliers, STL/3MF for printing.

**Design review** before release: checklist (all dimensions, tolerances, title block, revision, material), then **release** through PDM with approvals.

## Project documentation

Alongside drawings, a design project report typically includes requirements, concept options and selection, calculations and simulations, risk review, costing, and the final renders.

## Example

A 10-second turntable at 30 fps = 300 frames. At 40 s per frame that's 3 h 20 min; a preview at a quarter of the passes takes 50 min to check lighting before the final render.

## Recap

- Rendering: appearances, decals, HDRI environment, camera, passes/noise.
- Print resolution ≈ 300 dpi; animation frames = s × fps.
- Drawing package: part, assembly, weldment, sheet-metal drawings; exploded views.
- Export PDF/DXF/STEP/STL; design review and release via PDM.

## Check yourself

### What does an HDRI environment provide in a rendering?
- [x] Realistic lighting and reflections from a captured environment
- [ ] The part's dimensions
- [ ] The BOM
Why: High-dynamic-range image lighting.

### Which file format is usually sent to suppliers for 3D geometry?
- [ ] PDF
- [x] STEP
- [ ] PNG
Why: Neutral, accurate CAD exchange.

## Final test

### A [[s]] s animation at [[f]] fps renders at [[t]] s per frame. How long does it take?
Given: s = one of 5, 10, 15, 20, 30; f = one of 24, 25, 30, 60; t = one of 5, 10, 20, 40, 60
- [x] [[round(s*f*t/60, 1)]] min
- [ ] [[round(s*t/60, 2)]] min
- [ ] [[s*f*t]] min
- [ ] [[round(s*f/60, 2)]] min
Why: [[s*f]] frames × [[t]] s = [[s*f*t]] s.

### A print [[w]] cm wide must be [[d]] dpi. How many pixels wide should the render be?
Given: w = one of 10, 15, 20, 30, 40; d = one of 150, 300
- [x] [[round(w/2.54*d, 0)]] px
- [ ] [[w*d]] px
- [ ] [[round(w*2.54*d, 0)]] px
- [ ] [[d]] px
Why: [[w]] cm = [[round(w/2.54, 2)]] in × [[d]].

### A render is [[w]] × [[h]] pixels. How many megapixels is it?
Given: w = one of 1920, 2560, 3840, 4000; h = one of 1080, 1440, 2160, 3000
- [x] [[round(w*h/1000000, 2)]] MP
- [ ] [[round((w + h)/1000, 2)]] MP
- [ ] [[w*h]] MP
- [ ] [[round(w*h/1000, 0)]] MP
Why: [[w]] × [[h]] ÷ 10⁶.

### A preview uses [[p]] % of the final passes. The final takes [[T]] min. Roughly how long is the preview?
Given: p = one of 10, 20, 25, 40; T = 20..200 step 20
- [x] [[round(T*p/100, 1)]] min
- [ ] [[round(T*(100 - p)/100, 1)]] min
- [ ] [[T]] min
- [ ] [[round(T/p, 2)]] min
Why: Render time scales roughly with passes.

### What is a rendering?
- [x] A photorealistic image computed from the 3D model, materials and lighting
- [ ] A technical drawing
- [ ] A simulation of stress
- [ ] A BOM
Why: Used for marketing and design reviews.

### What do more render passes do?
- [x] Reduce noise but increase render time
- [ ] Change the colours
- [ ] Reduce the resolution
- [ ] Add dimensions
Why: Denoisers can help.

### What is a decal?
- [x] An image applied to a face, such as a logo or label
- [ ] A drawing note
- [ ] A material property
- [ ] A light
Why: Placed on surfaces.

### Which camera focal length looks most natural for product shots?
- [x] About 50–100 mm
- [ ] 10 mm wide angle
- [ ] 1000 mm
- [ ] It doesn't matter
Why: Wide angles distort shapes.

### What does an assembly drawing contain?
- [x] Views, balloons, a BOM and key dimensions
- [ ] Every part dimension
- [ ] Only a render
- [ ] Only the flat pattern
Why: Part drawings carry detail dimensions.

### Which format is used for laser cutting flat patterns?
- [x] DXF
- [ ] STEP
- [ ] JPG
- [ ] STL
Why: 2D vector geometry.

### What is a design review?
- [x] A structured check of the design and drawings before release
- [ ] A customer complaint
- [ ] A rendering
- [ ] A motion study
Why: Uses a checklist.

### What is release in PDM?
- [x] Formally approving a revision for manufacture
- [ ] Deleting old files
- [ ] Rendering
- [ ] Printing
Why: Locks the revision.

### What is a turntable animation?
- [x] The product rotating 360° to show all sides
- [ ] An exploded view
- [ ] A motion study
- [ ] A drawing
Why: Common for presentations.

### Why preview animations at low quality first?
- [x] To check lighting and motion before a long final render
- [ ] Final renders are faster
- [ ] Previews are printed
- [ ] It is required
Why: Saves hours.

### Which format is used for 3D printing?
- [x] STL or 3MF
- [ ] DXF
- [ ] PDF
- [ ] DWG
Why: Triangulated surfaces.

### Why use PDF for design reviews?
- [x] Anyone can view and mark it up without CAD software
- [ ] It holds editable 3D geometry for machining
- [ ] It is needed for laser cutting
- [ ] It renders faster
Why: STEP or DXF go to manufacturing.
