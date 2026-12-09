---
title: Inheritance and genetic disorders
word: allele
week: 8
topic: Inheritance
tier: full
minutes: 7
---
## Core idea

We inherit one copy of each gene from each parent. Different versions of a gene are **alleles**. Which alleles a person carries (their **genotype**) and how they interact decide the trait (the **phenotype**). Mendel's rules predict the odds, and genetic counsellors and clinicians use them every day.

## Terms

- **Dominant** allele (A): shows even with one copy. **Recessive** (a): shows only with two.
- **Homozygous**: AA or aa. **Heterozygous**: Aa (a **carrier** of a recessive allele).
- **Codominance**: both show (blood group AB). **Incomplete dominance**: a blend.

## Punnett squares

Write each parent's alleles along the sides; fill the grid to get offspring probabilities.

Aa × Aa → AA : Aa : aa = 1 : 2 : 1; dominant : recessive phenotype = **3 : 1**.
Aa × aa → 1 : 1.

For two independent genes (dihybrid AaBb × AaBb): **9 : 3 : 3 : 1**. Probabilities for independent events multiply.

## Patterns of inheritance

| Pattern | Clues in a pedigree | Examples |
|---|---|---|
| **Autosomal recessive** | skips generations; unaffected parents can have affected children | cystic fibrosis, sickle-cell anaemia, PKU |
| **Autosomal dominant** | every generation; an affected child has an affected parent | Huntington's disease, Marfan syndrome |
| **X-linked recessive** | mostly males; passed from carrier mothers | haemophilia A, Duchenne muscular dystrophy, colour blindness |

Males (XY) have one X, so one recessive X allele shows. A carrier mother (XᴴXʰ) and unaffected father: each son has a 50 % chance of being affected, each daughter 50 % of being a carrier.

**Pedigree** symbols: squares males, circles females, shaded affected, half-shaded (or dot) carrier.

## Chromosomal and complex disorders

- **Chromosome number**: Down syndrome (trisomy 21), Turner (45,X), Klinefelter (47,XXY).
- Most common diseases (diabetes, heart disease) are **multifactorial**: many genes plus environment.

**Genetic screening** (newborn heel-prick for PKU and cystic fibrosis) and **genetic testing** find risks early; PKU is managed by diet.

## Example

Both parents are carriers of cystic fibrosis (Ff). Each child: 25 % affected (ff), 50 % carriers (Ff), 25 % unaffected non-carriers (FF). The chance that two children are both affected = 0.25 × 0.25 = 6.25 %.

## Recap

- Alleles; dominant vs recessive; homozygous vs heterozygous.
- Aa × Aa → 3 : 1; Aa × aa → 1 : 1; dihybrid 9 : 3 : 3 : 1.
- Autosomal recessive, autosomal dominant, X-linked recessive patterns.
- Chromosomal and multifactorial disorders; newborn screening.

## Check yourself

### What is a carrier?
- [x] A heterozygous person with one recessive disease allele and no symptoms
- [ ] Someone with the disease
- [ ] Someone with no copies of the allele
Why: Aa for a recessive condition.

### Why are X-linked recessive disorders more common in males?
- [x] Males have one X, so one recessive allele is enough
- [ ] Males have two X chromosomes
- [ ] The Y chromosome causes them
Why: There is no second X to mask it.

## Final test

### Cross [[pick(t, "Aa × Aa", "Aa × aa", "AA × aa", "AA × Aa", "aa × aa")]]. What fraction of offspring show the recessive phenotype?
Given: t = 0..4
- [x] [[pick(t, "1/4", "1/2", "0", "0", "All (1)")]]
- [ ] [[pick(t, "3/4", "1/4", "1/4", "1/4", "1/2")]]
- [ ] [[pick(t, "1/2", "3/4", "1/2", "1/2", "1/4")]]
Why: Only aa offspring show it: [[pick(t, "AA, Aa, Aa, aa", "Aa, Aa, aa, aa", "all Aa", "AA, AA, Aa, Aa", "all aa")]].

