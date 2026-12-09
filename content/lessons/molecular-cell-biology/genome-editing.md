---
title: Genome editing
word: CRISPR
week: 13
topic: Genome editing
tier: full
minutes: 8
---
## Core idea

Recombinant DNA adds genes; **genome editing** changes the genome itself, at a chosen spot. **CRISPR–Cas9**, adapted from a bacterial immune system, made this cheap and precise. In 2023 the first CRISPR therapy (for sickle cell disease) was approved. Powerful tools raise hard questions, so ethics is part of the technology.

## How CRISPR–Cas9 works

- In bacteria, CRISPR arrays store snippets of viral DNA; Cas proteins use them to recognise and cut returning viruses.
- The engineered system has two parts:
  - **Cas9** nuclease, which makes a **double-strand break**.
  - A **guide RNA** (sgRNA) whose ~**20-nt spacer** matches the target DNA.
- Cas9 cuts only if the target is followed by a **PAM** (protospacer adjacent motif): **NGG** for SpCas9. The cut falls about 3 bp upstream of the PAM.

## What happens after the cut

The cell repairs the break (week 2):
- **NHEJ**: error-prone; small insertions or deletions often cause **frameshifts** → **gene knockout**.
- **HDR** (homology-directed repair): with a supplied **donor template**, precise edits or insertions (**knock-in**). Works mainly in dividing cells and is less efficient.

## Newer tools

- **Base editors**: Cas9 nickase plus a deaminase change one base (C→T or A→G) without a double-strand break.
- **Prime editors**: write small edits from an RNA template.
- **CRISPRi/CRISPRa**: catalytically dead Cas9 (dCas9) fused to repressors or activators switches genes off or on without cutting.
- Diagnostics: Cas12/Cas13-based detection (e.g. SHERLOCK).

## Delivery and gene therapy

- **Ex vivo**: edit the patient's cells outside the body, check them, return them (haematopoietic stem cells for sickle cell disease; CAR-T cells).
- **In vivo**: deliver into the body with **AAV** viral vectors or **lipid nanoparticles** (good for liver targets).
- Classic gene therapy instead adds a working gene copy with a viral vector (AAV for spinal muscular atrophy, retinal dystrophy).

## Risks and ethics

- **Off-target** cuts at similar sequences; **mosaicism** (not every cell edited); large deletions; immune responses to Cas9 or the vector.
- **Somatic** editing affects only the patient; **germline** editing (embryos, eggs, sperm) is inherited and is prohibited or tightly restricted in most countries.
- Consent, equity and cost (some therapies exceed $2 million), and therapy versus enhancement.

## Example

In 1000 bp of random sequence, NGG appears with probability 1/16 at each position on each strand: about 1000 × 2/16 ≈ 125 candidate PAM sites, so there is plenty of choice when designing a guide.

## Recap

- Cas9 + guide RNA (20-nt spacer) cuts at the target next to an NGG PAM.
- NHEJ → knockout; HDR with a donor → precise knock-in.
- Base and prime editors, CRISPRi/a, CRISPR diagnostics.
- Ex vivo vs in vivo delivery (AAV, LNPs); off-targets; somatic vs germline ethics.

## Check yourself

### What tells Cas9 where to cut?
- [x] The guide RNA's spacer sequence, next to a PAM
- [ ] A restriction site
- [ ] The promoter
Why: About 20 nt of base pairing.

### Which repair pathway gives a precise knock-in?
- [ ] NHEJ
- [x] HDR with a donor template
- [ ] Mismatch repair
Why: NHEJ makes random indels.

## Final test

### How many NGG PAM sites are expected in [[L]] bp of random DNA, counting both strands?
Given: L = one of 100, 500, 1000, 2000, 5000
- [x] About [[round(L*2/16, 0)]]
- [ ] About [[round(L/16, 0)]]
- [ ] About [[round(L*2/64, 0)]]
- [ ] About [[L*2]]
Why: P(GG) = 1/16 at each position, on 2 strands.

