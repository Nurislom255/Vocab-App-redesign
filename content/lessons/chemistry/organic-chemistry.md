---
title: Organic chemistry basics
word: functional group
week: 13
topic: Organic chemistry basics
tier: full
minutes: 7
---
## Core idea

**Organic chemistry** is the chemistry of carbon compounds. Carbon makes four bonds and links to itself in chains and rings, so there are millions of compounds. Their behaviour is decided mainly by their **functional groups**: small groups of atoms that react in the same way wherever they appear. Drugs are designed by choosing those groups.

## Hydrocarbons

- **Alkanes**: only single C–C bonds, CₙH₂ₙ₊₂ (methane, ethane, propane). Unreactive; fuels.
- **Alkenes**: at least one C=C, CₙH₂ₙ (ethene). The double bond reacts by **addition**.
- **Alkynes**: C≡C.
- **Aromatic** rings: benzene, C₆H₆, very stable.

Names use a stem for the number of carbons: meth- 1, eth- 2, prop- 3, but- 4, pent- 5, hex- 6.

## Functional groups

| Group | Structure | Example | Note |
|---|---|---|---|
| Alcohol | –OH | ethanol | H-bonds, polar |
| Ether | –O– | diethyl ether | anaesthetic |
| Aldehyde | –CHO | formaldehyde | |
| Ketone | C=O inside chain | acetone | solvent |
| Carboxylic acid | –COOH | acetic acid | weak acid |
| Ester | –COO– | ethyl acetate, aspirin | smells, drugs |
| Amine | –NH₂ | amphetamine | weak base |
| Amide | –CONH– | paracetamol, proteins | peptide bond |

## Isomers

Same formula, different arrangement:

- **Structural isomers**: atoms connected differently (butane vs isobutane).
- **Stereoisomers**: same connections, different 3D arrangement. **Enantiomers** are mirror images, like left and right hands; they arise at a carbon with four different groups (a **chiral** centre). The body often treats them very differently: one enantiomer of thalidomide was a sedative, the other caused birth defects.

## Reactions relevant to drugs

- **Esterification**: acid + alcohol → ester + water (aspirin is made from salicylic acid this way).
- **Hydrolysis**: water splits esters and amides; this is how many drugs are broken down in the body, and why a **prodrug** ester can be activated.
- **Oxidation**: alcohols → aldehydes → acids (the liver metabolises ethanol this way).
- **Addition** to alkenes; **condensation** (joining with loss of water) builds polymers and proteins.

## Example

Aspirin contains an ester and a carboxylic acid group. In the body, hydrolysis of the ester releases salicylic acid. The acid group makes aspirin a weak acid that can irritate the stomach.

## Recap

- Carbon makes 4 bonds; chains and rings.
- Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ; stems meth-…hex-.
- Functional groups set reactivity: –OH, –COOH, ester, amine, amide…
- Structural isomers vs enantiomers; esterification, hydrolysis, oxidation.

## Check yourself

### What is the formula of propane?
- [x] C₃H₈
- [ ] C₃H₆
- [ ] C₄H₁₀
Why: CₙH₂ₙ₊₂ with n = 3.

### What are enantiomers?
- [x] Non-superimposable mirror-image molecules
- [ ] Molecules with different formulas
- [ ] Two different functional groups
Why: Like left and right hands.

## Final test

### What is the formula of the [[pick(k, "alkane", "alkene")]] with [[n]] carbon atoms?
Given: n = 2..10; k = 0..1
- [x] C[[n]]H[[if(k == 0, 2*n + 2, 2*n)]]
- [ ] C[[n]]H[[if(k == 0, 2*n, 2*n + 2)]]
- [ ] C[[n]]H[[2*n - 2]]
Why: [[pick(k, "Alkanes: CₙH₂ₙ₊₂", "Alkenes: CₙH₂ₙ")]].

### What is the molar mass of the alkane with [[n]] carbons? (C 12, H 1)
Given: n = 1..10
- [x] [[12*n + 2*n + 2]] g/mol
- [ ] [[12*n + 2*n]] g/mol
- [ ] [[12*n]] g/mol
- [ ] [[13*n]] g/mol
Why: $C_{[[n]]}H_{[[2*n + 2]]}$: $12 \times [[n]] + [[2*n + 2]] = [[14*n + 2]]$.

