---
title: Translation
word: codon
week: 4
topic: Translation
tier: full
minutes: 7
---
## Core idea

**Translation** turns the nucleotide language of mRNA into the amino-acid language of proteins. **Ribosomes** read the mRNA three bases (one **codon**) at a time, **tRNAs** bring the matching amino acids, and the growing chain folds into a working protein and is sent to the right place in the cell.

## The genetic code

- 4 bases in triplets → 64 codons: 61 code for the 20 amino acids, 3 are **stop** codons (UAA, UAG, UGA).
- **AUG** = methionine and the **start** codon.
- **Degenerate** (redundant): most amino acids have several codons, often differing in the third base ("wobble").
- **Universal** (almost): the same code in bacteria and humans, which is why human insulin can be made in E. coli.
- Read in a fixed **reading frame** from the start codon, without gaps.

## The machinery

- **tRNA**: an adaptor with an **anticodon** that pairs with the codon, carrying the matching amino acid (attached by aminoacyl-tRNA synthetases, the real "translators").
- **Ribosome**: large and small subunits of rRNA and protein (bacterial 70S = 50S + 30S; eukaryotic 80S = 60S + 40S). Three sites: **A** (aminoacyl, incoming), **P** (peptidyl, growing chain), **E** (exit). The rRNA catalyses peptide-bond formation: the ribosome is a **ribozyme**.
- Several ribosomes on one mRNA form a **polysome**.

## Stages

1. **Initiation**: small subunit binds mRNA (5′ cap in eukaryotes; Shine–Dalgarno sequence in bacteria), finds AUG; initiator tRNA-Met in the P site; large subunit joins.
2. **Elongation**: tRNA enters A, peptide bond forms, ribosome moves one codon (translocation). ~5–20 amino acids per second.
3. **Termination**: a stop codon recruits a release factor; the chain is freed.

Many antibiotics (tetracycline, streptomycin, erythromycin) target bacterial ribosomes, which differ from ours.

## Folding and targeting

- Proteins fold into their 3D shape, helped by **chaperones** (e.g. Hsp70). Misfolded proteins are destroyed by the **ubiquitin–proteasome** system; aggregates feature in Alzheimer's and Parkinson's.
- **Signal sequences** direct proteins: an N-terminal signal peptide sends them into the **ER** (secreted and membrane proteins, e.g. antibodies, insulin), then to the Golgi; other signals target mitochondria, nucleus, peroxisomes.
- **Post-translational modifications**: phosphorylation, glycosylation, disulfide bonds, cleavage (proinsulin → insulin).

## Example

A 1500-nt open reading frame encodes 1500/3 − 1 = 499 amino acids (the last codon is the stop). At ~110 Da per amino acid, the protein is ~55 kDa; at 10 aa/s, one ribosome makes it in 50 s.

## Recap

- 64 codons: 61 sense, 3 stop; AUG start; degenerate, nearly universal.
- tRNA anticodons; ribosome A, P, E sites; rRNA catalyses.
- Initiation, elongation, termination; antibiotics target bacterial ribosomes.
- Chaperones, proteasome, signal sequences, post-translational modification.

## Check yourself

### How many codons code for amino acids?
- [ ] 64
- [x] 61
- [ ] 20
Why: Three are stop codons.

### What does a tRNA's anticodon do?
- [x] Pairs with a codon on the mRNA
- [ ] Forms the peptide bond
- [ ] Binds the 5′ cap
Why: It is the adaptor.

## Final test

### An open reading frame is [[n]] nucleotides long, including the stop codon. How many amino acids does the protein have?
Given: n = 300..3000 step 30
- [x] [[n/3 - 1]]
- [ ] [[n/3]]
- [ ] [[n]]
- [ ] [[n/3 + 1]]
Why: [[n]] ÷ 3 = [[n/3]] codons, minus the stop codon.

### A protein has [[a]] amino acids. Estimate its mass (≈ 110 Da per amino acid).
Given: a = 100..2000 step 50
- [x] [[round(a*110/1000, 1)]] kDa
- [ ] [[round(a*110, 0)]] kDa
- [ ] [[round(a/110, 2)]] kDa
- [ ] [[round(a*330/1000, 1)]] kDa
Why: [[a]] × 110 Da = [[a*110]] Da.

