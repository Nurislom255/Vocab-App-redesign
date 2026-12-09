---
title: Molecular lab techniques
word: polymerase chain reaction
week: 12
topic: Molecular lab techniques
tier: full
minutes: 7
---
## Core idea

Modern diagnosis often means detecting a specific molecule, such as a virus's genes or a hormone, in a tiny sample. Three workhorse techniques do this: **PCR** copies a chosen DNA sequence billions of times, **gel electrophoresis** separates DNA by size, and **ELISA** detects proteins with antibodies.

## PCR

The **polymerase chain reaction** repeats three temperature steps in a thermal cycler:

1. **Denaturation** (~95 °C): strands separate.
2. **Annealing** (~50–65 °C): short **primers** bind on either side of the target.
3. **Extension** (~72 °C): heat-stable **Taq polymerase** builds new strands.

Each cycle roughly **doubles** the target: after n cycles, N = N₀ × 2ⁿ (ideal). 30 cycles ≈ 10⁹ copies.

Ingredients: template DNA, two primers, Taq polymerase, nucleotides (dNTPs), buffer with Mg²⁺.

**Real-time (q)PCR** measures fluorescence each cycle. The **Ct** (cycle threshold) is the cycle where the signal crosses a threshold: **lower Ct = more starting target**; each cycle less ≈ 2× more. **RT-PCR** first converts RNA to DNA (reverse transcriptase): used for RNA viruses such as SARS-CoV-2 and HIV.

## Gel electrophoresis

DNA is negatively charged (phosphate backbone), so in an electric field it moves towards the **positive** electrode (anode, "run to red"). An agarose gel acts as a sieve: **small fragments move faster and farther**. A **DNA ladder** of known sizes gives a scale; distance travelled is roughly linear in log(size). Bands are seen with a DNA stain under UV or blue light. Higher agarose % separates smaller fragments better.

## ELISA

**Enzyme-linked immunosorbent assay** detects a protein (antigen) or antibody:

- **Sandwich ELISA**: a capture antibody on the plate grabs the antigen; a detection antibody linked to an **enzyme** binds it; a substrate is added and changes colour. More colour = more antigen.
- A **standard curve** from known concentrations converts absorbance into concentration.

Used for hormones (hCG pregnancy tests are a lateral-flow version), HIV antibodies, and inflammatory markers.

## Quality: controls

