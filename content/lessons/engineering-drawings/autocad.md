---
title: Introduction to AutoCAD
word: layer
week: 13
topic: Introduction to AutoCAD
tier: full
minutes: 6
---
## Core idea

**AutoCAD** draws the same 2D drawings you made by hand, but exactly, editably and reusably. You give **commands** and pick points; the drawing is stored as geometry at **real size**, and organised on **layers**.

## Interface

The ribbon (tools), the drawing area (**model space**), the **command line** at the bottom (type commands and read prompts), the status bar (snaps and modes), and **layouts** (paper space) for printing with a title block.

## Entering points

- **Absolute**: `x,y` from the origin, e.g. `50,20`.
- **Relative**: `@dx,dy` from the last point, e.g. `@40,0`.
- **Polar**: `@distance<angle`, e.g. `@30<90` (30 mm straight up). Angles are measured anticlockwise from the positive x-axis.
- **Object snaps** (OSNAP) lock onto exact points: endpoint, midpoint, centre, intersection, tangent. **Ortho** (F8) forces horizontal and vertical lines.

## Draw and modify commands

| Draw | Modify |
|---|---|
| LINE, CIRCLE, ARC, RECTANG, POLYGON, POLYLINE | MOVE, COPY, ROTATE, MIRROR, SCALE |
| HATCH, TEXT | TRIM, EXTEND, OFFSET, FILLET, CHAMFER, ARRAY |

OFFSET makes parallel copies at a set distance; FILLET rounds a corner with a radius; ARRAY repeats objects in rows or round a centre.

## Layers

Put each kind of line on its own layer, with its colour, **linetype** and **lineweight**: Outline (continuous, 0.5), Hidden (dashed, 0.25), Centre (chain, 0.25), Dimensions, Hatch, Text. Layers can be switched off or locked, and a change to a layer's properties updates everything on it.

## Dimensioning in CAD

DIMLINEAR, DIMALIGNED, DIMRADIUS, DIMDIAMETER and DIMANGULAR measure the geometry directly, so the numbers are always right if the geometry is drawn at true size. A **dimension style** sets arrow size, text height and units for the whole drawing.

## Example

Draw a 100 × 60 plate with four ⌀10 holes 15 mm in from each edge: RECTANG from `0,0` to `@100,60`; CIRCLE centre `15,15` radius 5; ARRAY rectangular 2 × 2 with spacing 70 and 30; put centre lines on the Centre layer; DIMLINEAR the overall sizes and DIMDIAMETER one hole with the note `4×`.

## Recap

- Draw at real size in model space; print from layouts.
- Absolute `x,y`, relative `@dx,dy`, polar `@d<angle`.
- Snaps and Ortho for accuracy; modify commands save work.
- Layers set linetype and lineweight; DIM commands measure geometry.

## Check yourself

### What does `@30<90` mean?
- [x] 30 mm from the last point, straight up
- [ ] The point (30, 90)
- [ ] 90 mm at 30°
Why: Polar: distance < angle, angles anticlockwise from +x.

### Why use layers?
- [x] To group objects with their own linetype, colour and lineweight, and control them together
- [ ] To make the file smaller
- [ ] To add 3D depth
Why: Hidden lines on a Hidden layer, and so on.

## Final test

### From (0, 0), you type `@[[a]],[[b]]` then `@[[c]],[[d]]`. Where is the last point?
Given: a = -50..50 step 5; b = -50..50 step 5; c = -50..50 step 5; d = -50..50 step 5
- [x] ([[a + c]], [[b + d]])
- [ ] ([[c]], [[d]])
- [ ] ([[a]], [[b]])
- [ ] ([[a*c]], [[b*d]])
Why: Relative moves add: ([[a]] + [[c]], [[b]] + [[d]]).

