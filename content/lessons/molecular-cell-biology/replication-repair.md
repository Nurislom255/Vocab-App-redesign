---
title: DNA replication and repair
word: DNA polymerase
week: 2
topic: DNA replication and repair
tier: full
minutes: 7
---
## Core idea

Each time a human cell divides, it copies 6 billion base pairs, and makes roughly one uncorrected mistake per billion. That accuracy comes from a team of enzymes that copy DNA, proofread it, and repair damage afterwards. When repair fails, mutations accumulate: the root of many cancers and inherited diseases.

## Replication

DNA replication is **semi-conservative**: each new double helix has one old and one new strand.

1. **Origins of replication**: bacteria have one; human chromosomes have tens of thousands, so replication finishes in hours.
2. **Helicase** unwinds the helix; **topoisomerase** relieves the twisting ahead; single-strand binding proteins hold strands apart.
3. **Primase** lays a short RNA **primer**.
4. **DNA polymerase** adds nucleotides only in the **5′ → 3′** direction, matching A–T and G–C.
5. The **leading strand** is made continuously; the **lagging strand** in short **Okazaki fragments**, later joined by **DNA ligase** after primers are replaced.
6. **Telomeres** at chromosome ends shorten each division; **telomerase** extends them in stem cells and most cancers.

Fork speeds: ~1000 nt/s in bacteria, ~50 nt/s in humans.

## Fidelity

Base pairing alone errs ~1 in 10⁴–10⁵; polymerase **proofreading** (3′→5′ exonuclease) improves it to ~1 in 10⁷; **mismatch repair** to ~1 in 10⁹–10¹⁰.

## Mutations

- **Point mutations**: substitutions: silent (same amino acid), missense (different amino acid, e.g. sickle cell), nonsense (premature stop).
- **Insertions/deletions**: a non-multiple of 3 causes a **frameshift**.
- Larger: duplications, inversions, translocations.
- Causes: replication errors, UV (thymine dimers), chemicals, ionising radiation, reactive oxygen.

## Repair mechanisms

- **Mismatch repair**: fixes replication errors (defects → Lynch syndrome, colon cancer).
- **Base excision repair**: damaged single bases.
- **Nucleotide excision repair**: bulky lesions like UV dimers (defect → xeroderma pigmentosum).
- **Double-strand break repair**: **non-homologous end joining** (fast, error-prone) or **homologous recombination** (accurate, uses the sister copy; BRCA1/2). CRISPR editing exploits these pathways (week 13).

## Example

Human genome 6.2 × 10⁹ bp at 10⁻¹⁰ errors per bp per division: about 0.6 new mutations per cell division.

## Recap

- Semi-conservative; many origins; helicase, primase, polymerase (5′→3′), ligase.
- Leading strand continuous; lagging strand in Okazaki fragments; telomerase.
- Fidelity: base pairing → proofreading → mismatch repair (~10⁻⁹–10⁻¹⁰).
- Mutations: silent, missense, nonsense, frameshift; repair: MMR, BER, NER, NHEJ, HR.

## Check yourself

### In which direction does DNA polymerase build a new strand?
- [x] 5′ → 3′
- [ ] 3′ → 5′
- [ ] Both directions equally
Why: So the lagging strand is made in fragments.

### What does a frameshift mutation result from?
- [ ] A substitution
- [x] An insertion or deletion not a multiple of 3
- [ ] A silent change
Why: The reading frame shifts.

## Final test

### A bacterial chromosome of [[G]] Mbp is copied from one origin by two forks at [[v]] nt/s. How long does replication take?
Given: G = one of 1.8, 4.6, 5, 6.5; v = one of 500, 800, 1000
- [x] [[round(G*1000000/(2*v)/60, 1)]] min
- [ ] [[round(G*1000000/v/60, 1)]] min
- [ ] [[round(G*1000000/(2*v), 0)]] min
- [ ] [[round(G*1000/(2*v)/60, 3)]] min
Why: Each fork copies half: [[G]] × 10⁶ / (2 × [[v]]) s.

