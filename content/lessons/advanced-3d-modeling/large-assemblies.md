---
title: Large assemblies
word: interference detection
week: 8
topic: Large assemblies
tier: full
minutes: 7
---
## Core idea

A production line model can hold thousands of parts. Opened carelessly, it takes minutes to load and every rotation lags. Engineers keep big assemblies fast with **lightweight loading**, **simplified representations** and **subassemblies**, and use the full model to check **interference**, **clearance** and the **bill of materials** before anything is built.

## Performance

- **Subassemblies**: group parts as they are built and bought (a gearbox, a guard). Rebuilds stay local; files reuse.
- **Lightweight / large assembly mode**: loads only graphics data until you need a part's full model.
- **Simplified configurations** (defeatured parts): suppress fillets, threads, small holes and internal detail. **Defeature** tools produce a lightweight "envelope" version for customers or layouts.
- **Speedpak/graphics-only** subassemblies.
- Avoid in-context references and complex mates at top level; mate subassemblies to a few stable references.
- **Display states**: hide or make transparent without suppressing.
- Patterns of components (one part, many instances) are faster than many copies.

## Checking the design

- **Interference detection**: finds volumes where parts overlap. Some are intended (press fits, threaded fasteners modelled at nominal size); the rest are errors.
- **Clearance verification**: flags gaps smaller than a set minimum (e.g. 5 mm between moving parts and guards).
- **Collision detection** while dragging moving parts.
- **Hole alignment** checks.

## Bill of materials (BOM)

A table of every component: item number, part number, description, quantity, material. Options:
- **Top-level only**: subassemblies as single items.
- **Indented**: shows the hierarchy.
- **Parts only**: a flat list of all parts with total quantities.

Total quantity of a part = its quantity in its subassembly × the number of that subassembly.

## Example

A packaging line has 4 identical conveyor modules, each containing 12 rollers and 2 drive units, and each drive unit uses 4 M8 bolts. Parts-only BOM: 48 rollers, 8 drive units, 32 bolts. Loaded lightweight with simplified rollers, the model opens in 20 s instead of 3 min.

## Recap

- Subassemblies, lightweight mode, simplified/defeatured configurations, display states.
- Component patterns; few top-level mates.
- Interference, clearance and collision checks.
- BOM: top-level, indented, parts-only; quantities multiply through levels.

## Check yourself

### What does interference detection find?
- [x] Volumes where components overlap
- [ ] Missing mates
- [ ] Slow features
Why: Some overlaps are intended, such as press fits.

### Why use subassemblies in large models?
- [x] They keep rebuilds local and match how the product is built
- [ ] They slow the model down
- [ ] They remove the need for a BOM
Why: Also reusable.

## Final test

### An assembly has [[a]] identical modules, each with [[b]] subunits, each using [[c]] bolts. How many bolts in total?
Given: a = 2..8; b = 2..6; c = 2..8
- [x] [[a*b*c]]
- [ ] [[a + b + c]]
- [ ] [[b*c]]
- [ ] [[a*b*c*2]]
Why: [[a]] × [[b]] × [[c]].

### A model takes [[t]] s to open fully and [[p]] % of that time in lightweight mode. How long does it take lightweight?
Given: t = 60..300 step 20; p = one of 10, 15, 20, 25
- [x] [[round(t*p/100, 1)]] s
- [ ] [[round(t*(100 - p)/100, 1)]] s
- [ ] [[t]] s
- [ ] [[round(t/p, 2)]] s
Why: [[p]] % of [[t]] s.

### The minimum guard clearance is [[c]] mm. A moving arm comes within [[g]] mm. Does it pass, and by how much?
Given: c = one of 5, 8, 10, 15; g = 2..20
Require: g != c
- [x] [[if(g >= c, "Pass", "Fail")]], margin [[g - c]] mm
- [ ] [[if(g >= c, "Fail", "Pass")]], margin [[g - c]] mm
- [ ] [[if(g >= c, "Pass", "Fail")]], margin [[c - g]] mm
Why: [[g]] mm vs the [[c]] mm minimum.

### A pattern places [[n]] rollers. Instead of [[n]] separate mated copies, it needs how many mates for the pattern seed (assume [[m]] mates per roller)?
Given: n = 6..30; m = 2..3
- [x] [[m]] (only the seed is mated)
- [ ] [[n*m]]
- [ ] [[n]]
- [ ] [[n + m]]
Why: Pattern instances follow the seed.

### What is lightweight mode?
- [x] Loading only graphics data until a part's full model is needed
- [ ] Deleting parts
- [ ] Rendering
- [ ] A material setting
Why: Faster opening.

### What is a simplified (defeatured) configuration?
- [x] A version of a part with fine details like fillets and threads removed
- [ ] A drawing
- [ ] A broken part
- [ ] A weldment
Why: Lighter graphics and faster rebuilds.

### What is clearance verification?
- [x] Checking that gaps between components are at least a set minimum
- [ ] Measuring mass
- [ ] Finding overlaps only
- [ ] Checking drawings
Why: e.g. guards around moving parts.

### What is a parts-only BOM?
- [x] A flat list of every part with total quantities
- [ ] A list of subassemblies only
- [ ] An indented hierarchy
- [ ] A cut list
Why: Used for purchasing.

### What is an indented BOM?
- [x] A BOM showing the assembly hierarchy with subassemblies and their parts
- [ ] A flat list
- [ ] A drawing border
- [ ] A weld table
Why: Used for build planning.

### Are all interferences errors?
- [ ] Yes, always
- [x] No, some are intended, like press fits or threads at nominal size
- [ ] Only in plastics
- [ ] Only in subassemblies
Why: Review each result.

### Why use display states?
- [x] To hide or show components visually without suppressing them
- [ ] To delete parts
- [ ] To change mates
- [ ] To change materials permanently
Why: Fast and non-destructive.

### Why are component patterns faster than many copies?
- [x] One seed and its mates drive all instances
- [ ] They use less memory per part only
- [ ] They remove the BOM
- [ ] They are not faster
Why: Fewer mates to solve.

### What does a BOM list for each item?
- [x] Item number, part number, description, quantity and often material
- [ ] Only the file path
- [ ] Rebuild time
- [ ] Colour
Why: The basis for purchasing and production.

### Why avoid in-context references at the top level of large assemblies?
- [x] They slow rebuilds and make the model fragile
- [ ] They are not allowed
- [ ] They change the BOM
- [ ] They hide parts
Why: Keep top-level mates simple.

### What does collision detection do?
- [x] Stops or highlights parts when they touch while you drag them
- [ ] Finds missing files
- [ ] Measures mass
- [ ] Renders the assembly
Why: Checks mechanisms.

### What is a top-level-only BOM?
- [x] A BOM listing subassemblies as single items without their contents
- [ ] A flat list of every part
- [ ] A cut list
- [ ] A list of drawings
Why: Used when subassemblies are built or bought as units.
