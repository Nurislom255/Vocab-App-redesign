---
title: Polymers, ceramics and composites
word: glass transition
week: 13
topic: Polymers, ceramics and composites
tier: hard
minutes: 9
---
## Core idea

Metals are only one of four material classes. Polymers are light, cheap and easy to mould; ceramics survive heat, wear and corrosion; composites combine materials to get properties neither has alone. Each class has its own structure–property logic and its own processing routes.

## Polymers

Long chains of repeating **monomers** (degree of polymerisation n: molecular weight = n × monomer mass).

- **Thermoplastics** (PE, PP, PVC, PET, PA, PC, ABS): chains held by secondary bonds; soften on heating, can be remelted and recycled. **Amorphous** (PC, PS, PMMA: transparent) or **semicrystalline** (PE, PP, PA, PET).
- **Thermosets** (epoxy, phenolic, polyester): covalently cross-linked; don't melt; stiff, heat-resistant; not remeltable.
- **Elastomers** (rubber, silicone): lightly cross-linked; large reversible strain.

**Glass transition temperature T_g**: below it, amorphous regions are rigid and glassy; above, rubbery. Semicrystalline polymers also have a melting point T_m. PS T_g ≈ 100 °C; PE T_g ≈ −120 °C.

Polymers are viscoelastic (creep, rate-dependent), weaker and less stiff than metals (E ≈ 0.1–4 GPa), and degrade with UV and heat. Processing: **injection moulding**, extrusion, blow moulding, thermoforming, 3D printing.

## Ceramics

Ionic/covalent compounds: oxides (Al₂O₃, ZrO₂), carbides (SiC, WC), nitrides (Si₃N₄), glasses, cement.
- Very hard, stiff, high melting, wear and corrosion resistant, insulating.
- **Brittle**: low fracture toughness, strength controlled by flaw size, so it scatters (described by **Weibull statistics**). Much stronger in compression than tension.
- Processing: powder pressing + **sintering**, slip casting, glass forming. Uses: cutting tools, bearings, hip-joint heads, insulators, refractories, thermal barrier coatings.

## Composites

A **matrix** (polymer, metal or ceramic) plus **reinforcement** (fibres, particles).
- **Fibres**: glass (GFRP: cheap), carbon (CFRP: stiff, light, expensive), aramid (Kevlar: tough).
- Stiffness along continuous aligned fibres follows the **rule of mixtures**:
  $$E_c = E_f V_f + E_m V_m$$
  Transverse to the fibres it is much lower: $\frac{1}{E_c} = \frac{V_f}{E_f} + \frac{V_m}{E_m}$. Composites are **anisotropic**: laminates stack plies at 0°, ±45°, 90° for the loads.
- Processing: hand lay-up, prepreg + autoclave, filament winding, pultrusion, resin transfer moulding.
- Also: concrete (particle-reinforced), cermets, wood (natural composite).

## Example

CFRP with V_f = 0.6, E_f = 230 GPa, epoxy E_m = 3.5 GPa: along the fibres E_c = 138 + 1.4 = 139.4 GPa; across, 1/E = 0.6/230 + 0.4/3.5 → E ≈ 8.6 GPa: sixteen times lower.

## Recap

- Polymers: thermoplastics, thermosets, elastomers; T_g; amorphous vs semicrystalline.
- Ceramics: hard, stiff, brittle, flaw-sensitive; strong in compression; sintered.
- Composites: matrix + reinforcement; rule of mixtures (longitudinal) vs inverse rule (transverse).
- Anisotropy and laminate lay-ups.

## Check yourself

### Can a thermoset be remelted and reshaped?
- [ ] Yes
- [x] No, its chains are covalently cross-linked
- [ ] Only once
Why: Thermoplastics can be.

### Why are ceramics much stronger in compression than in tension?
- [x] Tension opens flaws into cracks; compression closes them
- [ ] They have more bonds in compression
- [ ] They are ductile in compression
Why: Flaw-controlled fracture.

## Final test

### A unidirectional composite has V_f = [[v]], E_f = [[Ef]] GPa and E_m = [[Em]] GPa. What is the modulus along the fibres?
Given: v = one of 0.3, 0.4, 0.5, 0.6, 0.65; Ef = one of 72, 130, 230, 390; Em = one of 2.5, 3.5, 70
- [x] [[round(Ef*v + Em*(1 - v), 2)]] GPa
- [ ] [[round(1/(v/Ef + (1 - v)/Em), 2)]] GPa
- [ ] [[round(Ef*v, 2)]] GPa
- [ ] [[round((Ef + Em)/2, 2)]] GPa
Why: Rule of mixtures: $E_f V_f + E_m V_m$.

