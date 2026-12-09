---
title: Top-down assembly design
word: skeleton model
week: 7
topic: Top-down assembly design
tier: full
minutes: 7
---
## Core idea

**Bottom-up** design models each part on its own and then assembles them: fine for standard components. But for a new machine, parts depend on each other: the cover must fit the frame, and the bracket must reach the motor. **Top-down** design starts from the assembly's key layout and derives the parts from it, so a change to the layout ripples through every part automatically.

## Techniques

**Layout sketch**: a 2D/3D sketch in the assembly holding key positions and sizes (shaft centres, envelope, mounting points). Parts are built referencing it.

**In-context parts**: create or edit a part inside the assembly, referencing geometry of other parts (e.g. sketch a cover by converting the frame's edges). These are **external references**: the part updates when the referenced part changes. Shown with "->" in the tree.

**Skeleton model** (master part): a dedicated part containing only sketches, planes and axes that define the product's architecture. All other parts reference the skeleton, not each other. This keeps references tidy and avoids chains of dependencies.

## Managing external references

- References can make models slow and fragile: if a referenced part is deleted or renamed, children fail.
- Prefer references to the **skeleton or layout**, not to other parts' faces.
- **Lock** or **break** references when a part is finished and released, so later edits don't change it by accident.
- Avoid **circular references** (A refers to B which refers to A).
- The **external reference report** lists what each part depends on.

## Choosing an approach

| Bottom-up | Top-down |
|---|---|
| Standard and bought parts | New products with interdependent parts |
| Simple, stable files | Fast propagation of changes |
| Little coupling | Needs reference discipline |

Most real projects mix both: top-down for the product's own parts, bottom-up for fasteners, motors and bearings.

## Example

A conveyor module: a skeleton holds belt length (1500 mm), width (400 mm), roller centres and leg positions. Frame rails, cross members, guards and the drive bracket all reference the skeleton. Changing belt length to 1800 mm updates every part in one rebuild.

## Recap

- Bottom-up: parts first; top-down: layout/skeleton first.
- Layout sketch; in-context parts with external references.
- Skeleton: one master that all parts reference.
- Lock/break references when released; avoid circular references.

## Check yourself

### What is the main benefit of top-down design?
- [x] Changes to the layout propagate automatically to related parts
- [ ] Files are always smaller
- [ ] No references are created
Why: Parts derive from a shared layout.

### What should you do with external references when a part is released for production?
- [x] Lock or break them so it doesn't change unexpectedly
- [ ] Add more
- [ ] Rename the files
Why: Released parts must stay fixed.

## Final test

### A skeleton sets belt length to [[L]] mm. Rails are [[L]] mm plus [[e]] mm overhang at each end. What is each rail's length?
Given: L = 800..2400 step 100; e = one of 25, 40, 50, 75
- [x] [[L + 2*e]] mm
- [ ] [[L + e]] mm
- [ ] [[L]] mm
- [ ] [[L - 2*e]] mm
Why: [[L]] + 2 × [[e]].

### The skeleton width changes from [[a]] mm to [[b]] mm. Cross members are width minus 2 × [[t]] mm rail thickness. By how much does each cross member change?
Given: a = 300..600 step 50; b = 300..600 step 50; t = one of 30, 40, 50
Require: a != b
- [x] [[b - a]] mm
- [ ] [[b - a - 2*t]] mm
- [ ] [[b - 2*t]] mm
- [ ] [[a - b]] mm
Why: The rail thickness cancels: ([[b]] − 2t) − ([[a]] − 2t).

### A conveyor has rollers every [[p]] mm along a [[L]] mm frame, starting and ending at the frame ends. How many rollers?
Given: p = one of 100, 125, 150, 200, 250; L = 1000..3000 step 500
- [x] [[floor(L/p) + 1]]
- [ ] [[floor(L/p)]]
- [ ] [[floor(L/p) + 2]]
- [ ] [[floor(L/p) - 1]]
Why: [[floor(L/p)]] gaps need one more roller than gaps.

### [[n]] parts each reference the skeleton. Without a skeleton, each part references its neighbour in a chain. How many parts must rebuild if the first part changes in the chain version?
Given: n = 3..12
- [x] [[n]] (the whole chain)
- [ ] 1
- [ ] 2
- [ ] [[n - 1]] (all but the last)
Why: A change cascades down the chain.

### What is bottom-up design?
- [x] Modelling parts independently, then assembling them
- [ ] Modelling from a layout first
- [ ] Drawing before modelling
- [ ] Simulating first
Why: Best for standard parts.

### What is an in-context part?
- [x] A part created or edited inside an assembly, referencing other components
- [ ] A part with no sketches
- [ ] A drawing view
- [ ] A bought part
Why: It has external references.

### What is a skeleton model?
- [x] A master part of sketches, planes and axes that defines the product's layout
- [ ] A fully detailed part
- [ ] A rendering
- [ ] A drawing template
Why: All other parts reference it.

### What is an external reference?
- [x] A link from one part's geometry to another file's geometry
- [ ] A dimension
- [ ] A note on a drawing
- [ ] A mate
Why: Shown with "->" in the tree.

### Why reference the skeleton rather than other parts?
- [x] It avoids long dependency chains and fragile references
- [ ] It is faster to draw
- [ ] It removes all references
- [ ] It's required by CAD
Why: One stable master.

### What is a circular reference?
- [x] Parts that depend on each other in a loop
- [ ] A circle sketch
- [ ] A bolt pattern
- [ ] A hole wizard feature
Why: Causes unpredictable rebuilds.

### What happens if a referenced part is deleted?
- [x] Parts that depend on it lose their references and may fail
- [ ] Nothing
- [ ] They update automatically
- [ ] The assembly is deleted
Why: Manage references carefully.

### Which parts are best modelled bottom-up?
- [x] Standard and purchased components like bearings and fasteners
- [ ] New frames
- [ ] Covers that fit other parts
- [ ] Skeletons
Why: They don't depend on the design.

### What does a layout sketch contain?
- [x] Key positions and sizes of the product
- [ ] All fillets
- [ ] The rendering
- [ ] The bill of materials
Why: The product's architecture.

### What does the external reference report show?
- [x] What each part depends on
- [ ] Rebuild time
- [ ] Mass
- [ ] Material
Why: Helps clean up references.

### Do real projects use only one approach?
- [ ] Yes, always top-down
- [ ] Yes, always bottom-up
- [x] No, they usually mix both
- [ ] Neither is used
Why: Top-down for new parts, bottom-up for standard ones.

### What does "->" next to a part in the feature tree usually mean?
- [x] It has external references to other files
- [ ] It is suppressed
- [ ] It is a weldment
- [ ] It failed to rebuild
Why: In-context geometry.
