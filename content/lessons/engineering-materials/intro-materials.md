---
title: Introduction to materials
word: microstructure
week: 1
topic: Introduction to materials
tier: full
minutes: 6
---
## Core idea

Every engineered product is a choice of material. Why is a spanner steel, a bottle PET, a spark plug insulator ceramic, and a bike frame carbon fibre? Materials science explains how a material's **structure**, from atoms up to grains visible under a microscope, sets its **properties**, and how **processing** changes that structure.

## The four classes

| Class | Bonding | Typical properties | Examples |
|---|---|---|---|
| Metals | Metallic | Strong, ductile, tough, conduct heat and electricity | Steel, aluminium, copper, titanium |
| Ceramics | Ionic/covalent | Hard, stiff, brittle, heat- and wear-resistant, insulating | Alumina, silicon carbide, glass, concrete |
| Polymers | Covalent chains, weak bonds between chains | Light, flexible, low melting, insulating, easy to shape | PE, PP, PVC, nylon, epoxy |
| Composites | Combination | Tailored: often stiff and strong for their weight | CFRP, GFRP, reinforced concrete |

Plus advanced groups: semiconductors, biomaterials, smart materials, nanomaterials.

## The materials tetrahedron

**Processing → structure → properties → performance.**
- **Structure** at several scales: atomic bonding (Å), crystal structure (nm), defects, **microstructure** (grains, phases: µm), macrostructure (mm).
- **Properties**: mechanical (strength, stiffness, hardness, toughness), thermal, electrical, magnetic, optical, chemical (corrosion).
- **Processing**: casting, forming, machining, heat treatment, sintering, moulding: each changes structure.

Example: the same steel can be soft and ductile (annealed) or hard and brittle (quenched). Same chemistry, different microstructure.

## Specific properties

For moving parts and vehicles, properties per unit mass matter: **specific stiffness** E/ρ and **specific strength** σ/ρ. Aluminium is less stiff than steel, but almost as stiff per kilogram; carbon fibre composites far exceed both.

## Example

Steel: E = 210 GPa, ρ = 7.85 g/cm³ → E/ρ ≈ 26.8. Aluminium: 70/2.70 ≈ 25.9. CFRP (along fibres): 140/1.6 ≈ 87.5. That's why aircraft move from aluminium to composites.

## Recap

- Metals, ceramics, polymers, composites (and advanced groups).
- Processing → structure → properties → performance.
- Structure scales: atoms, crystals, defects, microstructure.
- Specific stiffness E/ρ and strength σ/ρ for lightweight design.

## Check yourself

### Which class is typically hard but brittle?
- [ ] Metals
- [x] Ceramics
- [ ] Polymers
Why: Ionic and covalent bonds don't allow slip.

### What can change a steel from soft to hard without changing its chemistry?
- [x] Heat treatment changing its microstructure
- [ ] Painting it
- [ ] Measuring it
Why: Processing changes structure.

## Final test

### A material has E = [[E]] GPa and density [[r]] g/cm³. What is its specific stiffness?
Given: E = one of 3, 45, 70, 110, 140, 210, 400; r = one of 1.2, 1.6, 1.8, 2.7, 4.5, 7.85
- [x] [[round(E/r, 2)]] GPa·cm³/g
- [ ] [[round(E*r, 1)]] GPa·cm³/g
- [ ] [[round(r/E, 4)]] GPa·cm³/g
- [ ] [[E]] GPa·cm³/g
Why: E/ρ = [[E]]/[[r]].

### A part needs a volume of [[v]] cm³. What is its mass in [[pick(m, "steel (7.85 g/cm³)", "aluminium (2.70 g/cm³)", "titanium (4.51 g/cm³)", "PP (0.90 g/cm³)")]]?
Given: v = 10..500 step 10; m = 0..3
- [x] [[round(v*pick(m, 7.85, 2.7, 4.51, 0.9), 1)]] g
- [ ] [[round(v/pick(m, 7.85, 2.7, 4.51, 0.9), 2)]] g
- [ ] [[v]] g
- [ ] [[round(v*pick(m, 7.85, 2.7, 4.51, 0.9)/1000, 4)]] g
Why: Mass = volume × density.

