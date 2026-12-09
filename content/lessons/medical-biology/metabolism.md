---
title: Cellular metabolism
word: cellular respiration
week: 5
topic: Cellular metabolism
tier: full
minutes: 7
---
## Core idea

Cells need a constant supply of energy in a form they can spend: **ATP**. **Cellular respiration** breaks down glucose step by step, each step run by an enzyme, and captures the energy as ATP. With oxygen, one glucose gives about 30–32 ATP; without oxygen, only 2.

## ATP

Adenosine triphosphate. Splitting off the last phosphate (ATP → ADP + Pᵢ) releases about 30 kJ/mol, which powers muscle contraction, active transport and building molecules. The body recycles roughly its own weight in ATP every day; it is not stored, but remade continuously.

## Metabolism

**Catabolism** breaks molecules down and releases energy; **anabolism** builds molecules and uses energy. Pathways are chains of enzymes, controlled by **feedback inhibition**: the end product inhibits an early enzyme.

## Stages of aerobic respiration

C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energy

| Stage | Where | Net ATP per glucose | Other products |
|---|---|---|---|
| **Glycolysis** | cytoplasm | 2 | 2 pyruvate, 2 NADH |
| Link reaction | mitochondrial matrix | 0 | 2 CO₂, 2 NADH |
| **Krebs (citric acid) cycle** | matrix | 2 | 4 CO₂, 6 NADH, 2 FADH₂ |
| **Oxidative phosphorylation** | inner membrane | ~26–28 | H₂O |

NADH and FADH₂ carry electrons to the **electron transport chain**, which pumps protons across the inner membrane; protons flow back through **ATP synthase**, making ATP. **Oxygen** is the final electron acceptor, forming water: no O₂, no chain.

## Anaerobic respiration

Without oxygen, pyruvate is turned into **lactate** so glycolysis can continue: only 2 ATP per glucose, but fast. Sprinting muscles do this. Lactate is carried to the liver and recycled.

Blood **lactate** above about 2 mmol/L in a patient at rest suggests tissues aren't getting enough oxygen (sepsis, shock): it is a key hospital measurement.

## Other fuels

Fats enter as acetyl-CoA (lots of ATP); proteins can be broken into amino acids and fed in when needed. Cyanide blocks the electron transport chain, which is why it kills so fast.

## Example

A runner's leg muscles use ATP faster than oxygen arrives. Anaerobic glycolysis tops up ATP at 2 per glucose, but lactate builds up. After the sprint, deep breathing supplies oxygen to clear it: the "oxygen debt".

## Recap

- ATP → ADP + Pᵢ releases energy; recycled constantly.
- Glycolysis (cytoplasm) → link → Krebs (matrix) → electron transport chain (inner membrane).
- Aerobic: ~30–32 ATP; anaerobic: 2 ATP, lactate.
- O₂ is the final electron acceptor.

## Check yourself

### Where does glycolysis happen?
- [x] Cytoplasm
- [ ] Mitochondrial matrix
- [ ] Nucleus
Why: It doesn't need mitochondria or oxygen.

### What is oxygen's role in respiration?
- [ ] It is broken down for energy
- [x] It is the final electron acceptor in the electron transport chain
- [ ] It makes glucose
Why: It forms water.

## Final test

### How many ATP from [[n]] glucose molecules [[pick(t, "aerobically (≈ 30 per glucose)", "anaerobically")]]?
Given: n = 2..50; t = 0..1
- [x] [[n*pick(t, 30, 2)]]
- [ ] [[n*pick(t, 2, 30)]]
- [ ] [[n*pick(t, 36, 4)]]
- [ ] [[n]]
Why: [[pick(t, "About 30 per glucose with oxygen", "Only 2 per glucose from glycolysis")]].

### How many CO₂ and O₂ for complete oxidation of [[n]] glucose molecules?
Given: n = 1..20
- [x] [[6*n]] CO₂ and [[6*n]] O₂
- [ ] [[n]] CO₂ and [[6*n]] O₂
- [ ] [[6*n]] CO₂ and [[n]] O₂
- [ ] [[12*n]] CO₂ and [[6*n]] O₂
Why: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O, times [[n]].

