---
title: The central dogma
word: chromatin
week: 1
topic: The central dogma
tier: full
minutes: 7
---
## Core idea

Every cell runs the same basic program: information stored in **DNA** is copied into **RNA**, which directs the building of **proteins**. This flow, DNA → RNA → protein, is the **central dogma**. This course follows that flow in molecular detail, because nearly every biotechnology, from mRNA vaccines to CRISPR, intervenes somewhere along it.

## The flow of information

- **Replication**: DNA → DNA (before cell division).
- **Transcription**: DNA → RNA (a gene's sequence copied into messenger RNA).
- **Translation**: mRNA → protein (ribosomes read codons).
- Exceptions: **reverse transcription** RNA → DNA (retroviruses like HIV; used in RT-PCR), RNA replication (many RNA viruses).

Not all RNA codes for protein: rRNA, tRNA, microRNA and long non-coding RNAs have their own jobs.

## Genome organisation

The human genome is about **3.1 billion base pairs** per haploid set, in 23 chromosome pairs, with ~20,000 protein-coding genes. Only ~1.5 % codes for protein; the rest includes regulatory regions, introns, repeats and transposon remnants.

A eukaryotic **gene** includes a promoter, exons (kept in mRNA), introns (spliced out) and untranslated regions. Bacterial genomes are compact: single circular chromosome, few or no introns, plus **plasmids**.

Mitochondria carry their own small circular genome (16.6 kb), inherited from the mother.

## Chromatin

2 m of DNA fits in a 6 µm nucleus by packaging:
1. DNA wraps ~1.7 turns (**147 bp**) around a **histone octamer** (two each of H2A, H2B, H3, H4): the **nucleosome** ("beads on a string"; ~200 bp per repeat including linker DNA).
2. Nucleosomes fold into fibres, loops and domains.
3. **Euchromatin**: loosely packed, genes accessible and active. **Heterochromatin**: tightly packed, mostly silent.
4. Maximum compaction in **mitotic chromosomes**.

Histone tails can be chemically modified (acetylation, methylation), opening or closing chromatin: the basis of **epigenetics** (week 5).

## Example

A diploid human cell: 2 × 3.1 × 10⁹ bp × 0.34 nm/bp ≈ 2.1 m of DNA. With one nucleosome per ~200 bp, that's about 31 million nucleosomes per cell.

## Recap

- DNA → RNA → protein; reverse transcription and non-coding RNAs.
- Human genome 3.1 Gbp, ~20,000 genes, ~1.5 % coding.
- Genes: promoter, exons, introns; bacteria compact with plasmids.
- Nucleosome: 147 bp on a histone octamer; euchromatin vs heterochromatin.

## Check yourself

### Which process makes RNA from a DNA template?
- [ ] Replication
- [x] Transcription
- [ ] Translation
Why: Translation makes protein from mRNA.

### What is a nucleosome?
- [x] DNA wrapped around a histone octamer
- [ ] A ribosome subunit
- [ ] A type of RNA
Why: The basic unit of chromatin.

## Final test

### A genome has [[G]] million bp. How long is the DNA if stretched out (0.34 nm per bp)?
Given: G = one of 4.6, 12, 100, 135, 3100, 6200
- [x] [[round(G*0.34, 3)]] mm
- [ ] [[round(G*0.34/1000, 5)]] mm
- [ ] [[round(G*3.4, 2)]] mm
- [ ] [[round(G/0.34, 2)]] mm
Why: [[G]] × 10⁶ × 0.34 nm = [[round(G*0.34, 3)]] × 10⁶ nm.

### A region of [[L]] kb of chromatin has one nucleosome every [[r]] bp. How many nucleosomes?
Given: L = one of 10, 20, 50, 100, 500; r = one of 180, 190, 200, 210
- [x] [[floor(L*1000/r)]]
- [ ] [[floor(L*1000/147)]]
- [ ] [[L*r]]
- [ ] [[round(L/r, 3)]]
Why: [[L*1000]] bp ÷ [[r]] bp per repeat.

### A genome of [[G]] Mbp has [[n]] protein-coding genes with an average coding length of [[c]] bp. What percentage is coding?
Given: G = one of 3100, 135, 100; n = one of 14000, 20000, 25000; c = one of 1200, 1500, 2000
- [x] [[round(100*n*c/(G*1000000), 2)]] %
- [ ] [[round(n*c/(G*1000000), 4)]] %
- [ ] [[round(100*n/(G*1000000), 5)]] %
- [ ] [[round(100*c/G, 2)]] %
Why: [[n]] × [[c]] / ([[G]] × 10⁶) × 100.

### How many base pairs of DNA wrap one histone octamer, and how many in [[n]] nucleosome cores?
Given: n = 2..50
- [x] 147; [[147*n]]
- [ ] 200; [[200*n]]
- [ ] 147; [[147 + n]]
- [ ] 50; [[50*n]]
Why: 147 bp per core particle (linker DNA not included).

### What does the central dogma describe?
- [x] The flow of genetic information from DNA to RNA to protein
- [ ] How cells divide
- [ ] How enzymes work
- [ ] How membranes form
Why: Replication, transcription, translation.

### What is reverse transcription?
- [x] Making DNA from an RNA template
- [ ] Making RNA from DNA
- [ ] Making protein from RNA
- [ ] Copying DNA
Why: Retroviruses; used in RT-PCR.

### What is an exon?
- [x] A part of a gene kept in the mature mRNA
- [ ] A part removed by splicing
- [ ] A promoter
- [ ] A histone
Why: Introns are removed.

### What is euchromatin?
- [x] Loosely packed chromatin with accessible, active genes
- [ ] Tightly packed silent chromatin
- [ ] A histone protein
- [ ] Mitochondrial DNA
Why: Heterochromatin is the opposite.

### Roughly how many protein-coding genes do humans have?
- [x] About 20,000
- [ ] About 200
- [ ] About 2 million
- [ ] About 3 billion
Why: Fewer than once expected.

### Which RNA types do not code for protein?
- [x] rRNA, tRNA and microRNA
- [ ] mRNA only
- [ ] None
- [ ] All RNA codes for protein
Why: They have structural and regulatory roles.

### What is a plasmid?
- [x] A small circular DNA molecule separate from the bacterial chromosome
- [ ] A protein
- [ ] A ribosome
- [ ] A type of chromatin
Why: Often carries antibiotic resistance; used as a cloning vector.

### Who passes on mitochondrial DNA?
- [x] The mother
- [ ] The father
- [ ] Both equally
- [ ] Neither
Why: Mitochondria come from the egg.

### What are histone modifications part of?
- [x] Epigenetic regulation of gene activity
- [ ] DNA sequence mutations
- [ ] Translation
- [ ] Protein folding
Why: They open or close chromatin.

### How much of the human genome codes for protein?
- [x] About 1.5 %
- [ ] About 50 %
- [ ] About 98 %
- [ ] About 25 %
Why: The rest is regulatory, introns, repeats.

### What is the role of mRNA?
- [x] It carries the gene's message from DNA to the ribosome
- [ ] It forms the ribosome
- [ ] It carries amino acids
- [ ] It stores the genome
Why: Messenger RNA.

### What do introns do in a eukaryotic gene?
- [x] They are transcribed but spliced out of the mRNA
- [ ] They code for the protein
- [ ] They form the promoter
- [ ] They are histone proteins
Why: Only exons remain in mature mRNA.
