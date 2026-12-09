---
title: Chemical bonding
word: covalent bond
week: 4
topic: Chemical bonding
tier: full
minutes: 6
---
## Core idea

Atoms bond to reach a more stable arrangement of electrons, often a full outer shell of eight (the **octet rule**). How they do it depends on how strongly each atom pulls on electrons: they **transfer** electrons (ionic), **share** them (covalent), or pool them (metallic).

## Ionic bonds

A metal with low electronegativity gives electrons to a non-metal with high electronegativity. The resulting ions attract each other in a 3D **lattice**. Ionic solids (NaCl, MgO) are hard, brittle, have high melting points, and conduct electricity only when molten or dissolved.

Formula: charges must balance. Mg²⁺ and Cl⁻ → MgCl₂; Al³⁺ and O²⁻ → Al₂O₃.

## Covalent bonds

Two non-metals share electron pairs. One shared pair = **single bond** (H–H), two = double (O=O), three = triple (N≡N). More shared pairs make shorter, stronger bonds. If the electronegativities differ (but by less than about 1.7), the sharing is unequal: a **polar covalent** bond with partial charges δ+ and δ−, as in H–Cl.

## Metallic bonds

Metal atoms release valence electrons into a shared "sea" around a lattice of cations. This explains why metals conduct electricity and heat, are shiny, and are malleable (layers slide without breaking bonds).

## Lewis structures

Dots for valence electrons, lines for bonding pairs. Steps:

1. Count all valence electrons (add one per negative charge, remove one per positive charge).
2. Connect atoms with single bonds (the least electronegative atom usually central; H is always terminal).
3. Complete octets on outer atoms with lone pairs, then the central atom.
4. If the central atom lacks an octet, make double or triple bonds.

CO₂: 4 + 2×6 = 16 electrons → O=C=O with two lone pairs on each O.

## Example

Water: H has 1 valence electron, O has 6, total 8. Two O–H bonds use 4; the other 4 sit as two lone pairs on O. O has its octet, each H its pair. The O–H bonds are polar because O (3.4) is much more electronegative than H (2.2).

## Recap

- Ionic: transfer, lattice of ions, charges balance in the formula.
- Covalent: shared pairs; single, double, triple; polar if electronegativities differ.
- Metallic: cations in a sea of electrons.
- Lewis structures: count electrons, bond, complete octets.

## Check yourself

### What is the formula of the compound of Mg²⁺ and Cl⁻?
- [ ] MgCl
- [x] MgCl₂
- [ ] Mg₂Cl
Why: One 2+ needs two 1−.

### How many electrons does a triple bond share?
- [ ] 3
- [x] 6
- [ ] 2
Why: Three pairs.

## Final test

### What formula forms from ions with charges [[pick(i, "+1", "+2", "+3")]] and [[pick(j, "−1", "−2", "−3")]]?
Given: i = 0..2; j = 0..2; a = i + 1; b = j + 1; g = gcd(a, b)
- [x] M[[pick(b/g - 1, "", "₂", "₃")]]X[[pick(a/g - 1, "", "₂", "₃")]]
- [ ] M[[pick(a/g - 1, "", "₂", "₃")]]X[[pick(b/g - 1, "", "₂", "₃")]][[if(a == b, "₂", "")]]
- [ ] M[[pick(a + b - 2, "₂", "₃", "₄", "₅", "₆")]]X
Why: Total positive charge must equal total negative: [[b/g]] × [[a]] = [[a/g]] × [[b]].

### How many valence electrons are in [[pick(t, "H₂O", "CO₂", "NH₃", "CH₄", "OH⁻", "NH₄⁺")]]?
Given: t = 0..5
- [x] [[pick(t, 8, 16, 8, 8, 8, 8)]]
- [ ] [[pick(t, 10, 12, 7, 10, 7, 9)]]
- [ ] [[pick(t, 6, 18, 10, 6, 9, 10)]]
Why: [[pick(t, "O 6 + 2×H 1 = 8", "C 4 + 2×O 6 = 16", "N 5 + 3×H 1 = 8", "C 4 + 4×H 1 = 8", "O 6 + H 1 + 1 for the charge = 8", "N 5 + 4×H 1 − 1 for the charge = 8")]].