### From (0, 0), you type `@[[r]]<[[t]]`. Where does the point land?
Given: r = 10..100 step 10; j = 0..3; t = pick(j, 0, 90, 180, 270)
- [x] ([[pick(j, r, 0, -r, 0)]], [[pick(j, 0, r, 0, -r)]])
- [ ] ([[pick(j, 0, r, 0, -r)]], [[pick(j, r, 0, -r, 0)]])
- [ ] ([[r]], [[t]])
Why: Angle [[t]]° anticlockwise from +x, distance [[r]].

### From (0, 0), you type `@[[r]]<[[t]]`. What is the x-coordinate (to 1 decimal)?
Given: r = 10..100 step 10; t = one of 30, 45, 60, 120, 150
- [x] [[round(r*cos(t*pi/180), 1)]]
- [ ] [[round(r*sin(t*pi/180), 1)]]
- [ ] [[r]]
- [ ] [[round(-r*cos(t*pi/180), 1)]]
Why: $x = [[r]] \cos [[t]]° \approx [[round(r*cos(t*pi/180), 1)]]$.

### A rectangular ARRAY has [[m]] rows and [[n]] columns. How many copies of the object result (including the original)?
Given: m = 1..6; n = 2..8
- [x] [[m*n]]
- [ ] [[m + n]]
- [ ] [[m*n - 1]]
- [ ] [[2*(m + n)]]
Why: $[[m]] \times [[n]] = [[m*n]]$.

### A line from ([[x1]], [[y1]]) to ([[x2]], [[y2]]) is drawn. What length does DIMALIGNED show?
Given: x1 = 0..20; y1 = 0..20; u = one of 3, 6, 9, 12; v = one of 4, 8, 12, 16; x2 = x1 + u; y2 = y1 + v
- [x] [[round(sqrt(u^2 + v^2), 2)]]
- [ ] [[u + v]]
- [ ] [[u]]
- [ ] [[v]]
Why: True length: $\sqrt{[[u]]^2 + [[v]]^2} = [[round(sqrt(u^2 + v^2), 2)]]$ (DIMLINEAR would give only [[u]] or [[v]]).

### What is model space?
- [x] Where geometry is drawn at real size
- [ ] The printing sheet
- [ ] The command line
- [ ] A layer
Why: Layouts (paper space) arrange it for printing.

### What does OFFSET do?
- [ ] Moves an object
- [x] Makes a parallel copy at a set distance
- [ ] Deletes an object
- [ ] Rounds a corner
Why: Useful for walls, outlines and margins.

### What does TRIM do?
- [x] Cuts objects back to a cutting edge
- [ ] Extends lines
- [ ] Rounds corners
- [ ] Copies objects
Why: EXTEND does the opposite.

### What does FILLET do?
- [ ] Makes a straight bevel
- [x] Joins two lines with an arc of a given radius
- [ ] Hatches an area
- [ ] Changes a layer
Why: CHAMFER makes the straight bevel.

### What does Ortho mode do?
- [x] Forces lines to be horizontal or vertical
- [ ] Turns on 3D
- [ ] Snaps to midpoints
- [ ] Prints the drawing
Why: F8 toggles it.

### What is an object snap?
- [ ] A screenshot
- [x] A lock onto an exact point of existing geometry, like an endpoint or centre
- [ ] A type of layer
- [ ] A dimension style
Why: It makes geometry connect exactly.

### Why must geometry be drawn at real size in CAD?
- [x] So DIM commands report correct values automatically
- [ ] Because printers require it
- [ ] To save memory
- [ ] It doesn't matter
Why: The scale is applied only when printing.

### What does a dimension style set?
- [x] Arrow size, text height, units and similar settings for all dimensions
- [ ] The paper size
- [ ] The layer colours
- [ ] The projection system
Why: It keeps dimensions consistent.

### Which layer should hidden lines go on?
- [ ] Outline
- [x] A Hidden layer with a dashed linetype
- [ ] Dimensions
- [ ] Text
Why: Each line type has its layer.

### What does MIRROR do?
- [x] Makes a reflected copy about a line
- [ ] Rotates by 180°
- [ ] Scales by −1 in size only
- [ ] Deletes half the drawing
Why: Ideal for symmetric parts.
