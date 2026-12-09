---
title: Molecular shape and intermolecular forces
word: hydrogen bond
week: 5
topic: Molecular shape and forces
tier: full
minutes: 6
---
## Core idea

Molecules have 3D shapes, and shape decides whether a molecule is **polar**. Polarity then decides the **intermolecular forces** between molecules, such as the **hydrogen bond**, which set boiling points, solubility and how proteins fold.

## VSEPR

**Valence shell electron pair repulsion**: electron groups around a central atom (bonds, counted once each whether single or multiple, and lone pairs) push apart as far as possible.

| Electron groups | Lone pairs | Shape | Angle | Example |
|---|---|---|---|---|
| 2 | 0 | linear | 180° | CO₂ |
| 3 | 0 | trigonal planar | 120° | BF₃ |
| 4 | 0 | tetrahedral | 109.5° | CH₄ |
| 4 | 1 | trigonal pyramidal | ≈107° | NH₃ |
| 4 | 2 | bent | ≈104.5° | H₂O |

Lone pairs repel more than bonding pairs, squeezing the bond angles.

## Polarity

A molecule is **polar** if its bond dipoles don't cancel. CO₂ has polar bonds but is linear, so the dipoles cancel: non-polar. H₂O is bent, so they don't cancel: polar.

## Intermolecular forces

Weakest to strongest:

1. **London dispersion forces**: temporary dipoles; in all molecules; larger with more electrons (bigger molecules).
2. **Dipole–dipole**: between polar molecules.
3. **Hydrogen bonds**: H bonded to N, O or F attracted to a lone pair on another N, O or F. Much stronger than other dipole forces.

Stronger forces → higher boiling point and viscosity. "**Like dissolves like**": polar dissolves in polar (salt, sugar in water), non-polar in non-polar (oil in hexane).

## Why it matters in biology and materials

Hydrogen bonds hold the two DNA strands together and fold proteins; they give water its high boiling point and surface tension. Polymer strength often depends on forces between chains.

## Example

H₂O (18 g/mol) boils at 100 °C, while H₂S (34 g/mol) boils at −60 °C. H₂S is heavier, but only water has hydrogen bonds.

## Recap

- VSEPR: groups repel; lone pairs squeeze angles.
- Shapes: linear, trigonal planar, tetrahedral, pyramidal, bent.
- Polar if dipoles don't cancel.
- Dispersion < dipole–dipole < hydrogen bonds; like dissolves like.

## Check yourself

### What is the shape of CH₄?
- [ ] Trigonal planar
- [x] Tetrahedral
- [ ] Bent
Why: 4 bonding groups, no lone pairs.

### Why is CO₂ non-polar even though C=O bonds are polar?
- [x] It is linear, so the bond dipoles cancel
- [ ] Carbon has no electrons
- [ ] Oxygen isn't electronegative
Why: Equal and opposite dipoles.

## Final test

### A central atom has [[b]] bonding groups and [[l]] lone pairs. What is the shape?
Given: j = 0..4; b = pick(j, 2, 3, 4, 3, 2); l = pick(j, 0, 0, 0, 1, 2)
- [x] [[pick(j, "Linear", "Trigonal planar", "Tetrahedral", "Trigonal pyramidal", "Bent")]]
- [ ] [[pick(j, "Bent", "Trigonal pyramidal", "Trigonal planar", "Tetrahedral", "Linear")]]
- [ ] [[pick(j, "Trigonal planar", "Tetrahedral", "Trigonal pyramidal", "Bent", "Tetrahedral")]]
Why: [[b + l]] electron groups; [[l]] lone pair(s).

### What is the approximate bond angle in [[pick(t, "CO₂", "BF₃", "CH₄", "NH₃", "H₂O")]]?
Given: t = 0..4
- [x] [[pick(t, "180°", "120°", "109.5°", "107°", "104.5°")]]
- [ ] [[pick(t, "120°", "109.5°", "90°", "120°", "180°")]]
- [ ] [[pick(t, "109.5°", "90°", "120°", "180°", "120°")]]
Why: [[pick(t, "2 groups: linear", "3 groups: trigonal planar", "4 groups: tetrahedral", "4 groups, 1 lone pair squeezes it", "4 groups, 2 lone pairs squeeze it more")]].

