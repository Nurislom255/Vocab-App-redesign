---
title: Tissues
word: tissue
week: 9
topic: Tissues
tier: full
minutes: 6
---
## Core idea

Cells of the same kind working together form a **tissue**. Despite the body's complexity, there are only four basic types: **epithelial, connective, muscle and nervous**. Every organ is a combination of them, and every implant or engineered tissue must match the properties of the tissue it replaces.

## Epithelial tissue

Sheets of tightly joined cells covering surfaces and lining cavities, sitting on a **basement membrane**, with no blood vessels of their own. Named by layers (simple = one, stratified = many) and shape (squamous = flat, cuboidal, columnar).

- Simple squamous: alveoli, capillary walls (thin, for diffusion).
- Stratified squamous: skin, mouth (protection).
- Simple columnar: gut lining (absorption, secretion).
- **Glands** (sweat, salivary, endocrine) are epithelial.

## Connective tissue

Cells scattered in an **extracellular matrix** (ECM) of fibres (collagen for strength, elastin for stretch) and ground substance. The matrix decides the properties.

| Type | Matrix | Role |
|---|---|---|
| Loose (areolar) | soft, few fibres | packing |
| Dense regular | parallel collagen | tendons, ligaments |
| Adipose | fat cells | energy, insulation |
| Cartilage | firm gel, collagen; no blood vessels | joints, ear, discs |
| Bone | collagen + calcium phosphate (hydroxyapatite) | support, protection |
| Blood | liquid plasma | transport |

Cartilage has no blood supply, so it heals very poorly: one reason tissue engineers work on it.

## Muscle tissue

- **Skeletal**: striated, voluntary, multinucleate long fibres.
- **Cardiac**: striated, involuntary, branched, joined by intercalated discs so the heart contracts together.
- **Smooth**: unstriated, involuntary; in blood vessel walls, gut, bladder.

## Nervous tissue

**Neurons** carry electrical signals (dendrites in, axon out); **glial cells** support, insulate (myelin) and protect them. Neurons mostly don't divide, so damage tends to be permanent.

## Histology lab

Tissue is **fixed** (formalin), embedded in paraffin, cut into 3–5 µm sections with a microtome, mounted and **stained**. **H&E**: haematoxylin stains nuclei blue-purple; eosin stains cytoplasm and collagen pink. Pathologists diagnose cancer from these slides.

## Example

A tendon is dense regular connective tissue: parallel collagen fibres give high tensile strength along one direction, poor blood supply means slow healing. A synthetic tendon graft must be strong in tension along its length, too.

## Recap

- Four tissue types: epithelial, connective, muscle, nervous.
- Epithelia: named by layers and shape; no blood vessels.
- Connective: cells in a matrix of collagen, elastin and ground substance.
- Skeletal, cardiac, smooth muscle; neurons and glia; H&E staining.

## Check yourself

### Which tissue type covers surfaces and lines cavities?
- [x] Epithelial
- [ ] Connective
- [ ] Nervous
Why: Tightly joined sheets of cells.

### What does haematoxylin stain in H&E?
- [x] Nuclei, blue-purple
- [ ] Cytoplasm, pink
- [ ] Fat, red
Why: Eosin stains the cytoplasm pink.

## Final test

### Which tissue is [[pick(t, "a tendon", "the lining of alveoli", "the heart wall's muscle", "the outer layer of skin", "the wall of the bladder", "articular cartilage", "a ligament", "the gut lining")]]?
Given: t = 0..7
- [x] [[pick(t, "Dense regular connective", "Simple squamous epithelium", "Cardiac muscle", "Stratified squamous epithelium", "Smooth muscle", "Hyaline cartilage (connective)", "Dense regular connective", "Simple columnar epithelium")]]
- [ ] [[pick(t, "Smooth muscle", "Stratified squamous epithelium", "Skeletal muscle", "Simple squamous epithelium", "Skeletal muscle", "Bone (connective)", "Adipose tissue", "Stratified squamous epithelium")]]
- [ ] [[pick(t, "Adipose tissue", "Simple columnar epithelium", "Smooth muscle", "Simple columnar epithelium", "Cardiac muscle", "Dense regular connective", "Cardiac muscle", "Simple squamous epithelium")]]
Why: Match the structure to the job.

