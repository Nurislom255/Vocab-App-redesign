---
title: Sheet metal
word: K-factor
week: 5
topic: Sheet metal
tier: full
minutes: 7
---
## Core idea

Enclosures, brackets, chassis and panels are cut from flat sheet and bent. Sheet-metal CAD models the bent part **and** its **flat pattern**, the shape the laser actually cuts. Getting the flat length right depends on how the metal stretches in the bend, described by the **K-factor**.

## Sheet-metal features

- **Base flange**: the first wall, from a sketch, with thickness and default bend radius.
- **Edge flange**, **miter flange**, **hem** (folded-over edge for safety and stiffness), **jog** (small offset).
- **Sketched bend**, **louvres**, **forming tools** (dimples, ribs, embosses).
- **Relief** cuts (rectangular, obround, tear) at bend ends stop tearing.
- **Unfold / Fold** to add features across bends; **Flatten** to show the flat pattern.
- **Convert to sheet metal** from a shelled solid.

## Bend allowance and the K-factor

Inside a bend, metal compresses on the inside and stretches on the outside. The **neutral axis**, which keeps its length, sits a fraction K of the thickness from the inside face (K ≈ 0.3–0.5; 0.44 is a common default).

$$BA = \theta\,(R + K\,T)$$
with θ in radians, R the inside bend radius, T the thickness. The flat length is the sum of the straight segments plus the bend allowances.

Alternative tables use **bend deduction** BD = 2(R + T)tan(θ/2) − BA (subtract from outside dimensions). Get K or tables from your fabricator: they depend on tooling, material and process.

## Design rules

- Inside bend radius ≥ thickness (tighter radii crack, especially in aluminium).
- Minimum flange length ≈ 4 × T (the press brake die must grip it).
- Holes at least 2–3 T from bends, or they distort.
- Keep one bend radius across the part (one tool, fewer setups).
- Grain direction: bend across the rolling direction where possible.

## Manufacturing notes

The drawing shows the flat pattern with **bend lines**, bend direction (up/down), angle and radius, plus a **bend table**. Export the flat pattern as DXF for laser or punch.

## Example

A 90° bend in 2 mm steel, R = 2 mm, K = 0.44: BA = (π/2)(2 + 0.88) = 4.52 mm. An L bracket with straight legs of 30 and 40 mm (to the bend tangents) has a flat length of 74.52 mm.

## Recap

- Base, edge and miter flanges; hems, jogs, forming tools; reliefs.
- Neutral axis at K × T; BA = θ(R + KT).
- Flat length = straights + bend allowances; get K from the fabricator.
- R ≥ T; flange ≥ 4T; holes 2–3 T from bends; DXF flat pattern.

## Check yourself

### What does the K-factor describe?
- [x] Where the neutral axis lies within the thickness during bending
- [ ] The strength of the sheet
- [ ] The number of bends
Why: K × T from the inside face.

### Why add bend relief?
- [ ] To make bends sharper
- [x] To stop the material tearing where a bend meets an edge
- [ ] To reduce weight
Why: The bend needs somewhere to go.

## Final test

### A [[a]]° bend, inside radius [[R]] mm, thickness [[T]] mm, K = [[K]]. What is the bend allowance?
Given: a = one of 45, 90, 120, 135; R = one of 1, 1.5, 2, 3; T = one of 1, 1.5, 2, 3; K = one of 0.33, 0.4, 0.44, 0.5
- [x] [[round(a*pi/180*(R + K*T), 3)]] mm
- [ ] [[round(a*pi/180*(R + T), 3)]] mm
- [ ] [[round(a*(R + K*T), 2)]] mm
- [ ] [[round(a*pi/180*R, 3)]] mm
Why: $BA = [[round(a*pi/180, 4)]] \times ([[R]] + [[K]] \times [[T]])$.

