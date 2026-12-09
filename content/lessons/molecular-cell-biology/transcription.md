---
title: Transcription
word: RNA polymerase
week: 3
topic: Transcription
tier: full
minutes: 7
---
## Core idea

A gene is only useful when it is read. **Transcription** copies a gene's DNA into RNA, and in eukaryotes that RNA is then capped, spliced and tailed before it leaves the nucleus. Deciding which genes are transcribed, and how much, is the main way cells become different from each other.

## RNA polymerase and promoters

**RNA polymerase** reads the **template strand** 3′→5′ and builds RNA 5′→3′, using U instead of T. The RNA matches the **coding (sense) strand**. No primer is needed.

- **Bacteria**: one RNA polymerase; a **sigma factor** recognises promoter boxes at −10 (TATAAT) and −35 (TTGACA).
- **Eukaryotes**: three polymerases: Pol I (rRNA), **Pol II (mRNA, most microRNA)**, Pol III (tRNA, 5S rRNA). Pol II needs **general transcription factors**; TFIID binds the **TATA box** (~25–30 bp upstream). **Enhancers** far away boost transcription via looping and activator proteins.

## Stages

1. **Initiation**: polymerase and factors assemble at the promoter; DNA opens.
2. **Elongation**: ~20–50 nucleotides per second.
3. **Termination**: in bacteria, a hairpin terminator or Rho protein; in eukaryotes, linked to cleavage at the polyadenylation signal (AAUAAA).

## RNA processing (eukaryotes)

- **5′ cap** (7-methylguanosine): protects the RNA and helps the ribosome bind.
- **Splicing**: the **spliceosome** (snRNPs) removes introns at GU…AG boundaries and joins exons.
- **3′ poly(A) tail** (~200 A): stability and export.

**Alternative splicing** joins exons in different combinations: one gene, several proteins. About 95 % of human multi-exon genes are alternatively spliced, explaining how ~20,000 genes make many more proteins. Splicing mistakes cause disease (e.g. some β-thalassaemias, spinal muscular atrophy, treated by a splicing-modifying drug).

## Measuring transcription

RT-qPCR measures one gene's mRNA level; **RNA-seq** measures all genes at once. Levels are compared as **fold change** (often log₂).

## Example

A 30 kb gene with four 300-bp exons, transcribed at 40 nt/s: the pre-mRNA takes 750 s (12.5 min) to make, but the mature mRNA has only 1200 nt of exons (plus UTRs and the tail); 96 % of the transcript is intron.

## Recap

- RNA polymerase: template 3′→5′, RNA 5′→3′, U for T, no primer.
- Bacteria: sigma factor, −10/−35; eukaryotes: Pol I/II/III, TATA box, enhancers.
- Processing: 5′ cap, splicing (GU…AG), poly(A) tail.
- Alternative splicing; RT-qPCR and RNA-seq measure expression.

## Check yourself

### Which eukaryotic RNA polymerase makes mRNA?
- [ ] Pol I
- [x] Pol II
- [ ] Pol III
Why: Pol I makes rRNA, Pol III tRNA.

### What does alternative splicing allow?
- [x] One gene to produce several different proteins
- [ ] Faster transcription
- [ ] DNA replication
Why: Exons are combined differently.

## Final test

### The coding strand reads 5′-[[pick(k, "ATGGCT", "TACGGA", "GGATCC", "ATGTTC", "CTGACA")]]-3′. What is the mRNA?
Given: k = 0..4
- [x] 5′-[[pick(k, "AUGGCU", "UACGGA", "GGAUCC", "AUGUUC", "CUGACA")]]-3′
- [ ] 5′-[[pick(k, "UACCGA", "AUGCCU", "CCUAGG", "UACAAG", "GACUGU")]]-3′
- [ ] 5′-[[pick(k, "ATGGCT", "TACGGA", "GGATCC", "ATGTTC", "CTGACA")]]-3′
- [ ] 5′-[[pick(k, "UCGGUA", "AGGCAU", "CCUAGC", "CUUGUA", "ACAGUC")]]-3′
Why: mRNA matches the coding strand with U for T.

