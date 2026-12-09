---
title: Design for manufacturing
word: draft angle
week: 13
topic: Design for manufacturing
tier: full
minutes: 7
---
## Core idea

Most of a product's cost is fixed at the design stage. A part that looks fine in CAD can be impossible to mould, expensive to machine or slow to assemble. **Design for manufacturing and assembly** (DFM/DFA) checks the model against the process early, while changes are still cheap.

## Moulded and cast parts

- **Draft**: faces parallel to the pull direction need a taper (≈ 1–2° for plastics, 1–3° for die casting, more for sand casting and textured surfaces) so the part releases. CAD **draft analysis** colours faces with positive, negative or insufficient draft.
- **Parting line**: where the mould halves meet; place it on an edge where a small flash line is acceptable.
- **Uniform wall thickness** (plastics ~1–4 mm): thick sections cool slowly and cause **sink marks**, voids and warping. Core out thick areas.
- **Ribs**: 50–60 % of the wall thickness to avoid sink on the opposite face; height ≤ 3 × wall.
- **Undercuts** need side actions or lifters, adding tooling cost: avoid them where possible.
- **Radii** on corners improve flow and strength.
- **Bosses** for screws, joined to walls with ribs.

## Machined parts

Standard tool sizes; internal corner radii (end mills are round); avoid deep narrow pockets (depth ≤ 4 × tool diameter); access from few setups; specify tight tolerances only where needed.

## Design for assembly (DFA)

- **Minimise part count**: for each part ask: does it move relative to others, must it be a different material, or must it be separate for assembly or service? If not, combine it.
- Use **snap fits** and integral features instead of screws.
- Design for **top-down** assembly, self-locating features, symmetric parts (or clearly asymmetric to prevent wrong orientation: **poka-yoke**).
- Standardise fasteners.

The **Boothroyd–Dewhurst** DFA index = (theoretical minimum parts × 3 s) ÷ total assembly time; higher is better.

## Example

A cover in ABS with 2.5 mm walls has ribs 2.5 mm thick, causing sink marks. Ribs are reduced to 1.4 mm (56 %), draft of 1.5° is added to the outer walls, and two screws are replaced with snap fits: part count drops from 6 to 4 and assembly time from 48 s to 30 s.

## Recap

- Draft (1–3°), parting line, uniform walls, ribs 50–60 %, avoid undercuts, radii.
- Machining: standard tools, inside radii, depth ≤ 4D, few setups.
- DFA: fewer parts, snap fits, self-locating, poka-yoke, standard fasteners.
- DFA index = min parts × 3 s / assembly time.

## Check yourself

### Why are thick sections a problem in moulded plastic?
- [x] They cool slowly, causing sink marks and voids
- [ ] They are too strong
- [ ] They can't be drafted
Why: Keep walls uniform.

### What is poka-yoke?
- [x] Designing so a part can only be assembled the right way
- [ ] A type of mould
- [ ] A welding process
Why: Mistake-proofing.

## Final test

### A wall [[h]] mm deep has [[a]]° draft. How much wider is the opening than the base on each side?
Given: h = 10..100 step 10; a = one of 0.5, 1, 1.5, 2, 3
- [x] [[round(h*tan(a*pi/180), 3)]] mm
- [ ] [[round(h*sin(a), 3)]] mm
- [ ] [[round(h/tan(a*pi/180), 1)]] mm
Why: Offset = [[h]] × tan [[a]]°.

### The wall is [[t]] mm. Using 50–60 %, what rib thickness range is recommended, and the maximum rib height (3 × wall)?
Given: t = one of 1.5, 2, 2.5, 3, 4
- [x] [[round(0.5*t, 2)]]–[[round(0.6*t, 2)]] mm, [[3*t]] mm
- [ ] [[t]]–[[round(1.2*t, 2)]] mm, [[3*t]] mm
- [ ] [[round(0.5*t, 2)]]–[[round(0.6*t, 2)]] mm, [[t]] mm
- [ ] [[round(0.2*t, 2)]]–[[round(0.3*t, 2)]] mm, [[6*t]] mm
Why: Ribs thinner than the wall avoid sink.

### An assembly has [[n]] parts and takes [[T]] s. The theoretical minimum is [[m]] parts. What is the DFA index?
Given: n = 6..20; m = 2..5; T = 30..200 step 10
- [x] [[round(m*3/T, 3)]]
- [ ] [[round(n*3/T, 3)]]
- [ ] [[round(T/(m*3), 2)]]
- [ ] [[round(m/n, 3)]]
Why: $(m \times 3)/T = ([[m]] \times 3)/[[T]]$.

### An end mill is ⌀[[d]] mm. Using depth ≤ 4D, what is the deepest pocket it should cut, and the smallest inside corner radius?
Given: d = one of 3, 4, 6, 8, 10, 12
- [x] [[4*d]] mm deep, R[[d/2]] mm
- [ ] [[2*d]] mm deep, R[[d]] mm
- [ ] [[4*d]] mm deep, sharp corner
- [ ] [[8*d]] mm deep, R[[d/2]] mm
Why: The tool radius sets the corner radius.

### Replacing [[s]] screws (each [[t]] s to fit) with snap fits (2 s each) saves how much assembly time?
Given: s = 2..8; t = one of 6, 8, 10, 12
- [x] [[s*(t - 2)]] s
- [ ] [[s*t]] s
- [ ] [[t - 2]] s
- [ ] [[s*2]] s
Why: [[s]] × ([[t]] − 2).

### What is draft?
- [x] A taper on faces parallel to the pull direction so parts release from the mould
- [ ] A sketch
- [ ] A rough drawing
- [ ] A type of fillet
Why: Typically 1–2° for plastics.

### What is an undercut in moulding?
- [x] A feature that prevents the part being pulled straight out of the mould
- [ ] A deep groove on a drawing
- [ ] A rib
- [ ] A draft angle
Why: Needs side actions, adding cost.

### What does draft analysis show?
- [x] Which faces have enough, too little or negative draft
- [ ] Stress
- [ ] Rebuild time
- [ ] Mass
Why: Colour-coded.

### What are the DFA questions for each part?
- [x] Does it move, must it be a different material, or must it be separate for assembly or service?
- [ ] Is it red, heavy, or cheap?
- [ ] Is it in the BOM?
- [ ] Is it drafted?
Why: If not, combine it with another part.

### Why do machined pockets need inside corner radii?
- [x] End mills are round, so they can't cut sharp inside corners
- [ ] For appearance
- [ ] To add draft
- [ ] Sharp corners are cheaper
Why: Radius ≥ tool radius.

### Why use snap fits?
- [x] They remove separate fasteners and speed up assembly
- [ ] They are always stronger than screws
- [ ] They need special tools
- [ ] They increase part count
Why: Fewer parts and operations.

### What is a sink mark?
- [x] A depression on the surface over a thick section of a moulded part
- [ ] A drain hole
- [ ] A weld defect
- [ ] A draft angle
Why: Caused by shrinkage as it cools.

### Why should tight tolerances be used only where needed?
- [x] They raise machining cost and inspection effort
- [ ] They are free
- [ ] They improve all parts
- [ ] They speed up machining
Why: Specify what function requires.

### Where should the parting line go?
- [x] On an edge where a small flash line is acceptable and the part can release
- [ ] Across a visible flat face
- [ ] Anywhere
- [ ] Through a hole
Why: It affects appearance and tooling.

### Why standardise fasteners?
- [x] Fewer different parts to stock and fewer tools on the line
- [ ] They look better
- [ ] They are always cheaper per piece
- [ ] They avoid drawings
Why: Simpler logistics and assembly.
