---
title: Polymers and biomolecules
word: polymer
week: 14
topic: Polymers and biomolecules
tier: full
minutes: 7
---
## Core idea

A **polymer** is a giant molecule made of many repeating small units, **monomers**. Plastics, rubber, medical implants, and the molecules of life (proteins, carbohydrates, DNA) are all polymers. Their properties come from the monomer and how the chains are joined and packed.

## Making polymers

- **Addition polymerisation**: alkene monomers open their double bonds and join, with nothing lost. Ethene → polyethylene; vinyl chloride → PVC.
- **Condensation polymerisation**: two functional groups join and release a small molecule, usually water. Polyesters (PET), polyamides (nylon), and all biological polymers form this way.

**Degree of polymerisation** = number of monomers in a chain = polymer molar mass ÷ monomer molar mass.

## Structure and properties

- Long chains tangle: strength and toughness.
- **Crystalline** regions (chains packed neatly) make a polymer stiffer and more opaque; **amorphous** regions make it flexible.
- **Thermoplastics** soften on heating and can be remoulded (polyethylene); **thermosets** are cross-linked and don't (epoxy).
- The **glass transition temperature** Tg: below it a polymer is glassy and brittle; above it, rubbery.

## Biomaterials

Polymers in medicine must be **biocompatible**: UHMWPE in hip and knee joints, PMMA bone cement, silicone in implants, hydrogels in contact lenses, and **biodegradable** PLGA for dissolving sutures and drug-release devices, which break down by ester hydrolysis.

## Biomolecules

| Class | Monomer | Bond | Role |
|---|---|---|---|
| Proteins | 20 amino acids | peptide (amide) | enzymes, structure, transport |
| Carbohydrates | sugars (glucose) | glycosidic | energy (glycogen, starch), structure (cellulose) |
| Nucleic acids | nucleotides | phosphodiester | DNA stores, RNA carries information |
| Lipids | (not polymers) fatty acids + glycerol | ester | membranes, energy storage |

Protein shape: **primary** (sequence), **secondary** (α-helix, β-sheet, held by hydrogen bonds), **tertiary** (3D fold), **quaternary** (several chains, like haemoglobin). Lipids such as phospholipids have a polar head and non-polar tails, so they form the **bilayer** of cell membranes.

## Example

A polyethylene chain of molar mass 280,000 g/mol is made from ethene (28 g/mol): about 10,000 monomers. A PLGA suture keeps its strength for a few weeks while water slowly hydrolyses its ester bonds into lactic and glycolic acid, which the body metabolises.

## Recap

- Monomers → polymers by addition or condensation.
- Degree of polymerisation = M(polymer) / M(monomer).
- Crystallinity, cross-linking and Tg set properties; biocompatible and biodegradable polymers in medicine.
- Proteins, carbohydrates, nucleic acids are condensation polymers; lipids form membranes.

## Check yourself

### What type of polymerisation forms polyethylene?
- [x] Addition
- [ ] Condensation
- [ ] Hydrolysis
Why: Ethene's double bonds open; nothing is lost.

### What are the monomers of proteins?
- [ ] Sugars
- [x] Amino acids
- [ ] Nucleotides
Why: Joined by peptide bonds.

## Final test

### A polymer has molar mass [[M]] g/mol and its monomer [[m]] g/mol. What is the degree of polymerisation?
Given: j = 0..4; m = pick(j, 28, 62.5, 104, 100, 72); k = 1..20; M = m*k*1000
- [x] [[k*1000]]
- [ ] [[M]]
- [ ] [[round(M*m, 0)]]
- [ ] [[k*100]]
Why: $[[M]] / [[m]] = [[k*1000]]$.

### How many water molecules are released when [[n]] amino acids join into one linear chain?
Given: n = 3..200
- [x] [[n - 1]]
- [ ] [[n]]
- [ ] [[n + 1]]
- [ ] [[2*n]]
Why: Each of the [[n - 1]] peptide bonds releases one H₂O.

### A protein chain has [[n]] amino acids with an average residue mass of 110 g/mol. About what is its molar mass in kDa?
Given: n = 50..1000 step 50
- [x] [[round(n*110/1000, 1)]] kDa
- [ ] [[n]] kDa
- [ ] [[round(n*110, 0)]] kDa
- [ ] [[round(n/110, 2)]] kDa
Why: $[[n]] \times 110 = [[n*110]]$ g/mol ≈ [[round(n*110/1000, 1)]] kDa.

