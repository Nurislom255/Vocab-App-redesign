---
title: Advanced features
word: loft
week: 4
topic: Advanced features
tier: full
minutes: 6
---
## Core idea

Extrude and revolve handle prismatic and round parts. Real products, and especially medical and consumer ones, need more: tubes that bend, shapes that blend between sections, hollow housings, stiffening ribs and the slight tapers that let moulded parts leave the mould. These come from **sweep, loft, shell, rib and draft**.

## Sweep

A **profile** sketch moves along a **path** sketch: a tube, a handrail, a catheter, a spring (path = helix). The profile is usually perpendicular to the path at its start. Volume of a constant profile ≈ profile area × path length. A tight path radius smaller than the profile can make the sweep self-intersect and fail.

## Loft

A **loft** blends between two or more profiles on different planes: a bottle neck, a turbine blade, a prosthetic socket from a stump to a pylon. **Guide curves** control the shape between profiles; start/end tangency controls how it meets other faces. Profiles should have matching numbers of segments, or the loft twists.

## Shell

**Shell** hollows a solid, leaving walls of a given thickness, and removes the faces you select (open top). Used for housings, cases and containers. Different walls can have different thicknesses. Shell usually goes after the main shape but before small details.

## Rib

A **rib** is a thin wall added from an open sketch line to stiffen a part without adding much mass; it extends to meet the existing geometry. In plastic parts, rib thickness is typically 50–70 % of the wall thickness to avoid sink marks.

## Draft

**Draft** tapers faces by a small angle (1–3°) relative to the **pull direction**, so a moulded or cast part releases from the tool. A face of height h with draft θ shifts by h·tan θ at the top.

## Example

A handheld device housing: extrude the outer shape; fillet the vertical edges; shell 2 mm, removing the bottom face; add 1.2 mm ribs inside to stiffen the screw bosses; draft the outer walls 1.5° from the parting line for moulding.

## Recap

- Sweep = profile along path; loft = blend between profiles.
- Shell hollows with set wall thickness, removing selected faces.
- Ribs stiffen with little mass.
- Draft (1–3°) lets moulded parts release.

## Check yourself

### Which feature blends between two different cross-sections on separate planes?
- [ ] Sweep
- [x] Loft
- [ ] Rib
Why: Sweep moves one profile along a path.

### What is draft for?
- [x] Letting moulded or cast parts release from the tool
- [ ] Making parts stronger
- [ ] Hollowing parts
Why: Vertical walls would stick.

## Final test

### A ⌀[[d]] mm circular profile is swept along a path [[L]] mm long. What is the volume?
Given: d = 2..12; L = 50..500 step 50
- [x] [[round(pi*d^2/4*L, 0)]] mm³
- [ ] [[round(pi*d*L, 0)]] mm³
- [ ] [[round(pi*d^2*L, 0)]] mm³
- [ ] [[d*L]] mm³
Why: $\pi \times [[d]]^2/4 \times [[L]] \approx [[round(pi*d^2/4*L, 0)]]$ mm³.

### A wall [[h]] mm tall has a draft of [[a]]°. How far does its top edge move inward?
Given: h = 10..80 step 5; a = one of 0.5, 1, 1.5, 2, 3, 5
- [x] [[round(h*tan(a*pi/180), 2)]] mm
- [ ] [[round(h*sin(a*pi/180)*2, 2)]] mm
- [ ] [[round(h*a/10, 2)]] mm
- [ ] [[h]] mm
Why: $[[h]] \times \tan [[a]]° \approx [[round(h*tan(a*pi/180), 2)]]$ mm.

