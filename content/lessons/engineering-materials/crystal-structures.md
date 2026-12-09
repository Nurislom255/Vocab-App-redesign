---
title: Crystal structures
word: unit cell
week: 3
topic: Crystal structures
tier: full
minutes: 8
---
## Core idea

Metals and many ceramics are **crystalline**: their atoms sit in a repeating 3D pattern. The pattern's smallest repeating box is the **unit cell**. Knowing it lets you predict density, which planes slip easily (ductility), and how X-rays diffract, the main way crystal structures are measured.

## The three common metal structures

| Structure | Atoms per cell | Coordination number | Packing factor | a in terms of R | Examples |
|---|---|---|---|---|---|
| **BCC** (body-centred cubic) | 2 | 8 | 0.68 | a = 4R/√3 | α-Fe (ferrite), Cr, W, Mo |
| **FCC** (face-centred cubic) | 4 | 12 | 0.74 | a = 2√2 R | Al, Cu, Ni, Au, γ-Fe (austenite) |
| **HCP** (hexagonal close-packed) | 6 | 12 | 0.74 | c/a ≈ 1.633 | Ti, Mg, Zn |

FCC metals are typically the most ductile (many slip systems on close-packed planes); HCP metals have fewer slip systems and are less formable at room temperature. **Polymorphism**: iron is BCC at room temperature and FCC between 912 and 1394 °C, the key to heat-treating steel.

## Density from the unit cell

$$\rho = \frac{nA}{V_C N_A}$$
n = atoms per cell, A = atomic mass (g/mol), V_C = cell volume (a³ for cubic), N_A = 6.022 × 10²³.

## Miller indices

Directions **[uvw]**: subtract tail from head coordinates, clear fractions. Planes **(hkl)**: take intercepts with the axes (in units of a), take reciprocals, clear fractions. A plane parallel to an axis has intercept ∞ → index 0. Families: {100}, ⟨111⟩. Planes in cubic crystals are spaced
$$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$

## X-ray diffraction

X-rays reflect constructively from planes when **Bragg's law** holds:
$$n\lambda = 2d\sin\theta$$
Measuring the angles 2θ of the peaks identifies the crystal structure, lattice parameter and phases present. Cu Kα radiation: λ = 0.1542 nm.

## Single crystals, polycrystals, amorphous

Most metals are **polycrystalline** (many grains with different orientations). Turbine blades can be **single crystals**. Glass and many polymers are **amorphous**: no long-range order.

## Example

Copper: FCC, R = 0.128 nm, A = 63.5 g/mol. a = 2√2 × 0.128 = 0.362 nm; V = 4.74 × 10⁻²³ cm³; ρ = 4 × 63.5/(4.74 × 10⁻²³ × 6.022 × 10²³) ≈ 8.90 g/cm³ (measured 8.96).

## Recap

- BCC (2 atoms, APF 0.68), FCC (4, 0.74), HCP (6, 0.74).
- ρ = nA/(V_C N_A).
- Miller indices: reciprocals of intercepts; d = a/√(h² + k² + l²).
- Bragg nλ = 2d sin θ; polycrystalline vs single crystal vs amorphous.

## Check yourself

### How many atoms belong to an FCC unit cell?
- [ ] 2
- [x] 4
- [ ] 6
Why: 8 corners × ⅛ + 6 faces × ½.

### What is polymorphism?
- [x] One material having different crystal structures at different temperatures
- [ ] Many grains in a metal
- [ ] A polymer with many monomers
Why: Iron: BCC ↔ FCC.

## Final test

### A [[pick(s, "BCC", "FCC")]] metal has atomic radius [[R]] nm. What is the lattice parameter a?
Given: s = 0..1; R = one of 0.124, 0.125, 0.128, 0.137, 0.143, 0.144
- [x] [[round(pick(s, 4*R/sqrt(3), 2*sqrt(2)*R), 4)]] nm
- [ ] [[round(pick(s, 2*sqrt(2)*R, 4*R/sqrt(3)), 4)]] nm
- [ ] [[round(2*R, 4)]] nm
- [ ] [[round(4*R, 4)]] nm
Why: [[pick(s, "BCC: a = 4R/√3", "FCC: a = 2√2 R")]].