### Electronegativities [[a]] and [[b]]. Which bond type is it (ionic above 1.7, polar covalent above 0.4, otherwise non-polar covalent)?
Given: a = one of 0.9, 2.1, 2.2, 2.5, 3; b = one of 2.2, 2.5, 3, 3.2, 3.4, 4
- [x] [[if(abs(b - a) > 1.7, "Ionic", if(abs(b - a) > 0.4, "Polar covalent", "Non-polar covalent"))]]
- [ ] [[if(abs(b - a) > 1.7, "Polar covalent", if(abs(b - a) > 0.4, "Non-polar covalent", "Ionic"))]]
- [ ] [[if(abs(b - a) > 1.7, "Non-polar covalent", if(abs(b - a) > 0.4, "Ionic", "Polar covalent"))]]
Why: The difference is [[round(abs(b - a), 1)]].

### A molecule has [[v]] valence electrons and [[s]] single bonds. How many lone pairs does it have?
Given: s = 2..4; l = 0..4; v = 2*s + 2*l
- [x] [[l]]
- [ ] [[v - s]]
- [ ] [[(v - s)/2]]
- [ ] [[s]]
Why: Bonds use $2 \times [[s]] = [[2*s]]$ electrons; the remaining [[v - 2*s]] form [[l]] pairs.

### Which bond type is in [[pick(t, "NaCl", "Cl₂", "copper wire", "H₂O", "MgO", "solid iron")]]?
Given: t = 0..5
- [x] [[pick(t, "Ionic", "Covalent", "Metallic", "Covalent", "Ionic", "Metallic")]]
- [ ] [[pick(t, "Covalent", "Ionic", "Ionic", "Metallic", "Covalent", "Ionic")]]
- [ ] [[pick(t, "Metallic", "Metallic", "Covalent", "Ionic", "Metallic", "Covalent")]]
Why: Metal + non-metal → ionic; non-metals → covalent; metal alone → metallic.

### What is the octet rule?
- [x] Atoms tend to gain, lose or share electrons to have eight in their outer shell
- [ ] Every molecule has eight atoms
- [ ] Bonds have eight electrons
- [ ] Atoms have eight protons
Why: A full outer shell is stable.

### Why do ionic solids conduct only when molten or dissolved?
- [ ] They have no electrons
- [x] Their ions can only move when not locked in the lattice
- [ ] They become metals
- [ ] Water conducts by itself
Why: Charge carriers must be free to move.

### What is a polar covalent bond?
- [x] Shared electrons pulled more towards the more electronegative atom
- [ ] A bond between two identical atoms
- [ ] An ionic bond
- [ ] A bond in metals
Why: It creates partial charges δ+ and δ−.

### Why are metals malleable?
- [ ] They have no bonds
- [x] Layers of cations can slide in the electron sea without breaking the bonding
- [ ] They are ionic
- [ ] They are liquids
Why: The electron sea holds them in any position.

### Which atom is usually central in a Lewis structure?
- [x] The least electronegative one (never H)
- [ ] Hydrogen
- [ ] The most electronegative one
- [ ] The heaviest one always
Why: H can only make one bond.

### How do multiple bonds compare with single bonds?
- [x] Shorter and stronger
- [ ] Longer and weaker
- [ ] The same
- [ ] Only in metals
Why: More shared electrons pull the atoms closer.

### What is a lone pair?
- [ ] A bonding pair
- [x] A pair of valence electrons not shared in a bond
- [ ] One electron alone
- [ ] A proton pair
Why: Water's O has two.

### What is a crystal lattice?
- [x] A regular 3D arrangement of particles, like the ions in NaCl
- [ ] A covalent molecule
- [ ] A gas
- [ ] A Lewis dot
Why: Each ion is surrounded by opposite charges.

### What holds metal atoms together?
- [ ] Shared electron pairs between two atoms
- [x] A sea of delocalised electrons around metal cations
- [ ] Ionic attraction between different elements
- [ ] Hydrogen bonds
Why: That is metallic bonding.

### What bond holds the two atoms of N₂ together?
- [ ] Single
- [ ] Double
- [x] Triple
- [ ] Ionic
Why: N≡N completes both octets.
