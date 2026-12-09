---
title: Immunology
word: antibody
week: 11
topic: Immunology
tier: full
minutes: 7
---
## Core idea

The immune system defends the body against pathogens. Its **innate** arm reacts fast and the same way every time; its **adaptive** arm learns a specific target and remembers it. Vaccines exploit that memory. The same system also reacts to implants, so **biocompatibility** is an immunology problem.

## Innate immunity

- **Barriers**: skin, mucus, stomach acid, enzymes in tears.
- **Phagocytes**: **neutrophils** (first to arrive, short-lived) and **macrophages** engulf and digest invaders.
- **Inflammation**: redness, heat, swelling, pain. Damaged cells release signals (histamine, cytokines); vessels widen and leak, bringing cells and fluid.
- **Complement** proteins punch holes in bacteria and tag them. **Fever** slows pathogens.
- **Natural killer** cells destroy infected and cancerous cells.

## Adaptive immunity

Lymphocytes recognise specific **antigens** (molecules, usually proteins, on a pathogen).

- **B cells** → **plasma cells** that secrete **antibodies** (humoral immunity).
- **Helper T cells (CD4⁺)** coordinate the response; HIV destroys them.
- **Cytotoxic T cells (CD8⁺)** kill infected cells (cell-mediated immunity).
- **Memory cells** remain after infection, for a faster, bigger response next time.

**Antibodies** (immunoglobulins) are Y-shaped proteins: two identical antigen-binding tips. They **neutralise** toxins and viruses, **agglutinate** (clump) bacteria and **tag** them for phagocytes. Classes: IgG (most common in blood, crosses the placenta), IgM (first produced), IgA (in secretions), IgE (allergy).

The **primary response** takes 1–2 weeks; the **secondary** response is faster (days) and much larger.

## Vaccines

A vaccine presents antigen without disease (inactivated, attenuated, subunit, or **mRNA** encoding the antigen) to create memory cells. **Herd immunity**: if enough people are immune, transmission stops; the threshold is about 1 − 1/R₀, where R₀ is the number of people one case infects.

## Biocompatibility of implants

An implanted material is immediately coated with proteins, then meets neutrophils and macrophages. If it can't be digested, macrophages fuse into giant cells and a **fibrous capsule** walls it off (the **foreign body response**). This can isolate a sensor from the tissue it measures, or harden around breast implants. Surface chemistry, roughness and shape change the response; testing follows ISO 10993.

## Example

Measles has R₀ ≈ 15, so herd immunity needs about 1 − 1/15 ≈ 93 % immunity, which is why even small drops in vaccination cause outbreaks.

## Recap

- Innate: barriers, phagocytes, inflammation, complement, NK cells.
- Adaptive: B cells → antibodies; helper and cytotoxic T cells; memory.
- Secondary response faster and bigger; vaccines build memory; herd immunity 1 − 1/R₀.
- Implants trigger the foreign body response and encapsulation.

## Check yourself

### Which cells produce antibodies?
- [x] Plasma cells (from B cells)
- [ ] Neutrophils
- [ ] Cytotoxic T cells
Why: B cells mature into plasma cells.

### Why is the second response to a pathogen faster?
- [ ] The pathogen is weaker
- [x] Memory cells from the first exposure respond quickly
- [ ] Antibodies last forever
Why: That is the basis of vaccination.

## Final test

### A disease has R₀ = [[R]]. What fraction of the population must be immune for herd immunity?
Given: R = one of 1.5, 2, 2.5, 3, 4, 5, 6, 10, 15
- [x] [[round(100*(1 - 1/R), 1)]] %
- [ ] [[round(100/R, 1)]] %
- [ ] 100 %
- [ ] [[round(100*(1 - 1/R)/2, 1)]] %
Why: $1 - 1/[[R]] \approx [[round(1 - 1/R, 3)]]$.

### An IgG antibody has 2 binding sites. How many antigen binding sites do [[n]] IgG molecules have, and [[n]] IgM pentamers (10 each)?
Given: n = 1..20
- [x] [[2*n]] and [[10*n]]
- [ ] [[n]] and [[5*n]]
- [ ] [[2*n]] and [[5*n]]
- [ ] [[10*n]] and [[2*n]]
Why: IgG: 2 tips; IgM: 5 units × 2.

