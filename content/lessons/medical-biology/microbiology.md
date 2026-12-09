---
title: Microbiology
word: sterilisation
week: 10
topic: Microbiology
tier: full
minutes: 7
---
## Core idea

Microorganisms are everywhere, mostly harmless or useful, but some cause disease. Biomedical engineers must design devices that can be **sterilised** and that resist infection: device-related infections (catheters, implants) are a major cause of hospital harm.

## Kinds of microbes

| | Size | Structure | Treated by |
|---|---|---|---|
| **Bacteria** | 1–5 µm | prokaryotic cells, cell wall | antibiotics |
| **Viruses** | 20–300 nm | DNA or RNA in a protein coat; only reproduce inside host cells | antivirals, vaccines (not antibiotics) |
| **Fungi** | yeasts 5–10 µm, moulds | eukaryotic, chitin wall | antifungals |
| Protozoa | 10–100 µm | single eukaryotic cells | antiparasitics (malaria) |

**Gram stain** sorts bacteria by cell wall: **Gram-positive** (thick peptidoglycan) stain purple; **Gram-negative** (thin wall + outer membrane) stain pink. It guides the first choice of antibiotic. Shapes: cocci (round), bacilli (rods), spirilla.

## Bacterial growth

Bacteria divide by **binary fission**. In good conditions the **doubling time** can be 20 minutes (*E. coli*):
$$N = N_0 \times 2^{t/g}$$
A growth curve has four phases: **lag**, **log (exponential)**, **stationary**, **death**.

Counting: plate a diluted sample, count **colonies** (each from one cell, a colony-forming unit, CFU): CFU/mL = colonies ÷ (dilution × volume plated).

**Biofilms**: bacteria stuck to a surface in a slime matrix, up to 1000× more resistant to antibiotics. They form on catheters, heart valves and joint implants, so surface design matters.

## Sterilisation and disinfection

- **Sterilisation** kills all microbes including spores: **autoclave** (steam, 121 °C, 15 psi, 15–20 min), ethylene oxide gas (heat-sensitive plastics), gamma irradiation (single-use devices), hydrogen peroxide plasma.
- **Disinfection** kills most pathogens on surfaces (alcohol, bleach), not all spores.
- **Antisepsis**: on skin (chlorhexidine, iodine).

Each heat or radiation process kills a fixed fraction per unit time: the **D-value** is the time to kill 90 % (one log). Medical sterility targets a **sterility assurance level** of 10⁻⁶.

## Sterile (aseptic) technique

Work near a flame or in a biosafety cabinet; flame loops; don't open lids longer than needed; disinfect the bench before and after.

## Example

A urinary catheter is colonised by 10 bacteria, doubling every 30 min. After 5 h (10 doublings): 10 × 2¹⁰ ≈ 10,000. Silver- or antibiotic-coated catheters slow that start, which is why surface engineering reduces infection.

## Recap

- Bacteria, viruses, fungi, protozoa; antibiotics only for bacteria.
- Gram-positive purple, Gram-negative pink.
- N = N₀ 2^(t/g); lag, log, stationary, death; CFU counting.
- Sterilisation (autoclave, EtO, gamma) vs disinfection; D-value; biofilms.

## Check yourself

### Why don't antibiotics work against viruses?
- [x] Viruses lack the bacterial structures antibiotics target
- [ ] Viruses are too big
- [ ] Viruses are always harmless
Why: They have no cell wall or ribosomes of their own.

### What are autoclave conditions?
- [ ] 60 °C for 1 minute
- [x] Steam at 121 °C, 15 psi, about 15–20 minutes
- [ ] 200 °C dry heat for 1 second
Why: Pressurised steam kills spores.

## Final test

### [[N0]] bacteria double every [[g]] min. How many after [[t]] min?
Given: N0 = one of 1, 10, 100, 1000; g = one of 20, 30, 60; k = 1..10; t = g*k
- [x] [[N0*2^k]]
- [ ] [[N0*2*k]]
- [ ] [[N0 + 2^k]]
- [ ] [[N0*k]]
Why: [[k]] doublings: $[[N0]] \times 2^{[[k]]} = [[N0*2^k]]$.

### A plate from a 10⁻[[d]] dilution, [[v]] mL plated, grows [[c]] colonies. What is the original CFU/mL?
Given: d = 2..6; v = one of 0.1, 1; c = 30..300 step 10
- [x] [[c/v]] × 10^[[d]]
- [ ] [[c]] × 10^[[d - 1]]
- [ ] [[c*v]] × 10^[[d]]
- [ ] [[c/v]] × 10^[[-d]]
Why: CFU/mL = colonies ÷ (dilution × volume) = $[[c]] / (10^{-[[d]]} \times [[v]])$.

