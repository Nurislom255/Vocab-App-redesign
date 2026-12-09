---
title: Sectional views
word: sectional view
week: 9
topic: Sectional views
tier: full
minutes: 6
---
## Core idea

When a part has complicated insides, hidden lines pile up and become unreadable. A **sectional view** imagines the part cut by a plane and the front piece removed, so the inside is drawn with visible lines. Cut material is shown with **hatching**.

## Cutting plane and hatching

- The **cutting-plane line** (chain, thick at the ends and at changes of direction) shows where the cut is, with arrows pointing in the **viewing direction** and letters: *SECTION A–A*.
- **Hatching**: thin lines at **45°**, evenly spaced (about 2–4 mm), only where solid material was cut. Holes and empty spaces are not hatched.
- One part is hatched the same way in every section. Adjacent parts in an assembly get different angles or spacing.
- Hidden lines are usually left out of sections.

## Types of section

- **Full section**: the plane cuts right through; the whole view is in section.
- **Half section**: for symmetric parts, a quarter is removed: half the view shows outside, half inside, divided by a centre line.
- **Offset section**: the cutting plane steps to pass through features that aren't in line; the steps aren't drawn in the section.
- **Broken-out section**: a small area is broken away with a freehand line to show one internal feature.
- **Revolved section**: a cross-section turned 90° and drawn on top of the view, for arms, ribs and spokes.
- **Removed section**: like revolved but drawn elsewhere on the sheet, often enlarged.

## What is not sectioned

By convention, some parts are **not hatched** even when the plane passes along them: shafts, bolts, nuts, pins, keys, rivets, balls, and thin ribs and webs cut lengthwise. Hatching them would suggest a solid that isn't there.

## Example

A pulley: the outside is plain, but the hub has a keyway and a stepped bore. A full section A–A through the axis shows the stepped bore and keyway as visible lines; the rim and hub are hatched at 45°; the bore is left white; the arms (cut lengthwise) are left unhatched.

## Recap

- A section removes material in front of a cutting plane to show the inside.
- Hatching: thin, 45°, only cut solid material.
- Full, half, offset, broken-out, revolved, removed sections.
- Shafts, fasteners and lengthwise ribs are not hatched.

## Check yourself

### What does hatching show in a section?
- [x] Solid material that the cutting plane passes through
- [ ] Holes
- [ ] Hidden lines
Why: Empty spaces stay unhatched.

### Which section suits a symmetric part, showing inside and outside in one view?
- [ ] Offset section
- [x] Half section
- [ ] Revolved section
Why: Half shows the outside, half the inside.

## Final test

### Which section type fits [[pick(t, "showing a single keyway on a long shaft", "a cylinder that is symmetrical, inside and outside in one view", "holes that are not in a straight line", "the cross-section of a spoke drawn on the view itself", "cutting completely through a valve body", "an enlarged cross-section drawn elsewhere on the sheet")]]?
Given: t = 0..5
- [x] [[pick(t, "Broken-out section", "Half section", "Offset section", "Revolved section", "Full section", "Removed section")]]
- [ ] [[pick(t, "Full section", "Offset section", "Half section", "Removed section", "Half section", "Revolved section")]]
- [ ] [[pick(t, "Revolved section", "Full section", "Removed section", "Offset section", "Broken-out section", "Broken-out section")]]
Why: [[pick(t, "A small break shows one local feature", "Symmetric parts can show half and half", "The plane steps through features out of line", "The section is turned and drawn in place", "The plane cuts right through", "Removed sections are drawn away from the view")]].