### A steel rod and an aluminium rod must have the same stiffness EA. Steel E = 210 GPa, Al E = 70 GPa. If the steel area is [[A]] mm², what Al area is needed, and which is lighter? (ρ 7.85 vs 2.70)
Given: A = 10..200 step 10
- [x] [[3*A]] mm², aluminium (ratio [[round(3*2.7/7.85, 3)]])
- [ ] [[3*A]] mm², steel
- [ ] [[A]] mm², aluminium (ratio [[round(2.7/7.85, 3)]])
- [ ] [[round(A/3, 2)]] mm², aluminium
Why: 210/70 = 3 × the area; mass ratio 3 × 2.70/7.85.

### Specific strength: a material has strength [[s]] MPa and density [[r]] g/cm³. What is σ/ρ?
Given: s = one of 50, 250, 300, 500, 900, 1500; r = one of 0.9, 1.6, 2.7, 4.5, 7.85
- [x] [[round(s/r, 1)]] kN·m/kg
- [ ] [[round(s*r, 1)]] kN·m/kg
- [ ] [[round(r/s, 4)]] kN·m/kg
- [ ] [[s]] kN·m/kg
Why: MPa ÷ g/cm³ = kN·m/kg.

### What are the four main classes of materials?
- [x] Metals, ceramics, polymers and composites
- [ ] Solids, liquids, gases and plasma
- [ ] Iron, copper, aluminium and steel
- [ ] Wood, stone, glass and paper
Why: Grouped by bonding and structure.

### What is the materials tetrahedron?
- [x] Processing, structure, properties and performance, all linked
- [ ] Four types of crystal
- [ ] A test specimen
- [ ] A phase diagram
Why: Change one and the others follow.

### What is microstructure?
- [x] Structure at the micrometre scale, such as grains and phases
- [ ] The atom's nucleus
- [ ] The part's shape
- [ ] The chemical formula
Why: Seen with a microscope.

### Which bonding gives metals their ductility and conductivity?
- [x] Metallic bonding with delocalised electrons
- [ ] Ionic bonding
- [ ] Covalent bonding only
- [ ] Van der Waals bonding
Why: Atoms can slip past each other.

### What are polymers made of?
- [x] Long covalently bonded chains held together by weaker forces
- [ ] Ions in a lattice
- [ ] Metal atoms
- [ ] Glass fibres only
Why: Hence low melting points.

### What is a composite?
- [x] A combination of two or more materials giving properties neither has alone
- [ ] An alloy
- [ ] A pure metal
- [ ] A ceramic powder
Why: e.g. carbon fibre in epoxy.

### Why is specific stiffness important in aircraft?
- [x] Stiffness per unit mass decides how light a stiff structure can be
- [ ] Aircraft must be heavy
- [ ] It sets the colour
- [ ] It's not important
Why: E/ρ.

### Which class usually insulates heat and electricity and resists high temperatures?
- [x] Ceramics
- [ ] Metals
- [ ] Most polymers at high temperature
- [ ] Liquid metals
Why: Used in furnace linings.

### What is an example of a processing step?
- [x] Heat treatment
- [ ] Density
- [ ] Hardness
- [ ] Toughness
Why: The others are properties.

### What is a biomaterial?
- [x] A material designed to work in contact with the body
- [ ] Any natural material
- [ ] A plastic bag
- [ ] A wooden part
Why: e.g. titanium implants.

### Which is a mechanical property?
- [x] Toughness
- [ ] Electrical conductivity
- [ ] Refractive index
- [ ] Magnetic permeability
Why: Resistance to fracture.

### What does "performance" mean in the materials tetrahedron?
- [x] How well the material does its job in the real product
- [ ] Its price only
- [ ] Its colour
- [ ] Its chemical formula
Why: The result of properties in service.
