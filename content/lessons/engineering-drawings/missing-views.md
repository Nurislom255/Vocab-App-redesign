---
title: Missing views and reading drawings
word: missing view
week: 5
topic: Missing views
tier: full
minutes: 6
---
## Core idea

Given two views of an object, you can usually work out the third. Solving a **missing view** trains the key skill of reading drawings: matching every line and corner across views until the 3D shape is clear.

## Rules that make it work

- **Alignment**: features line up between views. Width is shared by front and top, height by front and side, depth by top and side.
- **Every edge appears in every view**, as a line, a point (if seen end-on) or a hidden line.
- **A surface** appears in each view either as an area (a shape) or as an edge (a line). An area in one view must be a line or a similar shape in the others.
- **Similar shapes**: an inclined flat surface keeps its number of sides in every view where it appears as an area (a pentagon stays a five-sided shape).

## Method

1. Draw light construction boxes for the missing view, using the shared dimensions.
2. Project every corner from the known views (use the 45° mitre line for depth).
3. Number corners in each view to keep track.
4. Join the corners that form edges; decide visible or hidden.
5. Check: every surface makes sense in all three views.

## Reading tricks

- A circle in one view is a hole or cylinder; in the adjacent views it appears as a rectangle (hidden lines for a hole, visible for a boss).
- Two views can match more than one object; the third view removes the doubt. That's why complex parts get three or more views.

## Example

Front view: an L-shape 60 wide and 40 high, with the upright part 20 wide on the left. Top view: a 60 × 30 rectangle with a line 20 from the left. The side view (from the left, first angle on the right) is then a 30 × 40 rectangle with a horizontal line at the step height, visible because the step faces up.

## Recap

- Use alignment of shared dimensions.
- Every edge and surface appears in every view (as line, point, area or hidden).
- Inclined surfaces keep their number of sides.
- Number corners and check every surface in all views.

## Check yourself

### A hole shows as a circle in the top view. How does it appear in the front view?
- [ ] As a circle
- [x] As two hidden lines with a centre line
- [ ] It doesn't appear
Why: Its sides are seen edge-on and hidden inside the part.

### Why can two views be ambiguous?
- [x] Different objects can have the same two views
- [ ] Two views always show everything
- [ ] Views can't be compared
Why: The third view settles it.

## Final test

### An inclined flat face has [[n]] sides in the front view, where it appears as an area. How many sides does it have in the top view, if it appears as an area there?
Given: n = 3..8
- [x] [[n]]
- [ ] [[n + 1]]
- [ ] [[n - 1]]
- [ ] [[2*n]]
Why: Inclined surfaces keep the same number of sides (similar shapes).

### Front view [[w]] wide × [[h]] high; top view [[w]] wide × [[d]] deep. What is the size of the side view?
Given: w = 40..100 step 10; d = 20..60 step 10; h = 20..60 step 10
Require: d != h
- [x] [[d]] wide × [[h]] high
- [ ] [[w]] wide × [[h]] high
- [ ] [[w]] wide × [[d]] high
- [ ] [[h]] wide × [[d]] high
Why: The side view shows depth ([[d]]) and height ([[h]]).

### A [[pick(t, "through hole", "cylindrical boss", "blind hole", "slot")]] appears in the top view. How is it shown in the front view?
Given: t = 0..3
- [x] [[pick(t, "Two hidden lines running the full height, with a centre line", "Visible lines outlining a rectangle above the surface", "Two hidden lines stopping at its depth, with a centre line", "Hidden lines at its sides, running to its depth")]]
- [ ] [[pick(t, "A circle", "Hidden lines only", "A circle with a cross", "Nothing")]]
- [ ] [[pick(t, "Visible lines above the surface", "A circle", "Two hidden lines running the full height", "A circle")]]
Why: [[pick(t, "A through hole's sides are hidden and go all the way", "A boss stands out, so it is visible", "A blind hole stops partway", "A slot's sides are edges seen end-on, hidden inside")]].

### In a three-view drawing, a corner is [[x]] mm from the left in the front view and [[y]] mm from the front edge in the top view. How far from the [[pick(t, "left", "front")]] is it in the [[pick(t, "top view", "side view")]]?
Given: x = 5..80 step 5; y = 5..50 step 5; t = 0..1
Require: x != y
- [x] [[pick(t, x, y)]] mm
- [ ] [[pick(t, y, x)]] mm
- [ ] [[x + y]] mm
Why: [[pick(t, "Width is shared by front and top views", "Depth is shared by top and side views")]].

### Why number the corners when solving a missing view?
- [x] To track which point in one view matches which in another
- [ ] It is required by ISO
- [ ] To count the dimensions
- [ ] To show hidden lines
Why: It prevents mismatched edges.

### A surface appears as a line in one view. What does that mean?
- [ ] It is curved
- [x] It is seen edge-on, perpendicular to that view
- [ ] It is hidden
- [ ] It doesn't exist
Why: Flat surfaces seen edge-on are lines.

### Does every edge appear in every view?
- [x] Yes, as a line, a point, or a hidden line
- [ ] No, only visible ones
- [ ] Only in the front view
- [ ] Only straight edges
Why: Edges don't disappear; they may be hidden or end-on.

### What is the first step in drawing a missing view?
- [ ] Shade it
- [x] Draw light construction boxes using the shared dimensions
- [ ] Add dimensions
- [ ] Hatch it
Why: Boxes fix the outline before details.

### What tool transfers depth between top and side views?
- [x] A 45° mitre line
- [ ] A compass
- [ ] A protractor at 30°
- [ ] A scale rule
Why: It turns horizontal projection lines into vertical ones.

### How do you check a finished missing view?
- [ ] Measure it with a ruler only
- [x] Check every surface makes sense in all three views
- [ ] Compare it with the title block
- [ ] Count the hidden lines
Why: Consistency across views confirms the shape.

### A cylindrical boss shows as a circle in the top view. In the front view it is:
- [x] A rectangle of visible lines
- [ ] Hidden lines
- [ ] A circle
- [ ] Not shown
Why: It stands proud of the surface.

### What does reading a drawing mainly require?
- [ ] Colouring skills
- [x] Matching lines across views to build the 3D shape
- [ ] Knowing the price
- [ ] A CAD program
Why: Views only make sense together.

### Why do complex parts often need more than three views?
- [x] Some features would otherwise be hidden or ambiguous
- [ ] To use more paper
- [ ] ISO requires six
- [ ] Three views are never enough
Why: Extra views or sections clarify.

### What does a small circle drawn in the centre of a larger circle often show in a top view?
- [x] A stepped or counterbored hole
- [ ] A hidden line
- [ ] A dimension
- [ ] A centre line only
Why: Two diameters at different depths.

### Which dimension do the top and side views share?
- [ ] Width
- [ ] Height
- [x] Depth
- [ ] None
Why: Depth is transferred between them with the mitre line.

### A visible line in the front view has no matching line or point in the top view. What does that mean?
- [x] Something is wrong: every edge must appear in every view
- [ ] It is a hidden edge
- [ ] It is a centre line
- [ ] It is normal
Why: Edges always appear, as a line, a point or a hidden line.
