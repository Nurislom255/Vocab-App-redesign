---
title: Genomics and bioinformatics
word: sequence alignment
week: 14
topic: Genomics and bioinformatics
tier: full
minutes: 8
---
## Core idea

The first human genome took 13 years and about $2.7 billion. Today a genome is sequenced in a day for a few hundred dollars. The bottleneck moved from the bench to the computer: **bioinformatics** is how we turn billions of short reads into biological meaning.

## Sequencing technologies

- **Sanger sequencing** (chain termination): ~800-bp reads, very accurate. Still the standard for checking a single clone or a small variant.
- **Next-generation sequencing (NGS)**, e.g. Illumina: hundreds of millions of short reads (100–300 bp) in parallel. Used for whole genomes, exomes, RNA-seq, 16S microbiome studies.
- **Long reads** (PacBio, Oxford Nanopore): 10 kb to over 100 kb; resolve repeats and structural variants.

**Coverage** (depth) is the key planning number:
$$C = \frac{N L}{G}$$
with N reads of length L over a genome of size G. Typical targets: ~30× for a human genome, 100× or more for cancer samples (to catch low-frequency variants), ~1000× for amplicons.

## Workflow

1. **Quality control** of reads (FASTQ files carry a Phred quality score per base; Q30 means a 1-in-1000 error chance).
2. **Alignment** to a reference genome (BWA, Bowtie) → BAM files, or **de novo assembly** when there is no reference.
3. **Variant calling** → VCF files: SNVs, indels, copy-number and structural variants.
4. **Annotation**: which gene, which effect (missense, nonsense, splice), how common in populations, known clinical significance.
5. **Interpretation**: pathogenic, benign or "variant of uncertain significance".

## Alignment and BLAST

**Pairwise alignment** scores matches, mismatches and gaps; dynamic programming finds the best alignment (Needleman–Wunsch for global, Smith–Waterman for local). **BLAST** searches a query against databases quickly using heuristics, reporting:
- **Identity** (% of aligned positions matching),
- **Score** and **E-value** (expected number of such hits by chance; smaller is better; < 10⁻⁵ is usually meaningful).

Multiple sequence alignment reveals **conserved** regions, which are often functionally important, and supports phylogenetic trees.

## Biopython

A small library for sequence work: read FASTA files with `SeqIO.parse`, handle sequences with `Seq` (`.complement()`, `.reverse_complement()`, `.translate()`, GC content), run alignments with `pairwise2`/`Align`, and query online databases with `Entrez`. A few lines replace hours of manual work.

## Example

Human genome 3.1 Gbp at 30× coverage with 150-bp paired reads: N = 30 × 3.1 × 10⁹ / 150 ≈ 620 million reads, about 93 Gbp of sequence.

## Recap

- Sanger (accurate, long-ish), NGS (massive, short), long reads (repeats, structure).
- Coverage C = NL/G; ~30× human genome, higher for cancer.
- QC (Phred/Q30) → alignment (BAM) → variant calling (VCF) → annotation → interpretation.
- BLAST identity and E-value; conserved regions matter; Biopython for scripting.

## Check yourself

### What does an E-value of 1e-40 in a BLAST result mean?
- [x] Such a strong hit would almost never occur by chance
- [ ] The sequences are 40 % identical
- [ ] The alignment is 40 bases long
Why: Smaller E-values mean more significant hits.

### Which technology best resolves long repeated regions?
- [ ] Sanger sequencing
- [ ] Illumina short reads
- [x] Long-read sequencing
Why: One read can span the repeat.

## Final test

### How many reads of [[L]] bp are needed for [[C]]× coverage of a [[G]] Mbp genome?
Given: L = one of 100, 150, 250; C = one of 10, 30, 50, 100; G = one of 5, 50, 3100
- [x] [[round(C*G*1000000/L/1000000, 2)]] million
- [ ] [[round(C*G/L, 3)]] million
- [ ] [[round(C*G*1000000*L/1000000, 0)]] million
- [ ] [[round(G*1000000/L/1000000, 2)]] million
Why: N = CG/L = [[C]] × [[G]] × 10⁶ / [[L]].

