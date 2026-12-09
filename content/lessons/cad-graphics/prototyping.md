---
title: Prototyping and design for manufacture
word: design for manufacture
week: 14
topic: Prototyping
tier: full
minutes: 7
---
## Core idea

A model becomes real through a **prototype**. 3D printing makes one cheaply in hours, but the file must be prepared properly, and the final design must suit the process that will make it in volume: **design for manufacture** (DFM).

## Exporting STL

STL approximates curved surfaces with triangles. Two settings control quality:

- **Chord deviation**: the maximum gap between a triangle and the true surface.
- **Angle tolerance**: the maximum angle between neighbouring triangles.

Too coarse → faceted holes and curves; too fine → huge files with no visible gain. Export in **millimetres** (unit mistakes print parts 25.4× too small or big). The mesh must be **watertight** (manifold), with no holes or self-intersections.

## Preparing a print

In the **slicer**: orientation, supports, layer height, infill, walls.

- **Orientation**: strength is lowest between layers (z), so align loads with the layers; put the best surface face up; minimise supports.
- **Overhangs** beyond about 45° from vertical need **supports**; bridges span short gaps.
- **Layer height**: 0.1–0.3 mm for FDM; thinner = smoother and slower.
- **Infill** 15–30 % for prototypes; walls carry much of the strength.
- **Clearance** for moving or fitting parts: about 0.2–0.5 mm in FDM.
- Holes print slightly small: ream or oversize them.

Print time scales roughly with the number of layers: height ÷ layer height.

## Processes

| Process | Material | Use |
|---|---|---|
| FDM | PLA, PETG, ABS, nylon | quick, cheap prototypes |
| SLA / DLP | resins (incl. biocompatible dental and surgical) | fine detail, surgical guides |
| SLS | nylon powder | strong, no supports |
| Metal (SLM/DMLS) | titanium, steel | patient-specific implants |

## Design for manufacture

Design the production version for its real process:

- **Injection moulding**: uniform walls, draft, ribs, no undercuts if possible.
- **Machining**: inside corner radii ≥ tool radius, standard hole sizes, accessible features.
- **Sheet metal**: bend radii, reliefs, hole distances.
- Fewer parts, standard fasteners, snap fits: **design for assembly**.

## Example

A wrist-splint prototype: export STL at 0.01 mm deviation, orient so the curved shell lies along the build plate (layers follow the bending load), 0.2 mm layers, 20 % infill, PETG. Height 30 mm → 150 layers. The production version will be moulded, so walls are evened out to 2 mm and 1° draft added.

## Recap

- STL quality: chord deviation and angle; watertight; mm units.
- Orientation for strength, surface and supports; 45° overhang rule.
- Layer height, infill, clearances; layers = height / layer height.
- DFM: design for the real process; fewer, standard parts.

## Check yourself

### In which direction is an FDM print weakest?
- [ ] Along the layers
- [x] Between layers (the z direction)
- [ ] It is the same in all directions
Why: Layers bond less strongly than the extruded lines.

### What does "watertight" mean for an STL?
- [x] A closed mesh with no holes or self-intersections
- [ ] Printed in waterproof material
- [ ] A small file
Why: Slicers need a closed volume.

## Final test

### A part is [[h]] mm tall, printed at [[l]] mm layers. How many layers is that?
Given: h = 10..150 step 5; l = one of 0.1, 0.12, 0.15, 0.2, 0.25, 0.3
- [x] [[ceil(h/l - 0.0001)]]
- [ ] [[round(h*l, 2)]]
- [ ] [[h]]
- [ ] [[ceil(h/l/2)]]
Why: $[[h]] / [[l]] \approx [[ceil(h/l - 0.0001)]]$ layers.

### A pin must slide in a printed hole with [[c]] mm diametral clearance. The pin is ⌀[[d]]. What hole size should be modelled?
Given: c = one of 0.2, 0.3, 0.4, 0.5; d = 3..20
- [x] ⌀[[d + c]] mm
- [ ] ⌀[[d]] mm
- [ ] ⌀[[d - c]] mm
- [ ] ⌀[[d + 2*c]] mm
Why: $[[d]] + [[c]] = [[d + c]]$ mm.

### An overhang makes [[a]]° with the vertical. Does it need support (45° rule)?
Given: a = 10..80 step 5
Require: a != 45
- [x] [[if(a > 45, "Yes", "No")]]
- [ ] [[if(a > 45, "No", "Yes")]]
- [ ] Only for SLS
Why: Beyond 45° from vertical, layers have too little below them.

### A part was modelled in inches but read as millimetres. A [[L]] in feature prints at what size?
Given: L = one of 0.5, 1, 1.5, 2, 3, 4
- [x] [[L]] mm, 25.4 × too small (should be [[L*25.4]] mm)
- [ ] [[L*25.4]] mm, correct
- [ ] [[L*2.54]] mm
- [ ] [[round(L/25.4, 3)]] mm
Why: 1 in = 25.4 mm.

### Print time is about [[s]] s per layer. A [[h]] mm part at [[l]] mm layers takes how long?
Given: s = 20..90 step 10; h = 10..100 step 10; l = one of 0.1, 0.2, 0.25
- [x] [[round(h/l*s/3600, 2)]] h
- [ ] [[round(h*l*s/3600, 3)]] h
- [ ] [[round(h/l*s/60, 1)]] h
- [ ] [[round(h*s/3600, 2)]] h
Why: $[[h/l]]$ layers × [[s]] s = [[h/l*s]] s ≈ [[round(h/l*s/3600, 2)]] h.

### What does chord deviation control in STL export?
- [x] The maximum gap between the triangles and the true surface
- [ ] The print speed
- [ ] The material
- [ ] Layer height
Why: Smaller = smoother but bigger file.

### What happens if STL export is too coarse?
- [x] Curves and holes print visibly faceted
- [ ] The part prints too big
- [ ] The file is huge
- [ ] Nothing
Why: Few triangles approximate curves poorly.

### Which process makes patient-specific titanium implants?
- [ ] FDM
- [ ] SLA
- [x] Metal powder-bed fusion (SLM/DMLS)
- [ ] Sheet-metal bending
Why: Lasers melt titanium powder layer by layer.

### Which process needs no support structures?
- [ ] FDM
- [ ] SLA
- [x] SLS
- [ ] DLP
Why: Unsintered powder supports the part.

### Why do printed holes need attention?
- [x] They usually print slightly undersized
- [ ] They print oversized
- [ ] They can't be printed
- [ ] They print square
Why: Model them larger or ream them.

### What is design for manufacture (DFM)?
- [x] Designing a part to suit the process that will make it in volume
- [ ] Making drawings
- [ ] Printing everything
- [ ] Choosing colours
Why: Cheaper, more reliable production.

### Which is a DFM rule for injection moulding?
- [x] Keep wall thickness uniform and add draft
- [ ] Use sharp inside corners
- [ ] Add undercuts everywhere
- [ ] Vary wall thickness widely
Why: Uniform walls cool evenly.

### What is a DFM rule for machining?
- [x] Inside corner radii at least the cutter radius
- [ ] Perfectly sharp inside corners
- [ ] Non-standard hole sizes
- [ ] Hidden features no tool can reach
Why: Round tools leave radii.

### What does infill affect?
- [x] Strength, weight, material and print time
- [ ] Only colour
- [ ] Surface finish only
- [ ] Nothing
Why: Walls plus infill carry the load.

### What does design for assembly aim for?
- [x] Fewer parts, standard fasteners and easy joins like snap fits
- [ ] More parts
- [ ] Custom screws everywhere
- [ ] Welded joints only
Why: Each part adds cost and assembly time.
