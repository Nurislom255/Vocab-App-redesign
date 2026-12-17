---
title: Sheet-metal forming
word: deep drawing
week: 6
topic: Sheet-metal forming
tier: full
minutes: 9
---
## Core idea

Car bodies, appliance panels, cans and brackets are made from **sheet metal** (typically 0.4–6 mm thick) by cutting and forming it in **presses**. Sheet parts are light, stiff for their weight, and very cheap per part at high volume once the dies are made. The three key operations are **shearing**, **bending** and **deep drawing**.

## Shearing (blanking and punching)

A punch pushes sheet through a die; the metal deforms, then fractures. **Blanking** keeps the piece that falls through; **punching (piercing)** keeps the sheet with the hole.
- **Clearance** c = a·t (t thickness; a ≈ 0.045–0.075 depending on material). Too small: excessive force and wear; too large: big burrs.
- Blanking: die = blank size; punch = die − 2c. Punching: punch = hole size; die = punch + 2c.
- Force F = S·t·L, with shear strength S ≈ 0.7 × UTS and L the cut perimeter.

## Bending

- Outer fibres stretch, inner compress; the **neutral axis** keeps its length.
- **Bend allowance** (arc length of neutral axis): BA = 2π·(α/360)·(R + K_ba·t), with K_ba ≈ 0.33 if R < 2t, else 0.5.
- Minimum bend radius before cracking, often a multiple of t.
- **Springback**: elastic recovery opens the bend after unloading; compensate by **overbending** or bottoming/coining.
- Bending force (V-die): F = K_bf·TS·w·t²/D (K_bf = 1.33 for V-die, D die opening).

## Deep drawing

A punch pushes a flat blank into a die to form a cup, while a **blank holder** stops wrinkling of the flange.
- **Drawing ratio** DR = D_blank/D_punch; limit about **2.0** in one draw. Larger needs **redrawing**.
- Reduction r = (D_b − D_p)/D_b, under about 0.5.
- Blank size from surface area constancy, e.g. flat-bottomed cup: D_b = √(d² + 4dh).
- Force F ≈ π·D_p·t·TS·(D_b/D_p − 0.7).
- Defects: wrinkling (too little holder force), tearing (too much), **earing** (anisotropy).

## Presses and dies

Mechanical presses (fast, fixed stroke) and hydraulic presses (full force over the stroke). **Progressive dies** perform several operations at successive stations as the strip advances; **transfer dies** move separate blanks. Other processes: stretch forming, spinning, hydroforming, roll forming.

## Example

Punching a 20 mm hole in 2 mm steel (UTS 450 MPa): S ≈ 315 MPa; F = 315 × 2 × π × 20 = 39.6 kN.

## Recap

- Shearing: c = at; blank → die sized, hole → punch sized; F = S t L.
- Bending: neutral axis; BA = 2π(α/360)(R + K t); springback, overbend.
- Deep drawing: DR ≤ ~2; blank holder; D_b = √(d² + 4dh); wrinkling vs tearing vs earing.
- Progressive and transfer dies.

## Check yourself

### In blanking, which tool is made to the part size?
- [x] The die
- [ ] The punch
- [ ] Neither
Why: The punch is smaller by twice the clearance.

### What causes wrinkling in deep drawing?
- [x] Too little blank-holder force
- [ ] Too much blank-holder force
- [ ] Too much clearance
Why: The flange buckles under compression.

## Final test

### A [[d]] mm hole is punched in [[t]] mm sheet with UTS [[u]] MPa. What force is needed (S = 0.7 UTS)?
Given: d = one of 10, 16, 20, 30, 50; t = one of 1, 1.5, 2, 3; u = one of 300, 400, 450, 600
- [x] [[round(0.7*u*t*pi*d/1000, 2)]] kN
- [ ] [[round(u*t*pi*d/1000, 2)]] kN
- [ ] [[round(0.7*u*t*pi*d^2/4/1000, 2)]] kN
- [ ] [[round(0.7*u*pi*d/1000, 2)]] kN
Why: F = S t πd.

### A [[d]] mm round blank is cut from [[t]] mm sheet with clearance factor a = [[a]]. What are the punch and die diameters?
Given: d = one of 40, 50, 75, 100; t = one of 1, 1.5, 2, 3; a = one of 0.045, 0.06, 0.075
- [x] Die [[d]] mm, punch [[round(d - 2*a*t, 3)]] mm
- [ ] Punch [[d]] mm, die [[round(d + 2*a*t, 3)]] mm
- [ ] Die [[d]] mm, punch [[round(d - a*t, 4)]] mm
- [ ] Die [[round(d + 2*a*t, 3)]] mm, punch [[d]] mm
Why: Blanking: die = blank; punch = die − 2c, c = [[round(a*t, 4)]] mm.

