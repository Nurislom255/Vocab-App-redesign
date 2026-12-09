---
title: Cell division
word: mitosis
week: 7
topic: Cell division
tier: full
minutes: 6
---
## Core idea

The body grows and repairs by **mitosis**: one cell divides into two genetically identical cells. Sex cells are made by **meiosis**, which halves the chromosome number and mixes genes. Both are tightly controlled; when control fails, cells divide without stopping: **cancer**.

## The cell cycle

**Interphase** (most of the time): G1 (growth), **S** (DNA replication), G2 (preparation). Then **M phase**: mitosis and **cytokinesis** (splitting the cytoplasm). Some cells leave the cycle into **G0** (neurons, most muscle cells).

## Mitosis

| Phase | What happens |
|---|---|
| **Prophase** | chromosomes condense; spindle forms; nuclear envelope breaks down |
| **Metaphase** | chromosomes line up at the cell's equator |
| **Anaphase** | sister chromatids pulled to opposite poles |
| **Telophase** | nuclei re-form; then cytokinesis |

Result: 2 diploid (2n = 46) cells, identical to the parent. Used for growth, repair and replacing cells (skin, gut lining, blood).

## Meiosis

Two divisions after one DNA replication → **4 haploid** cells (n = 23), all genetically different, because of:

- **Crossing over**: homologous chromosomes swap segments in meiosis I.
- **Independent assortment**: each pair lines up randomly: 2²³ ≈ 8.4 million combinations.

Fertilisation restores 46. Errors (**non-disjunction**: chromosomes fail to separate) give the wrong number, e.g. trisomy 21 (Down syndrome, 47 chromosomes).

## Control and cancer

**Checkpoints** (G1, G2, metaphase) check size, DNA damage and spindle attachment. Proteins like **p53** stop the cycle or trigger **apoptosis** (programmed cell death) if DNA is damaged.

Cancer arises when mutations activate **oncogenes** (accelerators stuck on) and disable **tumour suppressor genes** like p53 (brakes removed). Cancer cells divide uncontrollably, ignore signals, avoid apoptosis, grow blood vessels, and can spread (**metastasis**). Many chemotherapy drugs target dividing cells, which is why they also affect hair follicles and gut lining.

Unchecked growth is exponential: n divisions give 2ⁿ cells. About 30 doublings from one cell gives 10⁹ cells, a 1 cm tumour, often the first size detectable on a scan.

## Example

A skin cut: cells at the wound edge get signals, enter G1, pass the checkpoints, and divide by mitosis until the gap closes, then contact with neighbours stops them. Cancer cells lose that contact inhibition.

## Recap

- Interphase (G1, S, G2) then mitosis and cytokinesis.
- Mitosis: PMAT → 2 identical diploid cells.
- Meiosis: 4 different haploid cells; crossing over, independent assortment.
- Checkpoints and p53 control the cycle; cancer = oncogenes on, suppressors off.

## Check yourself

### How many cells does meiosis produce from one cell?
- [ ] 2
- [x] 4
- [ ] 8
Why: Two divisions, one replication.

### In which phase of the cell cycle is DNA copied?
- [ ] G1
- [x] S
- [ ] Metaphase
Why: S stands for synthesis.

## Final test

### A cell divides by mitosis every [[h]] h without stopping. How many cells after [[d]] h?
Given: h = one of 12, 18, 20, 24; k = 2..12; d = h*k
- [x] [[2^k]]
- [ ] [[2*k]]
- [ ] [[k]]
- [ ] [[2^(k + 1)]]
Why: [[k]] divisions: $2^{[[k]]} = [[2^k]]$.

### A cell with 2n = [[c]] chromosomes undergoes [[pick(t, "mitosis", "meiosis")]]. How many chromosomes does each daughter cell have?
Given: c = one of 8, 14, 16, 20, 24, 38, 40, 46, 78; t = 0..1
- [x] [[pick(t, c, c/2)]]
- [ ] [[pick(t, c/2, c)]]
- [ ] [[2*c]]
Why: [[pick(t, "Mitosis keeps the chromosome number", "Meiosis halves it")]].

### An organism has n = [[n]] chromosome pairs. How many combinations does independent assortment give?
Given: n = 2..23
- [x] [[2^n]]
- [ ] [[2*n]]
- [ ] [[n^2]]
- [ ] [[n]]
Why: Each pair has 2 orientations: $2^{[[n]]} = [[2^n]]$.

### How many doublings from one cell to about [[pick(j, "1,000", "1 million", "1 billion", "1 trillion")]] cells?
Given: j = 0..3
- [x] About [[pick(j, 10, 20, 30, 40)]]
- [ ] About [[pick(j, 100, 200, 300, 400)]]
- [ ] About [[pick(j, 3, 6, 9, 12)]]
Why: $2^{10} \approx 10^3$, so each factor of 1000 is about 10 doublings.

### A cell in [[pick(t, "prophase", "metaphase", "anaphase", "telophase")]]: what is happening?
Given: t = 0..3
- [x] [[pick(t, "Chromosomes condense and the spindle forms", "Chromosomes line up at the equator", "Sister chromatids move to opposite poles", "Nuclei re-form at each pole")]]
- [ ] [[pick(t, "Chromosomes line up at the equator", "Sister chromatids move to opposite poles", "Nuclei re-form at each pole", "Chromosomes condense and the spindle forms")]]
- [ ] [[pick(t, "DNA is replicated", "DNA is replicated", "The cell grows", "DNA is replicated")]]
Why: Prophase, metaphase, anaphase, telophase.

### What is the purpose of mitosis?
- [x] Growth, repair and replacing cells with identical copies
- [ ] Making sex cells
- [ ] Halving the chromosome number
- [ ] Producing variation
Why: Daughter cells match the parent.

### What is crossing over?
- [x] Exchange of segments between homologous chromosomes in meiosis I
- [ ] DNA replication
- [ ] Cytokinesis
- [ ] Fertilisation
Why: It creates new gene combinations.

### What is apoptosis?
- [x] Programmed cell death
- [ ] Uncontrolled division
- [ ] Cell growth
- [ ] DNA copying
Why: It removes damaged or unneeded cells.

### What does p53 do?
- [x] Stops the cell cycle or triggers apoptosis when DNA is damaged
- [ ] Speeds up division
- [ ] Copies DNA
- [ ] Forms the spindle
Why: A tumour suppressor, mutated in many cancers.

### What is an oncogene?
- [x] A mutated gene that drives cell division continuously
- [ ] A gene that stops division
- [ ] A gene for haemoglobin
- [ ] A virus
Why: An accelerator stuck on.

### What is non-disjunction?
- [x] Chromosomes failing to separate during meiosis
- [ ] Normal separation
- [ ] Cell death
- [ ] DNA damage repair
Why: Causes trisomies like Down syndrome.

### Why does chemotherapy cause hair loss?
- [x] It targets rapidly dividing cells, including hair follicles
- [ ] It dissolves hair
- [ ] It damages skin directly
- [ ] It changes hair colour
Why: Gut lining and blood cells are also affected.

### What is metastasis?
- [x] Spread of cancer cells to other parts of the body
- [ ] The first tumour
- [ ] A cell cycle phase
- [ ] Healing of tissue
Why: Usually what makes cancer deadly.

### What is cytokinesis?
- [x] Division of the cytoplasm into two cells
- [ ] DNA replication
- [ ] Chromosome condensation
- [ ] Crossing over
Why: It follows telophase.

### What is G0?
- [x] A resting state outside the cell cycle
- [ ] The DNA replication phase
- [ ] The last phase of mitosis
- [ ] A cancer gene
Why: Neurons stay in G0.
