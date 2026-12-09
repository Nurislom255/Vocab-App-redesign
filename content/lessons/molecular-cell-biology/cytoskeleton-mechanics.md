---
title: The cytoskeleton and cell mechanics
word: extracellular matrix
week: 7
topic: The cytoskeleton and cell mechanics
tier: full
minutes: 7
---
## Core idea

Cells are not bags of fluid. A dynamic internal scaffold, the **cytoskeleton**, gives them shape, moves them, divides them and senses force. Outside, cells hold on to each other and to the **extracellular matrix** (ECM). Cells read the stiffness of what they touch and change behaviour in response: the core idea of **mechanobiology**, and a key design input for tissue-engineering scaffolds.

## Three filament systems

| Filament | Subunit | Diameter | Main roles |
|---|---|---|---|
| **Actin** (microfilaments) | Actin monomers | ~7 nm | Cell shape, crawling (lamellipodia), contraction with myosin, cytokinesis |
| **Microtubules** | α/β-tubulin dimers | ~25 nm (hollow) | Tracks for kinesin/dynein, mitotic spindle, cilia and flagella |
| **Intermediate filaments** | Keratins, vimentin, lamins, neurofilaments | ~10 nm | Mechanical strength, resist stretching |

Actin and microtubules are **polar** (+ and − ends) and **dynamic**: they grow and shrink by adding or losing subunits. Microtubules show **dynamic instability** (sudden switches between growth and shrinkage). Drugs exploit this: taxol stabilises microtubules and colchicine/vinca alkaloids depolymerise them, both blocking mitosis in cancer cells.

## Cell adhesion

- **Cadherins**: cell–cell junctions (adherens junctions, desmosomes), Ca²⁺-dependent, linked to actin or intermediate filaments.
- **Integrins**: cell–ECM adhesion at **focal adhesions**, linking ECM proteins to actin.
- **Tight junctions** seal epithelia; **gap junctions** connect cytoplasms.

## Extracellular matrix

Secreted network of **collagen** (tensile strength; most abundant protein in the body), **elastin** (elasticity), **fibronectin** and **laminin** (adhesion), and **proteoglycans** (hydrated gel resisting compression, e.g. cartilage). Its composition sets tissue stiffness: brain ~1 kPa, muscle ~10 kPa, pre-calcified bone ~100 kPa.

## Mechanotransduction

Cells pull on their surroundings via actin–myosin and sense resistance through integrins and focal adhesions. Signals (e.g. YAP/TAZ moving to the nucleus) change gene expression. Mesenchymal stem cells on soft gels tend towards neural fates, on medium stiffness muscle, on stiff substrates bone. Scaffolds and hydrogels are therefore designed with tissue-matched stiffness. Measured by **atomic force microscopy** and **traction force microscopy**.

## Example

A hydrogel with E = 12 kPa mimics muscle. Cells on it spread to ~1500 µm² and form stress fibres; on a 1 kPa gel they stay rounded at ~600 µm².

## Recap

- Actin (7 nm), microtubules (25 nm), intermediate filaments (10 nm).
- Polar, dynamic filaments; dynamic instability; taxol and colchicine.
- Cadherins (cell–cell), integrins (cell–ECM, focal adhesions); tight and gap junctions.
- ECM: collagen, elastin, fibronectin, proteoglycans; stiffness guides cell fate.

## Check yourself

### Which filaments form the mitotic spindle?
- [ ] Actin filaments
- [x] Microtubules
- [ ] Intermediate filaments
Why: They pull chromosomes apart.

### What do integrins connect?
- [x] The extracellular matrix to the cell's actin cytoskeleton
- [ ] Two neighbouring cells' cytoplasms
- [ ] DNA to histones
Why: At focal adhesions.

## Final test

### A microtubule grows at [[g]] µm/min. How many tubulin dimers are added per second? (≈ 1625 dimers per µm)
Given: g = one of 0.5, 1, 2, 5, 10
- [x] [[round(g*1625/60, 1)]]
- [ ] [[round(g*1625, 0)]]
- [ ] [[round(g/1625*60, 4)]]
- [ ] [[round(g*1625/3600, 2)]]
Why: [[g]] × 1625 per minute ÷ 60.