### An L bracket has straight legs of [[x]] and [[y]] mm (to the bend tangents) and a 90° bend with BA = [[b]] mm. What is the flat length?
Given: x = 20..80 step 5; y = 20..80 step 5; b = one of 2.5, 3.1, 4.5, 5.2
- [x] [[x + y + b]] mm
- [ ] [[x + y]] mm
- [ ] [[x + y - b]] mm
- [ ] [[x + y + 2*b]] mm
Why: Straights + bend allowance.

### Sheet thickness is [[T]] mm. Using the rules of thumb, what minimum bend radius and flange length?
Given: T = one of 0.8, 1, 1.2, 1.5, 2, 3
- [x] [[T]] mm radius, [[4*T]] mm flange
- [ ] [[4*T]] mm radius, [[T]] mm flange
- [ ] [[round(T/2, 2)]] mm radius, [[2*T]] mm flange
- [ ] [[2*T]] mm radius, [[8*T]] mm flange
Why: R ≥ T; flange ≥ 4T.

### A hole must be at least [[k]] × T from a bend. T = [[T]] mm. What is the minimum distance?
Given: k = one of 2, 2.5, 3; T = one of 1, 1.5, 2, 3
- [x] [[k*T]] mm
- [ ] [[T]] mm
- [ ] [[k*T*2]] mm
Why: [[k]] × [[T]].

### A box has [[n]] bends, each with BA = [[b]] mm, and straight segments totalling [[s]] mm. What is the flat length?
Given: n = 2..6; b = one of 2.4, 3.1, 4.5; s = 100..400 step 10
- [x] [[round(s + n*b, 2)]] mm
- [ ] [[s]] mm
- [ ] [[round(s + b, 2)]] mm
- [ ] [[round(s - n*b, 2)]] mm
Why: [[s]] + [[n]] × [[b]].

### What is a flat pattern?
- [x] The unfolded shape of a sheet-metal part, used for cutting
- [ ] A drawing border
- [ ] A surface
- [ ] An assembly
Why: Exported as DXF for laser or punch.

### What is a hem?
- [x] An edge folded back on itself for safety and stiffness
- [ ] A hole
- [ ] A weld
- [ ] A relief cut
Why: Removes sharp edges.

### What is the neutral axis in a bend?
- [x] The layer of material that keeps its original length
- [ ] The inside face
- [ ] The outside face
- [ ] The bend line on the drawing
Why: It sits at K × T.

### Where should you get the K-factor for real parts?
- [x] From the fabricator, for their tooling and material
- [ ] Always use 0.5
- [ ] From the drawing border
- [ ] It doesn't matter
Why: Values vary with process.

### Why keep one bend radius across a part?
- [x] Fewer tool changes and setups on the press brake
- [ ] It looks nicer
- [ ] The CAD requires it
- [ ] It increases weight
Why: Cheaper manufacture.

### What happens if a bend radius is much smaller than the thickness?
- [x] The material may crack, especially aluminium
- [ ] The part gets stronger
- [ ] Nothing
- [ ] The flat pattern gets longer
Why: Outer fibres overstretch.

### What is a forming tool in sheet-metal CAD?
- [x] A feature that adds shapes like dimples, louvres or ribs by deforming the sheet
- [ ] A press brake
- [ ] A cutting tool
- [ ] A mate
Why: Modelled from a library.

### What should a sheet-metal drawing include?
- [x] Flat pattern, bend lines, bend direction, angle, radius and a bend table
- [ ] Only the 3D view
- [ ] Only the material
- [ ] A rendering
Why: Everything the press brake operator needs.

### Why bend across the grain where possible?
- [x] Bending along the rolling direction is more likely to crack
- [ ] It's faster
- [ ] It uses less material
- [ ] It doesn't matter
Why: Grain affects ductility.

### Can a shelled solid become sheet metal?
- [x] Yes, with a convert-to-sheet-metal feature, if the walls are uniform
- [ ] No, never
- [ ] Only plastics
- [ ] Only if it has no bends
Why: Rips and bends are added.
