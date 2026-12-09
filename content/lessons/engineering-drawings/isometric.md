---
title: Isometric drawing
word: isometric
week: 6
topic: Isometric drawing
tier: full
minutes: 6
---
## Core idea

Orthographic views are exact but hard to read at a glance. An **isometric** drawing shows the object as a single picture: three faces at once, with the three main edges at 120° to each other. Customers, assemblers and anyone who doesn't read drawings daily understand it immediately.

## Isometric axes

- One axis is **vertical**.
- The other two go off at **30° to the horizontal**, left and right.
- Lines parallel to these axes are **isometric lines**; measure true lengths along them.
- Lines not parallel to an axis (**non-isometric lines**, like a sloped edge) can't be measured directly: locate their two ends with isometric measurements, then join them.

Strictly, a true isometric *projection* shortens each axis to about 82%; an isometric *drawing* uses full lengths, which is simpler and just makes the picture a little larger.

## The box method

Draw an isometric box with the object's overall width, depth and height, then cut away the parts that aren't there, measuring along the axes.

## Isometric circles

A circle on any face appears as an **ellipse**. On paper it is drawn with the **four-centre method**: draw the isometric square (a rhombus) around it, then four arcs from centres found at the rhombus's corners and the midpoints of its sides. The ellipse touches the rhombus at the midpoint of each side. In a full-size isometric drawing, the ellipse's major axis is about 1.22 × the circle's diameter and its minor axis about 0.71 ×.

## Hidden lines

Hidden lines are normally **left out** of isometric drawings; the picture shows what is visible.

## From orthographic to isometric

1. Read the overall sizes from the views.
2. Draw the enclosing box on isometric axes.
3. Transfer each feature's position along the axes.
4. Add circles as isometric ellipses; darken visible edges.

## Example

A block 60 wide, 40 deep, 30 high with a 45° chamfer of 10 mm along one top edge. Draw the 60 × 40 × 30 box. The chamfer's ends are 10 mm along the top and 10 mm down the side, both measured on isometric lines; the sloping chamfer edge joins them as a non-isometric line.

## Recap

- Axes: vertical and two at 30° to horizontal, 120° apart.
- Measure only along isometric lines; join points for sloped edges.
- Box method; circles become four-centre ellipses.
- Hidden lines are usually omitted.

## Check yourself

### At what angle to the horizontal are the two receding isometric axes?
- [x] 30°
- [ ] 45°
- [ ] 60°
Why: Vertical plus two 30° axes give 120° between all three.

### How does a circle on a face appear in isometric?
- [ ] As a circle
- [x] As an ellipse
- [ ] As a square
Why: The face is seen at an angle.

## Final test

### A block is [[w]] × [[d]] × [[h]] mm. In an isometric drawing (full scale), how long is the [[pick(t, "vertical edge", "width edge", "depth edge")]]?
Given: w = 20..100 step 10; d = 20..80 step 10; h = 10..60 step 10; t = 0..2
Require: w != d and d != h and w != h
- [x] [[pick(t, h, w, d)]] mm
- [ ] [[pick(t, w, d, h)]] mm
- [ ] [[round(pick(t, h, w, d)*0.82, 1)]] mm
Why: Isometric drawings use true lengths along each axis.

### An isometric projection shortens axes to about 82%. How long is a [[L]] mm edge in true isometric projection?
Given: L = 20..200 step 10
- [x] [[round(L*0.82, 1)]] mm
- [ ] [[L]] mm
- [ ] [[round(L/0.82, 1)]] mm
- [ ] [[round(L*0.5, 1)]] mm
Why: $[[L]] \times 0.82 \approx [[round(L*0.82, 1)]]$ mm.

### A chamfer cuts [[a]] mm along the top and [[b]] mm down the side of a block. How long is the chamfer edge in reality?
Given: a = 5..20; b = 5..20
- [x] [[round(sqrt(a^2 + b^2), 1)]] mm
- [ ] [[a + b]] mm
- [ ] [[max(a, b)]] mm
- [ ] [[round((a + b)/2, 1)]] mm
Why: It is the hypotenuse: $\sqrt{[[a]]^2 + [[b]]^2} \approx [[round(sqrt(a^2 + b^2), 1)]]$ mm. In isometric it is a non-isometric line, so its drawn length isn't true.

### A circle of diameter [[D]] mm is drawn on an isometric face. What size rhombus encloses it?
Given: D = 10..80 step 5
- [x] Sides of [[D]] mm
- [ ] Sides of [[D/2]] mm
- [ ] Sides of [[2*D]] mm
- [ ] Sides of [[round(D*0.82, 1)]] mm
Why: The isometric square around a circle has sides equal to the diameter.

### A hole of diameter [[D]] mm is drawn on a face of a full-size isometric drawing. About how long is the ellipse's major axis?
Given: D = 10..80 step 5
- [x] [[round(1.22*D, 1)]] mm
- [ ] [[D]] mm
- [ ] [[round(0.71*D, 1)]] mm
- [ ] [[round(0.82*D, 1)]] mm
Why: Major ≈ 1.22 × [[D]] = [[round(1.22*D, 1)]] mm; the minor axis is ≈ [[round(0.71*D, 1)]] mm.

### What is an isometric line?
- [x] A line parallel to one of the isometric axes
- [ ] Any sloping line
- [ ] A hidden line
- [ ] A centre line
Why: Only these can be measured directly.

### How is a sloped (non-isometric) edge drawn?
- [ ] Measured at its true length
- [x] Locate both ends with isometric measurements, then join them
- [ ] Drawn at 45°
- [ ] Left out
Why: Its drawn length isn't its true length.

### Are hidden lines usually shown in isometric drawings?
- [ ] Yes, always
- [x] No, they are normally left out
- [ ] Only for holes
- [ ] Only in third angle
Why: The picture shows what is visible.

### What is the box method?
- [x] Draw the overall enclosing box, then cut away what isn't part of the object
- [ ] Draw a box around the title block
- [ ] Draw each face as a square
- [ ] Draw in a perspective box
Why: It keeps proportions right.

### What is the four-centre method for?
- [ ] Locating holes
- [x] Drawing isometric ellipses with four arcs
- [ ] Finding the centre of a line
- [ ] Hatching
Why: It approximates the ellipse quickly.

### Who benefits most from an isometric drawing?
- [x] People who need to understand the shape at a glance
- [ ] Only machinists
- [ ] Only CAD software
- [ ] Nobody
Why: A single picture is intuitive.

### Which axis is vertical in isometric?
- [x] The height axis
- [ ] The width axis
- [ ] The depth axis
- [ ] None
Why: Heights are drawn straight up.

### Where does an isometric ellipse touch its rhombus?
- [ ] At the corners
- [x] At the midpoint of each side
- [ ] Nowhere
- [ ] At one corner only
Why: Like a circle touching its square.

### How many faces of a box does an isometric drawing show?
- [ ] One
- [ ] Two
- [x] Three
- [ ] Six
Why: Top and two sides.

### What angle separates the three isometric axes?
- [ ] 90°
- [x] 120°
- [ ] 60°
- [ ] 45°
Why: Three equal angles round a point: 360° / 3.
