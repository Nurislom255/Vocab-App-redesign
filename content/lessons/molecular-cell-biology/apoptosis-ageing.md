---
title: Apoptosis and ageing
word: apoptosis
week: 10
topic: Apoptosis and ageing
tier: full
minutes: 7
---
## Core idea

Cell death is not always failure. The body deliberately removes about 50–70 billion cells a day by **apoptosis**, programmed cell death, to sculpt fingers in the embryo, remove infected or damaged cells, and keep tissue sizes constant. Too little apoptosis feeds cancer; too much drives neurodegeneration. Cells that stop dividing but don't die, **senescent** cells, accumulate with age.

## Apoptosis vs necrosis

| Apoptosis | Necrosis |
|---|---|
| Programmed, energy-requiring | Accidental (injury, ischaemia, toxins) |
| Cell shrinks, chromatin condenses, DNA cut into ~180 bp fragments, blebbing, apoptotic bodies | Cell swells and bursts |
| Eaten by phagocytes ("eat me" signal: phosphatidylserine on outer membrane) | Contents spill out |
| No inflammation | Inflammation |

## Pathways

- **Intrinsic (mitochondrial)**: DNA damage or stress → p53 → pro-apoptotic **Bcl-2 family** proteins (Bax, Bak) make holes in the mitochondrial outer membrane → **cytochrome c** released → **apoptosome** → **caspase-9** → executioner **caspase-3**. Anti-apoptotic Bcl-2 blocks this (overexpressed in some lymphomas; venetoclax inhibits it).
- **Extrinsic (death receptor)**: ligands such as FasL or TNF bind death receptors → **caspase-8** → caspase-3. Used by immune killer cells.
- **Caspases** are proteases that cut hundreds of target proteins, dismantling the cell in an orderly way.

Detection: **annexin V** staining (binds exposed phosphatidylserine), TUNEL (DNA breaks), caspase activity assays, DNA laddering.

## Senescence

Permanent cell-cycle arrest triggered by short **telomeres** (the **Hayflick limit**: ~40–60 divisions for human fibroblasts), DNA damage or oncogene stress (a barrier to cancer). Senescent cells secrete inflammatory factors (the **SASP**), harming nearby tissue. **Senolytic** drugs that clear them are being tested.

## Ageing

Hallmarks include genomic instability, telomere attrition, epigenetic changes, loss of protein quality control, mitochondrial dysfunction, stem-cell exhaustion and chronic inflammation. Interventions extending lifespan in animals: caloric restriction, mTOR inhibition (rapamycin), senolytics.

## Example

A culture of 10⁶ cells loses 5 % per hour to apoptosis after a drug: after t hours, N = 10⁶ × 0.95ᵗ. After 10 h, ~599,000 remain; half are gone after ln 2 / −ln 0.95 ≈ 13.5 h.

## Recap

- Apoptosis: orderly, no inflammation; necrosis: swelling, inflammation.
- Intrinsic (Bcl-2, cytochrome c, caspase-9) and extrinsic (death receptors, caspase-8) → caspase-3.
- Detect with annexin V, TUNEL, caspase assays.
- Senescence: Hayflick limit, SASP, senolytics; hallmarks of ageing.

## Check yourself

### What releases cytochrome c in the intrinsic pathway?
- [x] Pores in the mitochondrial outer membrane formed by Bax and Bak
- [ ] The nucleus
- [ ] Death receptors directly
Why: Then the apoptosome forms.

### Which form of cell death causes inflammation?
- [ ] Apoptosis
- [x] Necrosis
- [ ] Both equally
Why: Contents spill out.

## Final test

### [[p]] % of cells die each hour. What fraction remains after [[t]] h?
Given: p = one of 2, 5, 10, 20; t = one of 2, 5, 10, 24
- [x] [[round((1 - p/100)^t, 4)]]
- [ ] [[round(1 - p*t/100, 4)]]
- [ ] [[round((p/100)^t, 6)]]
- [ ] [[round(1 - p/100, 3)]]
Why: (1 − [[p/100]])^[[t]].