### In a primary response antibody level peaks at [[a]] units after [[d]] days. A secondary response peaks [[k]] times higher. What is its peak?
Given: a = 10..100 step 10; d = 10..14; k = 10..100 step 10
- [x] [[a*k]] units
- [ ] [[a + k]] units
- [ ] [[a]] units
- [ ] [[round(a/k, 2)]] units
Why: $[[a]] \times [[k]] = [[a*k]]$.

### Which part of the immune system is [[pick(t, "skin and mucus", "neutrophils engulfing bacteria", "plasma cells releasing antibodies", "cytotoxic T cells killing infected cells", "memory B cells", "complement proteins", "natural killer cells")]]?
Given: t = 0..6
- [x] [[pick(t, "Innate", "Innate", "Adaptive", "Adaptive", "Adaptive", "Innate", "Innate")]]
- [ ] [[pick(t, "Adaptive", "Adaptive", "Innate", "Innate", "Innate", "Adaptive", "Adaptive")]]
- [ ] Neither
Why: Adaptive responses are specific and remember; innate ones don't.

### Which vaccine type is [[pick(t, "killed whole virus", "live weakened virus", "a purified protein piece", "genetic instructions for the antigen", "an inactivated toxin")]]?
Given: t = 0..4
- [x] [[pick(t, "Inactivated", "Attenuated", "Subunit", "mRNA", "Toxoid")]]
- [ ] [[pick(t, "Attenuated", "Inactivated", "mRNA", "Subunit", "Subunit")]]
- [ ] [[pick(t, "mRNA", "Toxoid", "Toxoid", "Attenuated", "mRNA")]]
Why: [[pick(t, "Killed pathogen", "Live but weakened", "Just the antigen", "Cells make the antigen", "Toxin made harmless (tetanus)")]].

### What is an antigen?
- [x] A molecule the immune system recognises as a target
- [ ] An antibody
- [ ] A white blood cell
- [ ] A vaccine
Why: Usually a protein on a pathogen.

### What are the signs of inflammation?
- [x] Redness, heat, swelling and pain
- [ ] Fever only
- [ ] Coldness and numbness
- [ ] Itching only
Why: Vessels widen and leak.

### What do helper T cells do?
- [x] Coordinate the immune response, activating B cells and cytotoxic T cells
- [ ] Make antibodies
- [ ] Engulf bacteria
- [ ] Carry oxygen
Why: HIV destroys them, weakening everything.

### Which antibody class crosses the placenta?
- [x] IgG
- [ ] IgM
- [ ] IgA
- [ ] IgE
Why: It protects newborns.

### What is the foreign body response?
- [x] Macrophages and giant cells around an implant, ending in a fibrous capsule
- [ ] An allergy to food
- [ ] Rejection of a transplanted kidney only
- [ ] A fever
Why: The body walls off what it can't digest.

### Why does encapsulation matter for implanted sensors?
- [x] The capsule slows diffusion of the substance being measured
- [ ] It makes the sensor heavier
- [ ] It improves accuracy
- [ ] It has no effect
Why: Glucose sensors drift as capsules form.

### What does agglutination mean?
- [x] Antibodies clumping antigens or cells together
- [ ] Cells bursting
- [ ] Blood clotting
- [ ] Phagocytosis
Why: Used in blood typing.

### Which cells arrive first at an infection?
- [x] Neutrophils
- [ ] Memory T cells
- [ ] Plasma cells
- [ ] Red blood cells
Why: They are the most numerous white cells.

### Which antibody class is made first in a new infection?
- [ ] IgG
- [x] IgM
- [ ] IgE
- [ ] IgA
Why: Then class switching to IgG.

### Which standard covers biocompatibility testing of devices?
- [x] ISO 10993
- [ ] ISO 9001
- [ ] ISO 286
- [ ] ISO 128
Why: Cytotoxicity, sensitisation, implantation and more.
