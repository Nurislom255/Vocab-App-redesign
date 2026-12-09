---
title: Weldments
word: cut list
week: 6
topic: Weldments
tier: full
minutes: 7
---
## Core idea

Machine frames, conveyor stands, guards and trolleys are welded from standard steel sections. **Weldment** tools build these frames fast: sketch the centre lines, choose a profile, and the CAD places the members, trims the corners and produces a **cut list**: what to saw, how long, how many.

## Building a frame

1. **Layout sketch**: 2D or 3D lines representing member centre lines (or edges).
2. **Structural member**: choose a standard (ISO, ANSI), type (square tube, rectangular tube, angle, channel, I-beam, pipe) and size; select sketch segments. Each segment becomes a body (a multibody part).
3. **Corner treatment**: end miter, end butt 1 or 2; set **weld gaps**.
4. **Trim/extend** members against each other.
5. Add **end caps**, **gussets** (triangular plates stiffening corners), **base plates** and **fillet weld beads** (for appearance and mass).

**Profile orientation**: rotate or pierce the profile to align faces flush with neighbouring members.

## Cut list

The CAD groups identical bodies automatically. Each item lists: description (e.g. "SHS 40 × 40 × 3"), **length**, **angles** of the end cuts, quantity, and mass. The cut list table goes on the drawing; workshops use it to saw material and to order stock.

**Stock length** planning: standard bar lengths are often 6 m. Plan cuts to minimise offcuts (a **cutting-stock** problem), allowing for **kerf** (saw blade width).

## Drawings

Weldment drawings show the whole frame with balloons linked to the cut-list items, weld symbols (ISO 2553 / AWS A2.4), and, if needed, separate views of individual members for cutting.

## Example

A 1200 × 600 × 800 mm table frame in 40 × 40 × 3 mm square tube: 4 legs at 800 mm, 2 long rails at 1200 mm and 2 short rails at 520 mm (600 minus two 40 mm leg widths, butt joints). Total ≈ 6.84 m; at 3.30 kg/m ≈ 22.6 kg. It fits in two 6 m bars with modest offcuts.

## Recap

- Layout sketch → structural members from standard profiles.
- Corner treatment (miter/butt), trim/extend, gussets, end caps, weld beads.
- Cut list: description, length, angles, quantity, mass.
- Stock lengths and kerf; drawings with balloons and weld symbols.

## Check yourself

### What does a structural member feature need?
- [x] Sketch segments and a chosen profile
- [ ] A finished drawing
- [ ] A sheet-metal flange
Why: The profile is swept along each segment.

### What is a gusset?
- [ ] A type of weld
- [x] A plate that stiffens a corner joint
- [ ] An end cap
Why: Usually triangular.

## Final test

### A frame has [[a]] members of [[x]] mm and [[b]] members of [[y]] mm. What total length of tube is needed?
Given: a = 2..6; x = 400..1500 step 100; b = 2..6; y = 300..1000 step 50
- [x] [[a*x + b*y]] mm
- [ ] [[x + y]] mm
- [ ] [[a*x + b*y - 2*(a + b)]] mm
- [ ] [[a*x*b*y]] mm
Why: [[a]] × [[x]] + [[b]] × [[y]].

### The tube weighs [[w]] kg/m. The frame uses [[L]] m. What is its mass?
Given: w = one of 1.2, 2.1, 3.3, 4.6, 6.2; L = one of 4, 5.5, 6.8, 8, 12
- [x] [[round(w*L, 2)]] kg
- [ ] [[round(w/L, 3)]] kg
- [ ] [[round(w*L*1000, 0)]] kg
- [ ] [[round(w + L, 1)]] kg
Why: [[w]] × [[L]].

### How many [[p]] mm pieces can be cut from a [[S]] m bar with a [[k]] mm kerf?
Given: p = 300..1500 step 100; S = one of 6, 6.5, 12; k = one of 2, 3, 4
- [x] [[floor((S*1000 + k)/(p + k))]]
- [ ] [[floor(S*1000/p) + 1]]
- [ ] [[floor((S*1000 + k)/(p + k)) - 2]]
Why: Each cut uses [[p]] + [[k]] mm except the last.

### A rail fits between two [[w]] mm legs with butt joints. The frame outside width is [[W]] mm. How long is the rail?
Given: w = one of 25, 30, 40, 50; W = 400..1200 step 50
- [x] [[W - 2*w]] mm
- [ ] [[W]] mm
- [ ] [[W - w]] mm
- [ ] [[W + 2*w]] mm
Why: [[W]] − 2 × [[w]].

### A mitered corner joins two members at [[a]]°. What angle is each end cut?
Given: a = one of 60, 90, 120, 135
- [x] [[a/2]]°
- [ ] [[a]]°
- [ ] [[2*a]]°
Why: The joint angle is split equally between the two ends.

### What is a weldment in CAD?
- [x] A multibody part made of structural members, plates and welds
- [ ] A sheet-metal part
- [ ] An assembly of bought parts
- [ ] A drawing
Why: Each member is a body.

### What does a cut list contain?
- [x] Member descriptions, lengths, end angles, quantities and mass
- [ ] Only the total mass
- [ ] The rendering
- [ ] The weld procedure
Why: Used by the workshop.

### What is a layout sketch in a weldment?
- [x] Lines defining where the members go
- [ ] A drawing border
- [ ] A cut list
- [ ] A weld symbol
Why: 2D or 3D sketch.

### What is kerf?
- [x] The width of material removed by the saw cut
- [ ] The weld size
- [ ] The tube thickness
- [ ] A profile type
Why: Plan it into stock usage.

### What does end miter do?
- [x] Cuts both members at an angle so they meet along a diagonal
- [ ] Butts one member against another
- [ ] Caps the end
- [ ] Adds a gusset
Why: Neat corners for welding.

### Why are standard profiles used?
- [x] They are readily available in known sizes and properties
- [ ] They are free
- [ ] CAD can't make others
- [ ] They are always strongest
Why: Cheaper and quicker to source.

### What is an end cap?
- [x] A plate closing the open end of a tube
- [ ] A weld bead
- [ ] A corner treatment
- [ ] A mate
Why: Safety and appearance.

### What do weld symbols on a drawing specify?
- [x] Weld type, size, length and location
- [ ] The tube size
- [ ] The rendering
- [ ] The cut angles
Why: ISO 2553 or AWS A2.4.

### Why change the profile orientation of a member?
- [x] To align its faces flush with neighbouring members
- [ ] To change its material
- [ ] To shorten it
- [ ] To weld it
Why: Rotate or move the pierce point.

### What is the cutting-stock problem?
- [x] Planning cuts from standard bars to minimise waste
- [ ] Choosing a weld size
- [ ] Ordering bolts
- [ ] Rendering a frame
Why: Saves material cost.
