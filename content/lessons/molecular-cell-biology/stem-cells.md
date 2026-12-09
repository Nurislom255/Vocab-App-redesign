---
title: Stem cells
word: pluripotent
week: 11
topic: Stem cells
tier: full
minutes: 7
---
## Core idea

Most cells in the body are specialised and can't become anything else. **Stem cells** can do two things others can't: **self-renew** (make more stem cells) and **differentiate** into specialised cells. They build us during development, repair us afterwards, and give biomedical engineers a source of cells for tissue engineering, disease models and therapies.

## Potency

| Potency | Can become | Example |
|---|---|---|
| **Totipotent** | Whole organism, including placenta | Zygote, early blastomeres |
| **Pluripotent** | Any cell of the body (three germ layers) | Embryonic stem cells, iPSCs |
| **Multipotent** | Several cell types of one family | Haematopoietic stem cells (all blood cells), mesenchymal stromal cells (bone, cartilage, fat) |
| **Unipotent** | One cell type | Muscle satellite cells, spermatogonia |

The three **germ layers**: ectoderm (skin, nerves), mesoderm (muscle, bone, blood), endoderm (gut, liver, lungs).

## Types of stem cells

- **Embryonic stem cells (ESCs)**: from the inner cell mass of a blastocyst. Pluripotent; ethically contested.
- **Induced pluripotent stem cells (iPSCs)**: adult cells (e.g. skin fibroblasts) reprogrammed by four transcription factors, **Oct4, Sox2, Klf4, c-Myc** (Yamanaka, Nobel Prize 2012). Patient-specific, avoiding immune rejection and embryo use; used for disease modelling and drug screening.
- **Adult (somatic) stem cells**: in niches such as bone marrow, gut crypts, skin. **Bone marrow (haematopoietic) transplants** are the established stem-cell therapy.

## Controlling differentiation

Differentiation is directed by growth factors (e.g. BMPs for bone, activin for endoderm), small molecules, cell–cell contact, oxygen level, and **mechanical cues** (substrate stiffness, week 7). The local environment, the **niche**, maintains stem cells.

Markers check identity: e.g. Oct4/Nanog (pluripotency), CD34 (haematopoietic), CD73/CD90/CD105 (mesenchymal).

## Tissue engineering

The classic triad: **cells + scaffold + signals**. Scaffolds (natural: collagen, fibrin; synthetic: PLGA, PCL, hydrogels) are porous and biodegradable, with matched stiffness; **bioreactors** provide flow, mechanical loading and nutrients. **Organoids** are self-organising 3D mini-organs grown from stem cells. Challenges: vascularisation, scale-up, purity (undifferentiated pluripotent cells can form **teratomas**), cost and regulation.

## Example

A cartilage repair needs 2 × 10⁷ cells. From a biopsy yielding 10⁵ cells, that requires log₂(200) ≈ 7.6, so 8 population doublings; at ~3 days per doubling, about 24 days in culture.

## Recap

- Self-renewal + differentiation; toti-, pluri-, multi-, unipotent.
- ESCs, iPSCs (Oct4, Sox2, Klf4, c-Myc), adult stem cells in niches.
- Directed by growth factors, small molecules, contact and mechanics; markers.
- Tissue engineering: cells + scaffold + signals; organoids; teratoma risk.

## Check yourself

### What are iPSCs?
- [x] Adult cells reprogrammed to a pluripotent state
- [ ] Cells taken from an embryo
- [ ] Unipotent muscle cells
Why: Yamanaka factors.

### Which cells are multipotent?
- [ ] Embryonic stem cells
- [x] Haematopoietic stem cells
- [ ] The zygote
Why: They make all blood cell types but not others.

## Final test

### A therapy needs [[N]] million cells from a biopsy of [[b]] thousand cells. How many population doublings are needed?
Given: N = one of 10, 20, 50, 100, 200; b = one of 10, 50, 100, 500
- [x] [[ceil(log10(N*1000/b)/log10(2))]]
- [ ] [[ceil(N*1000/b/2)]]
- [ ] [[ceil(log10(N*1000/b))]]
- [ ] [[ceil(log10(N*1000/b)/log10(2)) * 2]]
Why: log₂([[N]] × 10⁶ / ([[b]] × 10³)).

