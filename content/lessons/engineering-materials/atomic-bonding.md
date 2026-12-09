---
title: Atomic structure and bonding
word: bond energy
week: 2
topic: Atomic structure and bonding
tier: full
minutes: 7
---
## Core idea

Why does tungsten melt at 3422 °C but lead at 327 °C? Why is diamond the hardest material and graphite a lubricant? Properties start with how atoms bond. Strong bonds give high melting points and stiffness; the type of bond decides ductility, conductivity and more.

## Atoms and electrons

An atom has a nucleus (protons, neutrons) and electrons in shells. **Valence electrons** (outer shell) take part in bonding. **Electronegativity** is how strongly an atom attracts bonding electrons: large differences between atoms → ionic bonds; similar values → covalent or metallic.

## Primary bonds

| Bond | Mechanism | Properties |
|---|---|---|
| **Ionic** | Electron transfer; + and − ions attract (NaCl, MgO, Al₂O₃) | Strong, high melting, brittle, insulating in solid state |
| **Covalent** | Shared electron pairs, directional (diamond, Si, polymer chains) | Very strong, hard, often insulating |
| **Metallic** | Positive ions in a "sea" of delocalised electrons (Fe, Cu, Al) | Ductile (non-directional), conductive, shiny |

## Secondary bonds

Weak **van der Waals** forces and **hydrogen bonds** between molecules and polymer chains. They explain why polymers soften at low temperature and why water has a high boiling point for its size.

## Bond energy and properties

The net force between two atoms is zero at the equilibrium spacing r₀; the energy curve has a minimum, the **bond energy** E₀.
- Deeper well (higher E₀) → **higher melting point**.
- Steeper curve at r₀ → **higher elastic modulus**.
- More asymmetric (shallow) well → **higher thermal expansion**.

That's why ceramics and refractory metals are stiff, high-melting and expand little; polymers are the opposite.

## Mixed bonding

Many materials mix types: polymers have covalent chains plus secondary bonds between chains; ceramics are partly ionic and partly covalent (Pauling: % ionic character = $(1 - e^{-0.25(\Delta X)^2}) \times 100$, with ΔX the electronegativity difference).

## Example

Mg–O: ΔX = 3.44 − 1.31 = 2.13 → % ionic = (1 − e^(−1.13)) × 100 ≈ 68 %. Si–C: ΔX = 0.65 → 10 %: mostly covalent, hence SiC's extreme hardness.

## Recap

- Valence electrons and electronegativity drive bonding.
- Ionic, covalent, metallic (primary); van der Waals, hydrogen (secondary).
- Deep energy well → high melting point; steep → high E; shallow → high expansion.
- Mixed bonding; Pauling % ionic character.

## Check yourself

### Why are metals ductile?
- [x] Metallic bonds are non-directional, so atoms can slip without breaking bonds
- [ ] They have ionic bonds
- [ ] They have no bonds
Why: Electron sea.

### What bonds hold polymer chains to each other?
- [ ] Ionic
- [x] Secondary (van der Waals, hydrogen)
- [ ] Metallic
Why: Weak, so polymers soften easily.

## Final test

### Two elements have electronegativities [[a]] and [[b]]. What is the percent ionic character of their bond?
Given: a = one of 0.93, 1.31, 1.61, 1.9; b = one of 2.55, 3.04, 3.16, 3.44, 3.98
- [x] [[round((1 - exp(-0.25*(b - a)^2))*100, 1)]] %
- [ ] [[round(exp(-0.25*(b - a)^2)*100, 1)]] %
- [ ] [[round((b - a)*100/4, 1)]] %
- [ ] [[round((1 - exp(-0.25*(b - a)))*100, 1)]] %
Why: ΔX = [[round(b - a, 2)]]; $(1 - e^{-0.25 \Delta X^2}) \times 100$.

### Which melts at a higher temperature: a material with bond energy [[a]] eV or one with [[b]] eV?
Given: a = one of 0.1, 0.5, 1.5, 3.5, 7; b = one of 0.2, 1, 2.5, 4.5, 8.5
Require: a != b
- [x] The one with [[max(a, b)]] eV
- [ ] The one with [[min(a, b)]] eV
- [ ] They melt at the same temperature
Why: A deeper energy well needs more energy to separate atoms.