### Which biomolecule class is [[pick(t, "glycogen", "an enzyme", "DNA", "a phospholipid", "cellulose", "haemoglobin", "messenger RNA", "a triglyceride")]]?
Given: t = 0..7
- [x] [[pick(t, "Carbohydrate", "Protein", "Nucleic acid", "Lipid", "Carbohydrate", "Protein", "Nucleic acid", "Lipid")]]
- [ ] [[pick(t, "Protein", "Lipid", "Protein", "Carbohydrate", "Lipid", "Nucleic acid", "Protein", "Carbohydrate")]]
- [ ] [[pick(t, "Lipid", "Nucleic acid", "Carbohydrate", "Protein", "Protein", "Carbohydrate", "Lipid", "Protein")]]
Why: [[pick(t, "Stored glucose", "Enzymes are proteins", "Built from nucleotides", "Membrane lipid", "Structural glucose polymer", "Four protein chains", "Built from nucleotides", "Glycerol + three fatty acids")]].

### Which polymer suits [[pick(t, "a dissolving suture", "a hip-joint cup", "bone cement", "a soft contact lens", "a reusable moulded part (remeltable)", "a rigid adhesive that must not soften")]]?
Given: t = 0..5
- [x] [[pick(t, "PLGA (biodegradable polyester)", "UHMWPE", "PMMA", "A hydrogel", "A thermoplastic", "A cross-linked thermoset (epoxy)")]]
- [ ] [[pick(t, "UHMWPE", "PLGA (biodegradable polyester)", "A hydrogel", "PMMA", "A cross-linked thermoset (epoxy)", "A thermoplastic")]]
- [ ] [[pick(t, "PMMA", "A hydrogel", "PLGA (biodegradable polyester)", "UHMWPE", "PLGA (biodegradable polyester)", "A hydrogel")]]
Why: Match the property to the job.

### What is a monomer?
- [x] A small molecule that repeats to build a polymer
- [ ] A large polymer
- [ ] A catalyst
- [ ] A type of bond
Why: Ethene is the monomer of polyethylene.

### What is condensation polymerisation?
- [ ] Opening double bonds with nothing lost
- [x] Joining monomers while releasing a small molecule such as water
- [ ] Melting a polymer
- [ ] Breaking a polymer with water
Why: Nylon, PET and proteins form this way.

### What is the difference between a thermoplastic and a thermoset?
- [x] Thermoplastics soften on heating; thermosets are cross-linked and don't
- [ ] Thermosets melt easily
- [ ] They are the same
- [ ] Thermoplastics are always biodegradable
Why: Cross-links lock thermosets in shape.

### What happens below a polymer's glass transition temperature?
- [x] It becomes glassy and brittle
- [ ] It melts
- [ ] It becomes rubbery
- [ ] It dissolves
Why: Chain segments can't move.

### What does biocompatible mean?
- [ ] Biodegradable
- [x] Performing its job without causing harmful reactions in the body
- [ ] Made from living cells
- [ ] Cheap
Why: Not every biocompatible material degrades.

### What holds a protein's α-helix together?
- [x] Hydrogen bonds
- [ ] Ionic bonds only
- [ ] Peptide bonds between distant residues
- [ ] Metallic bonds
Why: Between backbone C=O and N–H.

### What is a protein's primary structure?
- [x] Its sequence of amino acids
- [ ] Its 3D fold
- [ ] Its helices and sheets
- [ ] Its number of chains
Why: The sequence decides the rest.

### Why do phospholipids form bilayers in water?
- [ ] They are fully polar
- [x] Polar heads face water while non-polar tails hide inside
- [ ] They are proteins
- [ ] They are charged metals
Why: Like dissolves like.

### What bond joins nucleotides in DNA?
- [ ] Peptide
- [ ] Glycosidic
- [x] Phosphodiester
- [ ] Metallic
Why: Sugar–phosphate backbone.

### How do PLGA implants break down?
- [x] Hydrolysis of their ester bonds
- [ ] Melting at body temperature
- [ ] Oxidation by air
- [ ] They never break down
Why: Into lactic and glycolic acids.