### A box [[L]] × [[W]] × [[H]] mm is shelled to [[t]] mm walls with the top face removed. What is the volume of material?
Given: L = 40..120 step 10; W = 30..80 step 10; H = 20..60 step 10; t = one of 1, 1.5, 2, 2.5, 3
- [x] [[round(L*W*H - (L - 2*t)*(W - 2*t)*(H - t), 1)]] mm³
- [ ] [[round(L*W*H - (L - 2*t)*(W - 2*t)*(H - 2*t), 1)]] mm³
- [ ] [[L*W*H]] mm³
- [ ] [[round(L*W*H - (L - t)*(W - t)*(H - t), 1)]] mm³
Why: Inside cavity $([[L]] - 2t)([[W]] - 2t)([[H]] - t)$, since the top is open: [[round(L*W*H - (L - 2*t)*(W - 2*t)*(H - t), 1)]] mm³.

### A plastic part has [[w]] mm walls. What rib thickness range is recommended (50–70 %)?
Given: w = one of 1.5, 2, 2.5, 3, 4, 5
- [x] [[round(0.5*w, 2)]]–[[round(0.7*w, 2)]] mm
- [ ] [[w]]–[[round(1.5*w, 2)]] mm
- [ ] [[round(0.1*w, 2)]]–[[round(0.2*w, 2)]] mm
- [ ] [[round(1.5*w, 2)]]–[[2*w]] mm
Why: Thick ribs cause sink marks on the outer face.

### Which feature fits: [[pick(t, "a coil spring", "a prosthetic socket blending from oval to round", "a hollow phone case", "stiffening a thin plate", "a tapered wall so a casting releases", "a bent handrail tube")]]?
Given: t = 0..5
- [x] [[pick(t, "Sweep along a helix", "Loft", "Shell", "Rib", "Draft", "Sweep")]]
- [ ] [[pick(t, "Loft", "Sweep", "Rib", "Shell", "Shell", "Loft")]]
- [ ] [[pick(t, "Revolve", "Revolve", "Loft", "Draft", "Rib", "Rib")]]
Why: [[pick(t, "A circle moves along a helix", "Blend between different sections", "Hollow with set walls", "Thin stiffening wall", "Taper in the pull direction", "Constant profile along a path")]].

### What two sketches does a sweep need?
- [x] A profile and a path
- [ ] Two profiles
- [ ] A profile and an axis
- [ ] Only a path
Why: The profile travels along the path.

### What are guide curves in a loft?
- [ ] The profiles
- [x] Curves that control the shape between the profiles
- [ ] The pull direction
- [ ] Construction lines in sketches
Why: Without them the blend is the simplest one.

### Why might a loft twist badly?
- [x] The profiles have different numbers of segments or mismatched start points
- [ ] The part is too small
- [ ] The material is wrong
- [ ] Draft is missing
Why: Matching points connect corresponding segments.

### What does shell remove?
- [x] Interior material, and the faces you select
- [ ] All faces
- [ ] Only fillets
- [ ] The sketch
Why: The rest become walls of set thickness.

### Why use ribs instead of a thicker wall?
- [x] They add stiffness with much less mass and material
- [ ] They look nicer
- [ ] They remove draft
- [ ] They are required by CAD
Why: Stiffness rises with depth, not thickness.

### What is the pull direction?
- [x] The direction a mould half moves away from the part
- [ ] The sweep path
- [ ] The extrusion depth
- [ ] The printer's z axis
Why: Draft is measured relative to it.

### Why might a sweep fail?
- [x] The path bends more tightly than the profile's size, so it self-intersects
- [ ] The path is too long
- [ ] The profile is a circle
- [ ] It has no draft
Why: Use a larger bend radius.

### When is shell usually applied?
- [x] After the main shape, before small details
- [ ] Before any sketch
- [ ] At the very end, after fillets on inner faces
- [ ] Never with fillets
Why: Fillets made before shelling carry inside nicely.

### What typical draft angle is used?
- [ ] 20–30°
- [x] 1–3°
- [ ] 0°
- [ ] 45°
Why: Enough to release, small enough to keep shape.

### Can shell give different walls different thicknesses?
- [x] Yes
- [ ] No
- [ ] Only for cylinders
- [ ] Only with draft
Why: Multi-thickness settings.
