---
title: Stoichiometry
word: mole
week: 6
topic: Stoichiometry
tier: full
minutes: 7
---
## Core idea

Atoms are far too small to count one by one, so chemists count them in **moles**. One mole is 6.022 × 10²³ particles (**Avogadro's number**). A balanced equation gives the ratio in which moles react, and **stoichiometry** uses that ratio to predict how much product you get.

## Moles and mass

The **molar mass** M of a substance (g/mol) is the sum of its atomic masses: H₂O = 2 × 1.008 + 16.00 = 18.02 g/mol.

$$n = \frac{m}{M} \qquad N = n \times N_A$$

## Balancing equations

Atoms are neither made nor destroyed, so each element must appear the same number of times on both sides. Change only the **coefficients**, never the formulas:

CH₄ + 2 O₂ → CO₂ + 2 H₂O

Balance elements that appear in only one compound on each side first; leave H and O (or free elements) for last.

## Using the ratio

1. Convert the given mass to moles.
2. Multiply by the mole ratio from the equation.
3. Convert moles of product to mass.

## Limiting reagent

When two reactants are mixed, the one that runs out first is the **limiting reagent**; it decides how much product forms. The other is **in excess**. To find it, divide each reactant's moles by its coefficient: the smallest result is limiting.

## Yield

The **theoretical yield** is what the calculation predicts. Real reactions give less (side reactions, losses). **Percent yield** = actual / theoretical × 100 %.

## Example

How much water from 8.0 g of CH₄? n(CH₄) = 8.0 / 16.04 = 0.50 mol. Ratio 1 : 2, so n(H₂O) = 1.0 mol = 18 g. If you actually collect 15.3 g, the yield is 85 %.

## Recap

- 1 mol = 6.022 × 10²³ particles; n = m / M.
- Balance with coefficients only.
- Mass → moles → ratio → moles → mass.
- The limiting reagent sets the yield; percent yield = actual / theoretical.

## Check yourself

### What is the molar mass of CO₂ (C 12.01, O 16.00)?
- [ ] 28.01 g/mol
- [x] 44.01 g/mol
- [ ] 32.00 g/mol
Why: 12.01 + 2 × 16.00.

### When balancing an equation, what may you change?
- [x] Coefficients only
- [ ] Subscripts in the formulas
- [ ] Both
Why: Changing subscripts changes the substance.

## Final test

### How many moles are in [[m]] g of a substance with molar mass [[M]] g/mol?
Given: M = one of 18, 32, 44, 58.5, 100, 180; k = 1..20; m = round(M*k/4, 2)
- [x] [[round(m/M, 3)]] mol
- [ ] [[round(M/m, 3)]] mol
- [ ] [[round(m*M, 1)]] mol
- [ ] [[m]] mol
Why: $n = [[m]] / [[M]] = [[round(m/M, 3)]]$ mol.

### How many molecules are in [[n]] mol?
Given: n = one of 0.1, 0.25, 0.5, 2, 3, 5
- [x] [[round(n*6.022, 3)]] × 10²³
- [ ] [[round(6.022/n, 3)]] × 10²³
- [ ] [[n]] × 10²³
- [ ] [[round(n*6.022, 3)]] × 10²²
Why: $N = [[n]] \times 6.022 \times 10^{23}$.

### In 2 H₂ + O₂ → 2 H₂O, how many grams of water come from [[m]] g of H₂ (H₂ 2.02, H₂O 18.02 g/mol) with plenty of O₂?
Given: m = 1..20
- [x] [[round(m/2.02*18.02, 1)]] g
- [ ] [[round(m/2.02*18.02/2, 1)]] g
- [ ] [[m]] g
- [ ] [[round(m*2*18.02/2.02, 1)]] g
Why: $n(H_2) = [[m]] / 2.02 = [[round(m/2.02, 3)]]$ mol; ratio 2 : 2; mass = $[[round(m/2.02, 3)]] \times 18.02 \approx [[round(m/2.02*18.02, 1)]]$ g.

### N₂ + 3 H₂ → 2 NH₃. You have [[a]] mol N₂ and [[b]] mol H₂. Which is limiting, and how much NH₃ forms?
Given: a = 1..6; b = 2..15
Require: abs(a - b/3) > 0.01
- [x] [[if(a < b/3, "N₂", "H₂")]], [[round(if(a < b/3, 2*a, 2*b/3), 2)]] mol NH₃
- [ ] [[if(a < b/3, "H₂", "N₂")]], [[round(if(a < b/3, 2*b/3, 2*a), 2)]] mol NH₃
- [ ] [[if(a < b/3, "N₂", "H₂")]], [[round(if(a < b/3, a, b/3), 2)]] mol NH₃
Why: N₂: [[a]] / 1 = [[a]]; H₂: [[b]] / 3 = [[round(b/3, 2)]]. The smaller is limiting.

### The theoretical yield is [[t]] g and you collect [[a]] g. What is the percent yield?
Given: t = 20..100 step 5; p = 50..98; a = round(t*p/100, 1)
- [x] [[round(a/t*100, 1)]] %
- [ ] [[round(t/a*100, 1)]] %
- [ ] [[round(t - a, 1)]] %
- [ ] [[a]] %
Why: $[[a]] / [[t]] \times 100 \approx [[round(a/t*100, 1)]]$ %.

### What is a mole?
- [x] 6.022 × 10²³ particles of something
- [ ] One gram of anything
- [ ] One litre of gas
- [ ] One molecule
Why: Avogadro's number.

### What is molar mass?
- [ ] Mass of one atom
- [x] Mass of one mole of a substance, in g/mol
- [ ] Mass per litre
- [ ] Number of moles
Why: Sum of atomic masses in the formula.

### What is the limiting reagent?
- [x] The reactant that runs out first and stops the reaction
- [ ] The reactant in excess
- [ ] The product
- [ ] The catalyst
Why: It sets the maximum product.

### Why is the actual yield usually below the theoretical yield?
- [ ] Mass is destroyed
- [x] Side reactions, incomplete reaction and losses in handling
- [ ] Equations are wrong
- [ ] Moles change size
Why: Real processes are never perfect.

### What does a balanced equation conserve?
- [x] The number of atoms of each element
- [ ] The number of molecules
- [ ] Volume
- [ ] Colour
Why: Atoms rearrange; they don't appear or vanish.

### In CH₄ + 2 O₂ → CO₂ + 2 H₂O, what is the mole ratio of O₂ to CO₂?
- [x] 2 : 1
- [ ] 1 : 1
- [ ] 1 : 2
- [ ] 4 : 1
Why: Read the coefficients.

### What is the first step in a mass-to-mass calculation?
- [ ] Multiply masses together
- [x] Convert the given mass to moles
- [ ] Convert to litres
- [ ] Find the percent yield
Why: Equations relate moles, not grams.

### How do you identify the limiting reagent?
- [x] Divide each reactant's moles by its coefficient; the smallest is limiting
- [ ] Choose the one with less mass
- [ ] Choose the one with the bigger coefficient
- [ ] Choose the gas
Why: Mass alone ignores molar mass and ratios.

### Which element is best balanced last in a combustion equation?
- [ ] Carbon
- [x] Oxygen
- [ ] Hydrogen
- [ ] Nitrogen
Why: O₂ appears alone, so its coefficient is free to adjust.

### What is the theoretical yield?
- [x] The maximum product predicted from the limiting reagent
- [ ] The mass actually collected
- [ ] The excess reactant
- [ ] Always 100 g
Why: The best possible result.
