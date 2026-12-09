---
title: Design intent and parametrics
word: design intent
week: 6
topic: Design intent and parametrics
tier: full
minutes: 6
---
## Core idea

**Design intent** is how the model should behave when it changes. A hole that must stay centred, a wall that must stay 2 mm, a bracket that must fit any bolt size: if those rules are built into the model, editing it is safe and fast. Parametric tools let you write the rules down with **equations, global variables, configurations and design tables**.

## Capturing intent

- Dimension from functional features (datums), not arbitrary edges.
- Use relations (symmetric, equal, concentric) instead of extra numbers.
- Choose end conditions that follow the geometry (*up to surface*, *through all*) rather than fixed depths.
- Order features so that what depends on what is clear.

Test intent by **flexing** the model: change key dimensions to extreme values and see whether it still makes sense.

## Equations and global variables

Every dimension has a name (e.g. `D1@Sketch1`). **Equations** link them:

- `"wall" = 2`
- `"Height@Boss" = "Length@Base" / 2`
- `"HoleCount" = int("Length" / 25) + 1`

**Global variables** hold key values (wall thickness, bolt size) used by many dimensions. Change the variable once; every linked dimension follows. Equations can use functions like `sin`, `int`, `iif` (if-then-else).

## Configurations

One part file can hold several **configurations**: variants with different dimensions, suppressed features, or materials. Example: a bone plate in 4-, 6- and 8-hole versions, or a simplified version for analysis.

## Design tables

A **design table** is a spreadsheet embedded in the part: each row is a configuration, each column a dimension or feature state. A family of 20 bolt sizes or a range of implant sizes comes from one model plus one table.

## Example

A finger splint: global variables `finger_d` (finger diameter) and `wall` = 2 mm; inner diameter = `finger_d + 0.5` for clearance; outer = inner + 2 × `wall`. A design table with rows for sizes S (16 mm), M (18 mm) and L (20 mm) gives three configurations from one model, each ready to print.

## Recap

- Design intent: how the model should react to change.
- Dimension from datums; use relations; flex to test.
- Equations and global variables link dimensions.
- Configurations and design tables make part families.

## Check yourself

### What is design intent?
- [x] The rules for how a model should behave when it is changed
- [ ] The colour scheme of a model
- [ ] The final drawing
Why: Built in with relations, dimensions and equations.

### What is a configuration?
- [ ] A separate file per size
- [x] A variant of a part stored in the same file
- [ ] A drawing view
Why: Different dimensions, suppressed features or materials.

## Final test

### Global variables: wall = [[w]] mm, inner diameter = [[d]] mm. Equation: outer = inner + 2 × wall. What is the outer diameter?
Given: w = one of 1, 1.5, 2, 2.5, 3; d = 10..40
- [x] [[d + 2*w]] mm
- [ ] [[d + w]] mm
- [ ] [[d]] mm
- [ ] [[2*d + w]] mm
Why: $[[d]] + 2 \times [[w]] = [[d + 2*w]]$ mm.

### HoleCount = int(Length / [[s]]) + 1. What is HoleCount when Length = [[L]]?
Given: s = one of 10, 15, 20, 25; L = 50..300 step 5
- [x] [[floor(L/s) + 1]]
- [ ] [[floor(L/s)]]
- [ ] [[round(L/s, 1)]]
- [ ] [[floor(L/s) + 2]]
Why: int([[L]] / [[s]]) = [[floor(L/s)]], plus 1 = [[floor(L/s) + 1]].

### Equation: Height = Length / [[k]]. Length changes from [[a]] to [[b]] mm. What is the new height?
Given: k = 2..5; a = 40..200 step 20; b = 40..200 step 20
Require: a != b
- [x] [[round(b/k, 2)]] mm
- [ ] [[round(a/k, 2)]] mm
- [ ] [[round(b*k, 2)]] mm
- [ ] [[b]] mm
Why: The equation recomputes: $[[b]] / [[k]] = [[round(b/k, 2)]]$ mm.

### A design table has [[r]] rows and [[c]] dimension columns. How many configurations and how many driven values?
Given: r = 2..20; c = 2..8
- [x] [[r]] configurations, [[r*c]] values
- [ ] [[c]] configurations, [[r*c]] values
- [ ] [[r*c]] configurations, [[r]] values
- [ ] [[r + c]] configurations, [[r + c]] values
Why: One row per configuration; $[[r]] \times [[c]] = [[r*c]]$ cells.

### Equation: clearance = iif(Diameter > [[t]], [[c1]], [[c2]]). Diameter = [[D]]. What is the clearance?
Given: t = 10..30 step 5; c1 = one of 0.5, 1; c2 = one of 0.2, 0.3; D = 5..40
Require: D != t
- [x] [[if(D > t, c1, c2)]] mm
- [ ] [[if(D > t, c2, c1)]] mm
- [ ] [[c1 + c2]] mm
Why: [[D]] [[if(D > t, ">", "≤")]] [[t]], so it takes [[if(D > t, "the first", "the second")]] value.

### What does "flexing" a model mean?
- [x] Changing key dimensions to extreme values to test that it behaves as intended
- [ ] Bending it in simulation
- [ ] Printing it in a soft material
- [ ] Deleting features
Why: It reveals broken intent early.

### Why use a global variable for wall thickness?
- [x] Change it once and every linked dimension updates
- [ ] It makes the file smaller
- [ ] It sets the material
- [ ] Drawings need it
Why: One source for a value used in many places.

### What can differ between configurations?
- [x] Dimensions, suppressed features and materials
- [ ] Only the file name
- [ ] Nothing
- [ ] Only colours
Why: Variants of one part.

### What is a design table?
- [ ] A drawing title block
- [x] A spreadsheet in the part where rows are configurations and columns are dimensions or features
- [ ] A bill of materials
- [ ] A list of mates
Why: Ideal for size families.

### Which end condition better captures "hole goes all the way through"?
- [ ] Blind 20 mm
- [x] Through all
- [ ] Mid-plane 10 mm
- [ ] Up to vertex
Why: It stays correct if the part gets thicker.

### Why dimension from a datum edge rather than another hole?
- [x] Errors don't stack up, and it reflects how the part is used and measured
- [ ] It uses fewer lines
- [ ] CAD forbids hole-to-hole dimensions
- [ ] It changes the material
Why: Chained dimensions accumulate error.

### What does the iif function in an equation do?
- [x] Chooses between two values with a condition (if-then-else)
- [ ] Rounds a number
- [ ] Converts units
- [ ] Draws a circle
Why: iif(condition, then, else).

### Give an example of design intent for a centred hole.
- [x] A symmetric relation or dimensions to the centre, so it stays centred when the plate grows
- [ ] A fixed 25 mm from one edge
- [ ] A Fix relation
- [ ] No dimension at all
Why: The rule survives edits.

### How do design tables help medical device design?
- [x] One model produces a whole range of implant or splint sizes
- [ ] They replace testing
- [ ] They write the regulatory file
- [ ] They print the parts
Why: Patients need many sizes.

### What is a named dimension like D1@Sketch1?
- [x] A dimension's identifier used in equations
- [ ] A file name
- [ ] A material code
- [ ] A drawing number
Why: Equations reference dimensions by name.
