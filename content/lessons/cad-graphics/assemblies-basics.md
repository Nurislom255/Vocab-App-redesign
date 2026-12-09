---
title: Assemblies I
word: mate
week: 7
topic: Assemblies I
tier: full
minutes: 6
---
## Core idea

Products are made of parts. An **assembly** file brings parts together and positions them with **mates**: rules such as "this shaft is concentric with that hole". Mates remove **degrees of freedom**, so the assembly behaves like the real mechanism.

## Bottom-up assembly

The usual workflow: model each part on its own, then insert them into an assembly. The first component inserted is **fixed** (grounded) at the origin; others float until mated. (Top-down design, where parts are modelled in the context of the assembly, comes later.)

Assemblies don't copy the parts; they **reference** the part files. Edit a part and the assembly updates. Keep files together, and rename them inside CAD, not in the file browser, or references break.

## Degrees of freedom

A free rigid body has **6 DOF**: 3 translations and 3 rotations. Mates remove them:

| Mate | Removes | Leaves |
|---|---|---|
| Coincident (face to face) | 3 | 2 translations + 1 rotation in the plane |
| Concentric (cylinders) | 4 | slide along and rotate about the axis |
| Coincident + concentric | 5 | rotation about the axis |
| Distance / angle | like coincident/parallel, with an offset | |
| Parallel / perpendicular | 2 rotations | |
| Tangent | 1 | |

A shaft in a bearing needs concentric + a coincident shoulder: one rotation left, just like the real part. A part with no DOF left is **fully defined**; mates that conflict make the assembly **over-defined** (errors).

## Inserting standard components

Toolbox / content libraries supply bolts, nuts, washers, bearings and pins in standard sizes. Drag one onto a hole and it mates automatically. **Smart fasteners** fill all holes in a pattern at once.

## Subassemblies

Group parts that are made or moved together (a motor with its mount) into a **subassembly**, then insert it into the main assembly. This mirrors the real build order and keeps the tree manageable.

## Example

A simple hinge: insert leaf A (fixed). Insert leaf B. Concentric mate between the two knuckle bores; coincident between knuckle end faces. B now has 1 DOF: it rotates about the pin axis. Insert a pin from the library, concentric with the bores; flush with the end face.

## Recap

- Parts are inserted; first one is fixed; others mated.
- Free body: 6 DOF; mates remove them.
- Concentric + coincident leaves rotation, like a real joint.
- Library parts and subassemblies keep assemblies realistic and tidy.

## Check yourself

### How many degrees of freedom does a free rigid body have?
- [ ] 3
- [x] 6
- [ ] 12
Why: 3 translations, 3 rotations.

### What is the first component in an assembly usually?
- [x] Fixed at the origin
- [ ] Free to move
- [ ] Hidden
Why: It anchors the rest.

## Final test

### An assembly has [[n]] floating parts with no mates. How many DOF in total?
Given: n = 1..12
- [x] [[6*n]]
- [ ] [[3*n]]
- [ ] [[n]]
- [ ] [[12*n]]
Why: $6 \times [[n]] = [[6*n]]$.

### A part has [[pick(t, "a concentric mate", "a face-to-face coincident mate", "concentric plus coincident mates", "a fixed (grounded) state", "no mates")]]. How many DOF remain?
Given: t = 0..4
- [x] [[pick(t, 2, 3, 1, 0, 6)]]
- [ ] [[pick(t, 4, 2, 2, 2, 0)]]
- [ ] [[pick(t, 3, 4, 0, 1, 3)]]
Why: [[pick(t, "Slide along and rotate about the axis", "Two in-plane translations and one rotation", "Only rotation about the axis", "A fixed part cannot move", "A free body has six")]].

### A pattern of [[n]] holes each gets an M[[d]] bolt, nut and two washers. How many components does smart fastening add?
Given: n = 3..16; d = one of 5, 6, 8, 10, 12
- [x] [[4*n]]
- [ ] [[n]]
- [ ] [[3*n]]
- [ ] [[2*n]]
Why: Four per hole: $4 \times [[n]] = [[4*n]]$.

### An assembly has [[a]] parts, of which [[b]] are grouped into a subassembly. How many top-level items are in the main tree?
Given: a = 6..30; b = 2..8
Require: b < a
- [x] [[a - b + 1]]
- [ ] [[a]]
- [ ] [[a - b]]
- [ ] [[b + 1]]
Why: [[a - b]] loose parts plus 1 subassembly = [[a - b + 1]].

### A hinge leaf mated concentric + coincident is dragged through [[a]]°. A point on it is [[r]] mm from the pin axis. How far does it travel?
Given: a = 15..180 step 15; r = 20..150 step 10
- [x] [[round(2*pi*r*a/360, 1)]] mm
- [ ] [[round(r*a, 1)]] mm
- [ ] [[round(pi*r*a/360, 1)]] mm
- [ ] [[r]] mm
Why: Arc length: $2\pi \times [[r]] \times [[a]]/360 \approx [[round(2*pi*r*a/360, 1)]]$ mm.

### What does a mate do?
- [x] Positions parts relative to each other by removing degrees of freedom
- [ ] Merges parts into one body
- [ ] Changes their material
- [ ] Creates a drawing
Why: Like a real contact or joint.

### What does a concentric mate leave free?
- [x] Sliding along and rotating about the common axis
- [ ] Nothing
- [ ] Only rotation
- [ ] Only sliding
Why: Removes 4 of 6 DOF.

### What happens if you rename a part file in the file browser?
- [x] Assemblies referencing it may lose the reference
- [ ] Nothing
- [ ] The part is deleted
- [ ] The assembly updates automatically
Why: Rename inside CAD or a PDM tool.

### What is bottom-up assembly?
- [x] Modelling parts separately, then inserting and mating them
- [ ] Modelling parts inside the assembly
- [ ] Starting from the drawing
- [ ] Building from the largest part down
Why: Top-down designs parts in context.

### What is a subassembly?
- [x] A group of parts inserted as one unit into a larger assembly
- [ ] A small part
- [ ] A drawing view
- [ ] A broken mate
Why: Mirrors the real build order.

### What does an over-defined assembly mean?
- [x] Mates conflict with each other
- [ ] Too many parts
- [ ] Too few mates
- [ ] It is fully defined
Why: Delete or fix the conflicting mate.

### Where do standard bolts and bearings come from?
- [ ] You model each one
- [x] A content library such as Toolbox
- [ ] STL downloads only
- [ ] The drawing
Why: Standard sizes with correct data.

### Does an assembly copy the part geometry?
- [ ] Yes, into one file
- [x] No, it references the part files
- [ ] Only for fasteners
- [ ] Only in STEP
Why: Edit a part, the assembly updates.

### How many DOF does a coincident (face-to-face) mate remove?
- [ ] 1
- [x] 3
- [ ] 4
- [ ] 6
Why: One translation, two rotations.

### What should a correctly mated wheel on an axle still be able to do?
- [x] Rotate about the axle
- [ ] Nothing
- [ ] Slide freely off
- [ ] Rotate in all directions
Why: Mates should match the real motion.

### Which mates make a door hinge leaf behave correctly?
- [x] Concentric (pin axis) + coincident (knuckle faces)
- [ ] Coincident on two faces only
- [ ] Distance only
- [ ] Fix
Why: That leaves exactly one rotation.