### Two elements differ in electronegativity by ΔX = [[d]]. How would you classify the bond (ionic > 1.7, polar covalent 0.4–1.7, covalent < 0.4)?
Given: d = one of 0.1, 0.2, 0.35, 0.5, 0.9, 1.2, 1.5, 1.9, 2.2, 2.5, 3
- [x] [[if(d > 1.7, "Mostly ionic", if(d >= 0.4, "Polar covalent", "Covalent"))]]
- [ ] [[if(d > 1.7, "Covalent", if(d >= 0.4, "Mostly ionic", "Polar covalent"))]]
- [ ] [[if(d > 1.7, "Polar covalent", if(d >= 0.4, "Covalent", "Mostly ionic"))]]
- [ ] Metallic
Why: ΔX = [[d]] falls in the [[if(d > 1.7, "ionic", if(d >= 0.4, "polar covalent", "covalent"))]] range.

### Ion pair A has charges ±[[q1]] at spacing [[r1]] nm; pair B has ±[[q2]] at [[r2]] nm. How many times stronger is the Coulomb attraction in A than in B?
Given: q1 = 1..3; q2 = 1..3; r1 = one of 0.21, 0.24, 0.28, 0.32; r2 = one of 0.2, 0.25, 0.3, 0.35
- [x] [[round((q1^2/r1^2)/(q2^2/r2^2), 3)]]
- [ ] [[round((q1/r1)/(q2/r2), 3)]]
- [ ] [[round((q1^2*r1^2)/(q2^2*r2^2), 3)]]
- [ ] [[round(q1^2/q2^2, 3)]]
Why: $F \propto q_1 q_2/r^2$: $([[q1]]^2/[[r1]]^2) \div ([[q2]]^2/[[r2]]^2)$.

### What is a valence electron?
- [x] An outer-shell electron that takes part in bonding
- [ ] An electron in the nucleus
- [ ] A free electron in a vacuum
- [ ] A proton
Why: Determines chemical behaviour.

### What is electronegativity?
- [x] How strongly an atom attracts bonding electrons
- [ ] The atom's mass
- [ ] Its melting point
- [ ] Its number of neutrons
Why: Differences decide bond type.

### What is an ionic bond?
- [x] Attraction between ions formed by electron transfer
- [ ] Shared electron pairs
- [ ] A sea of electrons
- [ ] A hydrogen bridge
Why: e.g. NaCl.

### What is a covalent bond?
- [x] A bond formed by sharing electron pairs, directional
- [ ] Electron transfer
- [ ] A weak dipole attraction
- [ ] Delocalised electrons
Why: e.g. diamond, silicon.

### Why are ceramics brittle?
- [x] Their ionic/covalent bonds resist the slip needed for plastic deformation
- [ ] They are too soft
- [ ] They have metallic bonds
- [ ] They are polymers
Why: Cracks propagate instead.

### Why do metals conduct electricity?
- [x] Delocalised electrons move freely
- [ ] Ions move through them
- [ ] They have covalent bonds
- [ ] They are magnetic
Why: The electron sea.

### What does the slope of the force–distance curve at r₀ relate to?
- [x] The elastic modulus
- [ ] The density
- [ ] Colour
- [ ] Electrical charge
Why: Stiffer bonds, higher E.

### What are van der Waals forces?
- [x] Weak attractions between molecules due to temporary or permanent dipoles
- [ ] Strong ionic bonds
- [ ] Nuclear forces
- [ ] Metallic bonds
Why: Secondary bonds.

### Why does graphite act as a lubricant while diamond is hard?
- [x] Graphite's layers are held by weak secondary bonds and slide; diamond is covalent in 3D
- [ ] Graphite is a metal
- [ ] Diamond is a polymer
- [ ] They are the same
Why: Same element, different bonding.

### What is the equilibrium spacing r₀?
- [x] The distance where attractive and repulsive forces balance
- [ ] The atom's diameter always
- [ ] The bond length at melting
- [ ] Zero
Why: The energy minimum.

### Which bond type has the highest typical bond energy?
- [x] Ionic and covalent (primary bonds)
- [ ] Van der Waals
- [ ] Hydrogen
- [ ] They are all equal
Why: Secondary bonds are much weaker.

### A bond-energy well is deeper, steeper and more symmetric than another's. What do you expect?
- [x] Higher melting point, higher modulus and lower thermal expansion
- [ ] Lower melting point and higher expansion
- [ ] No change in properties
- [ ] Higher expansion only
Why: Strong, stiff bonds.