### A run gives [[N]] million reads of [[L]] bp on a [[G]] Mbp genome. What coverage is that?
Given: N = one of 10, 100, 400, 620; L = one of 100, 150, 250; G = one of 5, 50, 3100
- [x] [[round(N*1000000*L/(G*1000000), 1)]]×
- [ ] [[round(N*L/G, 3)]]×
- [ ] [[round(G*1000000/(N*1000000*L), 5)]]×
- [ ] [[round(N*1000000/(G*1000000), 3)]]×
Why: C = NL/G.

### A base has a Phred score of Q[[q]]. What is its error probability?
Given: q = one of 10, 13, 20, 20, 25, 30, 37, 40
- [x] [[round(10^(-q/10), 5)]]
- [ ] [[round(10^(-q), 5)]]
- [ ] [[round(q/100, 3)]]
- [ ] [[round(1 - q/100, 3)]]
Why: P = 10^(−Q/10).

### An alignment of [[L]] positions has [[m]] mismatches and no gaps. What is the percent identity?
Given: L = one of 50, 100, 150, 300; m = 1..30
Require: m < L
- [x] [[round(100*(L - m)/L, 2)]] %
- [ ] [[round(100*m/L, 2)]] %
- [ ] [[round(100*(L - m)/(L + m), 2)]] %
- [ ] [[round(L - m, 0)]] %
Why: ([[L]] − [[m]])/[[L]] × 100.

### A sequence of [[L]] bp has [[g]] G and [[c]] C bases. What is its GC content?
Given: L = one of 100, 200, 500, 1000; g = 20..120 step 10; c = 20..120 step 10
Require: g + c < L
- [x] [[round(100*(g + c)/L, 2)]] %
- [ ] [[round(100*g/L, 2)]] %
- [ ] [[round(100*(g + c)/(2*L), 2)]] %
- [ ] [[round(100*(L - g - c)/L, 2)]] %
Why: ([[g]] + [[c]])/[[L]] × 100.

### What is sequencing coverage?
- [x] The average number of times each base is read
- [ ] The length of each read
- [ ] The number of genes found
- [ ] The percentage of the genome sequenced once
Why: C = NL/G.

### What does a FASTQ file contain?
- [x] Sequence reads with a quality score for every base
- [ ] Only sequences, no quality
- [ ] Aligned reads
- [ ] Called variants
Why: FASTA has no quality scores.

### What does a VCF file store?
- [x] Called variants such as SNVs and indels
- [ ] Raw reads
- [ ] Protein structures
- [ ] Alignment scores only
Why: Variant Call Format.

### What is de novo assembly?
- [x] Building a genome from reads without using a reference
- [ ] Aligning reads to a reference
- [ ] Calling variants
- [ ] Translating protein
Why: Needed for new organisms.

### What does BLAST do?
- [x] Rapidly searches databases for sequences similar to a query
- [ ] Sequences DNA
- [ ] Edits genes
- [ ] Measures expression
Why: Heuristic local alignment.

### Which algorithm gives optimal local alignment?
- [x] Smith–Waterman
- [ ] Needleman–Wunsch
- [ ] BLAST
- [ ] Sanger
Why: Needleman–Wunsch is global.

### Why are conserved sequences interesting?
- [x] Conservation across species suggests functional importance
- [ ] They are easier to sequence
- [ ] They always cause disease
- [ ] They have no function
Why: Mutations there are often harmful.

### What is a variant of uncertain significance?
- [x] A variant whose clinical effect is not yet known
- [ ] A confirmed disease-causing variant
- [ ] A sequencing error
- [ ] A benign polymorphism
Why: Common in clinical reports.

### What is Sanger sequencing still used for?
- [x] Confirming single clones or variants accurately
- [ ] Whole-genome projects
- [ ] RNA-seq
- [ ] Microbiome surveys
Why: It reads one template at a time.

### What does Biopython's reverse_complement() return?
- [x] The complementary strand read in the opposite direction
- [ ] The same sequence reversed only
- [ ] The protein translation
- [ ] The GC content
Why: Useful for primers and antisense strands.