### A section is cut [[s]] µm thick from a [[L]] mm long tissue block. How many sections can be cut (ignoring waste)?
Given: s = 3..5; L = 1..10
- [x] [[floor(L*1000/s)]]
- [ ] [[floor(L/s)]]
- [ ] [[L*s]]
- [ ] [[floor(L*100/s)]]
Why: $[[L]] \text{ mm} = [[L*1000]]$ µm; ÷ [[s]] ≈ [[floor(L*1000/s)]].

### A tissue field at [[m]]× shows [[c]] nuclei in a 0.25 mm² area. What is the cell density per mm²?
Given: m = one of 100, 400; c = 20..200 step 5
- [x] [[c*4]] per mm²
- [ ] [[c]] per mm²
- [ ] [[round(c/4, 2)]] per mm²
- [ ] [[c*m]] per mm²
Why: $[[c]] / 0.25 = [[c*4]]$. Magnification doesn't change the real area.

### Which muscle type is [[pick(t, "striated and voluntary", "striated, branched, with intercalated discs", "unstriated and involuntary", "in the walls of arteries", "in the biceps", "in the heart")]]?
Given: t = 0..5
- [x] [[pick(t, "Skeletal", "Cardiac", "Smooth", "Smooth", "Skeletal", "Cardiac")]]
- [ ] [[pick(t, "Cardiac", "Skeletal", "Skeletal", "Cardiac", "Smooth", "Skeletal")]]
- [ ] [[pick(t, "Smooth", "Smooth", "Cardiac", "Skeletal", "Cardiac", "Smooth")]]
Why: Striations, branching and control decide it.

### Bone is about [[p]] % mineral by mass. How much mineral is in a [[m]] g sample?
Given: p = 60..70; m = 5..50 step 5
- [x] [[round(m*p/100, 2)]] g
- [ ] [[round(m*(100 - p)/100, 2)]] g
- [ ] [[p]] g
- [ ] [[m]] g
Why: $[[m]] \times [[p/100]] = [[round(m*p/100, 2)]]$ g of hydroxyapatite; the rest is mostly collagen and water.

### What is a tissue?
- [x] A group of similar cells working together
- [ ] A single cell
- [ ] An organ
- [ ] A type of molecule
Why: Organs are made of several tissues.

### What makes connective tissues differ so much?
- [x] Their extracellular matrix
- [ ] Their nuclei
- [ ] The number of cells
- [ ] Their colour
Why: Liquid in blood, mineralised in bone.

### Why does cartilage heal poorly?
- [x] It has no blood vessels
- [ ] It has too many nerves
- [ ] It is too hard
- [ ] It divides too fast
Why: Nutrients arrive only by diffusion.

### What does simple squamous epithelium suit?
- [x] Fast diffusion, as in the alveoli
- [ ] Protection against abrasion
- [ ] Secretion of mucus
- [ ] Movement of bones
Why: One thin layer.

### What does collagen give connective tissue?
- [x] Tensile strength
- [ ] Elastic stretch
- [ ] Electrical conduction
- [ ] Fat storage
Why: Elastin gives stretch.

### What do glial cells do?
- [x] Support, insulate and protect neurons
- [ ] Carry signals over long distances
- [ ] Contract
- [ ] Line the gut
Why: Myelin speeds signals.

### Why is nervous tissue damage often permanent?
- [x] Most neurons don't divide
- [ ] Neurons are too small
- [ ] Nerves have no blood
- [ ] Glia attack them
Why: Little regeneration in the brain and spinal cord.

### What are the steps of preparing a histology slide?
- [x] Fix, embed, section, mount, stain
- [ ] Stain, freeze, boil
- [ ] Section, then fix
- [ ] Only stain
Why: Fixation preserves structure first.

### What is the basement membrane?
- [x] A thin matrix layer that epithelium sits on
- [ ] The cell membrane
- [ ] A layer of fat
- [ ] Muscle fibres
Why: Cancer that breaks through it is invasive.

### Which tissue type are glands?
- [x] Epithelial
- [ ] Muscle
- [ ] Nervous
- [ ] Bone
Why: Glands develop from epithelium.
