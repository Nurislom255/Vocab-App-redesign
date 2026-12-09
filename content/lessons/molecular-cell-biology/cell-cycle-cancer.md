---
title: Cell cycle and cancer
word: oncogene
week: 9
topic: Cell cycle and cancer
tier: full
minutes: 8
---
## Core idea

Your body makes about 3.8 million new cells every second, and almost never makes them in the wrong place. The **cell cycle** is driven by an internal clock and guarded by **checkpoints** that stop division when something is wrong. Cancer is what happens when accumulated mutations break those controls.

## The cycle

- **G1**: growth; decision point (the **restriction point**): commit to divide or enter **G0** (quiescence).
- **S**: DNA replication.
- **G2**: growth, preparation, checking DNA.
- **M**: mitosis and cytokinesis.

A typical human cell in culture takes ~24 h (M only ~1 h). The fraction of cells in each phase is proportional to its duration: measured by **flow cytometry** of DNA content (2n in G1, 4n in G2/M).

## The engine: cyclins and CDKs

**Cyclin-dependent kinases** (CDKs) are active only when bound to their **cyclin**. Cyclin levels rise and fall each cycle (made, then destroyed by the proteasome), switching CDKs on and off in order: cyclin D–CDK4/6 (G1), E–CDK2 (G1/S), A–CDK2 (S), B–CDK1 (M).

At the restriction point, cyclin D–CDK4/6 phosphorylates **Rb**, releasing **E2F** transcription factors that turn on S-phase genes.

## Checkpoints

- **G1/S**: Is DNA damaged? Are conditions right? **p53** halts the cycle (via p21, a CDK inhibitor) or triggers apoptosis.
- **G2/M**: Is DNA fully and correctly replicated?
- **Spindle (metaphase) checkpoint**: Are all chromosomes attached to the spindle?

## Cancer genes

