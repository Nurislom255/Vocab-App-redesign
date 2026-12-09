---
title: Drawing standards, lines and scales
word: title block
week: 1
topic: Introduction and standards
tier: full
minutes: 6
---
## Core idea

An engineering drawing is a contract: a workshop anywhere in the world must make exactly the part the designer meant. That only works if everyone follows the same **standards** (ISO, and GOST conventions locally) for paper, lines, lettering, scales and the **title block**.

## Paper sizes

The ISO A series halves at each step: **A0** is 1 m² (841 × 1189 mm), **A1** 594 × 841, **A2** 420 × 594, **A3** 297 × 420, **A4** 210 × 297 mm. Each size is the one above it cut in half across its long side, so the side ratio stays $1 : \sqrt{2}$.

## Line types

| Line | Look | Use |
|---|---|---|
| Continuous thick | ━━━ | visible edges and outlines |
| Continuous thin | ─── | dimension and projection lines, hatching |
| Dashed thin | – – – | hidden edges |
| Chain thin (long dash, dot) | —·—· | centre lines, axes of symmetry |
| Chain thick | ━·━· | cutting-plane lines (ends) |

Thick lines are about twice the width of thin ones (for example 0.5 and 0.25 mm).

## Lettering

Plain, upright or slightly slanted capitals, usually 3.5 mm for notes and 5 or 7 mm for titles, so the drawing stays readable when copied or reduced.

## Scales

**Scale** = drawing size : real size.

- 1:1 full size; **1:2, 1:5, 1:10** are reductions (drawing smaller than the part); **2:1, 5:1** are enlargements.
- Dimensions written on the drawing are always the **real** sizes, whatever the scale.

A 300 mm part drawn at 1:5 is 60 mm long on paper; a 4 mm feature drawn at 5:1 is 20 mm.

## The title block

Bottom-right corner. It holds the part name, drawing number, scale, projection symbol, material, units, designer, checker, date and revision. Anyone reading the drawing starts here.

## Example

A bracket 450 mm long must fit on A4 (297 mm long side, minus margins). At 1:2 it is 225 mm: it fits. At 1:1 it would not.

## Recap

- ISO A sizes halve each step; A4 = 210 × 297 mm.
- Thick continuous = visible; dashed = hidden; chain thin = centre lines.
- Scale = drawing : real; dimensions show real sizes.
- Title block: name, number, scale, projection, material, approvals.

## Check yourself

### Which line shows a hidden edge?
- [ ] Continuous thick
- [x] Dashed thin
- [ ] Chain thin
Why: Dashes mean "behind something".

### A 200 mm part is drawn at 1:2. How long is it on paper?
- [x] 100 mm
- [ ] 400 mm
- [ ] 200 mm
Why: 200 / 2 = 100 mm; the dimension still reads 200.

## Final test

### A part [[L]] mm long is drawn at 1:[[k]]. How long is it on the paper?
Given: k = one of 2, 5, 10, 20; L = 100..2000 step 100
- [x] [[L/k]] mm
- [ ] [[L*k]] mm
- [ ] [[L]] mm
- [ ] [[L/k/10]] mm
Why: $[[L]] / [[k]] = [[L/k]]$ mm. The written dimension stays [[L]].

### A [[L]] mm feature is drawn at [[k]]:1. How long is it on the paper?
Given: k = one of 2, 5, 10; L = 1..20
- [x] [[L*k]] mm
- [ ] [[L/k]] mm
- [ ] [[L]] mm
- [ ] [[L + k]] mm
Why: Enlargement: $[[L]] \times [[k]] = [[L*k]]$ mm.

### A line measures [[d]] mm on a 1:[[k]] drawing. What is the real length?
Given: k = one of 2, 5, 10, 50; d = 10..200 step 5
- [x] [[d*k]] mm
- [ ] [[d/k]] mm
- [ ] [[d]] mm
- [ ] [[d + k]] mm
Why: Real = drawing × [[k]] = [[d*k]] mm.

### What are the dimensions of [[pick(t, "A4", "A3", "A2", "A1")]] paper?
Given: t = 0..3
- [x] [[pick(t, "210 × 297 mm", "297 × 420 mm", "420 × 594 mm", "594 × 841 mm")]]
- [ ] [[pick(t, "297 × 420 mm", "420 × 594 mm", "594 × 841 mm", "841 × 1189 mm")]]
- [ ] [[pick(t, "148 × 210 mm", "210 × 297 mm", "297 × 420 mm", "420 × 594 mm")]]
- [ ] [[pick(t, "200 × 300 mm", "300 × 400 mm", "400 × 600 mm", "600 × 800 mm")]]
Why: Each A size is half the one above it.

### Which line type is used for [[pick(t, "a visible outline", "a hidden edge", "the axis of a hole", "a dimension line", "hatching in a section", "an axis of symmetry")]]?
Given: t = 0..5
- [x] [[pick(t, "Continuous thick", "Dashed thin", "Chain thin", "Continuous thin", "Continuous thin", "Chain thin")]]
- [ ] [[pick(t, "Continuous thin", "Continuous thick", "Dashed thin", "Chain thin", "Dashed thin", "Continuous thick")]]
- [ ] [[pick(t, "Dashed thin", "Chain thin", "Continuous thick", "Dashed thin", "Chain thin", "Dashed thin")]]
Why: [[pick(t, "Outlines are thick and continuous", "Hidden edges are dashed", "Centre lines are chain thin", "Dimension lines are thin", "Hatching is thin", "Symmetry axes are chain thin")]].

### Why do engineers follow drawing standards?
- [x] So anyone, anywhere, reads the drawing the same way
- [ ] To make drawings prettier
- [ ] Because CAD requires it
- [ ] To use less ink
Why: A drawing is a precise instruction.

### What does a scale of 1:1 mean?
- [ ] Twice full size
- [x] Full size
- [ ] Half size
- [ ] No scale
Why: Drawing and real sizes are equal.

### Is 5:1 a reduction or an enlargement?
- [ ] Reduction
- [x] Enlargement
- [ ] Full size
- [ ] Neither
Why: The drawing is 5 times bigger than the part.

### Which size are the numbers written in dimensions?
- [x] The real size of the part
- [ ] The size on paper
- [ ] Half the real size
- [ ] Inches always
Why: The scale doesn't change the dimension values.

### Where is the title block placed?
- [ ] Top-left
- [x] Bottom-right
- [ ] In the middle
- [ ] On the back
Why: Readers find it in the same place on every sheet.

### Which item belongs in the title block?
- [x] The drawing scale
- [ ] The workshop's lunch hours
- [ ] Every dimension
- [ ] The section hatching
Why: Name, number, scale, projection, material, approvals.

### What area is A0 paper?
- [x] About 1 m²
- [ ] About 0.5 m²
- [ ] About 2 m²
- [ ] A4 size
Why: 841 × 1189 mm ≈ 1 m².

### How wide are thick lines compared with thin lines?
- [ ] The same
- [x] About twice as wide
- [ ] Ten times as wide
- [ ] Half as wide
Why: For example 0.5 mm and 0.25 mm.

### What line marks a cutting plane at its ends?
- [ ] Dashed thin
- [x] Chain thick
- [ ] Continuous thin
- [ ] Freehand
Why: It shows where a section is taken.

### Why is lettering usually plain capitals?
- [x] It stays readable when copied or reduced
- [ ] It looks old-fashioned
- [ ] It saves paper
- [ ] Lowercase is forbidden everywhere
Why: Legibility is the goal.