### Same composite: V_f = [[v]], E_f = [[Ef]] GPa, E_m = [[Em]] GPa. What is the modulus transverse to the fibres?
Given: v = one of 0.3, 0.4, 0.5, 0.6; Ef = one of 72, 230, 390; Em = one of 2.5, 3.5
- [x] [[round(1/(v/Ef + (1 - v)/Em), 2)]] GPa
- [ ] [[round(Ef*v + Em*(1 - v), 2)]] GPa
- [ ] [[round(Ef*(1 - v), 2)]] GPa
Why: $1/E = V_f/E_f + V_m/E_m$.

### Polyethylene has a monomer mass of 28 g/mol. A chain has a molecular weight of [[M]] g/mol. What is its degree of polymerisation?
Given: M = one of 28000, 56000, 140000, 280000, 560000
- [x] [[M/28]]
- [ ] [[M*28]]
- [ ] [[round(M/14, 0)]]
- [ ] [[M]]
Why: n = M / 28.

### A polymer has T_g = [[g]] °C. At [[T]] °C, is it glassy or rubbery (amorphous regions)?
Given: g = one of -120, -10, 75, 100, 150; T = one of -40, 20, 90, 120
Require: g != T
- [x] [[if(T < g, "Glassy (rigid)", "Rubbery (flexible)")]]
- [ ] [[if(T < g, "Rubbery (flexible)", "Glassy (rigid)")]]
- [ ] Molten
Why: [[T]] °C is [[if(T < g, "below", "above")]] T_g.

### A [[m]] kg steel panel (7.85 g/cm³) is replaced by CFRP (1.6 g/cm³) of equal stiffness needing [[k]] × the steel volume. What is the new mass?
Given: m = one of 5, 10, 20, 50; k = one of 1.2, 1.5, 1.8, 2
- [x] [[round(m*k*1.6/7.85, 2)]] kg
- [ ] [[round(m*1.6/7.85, 2)]] kg
- [ ] [[round(m*k, 1)]] kg
- [ ] [[round(m*7.85/(1.6*k), 2)]] kg
Why: Mass = volume × density: [[m]] × [[k]] × 1.6/7.85.

### What is a thermoplastic?
- [x] A polymer that softens when heated and can be remelted
- [ ] A cross-linked polymer that can't melt
- [ ] A ceramic
- [ ] A metal
Why: e.g. PE, PP, PET.

### What is the glass transition temperature?
- [x] The temperature where amorphous polymer regions change from glassy to rubbery
- [ ] The melting point of glass
- [ ] The temperature where crystals form
- [ ] The decomposition temperature
Why: T_g.

### What is an elastomer?
- [x] A lightly cross-linked polymer capable of large reversible strains
- [ ] A ceramic fibre
- [ ] A rigid thermoset
- [ ] A metal alloy
Why: Rubber.

### What is sintering in ceramic processing?
- [x] Heating pressed powder below melting so particles bond by diffusion
- [ ] Melting and casting
- [ ] Machining
- [ ] Injection moulding
Why: Densifies the part.

### Why does ceramic strength scatter so much?
- [x] It depends on the size of the largest flaw, which varies between parts
- [ ] Ceramics are ductile
- [ ] Test machines are inaccurate
- [ ] Ceramics are polymers
Why: Weibull statistics describe it.

### What is anisotropy in composites?
- [x] Properties differ with direction
- [ ] Properties are the same in all directions
- [ ] The composite is transparent
- [ ] The fibres are random
Why: Much stiffer along the fibres.

### What does the matrix do in a composite?
- [x] Binds the fibres, transfers load between them and protects them
- [ ] Carries most of the load along the fibres
- [ ] Nothing
- [ ] Conducts electricity
Why: The fibres carry most of the load.

### Which fibre gives the highest stiffness?
- [x] Carbon
- [ ] Glass
- [ ] Aramid
- [ ] Cotton
Why: E up to several hundred GPa.

### Which polymers are usually transparent?
- [x] Amorphous ones such as PC, PS and PMMA
- [ ] Highly crystalline ones
- [ ] Thermosets with fillers
- [ ] All polymers
Why: No crystals to scatter light.

### Why are laminates made with plies at different angles?
- [x] To carry loads in several directions
- [ ] To make them heavier
- [ ] To improve transparency
- [ ] To reduce cost only
Why: 0°, ±45°, 90° lay-ups.