### Is [[pick(t, "a shaft cut along its axis", "a bolt in an assembly section", "a rib cut lengthwise", "a cast housing wall", "a flange cut across", "a key in its keyway", "a ball in a bearing", "a gear's solid hub")]] hatched in a section?
Given: t = 0..7
- [x] [[pick(t, "No", "No", "No", "Yes", "Yes", "No", "No", "Yes")]]
- [ ] [[pick(t, "Yes", "Yes", "Yes", "No", "No", "Yes", "Yes", "No")]]
- [ ] Only in third angle
Why: [[pick(t, "Shafts cut lengthwise are not hatched", "Fasteners are not hatched", "Thin ribs cut lengthwise are not hatched", "Solid walls cut by the plane are hatched", "Solid material cut across is hatched", "Keys are not hatched", "Balls are not hatched", "Solid material is hatched")]].

### Hatch lines at 45° are spaced [[p]] mm apart (measured square to the lines). How far apart are they along a horizontal line?
Given: p = one of 1.5, 2, 2.5, 3, 3.5, 4
- [x] [[round(p*sqrt(2), 2)]] mm
- [ ] [[p]] mm
- [ ] [[round(p/sqrt(2), 2)]] mm
- [ ] [[2*p]] mm
Why: Along a horizontal line the gap is $[[p]] / \sin 45° = [[p]]\sqrt{2} \approx [[round(p*sqrt(2), 2)]]$ mm.

### A half section shows a part of diameter [[D]] mm with a bore of [[d]] mm. What wall thickness appears hatched on the sectioned side?
Given: D = 40..120 step 10; d = 10..30 step 5
- [x] [[(D - d)/2]] mm
- [ ] [[D - d]] mm
- [ ] [[D/2]] mm
- [ ] [[d/2]] mm
Why: Wall = $([[D]] - [[d]]) / 2 = [[(D - d)/2]]$ mm.

### At what angle is general hatching drawn?
- [ ] 30°
- [x] 45°
- [ ] 60°
- [ ] 90°
Why: Unless that would run parallel to an outline.

### What does the arrow on a cutting-plane line show?
- [x] The direction in which the section is viewed
- [ ] Where to start drilling
- [ ] The scale
- [ ] The material
Why: The removed part is on the other side.

### How are two touching parts hatched in an assembly section?
- [ ] Identically
- [x] At different angles or spacing
- [ ] Not at all
- [ ] In colour
Why: So the boundary between them is clear.

### Are hidden lines usually shown in a section?
- [ ] Yes, always
- [x] No, normally omitted
- [ ] Only in half sections
- [ ] Only for holes
Why: The section already shows the inside.

### In an offset section, are the steps of the cutting plane drawn in the section view?
- [ ] Yes, as thick lines
- [x] No
- [ ] Only with hatching
- [ ] As hidden lines
Why: The view is drawn as if the plane were flat.

### What line divides the inside and outside halves of a half section?
- [x] A centre line
- [ ] A thick line
- [ ] A hidden line
- [ ] No line
Why: The axis of symmetry.

### How is a broken-out section bounded?
- [ ] By a centre line
- [x] By a freehand break line
- [ ] By a thick chain line
- [ ] By hatching
Why: It shows where material was broken away.

### What is a revolved section?
- [x] A cross-section rotated 90° and drawn on the view
- [ ] A section viewed from below
- [ ] A section of a revolving part only
- [ ] A section with no hatching
Why: Good for arms, ribs and spokes.

### Why aren't shafts hatched when cut lengthwise?
- [ ] They are hollow
- [x] Hatching would add nothing and could mislead about their shape
- [ ] They are too small
- [ ] Standards forbid drawing shafts
Why: Solid round parts are clear without it.

### What label goes with a section view?
- [x] SECTION A–A, matching the letters on the cutting plane
- [ ] Only the scale
- [ ] The material
- [ ] The date
Why: It links the view to its cutting plane.

### What is the main reason to use a section view?
- [ ] To show the outside more clearly
- [x] To replace confusing hidden lines with clear visible inside detail
- [ ] To save ink
- [ ] To show dimensions only
Why: Complex interiors become readable.

### What line type marks the cutting plane?
- [ ] Dashed thin
- [x] Chain line, thick at the ends and at changes of direction
- [ ] Continuous thick
- [ ] Freehand
Why: It shows exactly where the cut is.