### [[p]] % of cells die each hour. How long until half remain?
Given: p = one of 2, 5, 10, 20, 25
- [x] [[round(-log10(2)/log10(1 - p/100), 2)]] h
- [ ] [[round(50/p, 2)]] h
- [ ] [[round(100/p, 1)]] h
- [ ] [[round(log10(2)/log10(1 + p/100), 2)]] h
Why: $\ln 2/(-\ln(1 - p))$.

### Fibroblasts reach the Hayflick limit after [[n]] divisions. Starting from one cell, roughly how many cells could be made?
Given: n = one of 20, 30, 40, 50
- [x] 2^[[n]] ≈ [[round(2^n/1000000, 0)]] million
- [ ] [[2*n]] cells
- [ ] [[n^2]] cells
- [ ] [[n]] million
Why: Each division doubles the number.

### Annexin V and PI staining: [[a]] % annexin+ PI−, [[b]] % annexin+ PI+, [[c]] % annexin− PI+, rest viable. What percentage is viable, and what percentage is early apoptotic?
Given: a = 5..30 step 5; b = 5..20 step 5; c = 1..5
- [x] [[100 - a - b - c]] % viable; [[a]] % early apoptotic
- [ ] [[100 - a - b - c]] % viable; [[b]] % early apoptotic
- [ ] [[100 - a]] % viable; [[a]] % early apoptotic
- [ ] [[a + b + c]] % viable; [[c]] % early apoptotic
Why: Early apoptotic cells expose phosphatidylserine but still exclude PI.

### Telomeres start at [[T]] kb and lose [[l]] bp per division. Senescence starts at about [[s]] kb. After how many divisions?
Given: T = one of 10, 12, 15; l = one of 50, 100, 200; s = one of 4, 5
- [x] [[floor((T - s)*1000/l)]]
- [ ] [[floor(T*1000/l)]]
- [ ] [[floor((T - s)*l/1000)]]
- [ ] [[floor(s*1000/l)]]
Why: ([[T]] − [[s]]) × 1000 / [[l]].

### What is apoptosis?
- [x] Programmed, orderly cell death without inflammation
- [ ] Accidental cell death with swelling
- [ ] Cell division
- [ ] Cell growth
Why: About 50–70 billion cells a day.

### What are caspases?
- [x] Proteases that execute apoptosis
- [ ] DNA polymerases
- [ ] Kinases that drive the cycle
- [ ] Transport proteins
Why: Caspase-3 is an executioner.

### What triggers the extrinsic pathway?
- [x] Death ligands like FasL or TNF binding death receptors
- [ ] Cytochrome c release
- [ ] Telomere shortening
- [ ] Ribosome stalling
Why: Activates caspase-8.

### What does Bcl-2 do?
- [x] Blocks apoptosis by protecting mitochondria
- [ ] Triggers apoptosis
- [ ] Cuts DNA
- [ ] Activates caspase-8
Why: Overexpressed in some lymphomas.

### What does annexin V detect?
- [x] Phosphatidylserine exposed on the outer membrane of apoptotic cells
- [ ] DNA in the nucleus
- [ ] Mitochondria
- [ ] Ribosomes
Why: An early apoptosis marker.

### What is cellular senescence?
- [x] Permanent cell-cycle arrest while the cell stays alive
- [ ] Cell death
- [ ] Rapid division
- [ ] Necrosis
Why: Triggered by short telomeres, damage or oncogenes.

### What is the Hayflick limit?
- [x] The limited number of divisions normal human cells can make
- [ ] The maximum cell size
- [ ] The number of chromosomes
- [ ] The DNA repair rate
Why: About 40–60 for fibroblasts.

### What is the SASP?
- [x] Inflammatory factors secreted by senescent cells
- [ ] A cell-cycle checkpoint
- [ ] A type of apoptosis
- [ ] A stem-cell marker
Why: Senescence-associated secretory phenotype.

### What do senolytic drugs do?
- [x] Selectively kill senescent cells
- [ ] Make cells senescent
- [ ] Block apoptosis
- [ ] Lengthen telomeres
Why: Tested against age-related disease.

### Why is apoptosis important in embryos?
- [x] It sculpts structures, such as separating fingers
- [ ] It makes cells bigger
- [ ] It copies DNA
- [ ] It stops development
Why: Removes cells between digits.