### Cells double every [[d]] days. How many days to expand from [[a]] to [[b]] million cells?
Given: d = one of 1, 1.5, 2, 3; a = one of 1, 2, 5; m = one of 4, 8, 16, 32, 64; b = a*m
- [x] [[round(d*log10(m)/log10(2), 1)]] days
- [ ] [[round(d*m, 1)]] days
- [ ] [[round(d*(m - 1), 1)]] days
- [ ] [[round(d*log10(m), 2)]] days
Why: log₂([[m]]) doublings × [[d]] days.

### Reprogramming has an efficiency of [[e]] %. How many iPSC colonies from [[n]] thousand fibroblasts?
Given: e = one of 0.01, 0.05, 0.1, 0.5, 1; n = one of 10, 50, 100, 500
- [x] [[round(n*1000*e/100, 1)]]
- [ ] [[round(n*1000*e, 0)]]
- [ ] [[round(n*e/100, 3)]]
- [ ] [[round(n*1000/e, 0)]]
Why: [[n*1000]] × [[e]] %.

### A scaffold of [[V]] mm³ has [[p]] % porosity. What volume is available for cells?
Given: V = one of 50, 100, 250, 1000; p = one of 60, 70, 80, 90, 95
- [x] [[V*p/100]] mm³
- [ ] [[V*(100 - p)/100]] mm³
- [ ] [[V]] mm³
- [ ] [[round(V/p, 2)]] mm³
Why: Porosity = pore volume / total volume.

### What two properties define a stem cell?
- [x] Self-renewal and the ability to differentiate
- [ ] Fast division and large size
- [ ] Being from an embryo and immortal
- [ ] Having no nucleus
Why: Both are required.

### What is a pluripotent cell?
- [x] A cell that can become any cell type of the body
- [ ] A cell that becomes only one type
- [ ] A cell that can form the placenta too
- [ ] A dead cell
Why: Three germ layers.

### What are the Yamanaka factors?
- [x] Oct4, Sox2, Klf4 and c-Myc
- [ ] Insulin, glucagon, cortisol and adrenaline
- [ ] p53, Rb, Ras and Myc only
- [ ] Collagen, elastin and fibronectin
Why: They reprogram adult cells.

### What is a stem-cell niche?
- [x] The local environment that maintains stem cells
- [ ] A type of scaffold
- [ ] A laboratory incubator
- [ ] A cell organelle
Why: e.g. bone marrow, gut crypts.

### What is a teratoma risk in stem-cell therapy?
- [x] Undifferentiated pluripotent cells forming a tumour of mixed tissues
- [ ] Immune rejection only
- [ ] Infection
- [ ] Scaffold degradation
Why: Purity matters.

### What is the established stem-cell therapy?
- [x] Bone-marrow (haematopoietic stem cell) transplantation
- [ ] iPSC heart transplants
- [ ] ESC brain repair
- [ ] Cloning
Why: Used for leukaemia and other blood disorders.

### What are the three components of tissue engineering?
- [x] Cells, scaffold and signals
- [ ] DNA, RNA and protein
- [ ] Bone, muscle and skin
- [ ] Drugs, devices and diagnostics
Why: The classic triad.

### What is an organoid?
- [x] A self-organising 3D mini-organ grown from stem cells
- [ ] An organelle
- [ ] A synthetic polymer
- [ ] A type of virus
Why: Used for disease models.

### What advantage do iPSCs have over ESCs?
- [x] Patient-specific cells without using embryos
- [ ] They are always safer from tumours
- [ ] They are totipotent
- [ ] They need no culture
Why: Avoid rejection and ethical concerns.

### Which germ layer forms bone and muscle?
- [x] Mesoderm
- [ ] Ectoderm
- [ ] Endoderm
- [ ] None
Why: Ectoderm forms skin and nerves; endoderm gut.

### What does a bioreactor provide?
- [x] Controlled nutrients, flow and mechanical stimulation for growing tissue
- [ ] DNA sequencing
- [ ] Sterilisation only
- [ ] Cell death
Why: Mimics the body.

### Which markers indicate pluripotency?
- [x] Oct4 and Nanog
- [ ] CD34
- [ ] Haemoglobin
- [ ] Collagen I
Why: CD34 marks blood stem cells.