Every run needs a **positive control** (shows the test can detect the target), a **negative control** (no template: shows there's no contamination) and, in qPCR, an internal control gene.

## Example

A swab gives Ct 22 for a viral gene; another gives Ct 30. The first started with about 2⁸ = 256 times more viral RNA. On a gel, the PCR product of 350 bp runs between the 300 and 400 bp ladder bands, confirming the right target.

## Recap

- PCR: denature 95, anneal ~55, extend 72; N = N₀ 2ⁿ.
- qPCR: lower Ct = more target; ΔCt of 1 ≈ 2×.
- Gel: DNA runs to +; small fragments go farther; ladder for size.
- ELISA: antibody capture, enzyme colour, standard curve; always run controls.

## Check yourself

### Which way does DNA move in a gel?
- [x] Towards the positive electrode
- [ ] Towards the negative electrode
- [ ] It doesn't move
Why: DNA's phosphates are negatively charged.

### What does a lower Ct mean?
- [x] More target in the starting sample
- [ ] Less target
- [ ] A failed test
Why: The signal crosses the threshold sooner.

## Final test

### PCR starts with [[N0]] copies. How many after [[n]] ideal cycles?
Given: N0 = one of 1, 10, 50, 100; n = 5..20
- [x] [[N0*2^n]]
- [ ] [[N0*2*n]]
- [ ] [[N0*n^2]]
- [ ] [[N0 + 2^n]]
Why: $[[N0]] \times 2^{[[n]]} = [[N0*2^n]]$.

### Sample A has Ct [[a]] and sample B has Ct [[b]]. How many times more starting target does [[if(a < b, "A", "B")]] have?
Given: a = 18..32; b = 18..32
Require: abs(a - b) >= 1 and abs(a - b) <= 12
- [x] [[2^abs(a - b)]]
- [ ] [[abs(a - b)]]
- [ ] [[2*abs(a - b)]]
- [ ] [[10^abs(a - b)]]
Why: Each cycle is a doubling: $2^{[[abs(a - b)]]} = [[2^abs(a - b)]]$.

### A PCR cycle takes [[d]] s at 95 °C, [[an]] s annealing and [[e]] s extension, plus [[r]] s ramping. How long do [[n]] cycles take?
Given: d = 15..30 step 5; an = 15..30 step 5; e = 30..60 step 10; r = 10..30 step 10; n = 25..40 step 5
- [x] [[round(n*(d + an + e + r)/60, 1)]] min
- [ ] [[round((d + an + e + r)/60, 1)]] min
- [ ] [[round(n*(d + an + e)/60, 1)]] min
- [ ] [[n*(d + an + e + r)]] min
Why: $[[n]] \times [[d + an + e + r]] = [[n*(d + an + e + r)]]$ s ≈ [[round(n*(d + an + e + r)/60, 1)]] min.

### Fragments of [[x]] bp, [[y]] bp and [[z]] bp are run on a gel. Which travels farthest?
Given: x = 100..900 step 100; y = 1000..3000 step 500; z = 4000..10000 step 1000
- [x] The [[x]] bp fragment
- [ ] The [[z]] bp fragment
- [ ] The [[y]] bp fragment
Why: Smaller fragments slip through the gel faster.

### An ELISA standard curve is linear: absorbance = [[m]] × concentration (ng/mL). A sample reads [[A]]. What is its concentration?
Given: m = one of 0.01, 0.02, 0.025, 0.05; A = one of 0.2, 0.4, 0.5, 0.8, 1, 1.2
- [x] [[round(A/m, 1)]] ng/mL
- [ ] [[round(A*m, 4)]] ng/mL
- [ ] [[A]] ng/mL
- [ ] [[round(m/A, 4)]] ng/mL
Why: $[[A]] / [[m]] = [[round(A/m, 1)]]$ ng/mL.

### What are the three PCR steps in order?
- [x] Denaturation, annealing, extension
- [ ] Extension, annealing, denaturation
- [ ] Annealing, denaturation, extension
- [ ] Staining, cutting, running
Why: Separate, bind primers, build.

### Why is Taq polymerase used?
- [x] It survives the repeated 95 °C steps
- [ ] It is the cheapest enzyme
- [ ] It works at 0 °C
- [ ] It cuts DNA
Why: From a hot-spring bacterium.

### What do primers do?
- [x] Mark the start of the target region on each strand, where polymerase begins
- [ ] Stain DNA
- [ ] Separate strands
- [ ] Cut DNA
Why: They define what is copied.

### Why is RT-PCR used for some viruses?
- [x] Their genome is RNA, which must first be copied into DNA
- [ ] They are too large
- [ ] They have no genes
- [ ] RT-PCR is faster for all samples
Why: Reverse transcriptase makes cDNA.

### What is a DNA ladder?
- [x] A mix of fragments of known sizes run alongside samples
- [ ] A type of primer
- [ ] The gel tray
- [ ] A staining method
Why: It gives the size scale.

### What does a negative control show?
- [x] Whether contamination gives a false signal
- [ ] That the test can detect the target
- [ ] The concentration of the sample
- [ ] Nothing useful
Why: It contains no template.

### In a sandwich ELISA, what produces the colour?
- [x] An enzyme on the detection antibody acting on a substrate
- [ ] The antigen itself
- [ ] The plate
- [ ] UV light
Why: More antigen, more enzyme, more colour.

### What does a higher agarose percentage do?
- [x] Separates small fragments better
- [ ] Makes DNA run backwards
- [ ] Separates proteins instead
- [ ] Removes the need for a ladder
Why: Smaller pores.

### What does a positive control show?
- [x] The test can detect the target when it is present
- [ ] There is no contamination
- [ ] The sample is negative
- [ ] The gel is ready
Why: Rules out a failed reaction.

### What is a lateral-flow pregnancy test?
- [x] A simplified ELISA-like immunoassay detecting hCG
- [ ] A PCR test
- [ ] A gel electrophoresis
- [ ] A blood count
Why: Antibodies capture the hormone on a strip.