### A [[t]] mm sheet is bent [[al]]° with inside radius [[r]] mm. What is the bend allowance?
Given: t = one of 1, 2, 3, 4; al = one of 45, 60, 90, 120; r = one of 3, 5, 8, 10
- [x] [[round(2*pi*al/360*(r + if(r < 2*t, 0.33, 0.5)*t), 3)]] mm
- [ ] [[round(2*pi*al/360*r, 3)]] mm
- [ ] [[round(2*pi*al/360*(r + t), 3)]] mm
- [ ] [[round(pi*al/360*(r + 0.5*t), 3)]] mm
Why: K = [[if(r < 2*t, 0.33, 0.5)]] (R [[if(r < 2*t, "<", "≥")]] 2t).

### A flat-bottomed cup of diameter [[d]] mm and height [[h]] mm is drawn. What blank diameter is needed, and is the drawing ratio within 2.0?
Given: d = one of 40, 50, 60, 80; h = one of 15, 20, 30, 40, 50
- [x] [[round(sqrt(d^2 + 4*d*h), 2)]] mm; [[if(sqrt(d^2 + 4*d*h)/d <= 2, "yes", "no")]] (DR = [[round(sqrt(d^2 + 4*d*h)/d, 3)]])
- [ ] [[d + 2*h]] mm; [[if((d + 2*h)/d <= 2, "yes", "no")]] (DR = [[round((d + 2*h)/d, 3)]])
- [ ] [[round(sqrt(d^2 + 2*d*h), 2)]] mm; [[if(sqrt(d^2 + 2*d*h)/d <= 2, "yes", "no")]] (DR = [[round(sqrt(d^2 + 2*d*h)/d, 3)]])
- [ ] [[round(sqrt(d^2 + 4*d*h), 2)]] mm; [[if(sqrt(d^2 + 4*d*h)/d <= 2, "no", "yes")]] (DR = [[round(sqrt(d^2 + 4*d*h)/d, 3)]])
Why: Surface area constancy.

### A [[db]] mm blank is drawn into a [[dp]] mm cup from [[t]] mm sheet with UTS [[u]] MPa. Estimate the drawing force.
Given: db = one of 100, 120, 150; dp = one of 60, 75, 80; t = one of 1, 1.5, 2; u = one of 300, 400, 500
- [x] [[round(pi*dp*t*u*(db/dp - 0.7)/1000, 2)]] kN
- [ ] [[round(pi*dp*t*u/1000, 2)]] kN
- [ ] [[round(pi*db*t*u*(db/dp - 0.7)/1000, 2)]] kN
- [ ] [[round(pi*dp*t*u*(dp/db - 0.7)/1000, 2)]] kN
Why: F = πD_p t TS(D_b/D_p − 0.7).

### What is the difference between blanking and punching?
- [x] Blanking keeps the cut-out piece; punching keeps the sheet with the hole
- [ ] They're the same
- [ ] Blanking bends the sheet
- [ ] Punching draws cups
Why: Which part is the product.

### What happens if shearing clearance is too large?
- [x] Large burrs and rough edges
- [ ] Excessive force only
- [ ] No cut
- [ ] Better edges
Why: The metal bends before fracturing.

### What is springback?
- [x] Elastic recovery that opens a bend after unloading
- [ ] Cracking at the bend
- [ ] Wrinkling
- [ ] Earing
Why: Compensated by overbending.

### What is the neutral axis in bending?
- [x] The layer that neither stretches nor compresses
- [ ] The outside surface
- [ ] The die centre
- [ ] The bend line on the drawing
Why: Used for flat-length calculation.

### What does a blank holder do in deep drawing?
- [x] Holds the flange to prevent wrinkling while letting metal flow in
- [ ] Cuts the blank
- [ ] Heats the sheet
- [ ] Ejects the cup
Why: Force must be balanced.

### What is earing?
- [x] Wavy cup rims from the sheet's directional properties (anisotropy)
- [ ] Wrinkling
- [ ] Tearing at the base
- [ ] A burr
Why: Trimmed off.

### What is a progressive die?
- [x] A die with several stations performing operations in sequence as the strip advances
- [ ] A die that wears gradually
- [ ] A casting die
- [ ] A bending die only
Why: One part per stroke.

### Why is sheet metal popular for car bodies?
- [x] It's light, stiff for its weight and cheap per part at high volume
- [ ] It's the strongest form of steel
- [ ] It needs no tooling
- [ ] It can't rust
Why: Pressed panels.

### When is redrawing needed?
- [x] When the drawing ratio required exceeds about 2
- [ ] Always
- [ ] Never
- [ ] Only for aluminium
Why: Single-draw limit.

### What is metal spinning?
- [x] Forming a rotating sheet over a mandrel with a roller tool
- [ ] Cutting sheet
- [ ] Casting
- [ ] Rolling wire
Why: Good for axisymmetric parts in low volume.