### A cell needs [[A]] ATP. How many glucose molecules does it need aerobically (30 ATP each) vs anaerobically (2 ATP each)?
Given: k = 1..20; A = 60*k
- [x] [[A/30]] vs [[A/2]]
- [ ] [[A/2]] vs [[A/30]]
- [ ] [[A/30]] vs [[A/30]]
- [ ] [[A*30]] vs [[A*2]]
Why: [[A]] / 30 = [[A/30]]; [[A]] / 2 = [[A/2]]: anaerobic needs 15 times more glucose.

### [[m]] mol of ATP is hydrolysed (30.5 kJ/mol). How much energy is released?
Given: m = one of 0.1, 0.5, 1, 2, 5, 10
- [x] [[round(30.5*m, 2)]] kJ
- [ ] [[round(30.5/m, 2)]] kJ
- [ ] [[m]] kJ
- [ ] [[round(3.05*m, 3)]] kJ
Why: $[[m]] \times 30.5 = [[round(30.5*m, 2)]]$ kJ.

### A resting patient's lactate is [[L]] mmol/L. Is it raised (normal < 2)?
Given: j = 0..7; L = pick(j, 0.8, 1.2, 1.5, 1.9, 2.5, 3.6, 4.2, 6)
- [x] [[if(L >= 2, "Yes: suggests poor oxygen delivery to tissues", "No: within the normal range")]]
- [ ] [[if(L >= 2, "No: within the normal range", "Yes: suggests poor oxygen delivery to tissues")]]
- [ ] Lactate is never measured in patients
Why: High lactate means more anaerobic metabolism.

### What is ATP?
- [x] The cell's energy currency, releasing energy when a phosphate is split off
- [ ] A type of DNA
- [ ] A sugar store
- [ ] An enzyme
Why: ATP → ADP + Pᵢ.

### What is the difference between catabolism and anabolism?
- [x] Catabolism breaks down and releases energy; anabolism builds up and uses energy
- [ ] They are the same
- [ ] Anabolism breaks down molecules
- [ ] Catabolism happens only in plants
Why: Respiration is catabolic; protein synthesis is anabolic.

### Where does the Krebs cycle happen?
- [ ] Cytoplasm
- [x] Mitochondrial matrix
- [ ] Nucleus
- [ ] Cell membrane
Why: Inside mitochondria.

### Which stage makes the most ATP?
- [ ] Glycolysis
- [ ] Krebs cycle
- [x] Oxidative phosphorylation
- [ ] Link reaction
Why: About 26–28 of the ~30.

### What does ATP synthase use to make ATP?
- [x] The flow of protons back across the inner mitochondrial membrane
- [ ] Glucose directly
- [ ] Oxygen as fuel
- [ ] Lactate
Why: The electron transport chain builds the proton gradient.

### What is produced in human anaerobic respiration?
- [ ] Ethanol and CO₂
- [x] Lactate
- [ ] Oxygen
- [ ] Glucose
Why: It regenerates NAD⁺ so glycolysis continues.

### Why is cyanide so deadly?
- [x] It blocks the electron transport chain, stopping most ATP production
- [ ] It destroys DNA
- [ ] It dissolves membranes
- [ ] It blocks glycolysis only
Why: Cells run out of energy within minutes.

### What is feedback inhibition?
- [x] The end product of a pathway inhibits an early enzyme
- [ ] Positive feedback in hormones
- [ ] An enzyme destroying itself
- [ ] A drug side effect
Why: It stops overproduction.

### What do NADH and FADH₂ carry?
- [x] Electrons (and hydrogen) to the electron transport chain
- [ ] Oxygen
- [ ] Glucose
- [ ] DNA
Why: Their electrons drive proton pumping.

### What is the "oxygen debt" after exercise?
- [x] Extra oxygen needed to clear lactate and restore ATP
- [ ] Oxygen lent to other people
- [ ] A lung disease
- [ ] Oxygen stored in muscle
Why: That's why you breathe hard after sprinting.