### A sterilisation process has a D-value of [[D]] min. How long to reduce [[pick(j, "10⁶", "10⁴", "10⁵", "10³")]] spores to 1 in a million (10⁻⁶)?
Given: D = one of 1.5, 2, 3, 4, 5; j = 0..3; L = pick(j, 6, 4, 5, 3)
- [x] [[D*(L + 6)]] min
- [ ] [[D*L]] min
- [ ] [[D*6]] min
- [ ] [[round(D*(L + 6)/2, 2)]] min
Why: From 10^[[L]] to 10⁻⁶ is [[L + 6]] logs × [[D]] min = [[D*(L + 6)]] min.

### An antibiotic is diluted two-fold across tubes, starting at [[C]] µg/mL in tube 1. Bacteria grow in every tube from tube [[k + 1]] on. What is the MIC (lowest concentration with no growth)?
Given: C = one of 64, 128, 256; k = 2..7
- [x] [[C/2^(k - 1)]] µg/mL
- [ ] [[C/2^k]] µg/mL
- [ ] [[C]] µg/mL
- [ ] [[C/2^(k - 2)]] µg/mL
Why: Tube [[k]] is the last clear tube: $[[C]] / 2^{[[k - 1]]} = [[C/2^(k - 1)]]$ µg/mL.

### Which method suits [[pick(t, "surgical steel instruments", "a heat-sensitive plastic catheter", "boxed single-use syringes", "a lab bench", "a patient's skin before surgery")]]?
Given: t = 0..4
- [x] [[pick(t, "Autoclave", "Ethylene oxide gas", "Gamma irradiation", "Disinfection (alcohol or bleach)", "Antisepsis (chlorhexidine)")]]
- [ ] [[pick(t, "Alcohol wipe", "Autoclave", "Alcohol wipe", "Autoclave", "Autoclave")]]
- [ ] [[pick(t, "Chlorhexidine", "Chlorhexidine", "Chlorhexidine", "Gamma irradiation", "Ethylene oxide gas")]]
Why: [[pick(t, "Steel tolerates steam", "Gas works at low temperature", "Radiation penetrates packaging", "Surfaces are disinfected", "Living tissue needs antiseptics")]].

### What is the difference between sterilisation and disinfection?
- [x] Sterilisation kills all microbes including spores; disinfection kills most pathogens
- [ ] They are the same
- [ ] Disinfection is stronger
- [ ] Sterilisation is only for skin
Why: Implants must be sterile.

### What is a biofilm?
- [x] A community of bacteria on a surface in a protective slime
- [ ] A thin plastic film
- [ ] A single bacterium
- [ ] A virus coat
Why: Very resistant to antibiotics.

### What are the phases of a bacterial growth curve?
- [x] Lag, log, stationary, death
- [ ] Start, middle, end
- [ ] Growth, division, rest
- [ ] Prophase to telophase
Why: Exponential growth happens in log phase.

### How do bacteria reproduce?
- [x] Binary fission
- [ ] Mitosis with meiosis
- [ ] Inside host cells only
- [ ] Spores only
Why: One cell splits into two.

### How do viruses reproduce?
- [x] Only inside host cells, using the host's machinery
- [ ] By binary fission
- [ ] By meiosis
- [ ] In the air
Why: They have no metabolism of their own.

### What is a colony-forming unit?
- [x] A viable cell (or clump) that grows into one colony
- [ ] A colony of 100 cells
- [ ] A unit of volume
- [ ] A virus particle
Why: Used to count live bacteria.

### What sterility assurance level do medical devices target?
- [x] 10⁻⁶: at most one in a million chance of a surviving organism
- [ ] 50 %
- [ ] 10⁻²
- [ ] Zero bacteria visible
Why: A statistical target.

### Why does a Gram stain help treatment?
- [x] It guides the first choice of antibiotic before culture results
- [ ] It kills the bacteria
- [ ] It identifies viruses
- [ ] It measures blood sugar
Why: Some antibiotics work only on one group.

### What does a D-value describe?
- [x] Time to kill 90 % of the organisms under set conditions
- [ ] The dose of a drug
- [ ] Bacterial doubling time
- [ ] The diameter of a colony
Why: One log reduction.

### Why flame an inoculating loop?
- [x] To sterilise it before and after use
- [ ] To warm the bacteria
- [ ] To make it stronger
- [ ] To clean off rust
Why: Aseptic technique prevents contamination.

### What colour do Gram-negative bacteria stain?
- [x] Pink
- [ ] Purple
- [ ] Green
- [ ] They don't take up any stain
Why: Their thin wall loses crystal violet and takes up the pink counterstain; Gram-positives stay purple.
