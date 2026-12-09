---
title: Cell signalling
word: second messenger
week: 8
topic: Cell signalling
tier: full
minutes: 8
---
## Core idea

Cells constantly receive messages: hormones, growth factors, neurotransmitters, contact with neighbours. **Cell signalling** converts an outside signal into an inside response, often amplified enormously along the way. About a third of all drugs act on signalling receptors, and many cancers are signalling switches stuck "on".

## Types of signalling

- **Endocrine**: hormones through the blood (insulin, adrenaline).
- **Paracrine**: to nearby cells (growth factors, cytokines).
- **Autocrine**: a cell signals itself.
- **Juxtacrine/contact**: membrane-bound signals (Notch).
- **Synaptic**: neurotransmitters across a synapse.

## Receptors

- **Intracellular receptors**: for small hydrophobic signals (steroids, thyroid hormone) that cross the membrane; act as transcription factors.
- **Cell-surface receptors** for water-soluble signals:
  - **Ion-channel receptors**: open on binding (acetylcholine at the neuromuscular junction).
  - **G-protein-coupled receptors (GPCRs)**: seven transmembrane helices; activate a **G protein** (GDP → GTP), which activates enzymes such as adenylyl cyclase. ~800 human GPCRs; targets of beta-blockers, antihistamines, opioids.
  - **Receptor tyrosine kinases (RTKs)**: dimerise and phosphorylate each other on binding (insulin receptor, EGFR, HER2).

**Binding**: fraction of receptors occupied = [L]/([L] + K_d). K_d is the ligand concentration that fills half the receptors.

## Second messengers and cascades

- **cAMP** (made by adenylyl cyclase) activates **protein kinase A**.
- **IP₃ and DAG** (from phospholipase C): IP₃ releases **Ca²⁺** from the ER; DAG activates protein kinase C.
- **Ca²⁺**: muscle contraction, secretion, via calmodulin.
- **Kinase cascades**: e.g. **Ras → Raf → MEK → ERK** (MAPK) for growth; **PI3K → Akt** for survival and glucose uptake.

**Amplification**: one hormone molecule can activate many G proteins, each enzyme makes many cAMP molecules, and so on. One adrenaline molecule can release ~10⁸ glucose molecules.

**Switching off** matters equally: GTP hydrolysis, phosphodiesterases (cAMP breakdown; caffeine and sildenafil inhibit them), phosphatases, receptor internalisation (desensitisation).

## Signalling in disease

Mutated **Ras** stuck in the GTP form; overexpressed **HER2** in breast cancer (treated with trastuzumab); BCR-ABL kinase in leukaemia (imatinib). Cholera toxin locks G_s on.

## Example

K_d = 2 nM. At 2 nM hormone, 50 % of receptors are bound; at 18 nM, 90 %. Amplification: 1 receptor → 10 G proteins → each enzyme 100 cAMP/s → each PKA phosphorylates 10 targets: 10⁴ events per receptor per second.

## Recap

- Endocrine, paracrine, autocrine, contact, synaptic.
- Intracellular receptors vs surface: ion channel, GPCR, RTK; occupancy [L]/([L] + K_d).
- Second messengers cAMP, IP₃/DAG, Ca²⁺; MAPK and PI3K–Akt cascades; amplification.
- Switching off; Ras, HER2, BCR-ABL in disease.

## Check yourself

### Which receptors do steroid hormones use?
- [x] Intracellular receptors that act as transcription factors
- [ ] GPCRs
- [ ] Ion channels
Why: Steroids cross the membrane.

### What does adenylyl cyclase produce?
- [ ] IP₃
- [x] cAMP
- [ ] Ca²⁺
Why: A second messenger activating PKA.

## Final test

### A receptor has K_d = [[K]] nM. What fraction is occupied at [[L]] nM ligand?
Given: K = one of 0.5, 1, 2, 5, 10; L = one of 0.5, 1, 2, 5, 10, 20, 50
Require: K != L
- [x] [[round(L/(L + K), 3)]]
- [ ] [[round(K/(L + K), 3)]]
- [ ] [[round(L/K, 3)]]
- [ ] 0.5
Why: $[L]/([L] + K_d)$.