### Two carrier parents have [[n]] children. What is the chance that all of them are affected by the recessive disorder?
Given: n = 2..5
- [x] [[round(100*0.25^n, 3)]] %
- [ ] [[25*n]] %
- [ ] [[round(100 - 100*0.75^n, 3)]] %
- [ ] [[round(100*0.5^n, 3)]] %
Why: Independent events multiply: $0.25^{[[n]]} \approx [[round(0.25^n, 5)]]$.

### A carrier mother (XᴴXʰ) and an unaffected father (XᴴY) have a [[pick(t, "son", "daughter")]]. What is the chance the child is [[pick(t, "affected", "a carrier")]]?
Given: t = 0..1; u = 0..1
- [x] 50 %
- [ ] [[pick(t + 2*u, "25 %", "0 %", "0 %", "25 %")]]
- [ ] [[pick(t + 2*u, "100 %", "100 %", "75 %", "75 %")]]
Why: [[pick(t, "Sons get Y from father and either X from mother", "Daughters get Xᴴ from father and either X from mother")]].

### In a dihybrid cross AaBb × AaBb, how many of [[n]] offspring would you expect to show [[pick(t, "both dominant traits", "dominant A, recessive b", "both recessive traits")]]?
Given: k = 1..20; n = 16*k; t = 0..2
- [x] [[pick(t, 9*k, 3*k, k)]]
- [ ] [[pick(t, 3*k, 9*k, 3*k)]]
- [ ] [[pick(t, 12*k, k, 4*k)]]
Why: 9 : 3 : 3 : 1, so [[pick(t, "9", "3", "1")]]/16 of [[n]].

### A condition appears in every generation, and every affected child has an affected parent. A heterozygous affected person (Aa) and an unaffected partner (aa) have [[n]] children. How many are expected to be affected?
Given: k = 1..6; n = 2*k
- [x] [[k]] (autosomal dominant, 50 %)
- [ ] [[round(n/4, 1)]] (recessive, 25 %)
- [ ] [[n]] (100 %)
- [ ] 0
Why: Aa × aa gives half Aa.

### What is an allele?
- [x] One version of a gene
- [ ] A whole chromosome
- [ ] A protein
- [ ] A cell
Why: Different alleles give variation.

### What is the difference between genotype and phenotype?
- [x] Genotype is the alleles; phenotype is the observable trait
- [ ] They are the same
- [ ] Phenotype is the DNA sequence
- [ ] Genotype is the appearance
Why: Aa and AA can share a phenotype.

### What is codominance?
- [x] Both alleles are fully expressed, as in blood group AB
- [ ] One allele hides the other
- [ ] Neither allele shows
- [ ] Alleles blend
Why: A and B antigens are both present.

### Which pattern skips generations?
- [x] Autosomal recessive
- [ ] Autosomal dominant
- [ ] Every pattern
- [ ] None
Why: Carriers pass it on silently.

### What does a shaded circle mean in a pedigree?
- [x] An affected female
- [ ] An unaffected male
- [ ] A carrier male
- [ ] A dead individual
Why: Circles female, squares male; shading affected.

### Which is X-linked recessive?
- [x] Haemophilia A
- [ ] Huntington's disease
- [ ] Cystic fibrosis
- [ ] Down syndrome
Why: Mostly affects males.

### What causes Down syndrome?
- [x] An extra copy of chromosome 21
- [ ] A single base substitution
- [ ] An X-linked allele
- [ ] An infection
Why: Usually from non-disjunction.

### What is a multifactorial disease?
- [x] One caused by many genes plus environmental factors
- [ ] One caused by a single dominant allele
- [ ] A chromosomal disorder
- [ ] An infection
Why: Type 2 diabetes and heart disease.

### Why screen newborns for PKU?
- [x] Early diagnosis lets diet prevent brain damage
- [ ] It can be cured by surgery
- [ ] It is contagious
- [ ] It only appears in adults
Why: Treatment starts before harm.

### What ratio does Aa × Aa give for phenotypes?
- [x] 3 dominant : 1 recessive
- [ ] 1 : 1
- [ ] 9 : 3 : 3 : 1
- [ ] All dominant
Why: AA, Aa, Aa show dominant; aa recessive.
