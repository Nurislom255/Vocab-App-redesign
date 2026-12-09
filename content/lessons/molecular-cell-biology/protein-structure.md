---
title: Protein structure and function
word: enzyme kinetics
week: 6
topic: Protein structure and function
tier: full
minutes: 8
---
## Core idea

Proteins do almost every job in a cell: they catalyse, signal, transport, move and give shape. A protein's job follows from its **3D shape**, and the shape follows from its amino-acid sequence. Understanding this link lets engineers design drugs, biosensors and engineered enzymes.

## Levels of structure

1. **Primary**: the amino-acid sequence (N → C), joined by peptide bonds.
2. **Secondary**: local folds held by backbone hydrogen bonds: **α-helix** and **β-sheet**.
3. **Tertiary**: the full 3D fold of one chain: hydrophobic core, hydrogen bonds, ionic bonds, **disulfide bridges**. **Domains** are independently folding units.
4. **Quaternary**: several chains together (haemoglobin: 2α + 2β).

Structure is determined by X-ray crystallography, cryo-EM and NMR, and now predicted from sequence with AI (AlphaFold). **Denaturation** (heat, pH, solvents) unfolds proteins and destroys function.

## Enzymes

Catalysts that lower the **activation energy**, speeding reactions by up to 10¹⁷-fold without being consumed. The substrate binds the **active site** (induced fit).

**Michaelis–Menten kinetics**:
$$v = \frac{V_{max}[S]}{K_m + [S]}$$
- V_max: maximum rate (all enzyme busy); **k_cat** = V_max/[E] (turnover number).
- K_m: substrate concentration giving half V_max; lower K_m = higher affinity.
- **k_cat/K_m**: catalytic efficiency.
- **Lineweaver–Burk** plot: 1/v vs 1/[S] gives a straight line (slope K_m/V_max, intercept 1/V_max).

**Inhibitors** (many drugs): **competitive** (binds the active site; raises apparent K_m, V_max unchanged; e.g. statins), **non-competitive** (binds elsewhere; lowers V_max), irreversible (aspirin).

**Allosteric regulation** and **cooperativity**: binding at one site changes others; haemoglobin's O₂ binding is described by the **Hill equation** with n ≈ 2.8, giving a sigmoidal curve.

## Motor proteins

Convert ATP energy into movement along filaments:
- **Myosin** on actin: muscle contraction, cell crawling.
- **Kinesin** (towards microtubule + end, outwards) and **dynein** (towards − end, inwards, and cilia beating): carry vesicles and organelles. Kinesin takes 8 nm steps, one ATP per step, up to ~100 steps/s.

## Example

An enzyme with K_m = 2 mM and V_max = 100 µmol/min, at [S] = 6 mM: v = 100 × 6/(2 + 6) = 75 µmol/min. With a competitive inhibitor doubling the apparent K_m to 4 mM: v = 60.

## Recap

- Primary, secondary (α-helix, β-sheet), tertiary, quaternary structure.
- Enzymes lower activation energy; v = V_max[S]/(K_m + [S]); k_cat; Lineweaver–Burk.
- Competitive (K_m ↑) vs non-competitive (V_max ↓) inhibition; allostery and Hill n.
- Motors: myosin (actin), kinesin (+ end), dynein (− end); 8 nm steps.

## Check yourself

### What does a competitive inhibitor change?
- [x] Apparent K_m increases; V_max is unchanged
- [ ] V_max decreases; K_m unchanged
- [ ] Both unchanged
Why: Enough substrate outcompetes it.

### What holds an α-helix together?
- [ ] Disulfide bonds
- [x] Hydrogen bonds between backbone groups
- [ ] Peptide bonds between chains
Why: Secondary structure.

## Final test

### K_m = [[K]] mM, V_max = [[V]] µmol/min, [S] = [[S]] mM. What is the rate?
Given: K = one of 0.5, 1, 2, 5, 10; V = one of 50, 100, 200; S = one of 0.5, 1, 2, 5, 10, 20
Require: K != S
- [x] [[round(V*S/(K + S), 2)]] µmol/min
- [ ] [[round(V*K/(K + S), 2)]] µmol/min
- [ ] [[round(V*S/K, 2)]] µmol/min
- [ ] [[round(V/2, 1)]] µmol/min
Why: $V_{max}[S]/(K_m + [S])$.