### A genome of [[G]] × 10⁹ bp is copied with an error rate of 1 in 10^[[e]] per bp. How many errors per replication?
Given: G = one of 3.1, 6.2; e = one of 7, 8, 9, 10
- [x] [[round(G*10^(9 - e), 2)]]
- [ ] [[round(G*10^(9 - e)/10, 3)]]
- [ ] [[round(G/e, 3)]]
- [ ] [[round(G*10^(9 - e)*2, 2)]]
Why: [[G]] × 10⁹ × 10⁻[[e]].

### A human chromosome of [[L]] Mbp replicates in [[h]] h with forks at 50 nt/s. At least how many origins are needed?
Given: L = one of 50, 100, 150, 250; h = one of 4, 6, 8
- [x] [[ceil(L*1000000/(2*50*h*3600))]]
- [ ] [[ceil(L*1000000/(50*h*3600))]]
- [ ] 1
- [ ] [[ceil(L*1000000/(2*50*h))]]
Why: Each origin's two forks copy 2 × 50 × [[h*3600]] bp.

### A [[pick(k, "substitution that keeps the same amino acid", "substitution that changes one amino acid", "substitution that creates a stop codon", "deletion of 2 bases", "deletion of 3 bases")]] occurs. What type of mutation is it?
Given: k = 0..4
- [x] [[pick(k, "Silent", "Missense", "Nonsense", "Frameshift", "In-frame deletion")]]
- [ ] [[pick(k, "Missense", "Nonsense", "Frameshift", "In-frame deletion", "Silent")]]
- [ ] [[pick(k, "Frameshift", "Silent", "Missense", "Nonsense", "Frameshift")]]
Why: Classify by its effect on the reading frame and code.

### Telomeres lose [[l]] bp per division and start at [[T]] kb. Cells stop dividing at about [[c]] kb. How many divisions?
Given: l = one of 50, 75, 100, 150; T = one of 10, 12, 15; c = one of 4, 5
- [x] [[floor((T - c)*1000/l)]]
- [ ] [[floor(T*1000/l)]]
- [ ] [[floor((T - c)/l)]]
- [ ] [[floor((T + c)*1000/l)]]
Why: ([[T]] − [[c]]) kb ÷ [[l]] bp.

### What does semi-conservative replication mean?
- [x] Each new DNA molecule contains one old strand and one new strand
- [ ] Both strands are new
- [ ] Both strands are old in one molecule
- [ ] DNA is not copied
Why: Shown by Meselson and Stahl.

### What does helicase do?
- [x] Unwinds the DNA double helix
- [ ] Joins Okazaki fragments
- [ ] Lays RNA primers
- [ ] Proofreads
Why: Opens the replication fork.

### What are Okazaki fragments?
- [x] Short DNA pieces made on the lagging strand
- [ ] RNA primers
- [ ] Telomeres
- [ ] Mutations
Why: Joined by ligase.

### What is the role of primase?
- [x] Making short RNA primers to start DNA synthesis
- [ ] Unwinding DNA
- [ ] Joining fragments
- [ ] Cutting DNA
Why: Polymerase can only extend an existing strand.

### What does telomerase do?
- [x] Extends chromosome ends (telomeres)
- [ ] Repairs mismatches
- [ ] Copies mitochondrial DNA
- [ ] Unwinds DNA
Why: Active in stem and cancer cells.

### Which repair pathway fixes UV-induced thymine dimers?
- [x] Nucleotide excision repair
- [ ] Mismatch repair
- [ ] Non-homologous end joining
- [ ] Telomerase
Why: Defects cause xeroderma pigmentosum.

### Which double-strand break repair is accurate?
- [x] Homologous recombination
- [ ] Non-homologous end joining
- [ ] Base excision repair
- [ ] Mismatch repair
Why: It uses the sister chromatid as a template.

### What is a nonsense mutation?
- [x] A change that creates a premature stop codon
- [ ] A change with no effect
- [ ] A change to another amino acid
- [ ] A frameshift
Why: Truncated protein.

### What does DNA ligase do?
- [x] Seals nicks, joining DNA fragments
- [ ] Unwinds DNA
- [ ] Adds primers
- [ ] Cuts DNA
Why: Joins Okazaki fragments.

### Why do human chromosomes have many origins of replication?
- [x] So their very long DNA can be copied in hours
- [ ] Because polymerase is fast
- [ ] To prevent mutations
- [ ] They have only one
Why: Human forks move slowly (~50 nt/s).