### A cubic metal: [[n]] atoms per cell, A = [[A]] g/mol, a = [[a]] nm. What is its density?
Given: n = one of 2, 4; A = one of 26.98, 55.85, 58.69, 63.55, 95.94; a = one of 0.287, 0.315, 0.352, 0.361, 0.405
- [x] [[round(n*A/(a^3*602.2), 2)]] g/cm³
- [ ] [[round(A/(a^3*602.2), 2)]] g/cm³
- [ ] [[round(2*n*A/(a^3*602.2), 2)]] g/cm³
Why: $\rho = nA/(a^3 N_A)$ with $a^3$ in cm³ ($[[a]]^3 \times 10^{-21}$).

### What is the spacing of the ([[h]][[k]][[l]]) planes in a cubic crystal with a = [[a]] nm?
Given: h = 0..2; k = 0..2; l = 1..2; a = one of 0.287, 0.352, 0.361, 0.405
- [x] [[round(a/sqrt(h^2 + k^2 + l^2), 4)]] nm
- [ ] [[round(a*sqrt(h^2 + k^2 + l^2), 4)]] nm
- [ ] [[round(a/(h^2 + k^2 + l^2), 4)]] nm
Why: $d = a/\sqrt{h^2 + k^2 + l^2}$.

### Cu Kα X-rays (λ = 0.1542 nm) diffract from planes with d = [[d]] nm (n = 1). What is sin θ for the first-order peak?
Given: d = one of 0.1, 0.12, 0.15, 0.18, 0.2, 0.25
- [x] sin θ = [[round(0.1542/(2*d), 4)]]
- [ ] sin θ = [[round(0.1542/d, 4)]]
- [ ] sin θ = [[round(2*d/0.1542, 4)]]
- [ ] sin θ = [[round(0.1542*d*2, 4)]]
Why: $\sin\theta = \lambda/(2d) = 0.1542/(2 \times [[d]])$.

### A plane cuts the axes at x = [[p]], y = [[q]] and is parallel to z. What are its Miller indices (before clearing common factors)?
Given: p = one of 1, 2, 0.5; q = one of 1, 2, 0.5, 4
Require: p + q != 2
- [x] ([[1/p]] [[round(1/q, 3)]] 0)
- [ ] ([[p]] [[q]] 0)
- [ ] ([[1/p]] [[round(1/q, 3)]] 1)
- [ ] (0 [[1/p]] [[round(1/q, 3)]])
Why: Reciprocals of the intercepts; ∞ → 0.

### What is a unit cell?
- [x] The smallest repeating unit of a crystal structure
- [ ] One atom
- [ ] A grain
- [ ] A molecule
Why: Stacked in 3D it builds the crystal.

### What is the atomic packing factor of FCC?
- [x] 0.74
- [ ] 0.68
- [ ] 0.52
- [ ] 1.0
Why: Close-packed.

### Which structure does iron have at room temperature?
- [x] BCC (ferrite)
- [ ] FCC
- [ ] HCP
- [ ] Amorphous
Why: FCC above 912 °C.

### Why are FCC metals typically ductile?
- [x] They have many slip systems on close-packed planes
- [ ] They have few atoms
- [ ] They are amorphous
- [ ] They have ionic bonds
Why: e.g. Al, Cu, Au.

### What is the coordination number of BCC?
- [x] 8
- [ ] 12
- [ ] 6
- [ ] 4
Why: Each atom touches 8 neighbours.

### What does Bragg's law describe?
- [x] Conditions for constructive X-ray reflection from crystal planes
- [ ] Diffusion rate
- [ ] Stress–strain behaviour
- [ ] Phase fractions
Why: nλ = 2d sin θ.

### What is an amorphous solid?
- [x] A solid with no long-range atomic order
- [ ] A single crystal
- [ ] A polycrystal
- [ ] An FCC metal
Why: e.g. glass.

### What is a polycrystalline material?
- [x] One made of many grains with different orientations
- [ ] A single crystal
- [ ] A glass
- [ ] A polymer chain
Why: Most metals.

### Which metals are HCP?
- [x] Titanium, magnesium, zinc
- [ ] Aluminium, copper, gold
- [ ] Tungsten, chromium
- [ ] Iron at room temperature
Why: Fewer slip systems.

### What does a Miller index of 0 mean for a plane?
- [x] The plane is parallel to that axis
- [ ] It passes through the origin
- [ ] It doesn't exist
- [ ] It is perpendicular to the axis
Why: Intercept at infinity.
