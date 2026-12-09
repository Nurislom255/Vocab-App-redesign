---
title: Gene regulation
word: epigenetics
week: 5
topic: Gene regulation
tier: full
minutes: 7
---
## Core idea

A neuron and a liver cell carry the same genome but use different genes. **Gene regulation** decides which genes are on, when and how strongly. It works at every step from chromatin to protein, and its failures cause cancer and developmental disease. It is also how biomedical engineers program cells in synthetic biology.

## Bacteria: operons

Related genes share one promoter and are transcribed together as an **operon**.
- **lac operon** (inducible): the **Lac repressor** binds the **operator** and blocks transcription. Lactose (allolactose) binds the repressor and releases it → genes on. Glucose lowers cAMP, so CAP–cAMP activation is weak: the operon is fully on only when lactose is present **and** glucose absent.
- **trp operon** (repressible): tryptophan activates the repressor → genes off when trp is plentiful.

Engineers use these parts: IPTG (a lactose mimic) induces protein expression from lac-controlled vectors (week 12).

## Eukaryotes: transcription factors

**Transcription factors** bind specific DNA sequences in promoters and enhancers. **Activators** recruit co-activators and the Mediator complex; **repressors** block. Combinations of factors give precise control; master regulators (e.g. MyoD for muscle, the Yamanaka factors for pluripotency, week 11) can switch cell identity. Steroid hormone receptors are transcription factors activated by their hormone.

## Epigenetics

Heritable changes in gene activity **without changing the DNA sequence**:
- **DNA methylation** at CpG sites in promoters → silencing (X inactivation, imprinting; hypermethylated tumour-suppressor genes in cancer).
- **Histone modifications**: **acetylation** (by HATs) opens chromatin → active; deacetylation (HDACs) and certain methylations close it. HDAC inhibitors are cancer drugs.
- Patterns are copied through cell division and shaped by development and environment.

## Post-transcriptional control

- **microRNAs** (~22 nt) pair with target mRNAs' 3′ UTRs → degradation or blocked translation. One miRNA regulates hundreds of genes. **siRNA** drugs use the same machinery (RNAi).
- mRNA stability, alternative splicing, regulated translation, protein degradation.

## Example

A lac-controlled expression strain: no lactose → repressor bound, almost no expression. Add IPTG → repressor released; with no glucose, expression rises perhaps 1000-fold.

## Recap

- Operons: lac (inducible, repressor + CAP), trp (repressible).
- Transcription factors: activators, repressors, master regulators.
- Epigenetics: DNA methylation, histone acetylation/methylation; heritable without sequence change.
- miRNA and siRNA; regulation at every level.

## Check yourself

### When is the lac operon fully on?
- [x] When lactose is present and glucose is absent
- [ ] When glucose is present
- [ ] Always
Why: Repressor released and CAP–cAMP active.

### What does histone acetylation usually do?
- [x] Opens chromatin and increases transcription
- [ ] Silences genes permanently
- [ ] Changes the DNA sequence
Why: Neutralises histone charge.

## Final test

### lac operon: lactose [[pick(l, "absent", "present")]], glucose [[pick(g, "absent", "present")]]. What is the expression level?
Given: l = 0..1; g = 0..1
- [x] [[if(l == 1 and g == 0, "High", if(l == 1, "Low", "Off (repressed)"))]]
- [ ] [[if(l == 1 and g == 0, "Off (repressed)", if(l == 1, "High", "Low"))]]
- [ ] [[if(l == 1 and g == 0, "Low", if(l == 1, "Off (repressed)", "High"))]]
Why: Lactose releases the repressor; glucose blocks CAP activation.

### A promoter region has [[n]] CpG sites; [[m]] % are methylated. How many are methylated, and is the gene more likely active or silenced?
Given: n = 20..100 step 10; m = one of 5, 10, 20, 70, 80, 90
- [x] [[round(n*m/100, 0)]]; [[if(m > 50, "likely silenced", "likely active")]]
- [ ] [[round(n*(100 - m)/100, 0)]]; [[if(m > 50, "likely silenced", "likely active")]]
- [ ] [[round(n*m/100, 0)]]; [[if(m > 50, "likely active", "likely silenced")]]
Why: Heavy promoter methylation silences genes.

