---
title: DNA and the genetic code
word: genetic code
week: 6
topic: DNA and the genetic code
tier: full
minutes: 7
---
## Core idea

**DNA** stores the instructions for building and running the body. A **gene** is a stretch of DNA that codes for a protein (or a functional RNA). The **genetic code** reads DNA in three-letter words, **codons**, each naming one amino acid. Copying DNA correctly and reading it correctly are the basis of health; errors are mutations.

## DNA structure

A **double helix** of two strands. Each nucleotide = deoxyribose sugar + phosphate + base. The sugar–phosphate backbones are on the outside; bases pair in the middle by hydrogen bonds:

- **A pairs with T** (2 hydrogen bonds), **G pairs with C** (3).
- So in any double-stranded DNA, %A = %T and %G = %C (**Chargaff's rule**).
- The strands are **antiparallel** (one runs 5′→3′, the other 3′→5′).

Humans have about 3.2 billion base pairs per genome copy, in 46 chromosomes, with about 20,000 protein-coding genes (only ~1–2 % of the DNA).

## Replication

Before a cell divides, DNA is copied **semi-conservatively**: each new double helix has one old and one new strand. **Helicase** unzips; **DNA polymerase** adds complementary nucleotides 5′→3′; **ligase** joins fragments. Proofreading keeps errors to about 1 in 10⁹ bases.

## From gene to protein

1. **Transcription** (nucleus): RNA polymerase copies a gene into **mRNA**. RNA uses **U** instead of T and ribose instead of deoxyribose.
2. **Translation** (ribosome): tRNA molecules bring amino acids; each tRNA's **anticodon** pairs with an mRNA codon.

The code: 4³ = 64 codons for 20 amino acids, so it is **redundant** (several codons per amino acid). **AUG** = start (methionine); **UAA, UAG, UGA** = stop. It is nearly universal across life, which is why bacteria can make human insulin.

## Mutations

- **Substitution**: one base changed. It may be silent (same amino acid), missense (different amino acid, e.g. sickle-cell anaemia: GAG → GTG, Glu → Val), or nonsense (new stop codon).
- **Insertion/deletion**: shifts the reading frame (**frameshift**) unless in multiples of 3; usually severe (cystic fibrosis's commonest mutation deletes 3 bases).

## Example (lab)

DNA extraction from strawberries or cheek cells: detergent breaks membranes, salt helps DNA clump, cold ethanol makes it precipitate as white threads. Same steps, scaled down and purified, prepare DNA for PCR in a hospital lab.

## Recap

- Double helix; A–T, G–C; antiparallel; Chargaff: A = T, G = C.
- Semi-conservative replication by DNA polymerase.
- DNA → mRNA (transcription) → protein (translation); codons of 3; AUG start.
- Substitutions and frameshifts change proteins.

## Check yourself

### Which base pairs with G in DNA?
- [ ] A
- [ ] T
- [x] C
Why: G–C with three hydrogen bonds.

### What does RNA use instead of thymine?
- [x] Uracil
- [ ] Adenine
- [ ] Cytosine
Why: U pairs with A.

## Final test

### A DNA sample is [[a]] % adenine. What percentage is guanine?
Given: a = 15..35
- [x] [[50 - a]] %
- [ ] [[a]] %
- [ ] [[100 - a]] %
- [ ] [[100 - 2*a]] %
Why: A = T = [[a]] %, so G + C = [[100 - 2*a]] %, and G = [[50 - a]] %.

### What is the complementary DNA strand to [[pick(t, "ATGCCA", "GGATCT", "TTACGG", "CAGTAC", "AACGTT", "GCTTAG")]]?
Given: t = 0..5
- [x] [[pick(t, "TACGGT", "CCTAGA", "AATGCC", "GTCATG", "TTGCAA", "CGAATC")]]
- [ ] [[pick(t, "UACGGU", "CCUAGA", "AAUGCC", "GUCAUG", "UUGCAA", "CGAAUC")]]
- [ ] [[pick(t, "ATGCCA", "GGATCT", "TTACGG", "CAGTAC", "AACGTA", "GCTTAG")]]
Why: A↔T and G↔C.

### A protein has [[n]] amino acids. How many mRNA bases code for it, including the stop codon?
Given: n = 50..1000 step 10
- [x] [[3*n + 3]]
- [ ] [[n]]
- [ ] [[3*n]]
- [ ] [[n + 3]]
Why: 3 per amino acid plus 3 for the stop: $3 \times [[n]] + 3 = [[3*n + 3]]$.

### [[k]] bases are [[pick(t, "inserted", "deleted")]] in a gene's coding sequence. Is it a frameshift?
Given: k = 1..9; t = 0..1
- [x] [[if(k % 3 == 0, "No: whole codons change, the frame is kept", "Yes: the reading frame shifts")]]
- [ ] [[if(k % 3 == 0, "Yes: the reading frame shifts", "No: whole codons change, the frame is kept")]]
- [ ] Only if it is a substitution
Why: [[k]] [[if(k % 3 == 0, "is", "is not")]] a multiple of 3.

### A genome has [[g]] million base pairs and polymerase errs once per 10⁹ bases after proofreading. About how many errors per replication?
Given: g = 500..6000 step 100
- [x] [[round(g/1000, 2)]]
- [ ] [[g]]
- [ ] [[g*1000]]
- [ ] [[round(g/1000000, 5)]]
Why: $[[g]] \times 10^6 / 10^9 = [[round(g/1000, 2)]]$.

### What is a gene?
- [x] A stretch of DNA that codes for a protein or functional RNA
- [ ] A whole chromosome
- [ ] A single base
- [ ] A protein
Why: About 20,000 protein-coding genes in humans.

### What does semi-conservative replication mean?
- [x] Each new DNA molecule has one old and one new strand
- [ ] Both strands are new
- [ ] Half the genes are copied
- [ ] DNA is copied into RNA
Why: Each old strand is a template.

### Where does transcription happen in human cells?
- [x] In the nucleus
- [ ] On ribosomes
- [ ] In the Golgi
- [ ] In lysosomes
Why: mRNA then leaves for the ribosomes.

### What is a codon?
- [x] Three mRNA bases coding for one amino acid or a stop
- [ ] One base
- [ ] A whole gene
- [ ] A protein
Why: The code is read in triplets.

### Why is the genetic code called redundant?
- [x] Several codons can code for the same amino acid
- [ ] Some codons do nothing
- [ ] It is copied twice
- [ ] It isn't needed
Why: 64 codons, 20 amino acids.

### What is the start codon?
- [x] AUG
- [ ] UAA
- [ ] UGA
- [ ] GGG
Why: It also codes for methionine.

### What causes sickle-cell anaemia at the DNA level?
- [x] A single base substitution changing one amino acid in haemoglobin
- [ ] Loss of a whole chromosome
- [ ] A frameshift deleting the gene
- [ ] An infection
Why: Glutamate → valine.

### Why can bacteria make human insulin?
- [x] The genetic code is nearly universal
- [ ] Bacteria have human genes naturally
- [ ] Insulin is made of DNA
- [ ] They copy it from blood
Why: Insert the human gene and bacteria translate it.

### What does tRNA do?
- [x] Brings the right amino acid to the ribosome by matching its anticodon to the codon
- [ ] Copies DNA
- [ ] Carries the gene out of the nucleus
- [ ] Unzips DNA
Why: The adaptor between code and protein.

### What does DNA polymerase do?
- [x] Adds complementary nucleotides to build a new strand
- [ ] Unzips the helix
- [ ] Joins amino acids
- [ ] Breaks DNA into pieces
Why: It also proofreads.