### A ribosome adds [[r]] amino acids per second. How long to make a [[a]]-residue protein, and how many ribosomes on a polysome are needed for one protein every [[t]] s?
Given: r = one of 5, 10, 15, 20; a = one of 300, 500, 1000, 2000; t = one of 2, 5, 10
- [x] [[round(a/r, 1)]] s; [[ceil(a/r/t)]] ribosomes
- [ ] [[round(a*r, 0)]] s; [[ceil(a*r/t)]] ribosomes
- [ ] [[round(a/r, 1)]] s; 1 ribosome
- [ ] [[round(a/r/60, 2)]] s; [[ceil(a/r/t)]] ribosomes
Why: [[a]]/[[r]] s per protein; staggered ribosomes share the work.

### The mRNA reads 5′-AUG [[pick(k, "UUU", "GGC", "UAA", "AAA", "UGG")]] ...-3′. What does the second codon specify?
Given: k = 0..4
- [x] [[pick(k, "Phenylalanine", "Glycine", "Stop", "Lysine", "Tryptophan")]]
- [ ] [[pick(k, "Lysine", "Proline", "Methionine", "Phenylalanine", "Stop")]]
- [ ] [[pick(k, "Stop", "Alanine", "Tyrosine", "Asparagine", "Cysteine")]]
Why: Read it from the genetic code table.

### A 4-letter code read in triplets gives 64 codons. How many codons would a code read in groups of [[n]] give?
Given: n = 2..5
- [x] [[4^n]]
- [ ] [[4*n]]
- [ ] [[4^n - 3]]
Why: 4^[[n]] combinations.

### Which codon starts translation?
- [x] AUG
- [ ] UAA
- [ ] UGA
- [ ] GGG
Why: It also codes methionine.

### What does "degenerate" mean for the genetic code?
- [x] Most amino acids are encoded by more than one codon
- [ ] The code is damaged
- [ ] Codons overlap
- [ ] Each codon codes for several amino acids
Why: Redundancy, often in the third base.

### What does the ribosome's P site hold?
- [x] The tRNA carrying the growing peptide chain
- [ ] The incoming tRNA
- [ ] The empty tRNA leaving
- [ ] The mRNA cap
Why: A = incoming, E = exit.

### Why is the ribosome called a ribozyme?
- [x] Its rRNA catalyses peptide-bond formation
- [ ] It is made only of protein
- [ ] It copies DNA
- [ ] It splices RNA
Why: RNA acting as an enzyme.

### Why can antibiotics target bacterial ribosomes without harming ours?
- [x] Bacterial 70S ribosomes differ from our 80S ribosomes
- [ ] Bacteria have no ribosomes
- [ ] Our ribosomes are in the nucleus
- [ ] Antibiotics can't enter human cells
Why: Selective toxicity.

### What do chaperones do?
- [x] Help proteins fold correctly
- [ ] Destroy proteins
- [ ] Translate mRNA
- [ ] Transport mRNA
Why: e.g. Hsp70.

### Where does a protein with an N-terminal signal peptide go?
- [x] Into the endoplasmic reticulum, then often to secretion or the membrane
- [ ] To the nucleus
- [ ] Stays in the cytosol
- [ ] To the mitochondrion always
Why: Secreted proteins like insulin.

### What is a polysome?
- [x] Several ribosomes translating the same mRNA at once
- [ ] A large protein
- [ ] A type of tRNA
- [ ] A chromosome
Why: Raises output from one mRNA.

### Why can E. coli make human insulin?
- [x] The genetic code is nearly universal
- [ ] Bacteria have human genes
- [ ] Insulin is a bacterial protein
- [ ] Bacteria have no ribosomes
Why: The same codons mean the same amino acids.

### What destroys misfolded proteins?
- [x] The ubiquitin–proteasome system
- [ ] The ribosome
- [ ] The Golgi
- [ ] DNA polymerase
Why: Ubiquitin tags them for destruction.