### Which functional group is [[pick(t, "–OH", "–COOH", "–NH₂", "–COO– (between two carbons)", "–CONH–", "C=O inside a carbon chain", "–CHO")]]?
Given: t = 0..6
- [x] [[pick(t, "Alcohol", "Carboxylic acid", "Amine", "Ester", "Amide", "Ketone", "Aldehyde")]]
- [ ] [[pick(t, "Ether", "Ester", "Amide", "Carboxylic acid", "Amine", "Aldehyde", "Ketone")]]
- [ ] [[pick(t, "Aldehyde", "Alcohol", "Ether", "Ether", "Ester", "Ester", "Alcohol")]]
Why: Learn the groups by their atoms.

### What is the name stem for [[n]] carbon atoms?
Given: n = 1..6
- [x] [[pick(n - 1, "meth-", "eth-", "prop-", "but-", "pent-", "hex-")]]
- [ ] [[pick(n - 1, "eth-", "prop-", "but-", "pent-", "hex-", "hept-")]]
- [ ] [[pick(n - 1, "hex-", "meth-", "eth-", "prop-", "but-", "pent-")]]
Why: meth 1, eth 2, prop 3, but 4, pent 5, hex 6.

### Which reaction is it: [[pick(t, "acid + alcohol → ester + water", "an ester + water → acid + alcohol", "ethanol → acetaldehyde → acetic acid", "ethene + H₂ → ethane", "amino acids → protein + water")]]?
Given: t = 0..4
- [x] [[pick(t, "Esterification", "Hydrolysis", "Oxidation", "Addition", "Condensation")]]
- [ ] [[pick(t, "Hydrolysis", "Esterification", "Reduction", "Substitution", "Hydrolysis")]]
- [ ] [[pick(t, "Oxidation", "Addition", "Hydrolysis", "Oxidation", "Addition")]]
Why: [[pick(t, "Joining acid and alcohol", "Water splits the ester", "Gaining O / losing H", "Adding across the double bond", "Joining with loss of water")]].

### Why does carbon form so many compounds?
- [x] It makes four bonds and links to itself in chains and rings
- [ ] It is a metal
- [ ] It is very heavy
- [ ] It has no electrons
Why: Endless skeletons are possible.

### What is a functional group?
- [ ] The carbon chain
- [x] A group of atoms that gives a molecule its characteristic reactions
- [ ] A type of isomer
- [ ] A catalyst
Why: –OH behaves similarly in any alcohol.

### What are structural isomers?
- [x] Same formula, atoms connected differently
- [ ] Mirror images
- [ ] Different formulas
- [ ] The same molecule drawn twice
Why: Butane and isobutane are both C₄H₁₀.

### What makes a carbon chiral?
- [x] Four different groups attached to it
- [ ] A double bond
- [ ] Being in a ring
- [ ] Having no hydrogen
Why: Then it has a non-superimposable mirror image.

### Why does chirality matter for drugs?
- [ ] It doesn't
- [x] The two enantiomers can have very different effects in the body
- [ ] Chiral drugs are always cheaper
- [ ] Only one enantiomer can exist
Why: Receptors are chiral too.

### What happens to esters in hydrolysis?
- [x] Water splits them into an acid and an alcohol
- [ ] They form polymers
- [ ] They become alkanes
- [ ] They burn
Why: The reverse of esterification.

### What is a prodrug?
- [x] An inactive compound converted into the active drug in the body
- [ ] A drug for professionals
- [ ] A drug with no side effects
- [ ] A placebo
Why: Often by ester hydrolysis.

### How do alkenes typically react?
- [ ] Substitution only
- [x] Addition across the double bond
- [ ] They don't react
- [ ] Hydrolysis
Why: The π bond opens.

### Which functional group links amino acids in proteins?
- [ ] Ester
- [x] Amide (peptide bond)
- [ ] Ether
- [ ] Ketone
Why: –CONH–.

### Which functional groups make a molecule a weak acid or a weak base?
- [x] Carboxylic acid (acid) and amine (base)
- [ ] Alkane and alkene
- [ ] Ether and ketone
- [ ] Ester and ether
Why: –COOH donates H⁺; –NH₂ accepts it.
