---
title: Review and best practices
word: robust model
week: 1
topic: Review and best practices
tier: full
minutes: 6
---
## Core idea

In professional CAD, a model is a product other people will change for years. A **robust model** updates predictably when someone edits a dimension, and doesn't explode into rebuild errors. This course builds on the basics; good habits from day one decide whether advanced features help or hurt.

## Design intent, again

Capture how the part should behave when it changes:
- Dimension from the features that matter functionally (a datum face, a bore centre), not from whatever edge is handy.
- Use **relations** (symmetric, equal, coincident) instead of duplicate dimensions.
- Use the **origin and default planes** for the first sketch, with the part placed symmetrically where it makes sense.

## Robust modelling rules

- **Fully define** sketches (black, not blue). Underdefined sketches move unexpectedly.
- Keep sketches **simple**: one sketch per feature, few entities.
- Reference **stable** geometry: planes, sketches and early features. Avoid referencing fillet or chamfer edges; they change or vanish.
- Order features logically: main shape → secondary features → holes → **fillets and chamfers last** → cosmetic.
- **Name** important features and sketches.
- Use **rollback** and the rebuild report to find slow or failing features.
- Fix errors from the top of the tree down; a parent error causes child errors.

## File management

- A clear **naming scheme** (part numbers, not "final_v2_really_final").
- Assemblies reference parts by file path: renaming or moving files in the OS breaks links. Use the CAD system's Pack and Go or a **PDM** (product data management) system.
- **PDM**: check-in/check-out, revision control, approvals, "where used" searches.
- Revisions: A, B, C… with a change record.

## Measuring robustness

Test the model: change key dimensions by ±50 % and rebuild. Watch for errors, flipped features, and features attached to the wrong faces. A robust part survives this "flex test".

## Example

A bracket with holes dimensioned from a fillet edge fails when someone deletes the fillet. Re-dimensioning the holes from the bracket's datum face and centre plane makes them survive any fillet change.

## Recap

- Design intent: functional dimensions, relations, origin and planes.
- Fully define; simple sketches; stable references; fillets last; names.
- Fix errors from the top; rebuild report.
- File management: naming, Pack and Go, PDM, revisions; flex test.

## Check yourself

### Why should fillets usually come last in the feature tree?
- [x] Later features referencing their edges break when fillets change
- [ ] Fillets can't be made early
- [ ] They rebuild faster first
Why: Stable references come from main features.

### What happens if you rename part files in the operating system?
- [x] Assemblies may lose their references to them
- [ ] Nothing
- [ ] The parts are deleted
Why: Use Pack and Go or PDM.

## Final test

### A model rebuilds in [[t]] s. The rebuild report shows one feature takes [[f]] s. If you suppress it during design, what is the new rebuild time?
Given: t = 10..60 step 5; f = 2..9
- [x] [[t - f]] s
- [ ] [[t + f]] s
- [ ] [[round(t/f, 2)]] s
- [ ] [[f]] s
Why: [[t]] − [[f]].

### A sketch has [[e]] entities each needing [[d]] degrees of freedom removed. Relations remove [[r]] of them. How many dimensions are needed to fully define it?
Given: e = 3..10; d = one of 2, 3, 4; r = 1..8
Require: e*d > r
- [x] [[e*d - r]]
- [ ] [[e*d]]
- [ ] [[e*d + r]]
- [ ] [[e*d - r + e]]
Why: [[e*d]] − [[r]] degrees of freedom remain.

### In a flex test, a [[L]] mm length is changed by ±[[p]] %. What range of values do you test?
Given: L = 20..200 step 10; p = one of 25, 50
- [x] [[round(L*(1 - p/100), 1)]] mm to [[round(L*(1 + p/100), 1)]] mm
- [ ] [[L - p]] mm to [[L + p]] mm
- [ ] [[L]] mm to [[round(L*(1 + p/100), 1)]] mm
- [ ] [[round(L*p/100, 1)]] mm to [[L]] mm
Why: ±[[p]] % of [[L]] mm = ±[[round(L*p/100, 1)]] mm.

### A part has revisions A, B, C… The current revision is [[pick(r, "A", "B", "C", "D", "E")]]. After [[n]] approved changes, what letter will it be?
Given: r = 0..4; n = 1..5
- [x] [[pick(r + n, "A", "B", "C", "D", "E", "F", "G", "H", "J", "K")]]
- [ ] [[pick(r + n - 1, "A", "B", "C", "D", "E", "F", "G", "H", "J", "K")]]
- [ ] [[pick(r + n + 1, "A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L")]]
- [ ] [[pick(r, "A", "B", "C", "D", "E")]]
Why: One letter per approved change (I is usually skipped).

### What is design intent?
- [x] How the model should behave when it is changed, captured by dimensions and relations
- [ ] The colour of the part
- [ ] The file name
- [ ] The final drawing
Why: Plan it before modelling.

### What does a fully defined sketch mean?
- [x] All its geometry is fixed by dimensions and relations
- [ ] It has many entities
- [ ] It is extruded
- [ ] It has no dimensions
Why: Shown in black in most CAD tools.

### Which references are most stable?
- [x] Default planes, the origin, sketches and early main features
- [ ] Fillet edges
- [ ] Chamfer faces
- [ ] Cosmetic threads
Why: They rarely change or disappear.

### What is PDM?
- [x] Product data management: storing CAD files with versions, revisions, approvals and check-in/check-out
- [ ] A rendering tool
- [ ] A sketch relation
- [ ] A type of FEA
Why: Prevents lost and conflicting files.

### Where should you start fixing rebuild errors?
- [x] At the top of the feature tree
- [ ] At the bottom
- [ ] At random
- [ ] In the drawing
Why: Parent errors cause child errors.

### What is the rebuild report used for?
- [x] Finding which features take the most time to rebuild
- [ ] Printing drawings
- [ ] Rendering
- [ ] Checking material
Why: Target slow features.

### What is Pack and Go?
- [x] A tool that copies or renames an assembly and all its referenced files together
- [ ] A rendering preset
- [ ] A mate type
- [ ] An export to STL
Why: Keeps references intact.

### Why name important features?
- [x] So others (and you later) can understand and edit the model
- [ ] It makes them rebuild faster
- [ ] It is required for printing
- [ ] It changes their geometry
Why: "Bore_Ø20" beats "Cut-Extrude7".

### What is a flex test?
- [x] Changing key dimensions a lot to see whether the model rebuilds correctly
- [ ] A material bending test
- [ ] Printing the model
- [ ] A rendering check
Why: Reveals fragile references.

### Why use relations instead of extra dimensions?
- [x] They capture intent (equal, symmetric) and avoid conflicting duplicates
- [ ] They are faster to print
- [ ] They change the material
- [ ] Dimensions can't be used
Why: Fewer things to update.

### Where should the first sketch usually be placed?
- [x] On a default plane, related to the origin, often symmetric
- [ ] On a random face
- [ ] On a fillet
- [ ] In an assembly
Why: Makes mirroring and assemblies easier.

### What should happen to a part number when a drawing gets a new revision?
- [x] The part number stays; the revision letter changes
- [ ] A new random part number is made
- [ ] The file is renamed "final"
- [ ] Nothing is recorded
Why: Revisions track changes to the same item.
