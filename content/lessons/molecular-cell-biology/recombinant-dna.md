---
title: Recombinant DNA technology
word: vector
week: 12
topic: Recombinant DNA technology
tier: full
minutes: 8
---
## Core idea

Insulin for diabetics used to come from pig pancreases. Since 1982 it has been made by bacteria carrying the human insulin gene. **Recombinant DNA** technology cuts, joins and copies DNA from any source and puts it into a host that expresses it. It underpins biopharmaceuticals, vaccines, research tools and gene therapy.

## The toolkit

- **Restriction enzymes**: bacterial enzymes that cut DNA at specific **recognition sites**, often palindromic (EcoRI: G^AATTC). Many leave **sticky ends** (short overhangs) that pair with matching ends; others leave blunt ends. A 6-bp site occurs on average every 4⁶ = 4096 bp.
- **DNA ligase**: seals the joined fragments.
- **PCR**: amplifies a specific DNA segment (2ⁿ copies after n cycles).
- **Gibson assembly** and other seamless methods join overlapping fragments without restriction sites.

## Vectors

A **plasmid vector** carries:
- an **origin of replication** (copies itself in the host);
- a **selectable marker** (antibiotic resistance, e.g. ampR) so only transformed cells grow;
- a **multiple cloning site** (polylinker) with unique restriction sites;
- for expression: a **promoter** (e.g. T7 or lac), ribosome-binding site, and often a **tag** (His-tag) for purification.

Viral vectors (lentivirus, AAV, adenovirus) deliver genes to human cells.

## Cloning workflow

1. Amplify or cut out the gene; cut the vector with the same enzyme(s).
2. Ligate insert into vector (often at a 3:1 insert:vector **molar** ratio).
3. **Transform** competent bacteria (heat shock or electroporation).
4. **Select** on antibiotic plates; screen colonies (blue–white screening, colony PCR).
5. **Verify** by restriction digest and sequencing.

## Protein expression

Choose a host: **E. coli** (fast, cheap; no human-type glycosylation; e.g. insulin, growth hormone), yeast, insect cells, or **mammalian cells** (CHO cells: correct folding and glycosylation; most monoclonal antibodies). Induce expression (IPTG), lyse cells, purify (Ni-NTA affinity for His-tags), check with SDS-PAGE and Western blot.

## Example

Insert 1.5 kb, vector 5 kb, 50 ng of vector. For a 3:1 molar ratio: insert mass = 3 × 50 × (1.5/5) = 45 ng.

## Recap

- Restriction enzymes (sticky/blunt ends, 4ⁿ site frequency), ligase, PCR, Gibson.
- Plasmid: ori, selectable marker, MCS, promoter, tag.
- Cut, ligate (3:1), transform, select, verify by sequencing.
- Hosts: E. coli, yeast, insect, CHO; induce, purify, check.

## Check yourself

### What does the selectable marker on a plasmid do?
- [x] Lets only cells that took up the plasmid grow, e.g. on antibiotic
- [ ] Starts replication
- [ ] Cuts the DNA
Why: Usually antibiotic resistance.

### Why are most monoclonal antibodies made in mammalian (CHO) cells?
- [x] They fold and glycosylate complex human proteins correctly
- [ ] They grow fastest
- [ ] They are cheapest
Why: E. coli lacks human-type glycosylation.

## Final test

### On average, how often does a [[n]]-bp recognition site occur in random DNA?
Given: n = 4..8
- [x] Every [[4^n]] bp
- [ ] Every [[4*n]] bp
- [ ] Every [[4^(n - 1)]] bp
Why: 4^[[n]] combinations.

### Insert [[i]] kb, vector [[v]] kb, [[m]] ng vector. How much insert for a [[r]]:1 molar ratio?
Given: i = one of 0.5, 1, 1.5, 2, 3; v = one of 3, 5, 6, 8; m = one of 25, 50, 100; r = one of 2, 3, 5
- [x] [[round(r*m*i/v, 2)]] ng
- [ ] [[round(r*m, 2)]] ng
- [ ] [[round(r*m*v/i, 1)]] ng
Why: insert ng = ratio × vector ng × (insert size / vector size).

