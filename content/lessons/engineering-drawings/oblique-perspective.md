---
title: Oblique and perspective drawing
word: perspective
week: 7
topic: Oblique and perspective
tier: full
minutes: 6
---
## Core idea

Two more ways to show an object as a picture. **Oblique** drawing keeps the front face true shape and adds depth at an angle: quick, and ideal when the front has circles. **Perspective** drawing makes things shrink with distance toward **vanishing points**, as the eye and the camera see them: the most realistic, but sizes can't be measured directly.

## Oblique drawing

- Draw the front face **true shape and size**, exactly as in the front view: circles stay circles.
- Receding lines go back at an angle, usually **45°** (sometimes 30° or 60°).
- **Cavalier oblique**: depth at full length. Looks too deep.
- **Cabinet oblique**: depth at **half** length. Looks more natural, and is the usual choice.

Rule: put the face with the most circles or the most complex outline at the front, and put the longest dimension across the page, so distortion is least.

## Perspective drawing

- The **horizon line** is at the viewer's eye level.
- Parallel lines going away from the viewer meet at a **vanishing point** on the horizon.
- **One-point perspective**: the front face is flat to the viewer; depth lines meet at one point (a corridor, a road).
- **Two-point perspective**: the object is seen corner-on; each set of horizontal edges goes to its own vanishing point; verticals stay vertical.
- **Three-point** adds a third vanishing point for vertical lines (tall buildings seen from below).

Objects above the horizon show their underside; below it, their top.

## Choosing a pictorial method

| Method | Measure on it? | Best for |
|---|---|---|
| Isometric | yes, along axes | general technical pictures |
| Oblique | front true; depth scaled | parts with circles on one face |
| Perspective | no | presentations, realism |

## Example

A flange 80 mm in diameter and 20 mm thick with four holes. In cabinet oblique, the front face is drawn as true circles, and the 20 mm thickness goes back at 45° as 10 mm. In isometric, every circle would need an ellipse.

## Recap

- Oblique: true front face, receding lines at 45°.
- Cavalier = full depth; cabinet = half depth.
- Perspective: horizon at eye level; parallel lines meet at vanishing points.
- One-, two- and three-point perspective.

## Check yourself

### In cabinet oblique, how is depth drawn?
- [ ] Full length
- [x] Half length
- [ ] Not at all
Why: Halving makes it look natural.

### Where do parallel receding lines meet in perspective?
- [x] At a vanishing point on the horizon
- [ ] At the title block
- [ ] They never meet
Why: That is how distance is shown.

## Final test

### A part is [[d]] mm deep. How long is the receding edge in [[pick(t, "cavalier", "cabinet")]] oblique?
Given: d = 20..200 step 10; t = 0..1
- [x] [[pick(t, d, d/2)]] mm
- [ ] [[pick(t, d/2, d)]] mm
- [ ] [[2*d]] mm
- [ ] [[round(d*0.82, 1)]] mm
Why: [[pick(t, "Cavalier uses full depth", "Cabinet uses half depth")]].

### A hole of [[D]] mm diameter is on the front face of an oblique drawing. How is it drawn?
Given: D = 5..60 step 5
- [x] A true circle of [[D]] mm diameter
- [ ] An ellipse [[D]] mm long
- [ ] A circle of [[D/2]] mm diameter
- [ ] It is left out
Why: The front face of an oblique drawing is true shape.

### Which perspective is [[pick(t, "a long straight corridor seen head-on", "a box seen corner-on at eye level", "a skyscraper seen from the street below", "railway tracks running straight away from you", "a house drawn from one corner")]]?
Given: t = 0..4
- [x] [[pick(t, "One-point", "Two-point", "Three-point", "One-point", "Two-point")]]
- [ ] [[pick(t, "Two-point", "Three-point", "One-point", "Two-point", "Three-point")]]
- [ ] [[pick(t, "Three-point", "One-point", "Two-point", "Three-point", "One-point")]]
Why: [[pick(t, "Front flat to the viewer, one vanishing point", "Corner-on with verticals upright: two points", "Vertical lines also converge: three points", "All lines go to one point", "Corner-on view: two points")]].

### A box of depth [[d]] mm is drawn in cabinet oblique at 45°. How far right does the back corner sit from the front corner?
Given: d = 20..100 step 10
- [x] [[round(d/2*cos(pi/4), 1)]] mm
- [ ] [[d]] mm
- [ ] [[round(d*cos(pi/4), 1)]] mm
- [ ] [[d/2]] mm
Why: Half depth [[d/2]] mm at 45°: horizontal shift $[[d/2]] \cos 45° \approx [[round(d/2*cos(pi/4), 1)]]$ mm.

### Which pictorial method should you choose for [[pick(t, "a gear blank with many circles on its face", "a sales brochure image of a new machine", "a measurable general picture of a bracket", "a pulley drawn quickly by hand")]]?
Given: t = 0..3
- [x] [[pick(t, "Oblique", "Perspective", "Isometric", "Oblique")]]
- [ ] [[pick(t, "Perspective", "Isometric", "Perspective", "Perspective")]]
- [ ] [[pick(t, "Isometric", "Oblique", "Oblique", "Isometric")]]
Why: [[pick(t, "Circles stay circles on the oblique front face", "Perspective looks most realistic", "Isometric can be measured along its axes", "Oblique keeps the pulley's circular face true")]].

### In oblique drawing, what is true shape?
- [x] The front face
- [ ] The top face
- [ ] The side face
- [ ] No face
Why: It is drawn exactly as the front view.

### What angle is usually used for receding lines in oblique?
- [ ] 30°
- [x] 45°
- [ ] 90°
- [ ] 10°
Why: 45° is standard; 30° and 60° are also used.

### Why does cavalier oblique look distorted?
- [x] Depth drawn at full length looks too deep
- [ ] Circles become ellipses
- [ ] It has no depth
- [ ] It uses vanishing points
Why: Our eyes expect receding lines to look shorter.

### Where is the horizon line in perspective?
- [ ] At the top of the sheet
- [x] At the viewer's eye level
- [ ] At the object's base
- [ ] Anywhere
Why: Vanishing points lie on it.

### In two-point perspective, how are vertical edges drawn?
- [x] Vertical
- [ ] Toward a vanishing point
- [ ] At 45°
- [ ] At 30°
Why: Only three-point perspective tilts verticals.

### Can you measure sizes directly on a perspective drawing?
- [ ] Yes, everywhere
- [x] No, sizes shrink with distance
- [ ] Only depth
- [ ] Only along 30° lines
Why: Lengths depend on distance from the viewer.

### An object below the horizon line shows:
- [x] Its top
- [ ] Its underside
- [ ] Only its front
- [ ] Nothing
Why: You look down on it.

### Which face should go at the front in oblique?
- [x] The one with the most circles or most complex outline
- [ ] The simplest face
- [ ] The back face
- [ ] Any face
Why: It is the only face drawn without distortion.

### What is a vanishing point?
- [x] The point where parallel receding lines appear to meet
- [ ] The centre of a circle
- [ ] The title block corner
- [ ] A hidden line
Why: It creates the sense of depth.

### What does three-point perspective add?
- [x] A third vanishing point for vertical lines
- [ ] A third horizon
- [ ] Hidden lines
- [ ] True lengths
Why: Used for tall objects seen from above or below.