### A gene of [[L]] kb is transcribed at [[v]] nt/s. How long does one transcript take?
Given: L = one of 2, 10, 30, 100, 2000; v = one of 20, 30, 40, 50
- [x] [[round(L*1000/v/60, 2)]] min
- [ ] [[round(L*1000/v, 0)]] min
- [ ] [[round(L/v, 3)]] min
- [ ] [[round(L*1000*v/60, 0)]] min
Why: [[L*1000]] nt ÷ [[v]] nt/s = [[round(L*1000/v, 0)]] s.

### A gene has [[n]] exons. How many introns does it have, and how many splice junctions are joined?
Given: n = 2..30
- [x] [[n - 1]] introns, [[n - 1]] exon–exon junctions
- [ ] [[n]] introns, [[n]] junctions
- [ ] [[n + 1]] introns, [[n - 1]] junctions
- [ ] [[n - 1]] introns, [[2*(n - 1)]] junctions
Why: Introns sit between consecutive exons.

### RNA-seq shows a gene at [[a]] units in control and [[b]] units after treatment. What is the log₂ fold change?
Given: a = one of 10, 20, 50, 100; m = one of 0.125, 0.25, 0.5, 2, 4, 8, 16; b = a*m
- [x] [[round(log10(m)/log10(2), 2)]]
- [ ] [[m]]
- [ ] [[round(log10(m), 3)]]
- [ ] [[round(-log10(m)/log10(2), 2)]]
Why: log₂([[b]]/[[a]]) = log₂([[m]]).

### A gene has exons of [[e]] bp each and [[n]] exons, in a [[L]] kb pre-mRNA. What percentage of the pre-mRNA is intron (ignore UTRs)?
Given: e = one of 100, 150, 200, 300; n = 4..12; L = one of 10, 20, 30, 50
Require: n*n*e != L*1000
- [x] [[round(100*(L*1000 - n*e)/(L*1000), 1)]] %
- [ ] [[round(100*n*e/(L*1000), 1)]] %
- [ ] [[round(100*(L*1000 - e)/(L*1000), 1)]] %
- [ ] [[round(100*(n - 1)/n, 1)]] %
Why: Exons total [[n*e]] bp of [[L*1000]].

### Which strand does RNA polymerase read?
- [x] The template strand, 3′ → 5′
- [ ] The coding strand
- [ ] Both at once
- [ ] Neither
Why: The RNA matches the coding strand.

### What is a promoter?
- [x] A DNA sequence where RNA polymerase and transcription factors bind to start transcription
- [ ] An intron
- [ ] A stop codon
- [ ] A ribosome
Why: e.g. the TATA box.

### What does the sigma factor do in bacteria?
- [x] Directs RNA polymerase to promoters
- [ ] Ends transcription
- [ ] Splices RNA
- [ ] Adds the poly(A) tail
Why: Recognises −10 and −35 boxes.

### What is an enhancer?
- [x] A distant DNA sequence that boosts transcription when bound by activators
- [ ] A protein
- [ ] A type of intron
- [ ] The 5′ cap
Why: DNA loops bring it to the promoter.

### What is the 5′ cap?
- [x] A modified guanosine added to the start of mRNA for protection and ribosome binding
- [ ] The poly(A) tail
- [ ] An exon
- [ ] A promoter
Why: 7-methylguanosine.

### What performs splicing?
- [x] The spliceosome
- [ ] RNA polymerase
- [ ] The ribosome
- [ ] DNA ligase
Why: Made of snRNPs.

### What base replaces thymine in RNA?
- [x] Uracil
- [ ] Adenine
- [ ] Cytosine
- [ ] Guanine
Why: U pairs with A.

### What does the poly(A) tail do?
- [x] Stabilises the mRNA and helps its export
- [ ] Starts transcription
- [ ] Encodes amino acids
- [ ] Removes introns
Why: About 200 adenines.

### Which technique measures expression of all genes at once?
- [x] RNA-seq
- [ ] Western blot
- [ ] Gel electrophoresis of DNA only
- [ ] Microscopy
Why: Sequences the transcriptome.

### Does RNA polymerase need a primer?
- [ ] Yes
- [x] No
- [ ] Only in bacteria
- [ ] Only for tRNA
Why: Unlike DNA polymerase.
