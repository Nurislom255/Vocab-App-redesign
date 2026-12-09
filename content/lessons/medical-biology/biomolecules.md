---
title: Biomolecules
word: enzyme
week: 2
topic: Biomolecules
tier: full
minutes: 6
---
## Core idea

Cells are built from four classes of large molecules: **carbohydrates, lipids, proteins and nucleic acids**. Each has a structure suited to its job. **Enzymes**, which are mostly proteins, run nearly every chemical reaction in the body, and their shape is everything.

## Carbohydrates

Sugars and their polymers. **Glucose** (C₆H₁₂O₆) is the main fuel. **Glycogen** stores glucose in liver and muscle; **starch** in plants; **cellulose** is plant structure (we can't digest it). Sugars on cell surfaces (glycoproteins) act as identity tags, including blood group antigens.

## Lipids

Not polymers; insoluble in water.

- **Triglycerides** (fats): glycerol + 3 fatty acids; long-term energy store (about 37 kJ/g vs 17 kJ/g for carbohydrate and protein). Saturated fatty acids have no C=C; unsaturated ones have kinks.
- **Phospholipids**: form cell membranes.
- **Steroids**: cholesterol (membrane fluidity), hormones (oestrogen, testosterone, cortisol).

## Proteins

Chains of **amino acids** (20 kinds) joined by peptide bonds. Sequence (primary) → helices and sheets (secondary) → 3D fold (tertiary) → several chains (quaternary). Jobs: enzymes, structure (collagen, keratin), transport (haemoglobin), signalling (insulin), defence (antibodies), movement (actin, myosin). Heat, extreme pH or solvents **denature** proteins: they unfold and lose function.

## Nucleic acids

**DNA** stores genetic information; **RNA** carries and uses it. Built from **nucleotides**: a sugar, a phosphate and a base (A, T/U, G, C).

## Enzymes

An enzyme binds its **substrate** at the **active site**, lowers the activation energy, and is released unchanged. Fit is specific (**induced fit**: the site adjusts slightly as the substrate binds).

Activity depends on:

- **Temperature**: rises to an optimum (~37 °C in humans), then falls as the enzyme denatures.
- **pH**: each has an optimum (pepsin in the stomach ~2, trypsin in the intestine ~8).
- **Substrate concentration**: rate rises then levels off at **Vmax** when all active sites are busy.
- **Inhibitors**: **competitive** ones block the active site (overcome by more substrate); **non-competitive** ones bind elsewhere and change the shape. Many drugs are enzyme inhibitors: aspirin inhibits COX, statins inhibit HMG-CoA reductase.

## Example

Lactose intolerance: too little of the enzyme lactase, so lactose passes undigested and gut bacteria ferment it. Lactase tablets supply the enzyme. Biosensors use enzymes the same way: glucose oxidase gives a glucose meter its specificity.

## Recap

- Carbohydrates: fuel and storage; lipids: energy, membranes, hormones.
- Proteins: amino-acid chains whose shape gives function.
- Nucleic acids store and use genetic information.
- Enzymes: specific active sites; temperature, pH, substrate and inhibitors set the rate.

## Check yourself

### What happens to an enzyme above its optimum temperature?
- [x] It denatures and loses activity
- [ ] It works faster forever
- [ ] It turns into a lipid
Why: The active site loses its shape.

### Which biomolecule stores the most energy per gram?
- [ ] Carbohydrate
- [x] Fat
- [ ] Protein
Why: About 37 kJ/g vs 17.

## Final test

### A meal contains [[c]] g carbohydrate, [[f]] g fat and [[p]] g protein (17, 37, 17 kJ/g). How much energy is that?
Given: c = 10..100 step 5; f = 5..50 step 5; p = 5..50 step 5
- [x] [[17*c + 37*f + 17*p]] kJ
- [ ] [[17*(c + f + p)]] kJ
- [ ] [[37*(c + f + p)]] kJ
- [ ] [[c + f + p]] kJ
Why: $17 \times [[c]] + 37 \times [[f]] + 17 \times [[p]] = [[17*c + 37*f + 17*p]]$ kJ.

### Which class does [[pick(t, "glycogen", "cholesterol", "collagen", "RNA", "a triglyceride", "insulin", "cellulose", "an antibody")]] belong to?
Given: t = 0..7
- [x] [[pick(t, "Carbohydrate", "Lipid", "Protein", "Nucleic acid", "Lipid", "Protein", "Carbohydrate", "Protein")]]
- [ ] [[pick(t, "Lipid", "Protein", "Carbohydrate", "Protein", "Carbohydrate", "Lipid", "Lipid", "Nucleic acid")]]
- [ ] [[pick(t, "Protein", "Carbohydrate", "Lipid", "Carbohydrate", "Protein", "Carbohydrate", "Protein", "Lipid")]]
Why: [[pick(t, "Glucose polymer", "A steroid", "Structural protein", "Built from nucleotides", "Glycerol + 3 fatty acids", "A protein hormone", "Plant glucose polymer", "A defence protein")]].

### An enzyme's rate is [[v]] µmol/min at [[t1]] °C. Using the rough rule that activity doubles every 10 °C below the optimum, what is it at [[t1 + 10*k]] °C?
Given: v = 2..20; t1 = 5..15 step 5; k = 1..2
- [x] [[v*2^k]] µmol/min
- [ ] [[v*2*k + 1]] µmol/min
- [ ] [[v]] µmol/min
- [ ] [[round(v/2^k, 2)]] µmol/min
Why: [[k]] × 10 °C: $[[v]] \times 2^{[[k]]} = [[v*2^k]]$.

### An enzyme has Vmax = [[V]] µmol/min and Km = [[K]] mM. What is the rate at [S] = [[S]] mM? (v = Vmax[S]/(Km + [S]))
Given: V = 10..100 step 10; K = one of 0.5, 1, 2, 5; S = one of 0.5, 1, 2, 5, 10, 20
- [x] [[round(V*S/(K + S), 2)]] µmol/min
- [ ] [[V]] µmol/min
- [ ] [[round(V*K/(K + S), 2)]] µmol/min
- [ ] [[round(V*S/K, 2)]] µmol/min
Why: $v = [[V]] \times [[S]] / ([[K]] + [[S]]) \approx [[round(V*S/(K + S), 2)]]$.

### What is an active site?
- [x] The region of an enzyme where the substrate binds
- [ ] A part of the cell membrane
- [ ] A type of lipid
- [ ] The nucleus
Why: Its shape gives specificity.

### What is denaturation?
- [x] Loss of a protein's shape, and so its function
- [ ] Breaking peptide bonds into amino acids
- [ ] Making a new protein
- [ ] Freezing a protein
Why: Heat, pH extremes or solvents unfold it.

### What is Vmax?
- [x] The maximum rate when all active sites are occupied
- [ ] The optimum temperature
- [ ] The inhibitor concentration
- [ ] The substrate's size
Why: More substrate can't make it faster.

### What do phospholipids form?
- [x] Cell membranes
- [ ] Energy stores in the liver
- [ ] Enzymes
- [ ] DNA
Why: Polar heads out, tails in.

### What are proteins made of?
- [ ] Nucleotides
- [x] Amino acids
- [ ] Fatty acids
- [ ] Sugars
Why: 20 kinds joined by peptide bonds.

### What does induced fit mean?
- [x] The active site changes shape slightly as the substrate binds
- [ ] Enzymes fit any substrate
- [ ] Substrates change permanently
- [ ] Enzymes are rigid
Why: Improves binding and catalysis.

### Which drug is an enzyme inhibitor?
- [x] Aspirin (inhibits COX)
- [ ] Insulin
- [ ] Saline
- [ ] Vitamin C
Why: Many drugs block enzymes.

### What is the difference between saturated and unsaturated fatty acids?
- [x] Unsaturated ones have C=C double bonds that kink the chain
- [ ] Saturated ones contain nitrogen
- [ ] Unsaturated ones are proteins
- [ ] There is no difference
Why: Kinks keep them liquid at room temperature.

### Why can't humans digest cellulose?
- [x] We lack an enzyme that breaks its glucose links
- [ ] It isn't made of glucose
- [ ] It is a lipid
- [ ] It is a protein
Why: Enzymes are specific to bond types.

### What gives a glucose meter its specificity for glucose?
- [x] The enzyme glucose oxidase on the strip
- [ ] The colour of blood
- [ ] The battery
- [ ] Antibodies
Why: The enzyme reacts only with glucose.

### Which enzyme works best at about pH 2?
- [x] Pepsin, in the stomach
- [ ] Trypsin, in the small intestine
- [ ] Salivary amylase
- [ ] All human enzymes
Why: Each enzyme suits where it works; trypsin prefers about pH 8.

### What happens to competitive inhibition when much more substrate is added?
- [x] It is largely overcome
- [ ] It gets stronger
- [ ] Nothing changes
- [ ] The enzyme is destroyed
Why: Substrate outcompetes the inhibitor for the active site; non-competitive inhibition is not overcome this way.