### V_max = [[V]] µM/s with [[E]] µM enzyme. What is k_cat?
Given: V = one of 10, 50, 100, 500, 1000; E = one of 0.01, 0.05, 0.1, 0.5
- [x] [[round(V/E, 1)]] s⁻¹
- [ ] [[round(V*E, 3)]] s⁻¹
- [ ] [[round(E/V, 6)]] s⁻¹
- [ ] [[V]] s⁻¹
Why: k_cat = V_max/[E].

### A competitive inhibitor raises the apparent K_m from [[K]] to [[K2]] mM. V_max = [[V]]. What is the rate at [S] = [[S]] mM?
Given: K = one of 1, 2, 5; m = one of 2, 3, 4; K2 = K*m; V = one of 50, 100; S = one of 2, 5, 10
- [x] [[round(V*S/(K2 + S), 2)]]
- [ ] [[round(V*S/(K + S), 2)]]
- [ ] [[round(V/m*S/(K + S), 2)]]
- [ ] [[round(V*S/(K2 + S)/m, 2)]]
Why: Use the apparent K_m with the same V_max.

### Kinesin takes 8 nm steps at [[r]] steps per second. How long does it take to carry a vesicle [[d]] µm along an axon?
Given: r = one of 50, 80, 100; d = one of 10, 100, 1000, 10000
- [x] [[round(d*1000/(8*r), 1)]] s
- [ ] [[round(d/(8*r), 4)]] s
- [ ] [[round(d*1000*8/r, 0)]] s
- [ ] [[round(d*1000/r, 1)]] s
Why: Speed = 8 × [[r]] nm/s.

### Hill equation with n = [[n]] and K = [[K]]. What fractional saturation at ligand [[L]]? (θ = Lⁿ/(Kⁿ + Lⁿ))
Given: n = one of 2, 2.8, 4; K = one of 10, 26; L = one of 5, 15, 30, 60
- [x] [[round(L^n/(K^n + L^n), 3)]]
- [ ] [[round(K^n/(K^n + L^n), 3)]]
- [ ] [[round(n*L/(K + L), 3)]]
Why: $[[L]]^{[[n]]}/([[K]]^{[[n]]} + [[L]]^{[[n]]})$.

### What is primary structure?
- [x] The amino-acid sequence
- [ ] The 3D fold
- [ ] The α-helices
- [ ] The subunit arrangement
Why: Determines all higher levels.

### What is quaternary structure?
- [x] The arrangement of several polypeptide chains in one protein
- [ ] A single helix
- [ ] The sequence
- [ ] A β-sheet
Why: e.g. haemoglobin's four chains.

### What does K_m represent?
- [x] The substrate concentration at half V_max
- [ ] The maximum rate
- [ ] The enzyme concentration
- [ ] The turnover number
Why: Lower K_m = higher affinity.

### What does a non-competitive inhibitor change?
- [x] It lowers V_max
- [ ] It raises K_m only
- [ ] Nothing
- [ ] It increases V_max
Why: It binds elsewhere.

### What is denaturation?
- [x] Unfolding of a protein's 3D structure, destroying its function
- [ ] Making a new protein
- [ ] Adding a phosphate
- [ ] Cutting the sequence
Why: Caused by heat, pH, solvents.

### What does a Lineweaver–Burk plot show?
- [x] 1/v against 1/[S], giving a straight line
- [ ] v against time
- [ ] Protein structure
- [ ] Gene expression
Why: Intercept 1/V_max, slope K_m/V_max.

### What is cooperativity?
- [x] Binding at one site changes the affinity of other sites
- [ ] Two enzymes working together
- [ ] Competitive inhibition
- [ ] Protein folding
Why: Gives sigmoidal binding curves.

### Which motor moves towards the minus end of microtubules?
- [x] Dynein
- [ ] Kinesin
- [ ] Myosin
- [ ] Actin
Why: Kinesin goes to the + end.

### What does AlphaFold do?
- [x] Predicts 3D protein structure from sequence
- [ ] Sequences DNA
- [ ] Measures enzyme rates
- [ ] Edits genes
Why: AI structure prediction.

### What do enzymes change in a reaction?
- [x] The activation energy (and so the rate)
- [ ] The overall energy change
- [ ] The equilibrium position
- [ ] The products formed
Why: They are catalysts.