### What ligand concentration gives [[p]] % occupancy with K_d = [[K]] nM?
Given: p = one of 10, 25, 75, 80, 90, 99; K = one of 0.5, 1, 2, 5, 10
- [x] [[round(K*p/(100 - p), 3)]] nM
- [ ] [[round(K*(100 - p)/p, 3)]] nM
- [ ] [[round(K*p/100, 3)]] nM
- [ ] [[K]] nM
Why: Rearranging: [L] = K_d × θ/(1 − θ).

### A cascade has [[n]] stages, each amplifying [[a]]-fold. How many output molecules from one receptor?
Given: n = 2..5; a = one of 5, 10, 20, 100
- [x] [[a^n]]
- [ ] [[a*n]]
- [ ] [[a^n*10]]
- [ ] [[a^(n - 1)]]
Why: [[a]]^[[n]].

### cAMP is made at [[r]] µM/s and broken down with a rate constant of [[k]] s⁻¹. What is the steady-state level?
Given: r = one of 0.1, 0.5, 1, 2; k = one of 0.1, 0.5, 2, 4
Require: r != k
- [x] [[round(r/k, 3)]] µM
- [ ] [[round(r*k, 3)]] µM
- [ ] [[round(k/r, 3)]] µM
- [ ] [[r]] µM
Why: Production = breakdown: r = k[cAMP].

### A phosphodiesterase inhibitor reduces k from [[k]] to [[k2]] s⁻¹. By what factor does steady-state cAMP rise?
Given: k = one of 1, 2, 4; f = one of 2, 4, 5, 10; k2 = k/f
- [x] [[f]]×
- [ ] [[round(1/f, 3)]]×
- [ ] [[f^2]]×
- [ ] 1×
Why: Steady state ∝ 1/k.

### What is endocrine signalling?
- [x] Hormones travelling through the blood to distant cells
- [ ] Signalling to neighbouring cells
- [ ] A cell signalling itself
- [ ] Contact signalling
Why: e.g. insulin.

### What is a GPCR?
- [x] A seven-transmembrane receptor that activates a G protein
- [ ] A receptor that is an ion channel
- [ ] A steroid receptor
- [ ] A transcription factor
Why: The largest receptor family.

### What do receptor tyrosine kinases do when activated?
- [x] Dimerise and phosphorylate each other, starting kinase cascades
- [ ] Open an ion pore
- [ ] Enter the nucleus as transcription factors
- [ ] Make cAMP directly
Why: e.g. EGFR, insulin receptor.

### What does IP₃ do?
- [x] Releases Ca²⁺ from the endoplasmic reticulum
- [ ] Activates PKA
- [ ] Hydrolyses GTP
- [ ] Phosphorylates tyrosines
Why: Made by phospholipase C.

### What is signal amplification?
- [x] Each step activates many molecules of the next, multiplying the response
- [ ] Making the receptor bigger
- [ ] Increasing hormone production
- [ ] Copying DNA
Why: Cascades multiply.

### How are signals switched off?
- [x] GTP hydrolysis, phosphodiesterases, phosphatases and receptor internalisation
- [ ] They never switch off
- [ ] By adding more ligand
- [ ] By DNA repair
Why: Termination is as important as activation.

### What happens when Ras is mutated in cancer?
- [x] It stays in its active GTP-bound form, driving growth signals
- [ ] It becomes inactive
- [ ] It stops cell division
- [ ] It repairs DNA
Why: An oncogene.

### What is K_d?
- [x] The ligand concentration at which half the receptors are occupied
- [ ] The maximum response
- [ ] The number of receptors
- [ ] A kinase
Why: Lower K_d = higher affinity.

### What is paracrine signalling?
- [x] Signals acting on nearby cells
- [ ] Signals through the blood
- [ ] A cell signalling itself
- [ ] Signals through gap junctions only
Why: e.g. growth factors.

### Which drug targets the HER2 receptor?
- [x] Trastuzumab
- [ ] Aspirin
- [ ] Insulin
- [ ] Caffeine
Why: A monoclonal antibody for HER2+ breast cancer.
