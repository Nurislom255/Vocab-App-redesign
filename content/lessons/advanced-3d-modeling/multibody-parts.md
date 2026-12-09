---
title: Multibody parts
word: multibody
week: 3
topic: Multibody parts
tier: full
minutes: 7
---
## Core idea

A part file usually holds one solid body. **Multibody** modelling lets one file hold several bodies at once. You can build tricky shapes from simpler pieces, design matching parts together, or create mould tooling from a product shape. Done carelessly, it creates confusing models; done well, it is one of the most powerful techniques in CAD.

## When to use multiple bodies

- **Bridging**: model two distant regions separately, then join them with a connecting feature.
- **Local operations**: shell or fillet one body without affecting another, then combine.
- **Tooling**: create a mould core and cavity from a product body.
- **Master model**: design a plastic housing as one smooth shape, then split it into top and bottom covers that fit perfectly.
- **Weldments** (week 6) are multibody parts by design.

Not a substitute for assemblies: parts that move or are bought separately belong in an assembly.

## Key tools

- **Merge result** off: a new feature makes a separate body.
- **Combine**: **add** (union), **subtract** (cut one body from another), **common** (keep only the overlap): the Boolean operations.
- **Split**: cut a body into several bodies with a plane, surface or sketch; save bodies as separate part files.
- **Move/Copy body**, **Delete/Keep body**, **Insert part** (bring another part in as a body).
- **Indent**: offset one body's shape into another (e.g. a pocket that fits a component with clearance).

## Mould tooling basics

From a product body: scale for **shrinkage** (plastics shrink 0.5–2 %), add **draft**, find the **parting line**, create **shut-off** surfaces, then split a block into **core** and **cavity**.

$$\text{Mould dimension} = \text{part dimension} \times (1 + s)$$

## Good practice

- Name and colour bodies; keep the body folder tidy.
- Note which features act on which bodies (feature scope).
- Combine as late as is sensible.

## Example

A handheld scanner housing is modelled as one smooth surface body, thickened to 2 mm, then split by a parting sketch into top and bottom covers. The covers are saved as separate parts; any change to the master shape updates both.

## Recap

- Multibody: several solids in one part; not a replacement for assemblies.
- Combine (add/subtract/common), split, indent, move/copy, insert part.
- Master model → split into mating parts.
- Moulds: shrinkage scale, draft, parting line, core and cavity.

## Check yourself

### What does "common" do in a Combine operation?
- [ ] Adds bodies
- [ ] Subtracts one body from another
- [x] Keeps only the volume shared by the bodies
Why: The Boolean intersection.

### Should a bought-in motor be a body in your part file?
- [ ] Yes, always
- [x] No, it belongs in the assembly as its own part
- [ ] Only if it is metal
Why: Purchased and moving parts are assembly components.

## Final test

### A plastic part dimension is [[d]] mm. The material shrinks [[s]] %. What should the mould dimension be?
Given: d = 10..200 step 5; s = one of 0.5, 0.8, 1.2, 1.5, 2
- [x] [[round(d*(1 + s/100), 3)]] mm
- [ ] [[round(d*(1 - s/100), 3)]] mm
- [ ] [[round(d + s, 2)]] mm
- [ ] [[d]] mm
Why: $[[d]] \times (1 + [[s/100]])$.

### Body A has volume [[a]] cm³, body B [[b]] cm³, overlapping by [[c]] cm³. What volume results from [[pick(t, "add", "subtract B from A", "common")]]?
Given: a = 50..200 step 10; b = 40..150 step 10; c = 5..30 step 5; t = 0..2
Require: a != 2*c
- [x] [[pick(t, a + b - c, a - c, c)]] cm³
- [ ] [[pick(t, a + b, a - b, a + b - c)]] cm³
- [ ] [[pick(t, c, a + b - c, a - c)]] cm³
- [ ] [[pick(t, a + b + c, a, a)]] cm³
Why: Add = A + B − overlap; subtract = A − overlap; common = overlap.

### A [[m]] g master housing is split into a top that is [[p]] % of the volume and a bottom. What is the bottom's mass?
Given: m = 50..500 step 10; p = 30..70 step 5
Require: p != 50
- [x] [[round(m*(100 - p)/100, 1)]] g
- [ ] [[round(m*p/100, 1)]] g
- [ ] [[m]] g
- [ ] [[round(m*(100 - p)/1000, 2)]] g
Why: [[100 - p]] % of [[m]] g.

### A pocket is indented around a component with [[c]] mm clearance. The component is [[w]] mm wide. How wide is the pocket?
Given: c = one of 0.2, 0.5, 1, 1.5, 2; w = 10..80 step 5
- [x] [[w + 2*c]] mm
- [ ] [[w + c]] mm
- [ ] [[w - 2*c]] mm
- [ ] [[w]] mm
Why: Clearance on both sides.

### What is a multibody part?
- [x] A part file containing more than one separate solid body
- [ ] An assembly
- [ ] A drawing with many views
- [ ] A surface
Why: Bodies can later be combined or saved separately.

### What does the Split feature do?
- [x] Cuts a body into several bodies, which can be saved as separate parts
- [ ] Joins bodies
- [ ] Mirrors a body
- [ ] Deletes faces
Why: Used for master models and moulds.

### What is the master-model technique?
- [x] Designing one overall shape and splitting it into mating parts that stay linked
- [ ] Copying a part many times
- [ ] Making a drawing template
- [ ] Rendering a model
Why: Changes flow to every derived part.

### What is the core in mould tooling?
- [x] The mould half that forms the inside of the part
- [ ] The outside of the mould
- [ ] The gate
- [ ] The ejector pin
Why: The cavity forms the outside.

### What is the parting line?
- [x] Where the two mould halves meet on the part
- [ ] The centre line of a hole
- [ ] A drawing border
- [ ] The weld line
Why: It decides how the part releases.

### What does turning off "merge result" do?
- [x] Makes the new feature a separate body
- [ ] Deletes the feature
- [ ] Merges all bodies
- [ ] Hides the sketch
Why: Start of multibody modelling.

### What is feature scope?
- [x] The set of bodies a feature acts on
- [ ] The size of a feature
- [ ] The rebuild time
- [ ] The view zoom
Why: Prevents cuts affecting the wrong body.

### Why add draft before making a mould?
- [x] So the part releases from the mould without dragging
- [ ] To add strength
- [ ] To reduce shrinkage
- [ ] For appearance only
Why: Faces must taper in the pull direction.

### Why scale the mould for shrinkage?
- [x] The plastic shrinks as it cools, so the mould must be slightly larger
- [ ] Moulds expand when hot
- [ ] To add draft
- [ ] It is not necessary
Why: Typical 0.5–2 %.

### What is the indent feature used for?
- [x] Creating a pocket shaped like another body, with clearance
- [ ] Adding text
- [ ] Making holes
- [ ] Bending sheet metal
Why: e.g. fitting a battery in a housing.

### What is a risk of overusing multibody modelling?
- [x] Confusing models that should really be assemblies
- [ ] Too few features
- [ ] Faster rebuilds
- [ ] Smaller files
Why: Moving and bought parts belong in assemblies.

### What does "subtract" do in a Combine operation?
- [x] Removes the volume of one body from another
- [ ] Joins two bodies
- [ ] Keeps only the overlap
- [ ] Mirrors a body
Why: The Boolean difference.
