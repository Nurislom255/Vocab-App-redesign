---
title: First- and third-angle projection
word: first-angle projection
week: 4
topic: Orthographic projection II
tier: full
minutes: 6
---
## Core idea

The views are the same in both systems; what differs is **where each view is placed** on the sheet. **First-angle projection** (used in Europe and much of Asia, including ISO and GOST practice) and **third-angle projection** (USA, Canada) put the side and top views on opposite sides of the front view. The **projection symbol** in the title block tells the reader which one is used.

## First angle

The object sits between you and the plane; each view is projected *through* the object onto the plane behind it.

- Top view (plan) goes **below** the front view.
- The view from the **left** goes on the **right** of the front view.

## Third angle

The plane sits between you and the object, like looking through a window.

- Top view goes **above** the front view.
- The view from the **left** goes on the **left** of the front view.

Memory aid: in third angle, each view is placed on the side you looked from.

## The symbol

A truncated cone drawn in two views: its side view (a trapezoid) and its end view (two concentric circles). In **first angle** the circles are to the **right** of the trapezoid; in **third angle** they are to the **left**.

## Hidden and centre lines

- **Hidden lines** (thin dashes) show edges behind visible surfaces. Dashes should start and end touching the lines they meet, and a hidden line shouldn't continue a visible line without a gap.
- **Centre lines** (thin chain) mark the axes of holes and cylinders and the centres of arcs; in the circular view two centre lines cross at the centre, extending a little beyond the circle.
- When lines coincide, the priority is: visible, then hidden, then centre line.

## Example

A part drawn in first angle: front view in the middle, plan underneath, left-side view on the right. The same part in third angle: plan on top, left-side view on the left. A reader who confuses the two would machine a mirror-image part.

## Recap

- Same views, different positions.
- First angle: plan below, left view on the right.
- Third angle: plan above, left view on the left.
- Always draw the projection symbol; visible > hidden > centre line.

## Check yourself

### In first-angle projection, where does the plan go?
- [ ] Above the front view
- [x] Below the front view
- [ ] To the right of the front view
Why: The object is projected through onto the plane below.

### Which system is standard in the USA?
- [ ] First angle
- [x] Third angle
- [ ] Neither
Why: Third angle is used in North America.

## Final test

### In [[pick(t, "first", "third")]]-angle projection, where is the [[pick(v, "top view (plan)", "view from the left", "view from the right", "view from below")]] placed relative to the front view?
Given: t = 0..1; v = 0..3
- [x] [[pick(t, pick(v, "Below", "On the right", "On the left", "Above"), pick(v, "Above", "On the left", "On the right", "Below"))]]
- [ ] [[pick(t, pick(v, "Above", "On the left", "On the right", "Below"), pick(v, "Below", "On the right", "On the left", "Above"))]]
- [ ] Behind it
Why: [[pick(t, "First angle places each view on the opposite side from where it was seen", "Third angle places each view on the side it was seen from")]].

### In the projection symbol, the circles are to the [[pick(t, "right", "left")]] of the trapezoid. Which system is it?
Given: t = 0..1; s = 0..1
- [x] [[pick(t, "First angle", "Third angle")]][[pick(s, "", " projection")]]
- [ ] [[pick(t, "Third angle", "First angle")]][[pick(s, "", " projection")]]
- [ ] Isometric[[pick(s, "", " projection")]]
Why: First angle: circles on the right; third angle: circles on the left.

### The front view's centre is at height [[y]] mm on the sheet. The plan's centre is [[g]] mm away vertically. In [[pick(t, "first", "third")]]-angle projection, at what height is the plan's centre?
Given: y = 120..200 step 10; g = 60..110 step 10; t = 0..1
- [x] [[pick(t, y - g, y + g)]] mm
- [ ] [[pick(t, y + g, y - g)]] mm
- [ ] [[y]] mm
Why: [[pick(t, "First angle puts the plan below the front view", "Third angle puts the plan above the front view")]].

### The front view's centre is at [[x]] mm from the sheet's left edge. The view from the left is drawn [[g]] mm away. In [[pick(t, "first", "third")]]-angle projection, where is its centre?
Given: x = 150..250 step 10; g = 80..140 step 10; t = 0..1
- [x] [[pick(t, x + g, x - g)]] mm from the left edge
- [ ] [[pick(t, x - g, x + g)]] mm from the left edge
- [ ] [[x]] mm from the left edge
Why: [[pick(t, "First angle: the left view goes on the right", "Third angle: the left view goes on the left")]].

### Where is first-angle projection mainly used?
- [x] Europe and much of Asia (ISO, GOST)
- [ ] Only the USA
- [ ] Only in architecture
- [ ] Nowhere today
Why: Third angle is mainly North American.

### What does the projection symbol look like?
- [ ] A circle with a cross
- [x] A truncated cone shown as a trapezoid and two concentric circles
- [ ] A triangle
- [ ] An arrow
Why: Its arrangement shows first or third angle.

### In third-angle projection, where is the plan?
- [x] Above the front view
- [ ] Below the front view
- [ ] To the left
- [ ] It isn't drawn
Why: You look down, so it goes on top.

### What is drawn with thin dashes?
- [ ] Visible edges
- [x] Hidden edges
- [ ] Centre lines
- [ ] Dimension lines
Why: They show edges behind surfaces.

### Where do centre lines go?
- [x] On the axes of holes and cylinders and through arc centres
- [ ] Around the border
- [ ] On every visible edge
- [ ] Only in sections
Why: They locate circular features.

### How should centre lines end at a circle?
- [ ] Exactly at the circle
- [x] A little beyond the circle
- [ ] Far beyond, to the sheet edge
- [ ] Inside the circle
Why: A short extension makes the centre clear.

### Do the views themselves change between first and third angle?
- [ ] Yes, completely
- [x] No; only their positions change
- [ ] Only the front view changes
- [ ] They become isometric
Why: Each view looks the same; it just moves.

### In first angle, where is the view seen from the left?
- [x] To the right of the front view
- [ ] To the left of the front view
- [ ] Above the front view
- [ ] Below the front view
Why: It is projected through the object to the far side.

### What should happen where a hidden line meets a visible line end-on?
- [ ] They should overlap
- [x] Leave a small gap so the hidden line doesn't look like a continuation
- [ ] Draw a thick dot
- [ ] Nothing special
Why: The gap shows where the visible edge ends.

### Why must the projection system be stated on every drawing?
- [x] The same views placed differently would otherwise be misread
- [ ] It sets the scale
- [ ] It names the material
- [ ] It is decoration
Why: A misread drawing gives a mirrored part.

### Which memory aid fits third angle?
- [ ] Views go to the opposite side
- [x] Each view goes on the side you looked from
- [ ] All views go above
- [ ] All views go to the right
Why: Like looking through a glass box from outside.

### Which line type has the lowest priority when lines coincide?
- [ ] Visible
- [ ] Hidden
- [x] Centre line
- [ ] Outline
Why: Visible > hidden > centre.

### A hidden line, a visible line and a centre line fall in the same place. Which is drawn?
- [x] The visible line
- [ ] The hidden line
- [ ] The centre line
- [ ] All three, offset slightly
Why: Priority is visible, then hidden, then centre.

### What happens if a first-angle drawing is read as third angle?
- [x] The part is read as a mirror image
- [ ] Nothing; the systems are identical
- [ ] It comes out twice as big
- [ ] Hidden lines disappear
Why: Views swap sides across the front view.