### A [[L]] kb plasmid is cut by an enzyme with [[n]] sites. How many fragments result?
Given: L = one of 3, 5, 8, 10; n = 1..5
- [x] [[n]]
- [ ] [[n + 1]]
- [ ] [[n - 1]]
- [ ] [[3*n]]
Why: A circle cut n times gives n fragments (a line would give n + 1).

### Transformation gives [[c]] colonies from [[d]] ng of plasmid, plated [[f]] % of cells. What is the efficiency (colonies per µg)?
Given: c = 20..500 step 20; d = one of 0.1, 1, 10; f = one of 10, 20, 50
- [x] [[round(c/(d/1000)/(f/100), 0)]] per µg
- [ ] [[round(c/d, 1)]] per µg
- [ ] [[round(c/(d/1000), 0)]] per µg
- [ ] [[round(c*d*f, 0)]] per µg
Why: [[c]] / ([[d]] ng × [[f]] % plated) converted to per µg.

### PCR starts with [[s]] copies and runs [[n]] cycles at [[e]] % efficiency. How many copies result?
Given: s = one of 10, 100, 1000; n = one of 20, 25, 30; e = one of 90, 95, 100
- [x] [[round(s*(1 + e/100)^n, 0)]]
- [ ] [[round(s*n*(1 + e/100), 0)]]
- [ ] [[round(s*(e/100)^n, 3)]]
Why: Each cycle multiplies by (1 + efficiency).

### What is a restriction enzyme?
- [x] An enzyme that cuts DNA at a specific recognition sequence
- [ ] An enzyme that joins DNA
- [ ] An enzyme that copies DNA
- [ ] A protease
Why: e.g. EcoRI.

### What are sticky ends?
- [x] Short single-stranded overhangs that pair with complementary ends
- [ ] Blunt cuts
- [ ] Poly(A) tails
- [ ] Primers
Why: Make ligation efficient and directional.

### What does a multiple cloning site contain?
- [x] Several unique restriction sites for inserting a gene
- [ ] The origin of replication
- [ ] The antibiotic resistance gene
- [ ] A ribosome
Why: Also called a polylinker.

### What is transformation?
- [x] Introducing plasmid DNA into bacterial cells
- [ ] Changing a cell's shape
- [ ] Cutting DNA
- [ ] Translating protein
Why: Heat shock or electroporation.

### What is a His-tag used for?
- [x] Purifying the expressed protein by nickel affinity chromatography
- [ ] Selecting bacteria
- [ ] Starting transcription
- [ ] Cutting DNA
Why: Six histidines bind Ni-NTA.

### Why verify a clone by sequencing?
- [x] To confirm the insert is correct, in frame and without mutations
- [ ] To count colonies
- [ ] To kill bacteria
- [ ] To add a tag
Why: The final check.

### What was the first recombinant drug?
- [x] Human insulin, made in E. coli
- [ ] Aspirin
- [ ] Penicillin
- [ ] Morphine
Why: Approved in 1982.

### What is Gibson assembly?
- [x] A method joining DNA fragments with overlapping ends, without restriction sites
- [ ] A type of PCR
- [ ] A protein purification method
- [ ] A sequencing method
Why: Exonuclease, polymerase and ligase in one tube.

### Which vectors deliver genes into human cells?
- [x] Viral vectors such as lentivirus and AAV
- [ ] Only bacterial plasmids
- [ ] Restriction enzymes
- [ ] Antibodies
Why: Used in gene therapy.

### Why is the insert:vector ratio given as a molar ratio?
- [x] Molecules join one to one, so numbers of molecules matter, not mass
- [ ] Mass doesn't matter at all
- [ ] It's easier to weigh
- [ ] Ligase counts mass
Why: Convert using fragment sizes.