### A hydrogel must match [[pick(t, "brain (≈ 1 kPa)", "muscle (≈ 10 kPa)", "pre-calcified bone (≈ 100 kPa)")]]. A gel's modulus scales with polymer content: [[c]] % gives [[e]] kPa, E ∝ c². What polymer content is needed?
Given: t = 0..2; c = one of 5, 8, 10; e = one of 4, 10, 20
Require: pick(t, 1, 10, 100) != e
- [x] [[round(c*sqrt(pick(t, 1, 10, 100)/e), 2)]] %
- [ ] [[round(c*pick(t, 1, 10, 100)/e, 2)]] %
- [ ] [[round(c*(pick(t, 1, 10, 100)/e)^2, 2)]] %
Why: $c_2 = c_1\sqrt{E_2/E_1}$.

### A cell pulls on a gel with [[F]] nN spread over [[A]] µm² of focal adhesions. What is the average traction stress?
Given: F = one of 10, 50, 100, 200, 500; A = one of 1, 5, 10, 20, 50
- [x] [[round(F/A, 2)]] kPa
- [ ] [[round(F*A, 0)]] kPa
- [ ] [[round(A/F, 3)]] kPa
- [ ] [[round(F/A/1000, 4)]] kPa
Why: nN/µm² = kPa.

### An actin filament has 370 monomers per µm. A lamellipodium pushes forward at [[v]] µm/min. How many monomers per second must add to each filament?
Given: v = one of 0.5, 1, 2, 5, 10
- [x] [[round(v*370/60, 2)]]
- [ ] [[round(v*370, 0)]]
- [ ] [[round(v/370, 4)]]
- [ ] [[round(v*370/3600, 3)]]
Why: [[v]] µm/min × 370 per µm ÷ 60.

### What is the cytoskeleton?
- [x] A dynamic network of protein filaments inside the cell
- [ ] The cell wall
- [ ] The nucleus
- [ ] The extracellular matrix
Why: Actin, microtubules, intermediate filaments.

### What is dynamic instability?
- [x] Microtubules switching suddenly between growing and shrinking
- [ ] Cells dividing quickly
- [ ] DNA mutating
- [ ] Proteins unfolding
Why: Lets them search the cell.

### How does taxol work against cancer?
- [x] It stabilises microtubules, blocking mitosis
- [ ] It cuts DNA
- [ ] It blocks ribosomes
- [ ] It inhibits enzymes in metabolism
Why: The spindle can't function.

### What do intermediate filaments mainly provide?
- [x] Mechanical strength
- [ ] Tracks for motor proteins
- [ ] Cell crawling
- [ ] Cilia beating
Why: e.g. keratin in skin.

### What are cadherins?
- [x] Calcium-dependent proteins forming cell–cell junctions
- [ ] Cell–matrix receptors
- [ ] Motor proteins
- [ ] ECM proteins
Why: Adherens junctions, desmosomes.

### What is the most abundant protein in the body?
- [x] Collagen
- [ ] Actin
- [ ] Haemoglobin
- [ ] Insulin
Why: The main ECM protein.

### What is mechanotransduction?
- [x] Cells converting mechanical forces into biochemical signals
- [ ] Converting light to signals
- [ ] Protein synthesis
- [ ] DNA replication
Why: e.g. via integrins and YAP/TAZ.

### Why should scaffold stiffness match the target tissue?
- [x] Substrate stiffness influences stem-cell fate and behaviour
- [ ] It changes the colour
- [ ] Cells ignore stiffness
- [ ] Stiffer is always better
Why: Soft → neural, stiff → bone.

### What do gap junctions do?
- [x] Connect neighbouring cells' cytoplasms, letting ions and small molecules pass
- [ ] Seal epithelia
- [ ] Attach cells to the ECM
- [ ] Anchor intermediate filaments only
Why: e.g. heart muscle electrical coupling.

### What do proteoglycans do in cartilage?
- [x] Attract water to form a gel that resists compression
- [ ] Provide tensile strength
- [ ] Move cells
- [ ] Carry oxygen
Why: Highly negatively charged.

### Which tool measures cell and tissue stiffness at the microscale?
- [x] Atomic force microscopy
- [ ] PCR
- [ ] Gel electrophoresis
- [ ] Spectrophotometry
Why: A tiny cantilever indents the sample.

### What does collagen mainly provide in the extracellular matrix?
- [x] Tensile strength
- [ ] Elastic recoil
- [ ] Resistance to compression by holding water
- [ ] Electrical signalling
Why: Elastin gives elasticity; proteoglycans resist compression.