- **Proto-oncogenes** promote growth; mutation makes them overactive **oncogenes** (one mutant copy is enough: "accelerator stuck"). Examples: Ras, Myc, HER2, cyclin D.
- **Tumour suppressors** restrain growth; both copies must be lost ("brakes failed", Knudson's **two-hit** hypothesis). Examples: **p53** (mutated in ~50 % of cancers), **Rb**, BRCA1/2, APC.

Cancer usually needs several mutations over years (hence rising risk with age). The **hallmarks of cancer** include sustained growth signals, evading growth suppressors and apoptosis, unlimited replication (telomerase), angiogenesis, invasion and metastasis, altered metabolism (Warburg effect) and immune evasion.

**Targeted therapies**: CDK4/6 inhibitors (palbociclib), kinase inhibitors, HER2 antibodies, immune checkpoint inhibitors.

## Example

In a population of cells with a 24 h cycle, 40 % are in S phase by flow cytometry: S lasts ≈ 0.40 × 24 ≈ 9.6 h. A tumour doubling every 60 days grows from 1 g to 1 kg in about 10 doublings: 600 days.

## Recap

- G1 (restriction point, G0), S, G2, M; phase fraction ∝ duration.
- Cyclins + CDKs drive the cycle; Rb–E2F at G1/S.
- Checkpoints: G1/S (p53), G2/M, spindle.
- Oncogenes (gain of function, one hit) vs tumour suppressors (two hits); hallmarks; targeted drugs.

## Check yourself

### What does p53 do when DNA is damaged?
- [x] Halts the cell cycle or triggers apoptosis
- [ ] Speeds up division
- [ ] Repairs the spindle
Why: "Guardian of the genome".

### How many mutated copies of a tumour suppressor are usually needed for loss of function?
- [ ] One
- [x] Two
- [ ] None
Why: Knudson's two-hit hypothesis.

## Final test

### A [[T]] h cell cycle: [[p]] % of cells are in S phase. How long is S phase?
Given: T = one of 18, 20, 24, 30; p = one of 25, 30, 35, 40, 45
- [x] [[round(T*p/100, 1)]] h
- [ ] [[round(T/p, 2)]] h
- [ ] [[round(T*(100 - p)/100, 1)]] h
- [ ] [[p]] h
Why: Fraction of cells ∝ fraction of time.

### A cell population doubles every [[d]] h. How many cells from [[n]] after [[t]] h?
Given: d = one of 12, 18, 24, 36; n = one of 100, 1000, 10000; t = one of 48, 72, 96, 144
- [x] [[round(n*2^(t/d), 0)]]
- [ ] [[round(n*t/d, 0)]]
- [ ] [[round(n*2^(t/d - 1), 0)]]
- [ ] [[round(n*2^(d/t), 0)]]
Why: [[n]] × 2^([[t]]/[[d]]).

### A tumour doubles every [[d]] days. How long to grow from [[a]] g to [[b]] g?
Given: d = one of 30, 60, 90, 120; a = one of 1, 10; m = one of 8, 16, 64, 1024; b = a*m
- [x] [[round(d*log10(m)/log10(2), 0)]] days
- [ ] [[round(d*m, 0)]] days
- [ ] [[round(d*log10(m), 1)]] days
- [ ] [[round(d*m/2, 0)]] days
Why: log₂([[m]]) = [[round(log10(m)/log10(2), 0)]] doublings.

### Flow cytometry: [[g1]] % 2n, [[g2]] % 4n, rest in between. What percentage is in S phase?
Given: g1 = 40..65 step 5; g2 = 10..25 step 5
- [x] [[100 - g1 - g2]] %
- [ ] [[g1 + g2]] %
- [ ] [[g2]] %
- [ ] [[100 - g1]] %
Why: Cells between 2n and 4n are replicating.

### A cancer risk rises with age because [[k]] independent mutations are needed. If each occurs with probability p per year, risk grows roughly as age^[[k]]. How many times higher is risk at 70 than at 35?
Given: k = 3..6
- [x] [[2^k]]
- [ ] [[2*k]]
- [ ] 2
- [ ] [[k^2 + 1]]
Why: (70/35)^[[k]] = 2^[[k]].

### What happens in S phase?
- [x] DNA replication
- [ ] Mitosis
- [ ] Cytokinesis
- [ ] Rest
Why: Synthesis.

### What is G0?
- [x] A resting state outside the cycle
- [ ] The DNA synthesis phase
- [ ] Mitosis
- [ ] A checkpoint
Why: e.g. most neurons.

### What activates a CDK?
- [x] Binding to its cyclin
- [ ] Binding to DNA
- [ ] Losing its phosphate always
- [ ] ATP alone
Why: Cyclin levels oscillate.

### What does phosphorylation of Rb do?
- [x] Releases E2F to switch on S-phase genes
- [ ] Stops the cycle
- [ ] Destroys cyclins
- [ ] Repairs DNA
Why: Passes the restriction point.

### What is an oncogene?
- [x] A mutated, overactive gene that promotes uncontrolled growth
- [ ] A gene that restrains growth
- [ ] A virus
- [ ] A repair gene
Why: From a proto-oncogene.

### What does the spindle checkpoint check?
- [x] That all chromosomes are attached to the spindle before separation
- [ ] DNA damage
- [ ] Cell size
- [ ] Nutrient supply
Why: Prevents aneuploidy.

### Which tumour suppressor is mutated in about half of cancers?
- [x] p53
- [ ] Ras
- [ ] HER2
- [ ] Myc
Why: Ras, HER2 and Myc are oncogenes.

### What is metastasis?
- [x] Spread of cancer cells to distant sites
- [ ] A benign tumour
- [ ] Cell division
- [ ] DNA repair
Why: A hallmark of cancer.

### What do CDK4/6 inhibitors do?
- [x] Block the G1 → S transition in cancer cells
- [ ] Destroy DNA
- [ ] Activate p53
- [ ] Block microtubules
Why: e.g. palbociclib in breast cancer.

### Why does cancer risk rise with age?
- [x] Several mutations must accumulate over time
- [ ] Cells stop dividing
- [ ] DNA becomes perfect
- [ ] Telomeres lengthen
Why: Multi-step process.