### A target mRNA has [[n]] miRNA binding sites. Each site alone reduces the protein to [[q]] % of its level. If the sites act independently, what overall level results?
Given: q = one of 50, 60, 70, 80; n = 2..4
- [x] [[round(100*(q/100)^n, 1)]] %
- [ ] [[round(100 - n*(100 - q), 1)]] %
- [ ] [[q]] %
- [ ] [[round(100*(q/100)^(n + 1), 1)]] %
Why: Independent effects multiply: ([[q/100]])^[[n]].

### Induction raises expression from [[a]] to [[b]] units. What is the fold induction and its log₂?
Given: a = one of 1, 2, 5, 10; k = one of 4, 8, 16, 32, 64, 128, 1024; b = a*k
- [x] [[k]]-fold, log₂ = [[round(log10(k)/log10(2), 1)]]
- [ ] [[b - a]]-fold, log₂ = [[round(log10(k)/log10(2), 1)]]
- [ ] [[k]]-fold, log₂ = [[round(log10(k), 2)]]
- [ ] [[round(k/2, 1)]]-fold, log₂ = [[round(log10(k)/log10(2), 1) - 1]]
Why: [[b]]/[[a]] = [[k]].

### What is an operon?
- [x] A group of bacterial genes transcribed together from one promoter
- [ ] A eukaryotic enhancer
- [ ] A type of RNA
- [ ] A histone
Why: e.g. lac, trp.

### What does the lac repressor bind to?
- [x] The operator, blocking transcription
- [ ] The ribosome
- [ ] Glucose
- [ ] The 5′ cap
Why: Released when lactose is present.

### What is the trp operon an example of?
- [x] A repressible operon, switched off when its product is abundant
- [ ] An inducible operon
- [ ] A eukaryotic gene
- [ ] An miRNA
Why: Tryptophan activates its repressor.

### What is a transcription factor?
- [x] A protein that binds specific DNA sequences to control transcription
- [ ] A type of RNA polymerase
- [ ] A ribosome
- [ ] A methyl group
Why: Activators and repressors.

### What is epigenetics?
- [x] Heritable changes in gene activity without changes in DNA sequence
- [ ] Mutations in DNA
- [ ] Protein folding
- [ ] Translation control only
Why: Methylation and histone marks.

### What does DNA methylation at a promoter usually do?
- [x] Silences the gene
- [ ] Activates it
- [ ] Mutates it
- [ ] Removes it
Why: At CpG sites.

### What do microRNAs do?
- [x] Bind target mRNAs to reduce their translation or stability
- [ ] Code for proteins
- [ ] Form ribosomes
- [ ] Replicate DNA
Why: About 22 nucleotides long.

### What is IPTG used for?
- [x] Inducing expression from lac-controlled genes in the lab
- [ ] Killing bacteria
- [ ] Staining DNA
- [ ] Methylating DNA
Why: A lactose mimic that isn't consumed.

### What are master regulators?
- [x] Transcription factors that can switch on a whole cell identity programme
- [ ] Enzymes in metabolism
- [ ] Ribosome subunits
- [ ] DNA repair proteins
Why: e.g. MyoD for muscle.

### How do HDAC inhibitors act as cancer drugs?
- [x] They keep histones acetylated, reactivating silenced genes such as tumour suppressors
- [ ] They cut DNA
- [ ] They block ribosomes
- [ ] They methylate DNA
Why: Epigenetic therapy.

### What is RNA interference used for in medicine?
- [x] siRNA drugs that silence disease-causing genes
- [ ] Copying DNA
- [ ] Making antibodies
- [ ] Imaging
Why: Same machinery as miRNA.

### What does CAP–cAMP do at the lac operon?
- [x] Activates transcription when glucose is low
- [ ] Represses transcription when lactose is present
- [ ] Degrades lactose
- [ ] Methylates the promoter
Why: Glucose lowers cAMP.