### An NHEJ edit adds or removes [[d]] bp. Is the gene likely knocked out by frameshift?
Given: d = one of -8, -6, -4, -2, -1, 1, 2, 3, 5, 6, 7
- [x] [[if(d % 3 == 0, "No, the change is in frame", "Yes, it causes a frameshift")]]
- [ ] [[if(d % 3 == 0, "Yes, it causes a frameshift", "No, the change is in frame")]]
- [ ] Only if the change is negative
Why: [[d]] bp is [[if(d % 3 == 0, "a multiple", "not a multiple")]] of 3.

### A guide gives [[e]] % editing in [[n]] thousand cells. How many are edited?
Given: e = one of 5, 15, 30, 60, 85; n = one of 10, 50, 100, 500
- [x] [[round(n*1000*e/100, 0)]]
- [ ] [[round(n*e/100, 1)]]
- [ ] [[round(n*1000/e, 0)]]
- [ ] [[round(n*1000*e, 0)]]
Why: [[n*1000]] × [[e]] %.

### Editing is [[e]] % efficient per allele, independently. In a diploid cell, what percentage have both alleles edited?
Given: e = one of 20, 30, 50, 60, 80, 90
- [x] [[round(e^2/100, 1)]] %
- [ ] [[e]] %
- [ ] [[round(2*e, 0)]] %
- [ ] [[round(e/2, 1)]] %
Why: ([[e/100]])² for two independent alleles.

### A screen tests [[g]] guides per gene across [[n]] genes. How many guides are in the library?
Given: g = 2..10; n = one of 500, 2000, 19000
- [x] [[g*n]]
- [ ] [[g + n]]
- [ ] [[n]]
- [ ] [[round(n/g, 0)]]
Why: [[g]] × [[n]].

### What is a PAM?
- [x] A short sequence next to the target that Cas9 must recognise
- [ ] The guide RNA
- [ ] A repair template
- [ ] A promoter
Why: NGG for SpCas9.

### What does the guide RNA's spacer do?
- [x] Base-pairs with the target DNA sequence
- [ ] Cuts the DNA
- [ ] Repairs the break
- [ ] Binds the ribosome
Why: About 20 nucleotides.

### What is the usual result of NHEJ repair after a Cas9 cut?
- [x] Small insertions or deletions, often knocking out the gene
- [ ] A precise insertion
- [ ] No change at all
- [ ] A whole new chromosome
Why: Error-prone repair.

### What does a base editor do?
- [x] Changes one base without making a double-strand break
- [ ] Cuts both strands
- [ ] Deletes a whole gene
- [ ] Adds a plasmid
Why: Cas9 nickase plus a deaminase.

### What is CRISPRi used for?
- [x] Switching genes off without cutting DNA
- [ ] Making double-strand breaks
- [ ] Sequencing DNA
- [ ] Cloning plasmids
Why: dCas9 fused to a repressor.

### What is an off-target edit?
- [x] A cut at another site with a similar sequence
- [ ] An edit in the intended gene
- [ ] A failed delivery
- [ ] A mutation in the guide RNA
Why: Checked by sequencing.

### What is mosaicism in editing?
- [x] Only some cells of the organism carry the edit
- [ ] Every cell is edited identically
- [ ] The edit is inherited
- [ ] The guide fails to bind
Why: A problem in embryo editing.

### What is the difference between somatic and germline editing?
- [x] Somatic edits affect only the patient; germline edits are inherited
- [ ] Somatic edits are inherited
- [ ] They are the same
- [ ] Germline edits affect no cells
Why: Germline editing is widely restricted.

### Which delivery method suits liver-targeted in vivo editing?
- [x] Lipid nanoparticles
- [ ] Bacterial plasmids
- [ ] Restriction enzymes
- [ ] Electroporation of the whole body
Why: LNPs accumulate in the liver.

### What was the first approved CRISPR therapy for?
- [x] Sickle cell disease
- [ ] Type 1 diabetes
- [ ] Alzheimer's disease
- [ ] Hypertension
Why: An ex vivo stem-cell treatment.
