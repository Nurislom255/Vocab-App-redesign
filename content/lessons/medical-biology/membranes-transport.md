---
title: Membranes and transport
word: osmosis
week: 4
topic: Membranes and transport
tier: full
minutes: 6
---
## Core idea

Every cell is wrapped in a thin, oily **plasma membrane** that decides what gets in and out. Small non-polar molecules slip through; ions and big molecules need proteins to help. Water follows solutes by **osmosis**, which is why IV fluids must have the right concentration.

## Membrane structure

The **fluid mosaic model**: a **phospholipid bilayer** (polar heads outside, non-polar tails inside) with proteins floating in it, cholesterol for fluidity control, and sugar chains (glycocalyx) on the outside for recognition. Proteins act as channels, carriers, pumps, receptors and enzymes.

## Passive transport (no energy)

Movement **down** a concentration gradient:

- **Simple diffusion**: O₂, CO₂, small lipid-soluble drugs pass straight through the bilayer.
- **Facilitated diffusion**: via **channels** (ion channels) or **carriers** (GLUT glucose transporters).
- **Osmosis**: diffusion of **water** across a semi-permeable membrane, from low solute concentration to high solute concentration (often through aquaporins).

Rate of diffusion increases with a steeper gradient, larger area and thinner membrane (Fick's law) — the lungs' alveoli are designed exactly this way.

## Tonicity

Compared with the inside of a cell (about 300 mOsm/L):

| Solution | Water moves | Red blood cell |
|---|---|---|
| **Isotonic** (≈ 300 mOsm/L, 0.9 % NaCl) | no net movement | normal |
| **Hypotonic** (lower) | into the cell | swells, may burst (**haemolysis**) |
| **Hypertonic** (higher) | out of the cell | shrinks (**crenation**) |

**Osmolarity** = concentration × number of particles each solute splits into: 0.15 M NaCl → 0.15 × 2 = 0.30 Osm/L = 300 mOsm/L. Glucose doesn't dissociate: 0.3 M glucose = 300 mOsm/L.

## Active transport (needs ATP)

Movement **against** a gradient. The **Na⁺/K⁺ pump** uses one ATP to move 3 Na⁺ out and 2 K⁺ in, keeping the gradients that nerves and muscles depend on. **Secondary active transport** uses the Na⁺ gradient to pull glucose into gut and kidney cells.

**Bulk transport**: **endocytosis** (taking in, including phagocytosis of bacteria) and **exocytosis** (releasing, e.g. insulin and neurotransmitters).

## Example (lab)

Red blood cells in three tubes: in 0.9 % NaCl they look normal; in distilled water they burst and the tube turns clear red; in 3 % NaCl they shrink into spiky shapes. This is why IV saline is 0.9 %, and why dialysis fluid concentrations are carefully set.

## Recap

- Phospholipid bilayer with proteins: fluid mosaic.
- Passive: diffusion, facilitated diffusion, osmosis, down the gradient.
- Isotonic, hypotonic (cells swell), hypertonic (cells shrink); osmolarity counts particles.
- Active transport uses ATP; Na⁺/K⁺ pump: 3 out, 2 in.

## Check yourself

### What happens to a red blood cell in distilled water?
- [ ] It shrinks
- [x] It swells and may burst
- [ ] Nothing
Why: Water is hypotonic; it moves into the cell.

### Which process needs ATP?
- [ ] Osmosis
- [ ] Facilitated diffusion
- [x] The Na⁺/K⁺ pump
Why: It moves ions against their gradients.

## Final test

### What is the osmolarity of [[c]] M [[pick(j, "NaCl", "glucose", "CaCl₂", "KCl", "urea")]]?
Given: c = one of 0.05, 0.1, 0.15, 0.2, 0.3; j = 0..4; p = pick(j, 2, 1, 3, 2, 1)
- [x] [[round(c*p*1000, 0)]] mOsm/L
- [ ] [[round(c*(p + 1)*1000, 0)]] mOsm/L
- [ ] [[round(c*p*100, 0)]] mOsm/L
Why: $[[c]] \times [[p]]$ particles = [[round(c*p*1000, 0)]] mOsm/L.

### Cells (300 mOsm/L) are placed in [[s]] mOsm/L solution. What happens?
Given: s = one of 0, 100, 150, 200, 250, 300, 350, 400, 600, 900
- [x] [[if(s < 300, "Water enters; cells swell", if(s > 300, "Water leaves; cells shrink", "No net change"))]]
- [ ] [[if(s < 300, "Water leaves; cells shrink", if(s > 300, "Water enters; cells swell", "Cells burst"))]]
- [ ] [[if(s == 300, "Water enters; cells swell", "No net change")]]
Why: [[if(s < 300, "Hypotonic", if(s > 300, "Hypertonic", "Isotonic"))]] solution.

### How many grams of NaCl (58.5 g/mol) make [[V]] mL of 0.9 % saline, and what is its osmolarity?
Given: V = one of 100, 250, 500, 1000, 2000
- [x] [[0.009*V]] g, about 308 mOsm/L
- [ ] [[0.09*V]] g, about 308 mOsm/L
- [ ] [[0.009*V]] g, about 154 mOsm/L
- [ ] [[0.9*V]] g, about 30 mOsm/L
Why: 0.9 g per 100 mL; 9 g/L ÷ 58.5 = 0.154 M × 2 particles ≈ 308 mOsm/L.

### The Na⁺/K⁺ pump runs [[n]] cycles. How many Na⁺ are moved out, K⁺ moved in, and ATP used?
Given: n = 5..500 step 5
- [x] [[3*n]] Na⁺ out, [[2*n]] K⁺ in, [[n]] ATP
- [ ] [[2*n]] Na⁺ out, [[3*n]] K⁺ in, [[n]] ATP
- [ ] [[3*n]] Na⁺ out, [[2*n]] K⁺ in, [[5*n]] ATP
- [ ] [[n]] Na⁺ out, [[n]] K⁺ in, [[n]] ATP
Why: Each cycle: 3 Na⁺ out, 2 K⁺ in, 1 ATP.

### By Fick's law, diffusion rate ∝ area × gradient ÷ thickness. The membrane thickness is multiplied by [[a]] and the area by [[b]]. By what factor does the rate change?
Given: a = one of 0.5, 2, 3, 4; b = one of 0.5, 2, 3
- [x] [[round(b/a, 3)]]
- [ ] [[a*b]]
- [ ] [[round(a/b, 3)]]
- [ ] [[a + b]]
Why: $[[b]] / [[a]] = [[round(b/a, 3)]]$. (Thickened lung membranes in fibrosis slow gas exchange.)

### What is the fluid mosaic model?
- [x] A phospholipid bilayer with proteins moving within it
- [ ] A rigid protein wall
- [ ] A single layer of lipids
- [ ] A cell wall of cellulose
Why: The lipids and proteins move laterally.

### What is osmosis?
- [x] Diffusion of water across a semi-permeable membrane towards higher solute concentration
- [ ] Movement of solutes against a gradient
- [ ] Movement of ions through pumps
- [ ] Cell eating
Why: Water follows solutes.

### Which molecules cross the bilayer by simple diffusion?
- [x] Small non-polar molecules like O₂ and CO₂
- [ ] Large proteins
- [ ] Na⁺ ions
- [ ] Glucose
Why: They dissolve in the lipid core.

### What is facilitated diffusion?
- [x] Passive movement down a gradient through a channel or carrier protein
- [ ] Movement using ATP
- [ ] Engulfing particles
- [ ] Osmosis
Why: No energy, but a protein helps.

### What is crenation?
- [x] Shrinking of a red blood cell in a hypertonic solution
- [ ] Bursting in water
- [ ] Normal shape
- [ ] Cell division
Why: Water leaves the cell.

### What is endocytosis?
- [x] Taking material into the cell by folding the membrane around it
- [ ] Releasing material from the cell
- [ ] Diffusion of water
- [ ] A type of channel
Why: Phagocytes engulf bacteria this way.

### Why does the Na⁺/K⁺ pump matter?
- [x] It maintains the ion gradients that nerves and muscles depend on
- [ ] It makes glucose
- [ ] It stores DNA
- [ ] It digests proteins
Why: It uses a large share of the body's ATP.

### What is secondary active transport?
- [x] Using the energy of one ion's gradient to move another substance against its gradient
- [ ] Transport with no proteins
- [ ] Diffusion of water
- [ ] Exocytosis
Why: The Na⁺ gradient drives glucose uptake in the gut.

### What does cholesterol do in membranes?
- [x] Regulates fluidity
- [ ] Carries glucose
- [ ] Stores DNA
- [ ] Pumps ions
Why: It buffers against temperature changes.

### Why is IV saline 0.9 % NaCl?
- [x] It is isotonic with blood, so cells neither swell nor shrink
- [ ] It is the cheapest concentration
- [ ] It kills bacteria
- [ ] It provides energy
Why: About 300 mOsm/L.
