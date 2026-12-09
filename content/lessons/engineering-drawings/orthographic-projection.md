---
title: Orthographic projection
word: orthographic projection
week: 3
topic: Orthographic projection I
tier: full
minutes: 6
---
## Core idea

A 3D object is hard to dimension in a picture, because angles and lengths get distorted. **Orthographic projection** shows it as several flat 2D **views**, each looking straight at one face, with parallel lines of sight. Every view shows true lengths of the faces parallel to it.

## The principal views

Imagine the object inside a glass box and project each face onto the box wall:

- **Front view** (front elevation): the most descriptive side, usually the longest, with the fewest hidden lines.
- **Top view** (plan): looking down.
- **Side view** (end elevation): looking from the left or right.

Three views are usually enough: front, top and one side.

## Which dimensions each view shows

| View | Shows |
|---|---|
| Front | width and height |
| Top | width and depth |
| Side | depth and height |

Each pair of views shares one dimension, so views must line up: the top view sits directly above or below the front view (same width), and the side view sits level with the front view (same height). Projection lines (thin) carry features from view to view. Depth is transferred between top and side views with a 45° **mitre line**.

## Choosing the front view

Pick the view that shows the shape best: the most characteristic outline, the longest side horizontal, the fewest hidden lines, and the part in its natural working position.

## Visualisation

Reading drawings means building the 3D shape in your head: match each line in one view to the corresponding edge in the others. A line in one view can be an edge, the edge view of a surface, or the outline of a curved surface.

## Example

A block 80 wide, 40 deep and 50 high with a 20 × 20 notch at the top front. Front view: an 80 × 50 rectangle with the notch's step visible. Top view: 80 × 40, showing a line where the notch floor is. Side view: 40 × 50 with the step.

## Recap

- Orthographic: parallel projection onto planes, one face per view.
- Front, top and side views; three usually suffice.
- Front = width × height; top = width × depth; side = depth × height.
- Views align; depth transfers through a 45° mitre line.

## Check yourself

### Which two dimensions does the top view show?
- [x] Width and depth
- [ ] Width and height
- [ ] Depth and height
Why: Looking down, you see the footprint.

### How should the front view be chosen?
- [x] The view that shows the shape most clearly, with the fewest hidden lines
- [ ] Always the smallest face
- [ ] Any face at random
Why: It is the main view others are read against.

## Final test

### A block is [[w]] wide, [[d]] deep and [[h]] high. What is the size of the [[pick(t, "front view", "top view", "side view")]]?
Given: w = 40..120 step 10; d = 20..80 step 10; h = 20..80 step 10; t = 0..2
Require: w != d and d != h and w != h
- [x] [[pick(t, w + " × " + h, w + " × " + d, d + " × " + h)]]
- [ ] [[pick(t, w + " × " + d, d + " × " + h, w + " × " + h)]]
- [ ] [[pick(t, d + " × " + h, w + " × " + h, w + " × " + d)]]
Why: [[pick(t, "Front: width × height", "Top: width × depth", "Side: depth × height")]].

### Which dimension do the [[pick(t, "front and top views", "front and side views", "top and side views", "plan and front elevation", "front elevation and end elevation", "plan and end elevation")]] share?
Given: t = 0..5
- [x] [[pick(t, "Width", "Height", "Depth", "Width", "Height", "Depth")]]
- [ ] [[pick(t, "Height", "Depth", "Width", "Height", "Depth", "Width")]]
- [ ] [[pick(t, "Depth", "Width", "Height", "Depth", "Width", "Height")]]
Why: [[pick(t, "Top sits directly above or below the front, same width", "Side sits level with the front, same height", "Depth is passed between them with the mitre line", "The plan is the top view: same width as the front", "The end elevation is the side view: same height as the front", "Plan and end elevation share depth via the mitre line")]].

### A block is [[w]] × [[d]] × [[h]] (width × depth × height). A notch [[a]] wide and [[b]] deep is cut from the top front, through the full width. What is the height of the front view's outline?
Given: w = 60..120 step 10; d = 30..60 step 10; h = 40..80 step 10; a = 10..20 step 5; b = 10..20 step 5
- [x] [[h]]
- [ ] [[h - a]]
- [ ] [[d]]
- [ ] [[w]]
Why: The notch doesn't change the overall height; it only adds lines inside the outline.

### A rectangular block's front view is [[w]] × [[h]] and its side view is [[d]] × [[h]] (mm). What is its volume?
Given: w = 20..100 step 10; d = 10..60 step 10; h = 10..60 step 10
- [x] [[w*d*h]] mm³
- [ ] [[w*h]] mm³
- [ ] [[w*h*h]] mm³
- [ ] [[w*d]] mm³
Why: Front gives width [[w]] and height [[h]]; side gives depth [[d]]: $[[w]] \times [[d]] \times [[h]] = [[w*d*h]]$.

### What are lines of sight like in orthographic projection?
- [x] Parallel to each other and perpendicular to the view plane
- [ ] Meeting at a vanishing point
- [ ] At 30° to the plane
- [ ] Random
Why: That keeps lengths true.

### What is the front view also called?
- [ ] Plan
- [x] Front elevation
- [ ] End elevation
- [ ] Section
Why: Elevations show height.

### What is the top view also called?
- [x] Plan
- [ ] Elevation
- [ ] Auxiliary
- [ ] Isometric
Why: It is the view from above.

### Why must views line up on the sheet?
- [ ] For decoration
- [x] Shared dimensions can be projected directly between them
- [ ] ISO forbids gaps
- [ ] To save paper
Why: Alignment shows how views relate.

### What is the 45° mitre line used for?
- [x] Transferring depth between the top and side views
- [ ] Drawing hidden lines
- [ ] Measuring angles
- [ ] Hatching sections
Why: It turns horizontal projections into vertical ones.

### How many views are usually enough for a simple part?
- [ ] 1
- [ ] 6
- [x] 3
- [ ] 10
Why: Front, top and one side.

### A line in one view can represent:
- [x] An edge, the edge view of a surface, or the limit of a curved surface
- [ ] Only an edge
- [ ] Only a hole
- [ ] A dimension
Why: Read it against the other views.

### What is visualisation in drawing?
- [ ] Colouring the drawing
- [x] Building the 3D shape in your mind from the views
- [ ] Printing the drawing
- [ ] Scaling the drawing
Why: It is the core skill of reading drawings.

### What thin lines carry features from one view to another?
- [x] Projection lines
- [ ] Hidden lines
- [ ] Centre lines
- [ ] Cutting-plane lines
Why: They keep views aligned.

### Which faces show true size in a view?
- [x] Faces parallel to the view plane
- [ ] Faces at an angle
- [ ] All faces
- [ ] None
Why: Inclined faces appear foreshortened.

### Why is the longest side usually drawn horizontally in the front view?
- [ ] It must be by law
- [x] It fits the sheet better and reads naturally
- [ ] It hides more lines
- [ ] It changes the dimensions
Why: Good layout and clarity.

### How many principal views does the glass-box method give in total?
- [ ] 3
- [ ] 4
- [x] 6
- [ ] 8
Why: Front, back, top, bottom, left and right; usually only three are drawn.