### Which has the higher boiling point: [[pick(t, "H₂O or H₂S", "CH₄ or C₄H₁₀", "HF or HCl", "NH₃ or CH₄", "I₂ or F₂", "ethanol or propane")]]?
Given: t = 0..5
- [x] [[pick(t, "H₂O", "C₄H₁₀", "HF", "NH₃", "I₂", "ethanol")]]
- [ ] [[pick(t, "H₂S", "CH₄", "HCl", "CH₄", "F₂", "propane")]]
- [ ] They boil at the same temperature
Why: [[pick(t, "Water has hydrogen bonds", "The larger molecule has stronger dispersion forces", "HF has hydrogen bonds", "NH₃ has hydrogen bonds", "I₂ has far more electrons, so stronger dispersion", "Ethanol has an O–H group: hydrogen bonds")]].

### Is [[pick(t, "H₂O", "CO₂", "NH₃", "CH₄", "BF₃", "HCl")]] polar?
Given: t = 0..5
- [x] [[pick(t, "Yes", "No", "Yes", "No", "No", "Yes")]]
- [ ] [[pick(t, "No", "Yes", "No", "Yes", "Yes", "No")]]
- [ ] Only when liquid
Why: [[pick(t, "Bent: dipoles don't cancel", "Linear: dipoles cancel", "Pyramidal: dipoles don't cancel", "Tetrahedral and symmetric: cancel", "Trigonal planar and symmetric: cancel", "One polar bond, nothing to cancel it")]].

### Which dissolves well in water: [[pick(t, "table salt or oil", "sugar or wax", "ethanol or hexane", "oil or vinegar")]]?
Given: t = 0..3
- [x] [[pick(t, "Table salt", "Sugar", "Ethanol", "Vinegar")]]
- [ ] [[pick(t, "Oil", "Wax", "Hexane", "Oil")]]
- [ ] Both equally
Why: Like dissolves like: water is polar.

### What does VSEPR stand for?
- [x] Valence shell electron pair repulsion
- [ ] Very small electron particle rule
- [ ] Valence shared electron polarity
- [ ] Volume, size, energy, pressure, radius
Why: Electron groups repel and spread out.

### Why is water's bond angle less than 109.5°?
- [ ] It has no lone pairs
- [x] Its two lone pairs repel more strongly and squeeze the bonds
- [ ] It is linear
- [ ] Hydrogen is large
Why: About 104.5°.

### Which atoms can take part in hydrogen bonding with H?
- [x] N, O and F
- [ ] C and H
- [ ] Any metal
- [ ] Only noble gases
Why: They are small and very electronegative.

### What are London dispersion forces?
- [ ] Ionic bonds
- [x] Weak attractions from temporary dipoles, present in all molecules
- [ ] Covalent bonds
- [ ] Hydrogen bonds
Why: They grow with molecule size.

### Which intermolecular force is strongest?
- [ ] Dispersion
- [ ] Dipole–dipole
- [x] Hydrogen bond
- [ ] All equal
Why: Strong dipoles plus small atoms.

### What holds the two strands of DNA together?
- [x] Hydrogen bonds between bases
- [ ] Ionic bonds
- [ ] Metallic bonds
- [ ] Dispersion only
Why: They are strong enough to hold, weak enough to unzip.

### What does "like dissolves like" mean?
- [x] Polar substances dissolve in polar solvents, non-polar in non-polar
- [ ] Solids dissolve in solids
- [ ] Everything dissolves in water
- [ ] Only identical substances mix
Why: Similar forces mix easily.

### How do intermolecular forces affect boiling point?
- [ ] Stronger forces lower it
- [x] Stronger forces raise it
- [ ] No effect
- [ ] Only mass matters
Why: More energy is needed to separate molecules.

### How is a double bond counted in VSEPR?
- [x] As one electron group
- [ ] As two groups
- [ ] As a lone pair
- [ ] Not at all
Why: It points in one direction.

### What is the shape of NH₃?
- [ ] Trigonal planar
- [x] Trigonal pyramidal
- [ ] Tetrahedral
- [ ] Bent
Why: 3 bonds and 1 lone pair.
