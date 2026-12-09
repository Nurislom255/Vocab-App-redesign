---
title: The iron–carbon system
word: pearlite
week: 10
topic: The iron–carbon system
tier: hard
minutes: 9
---
## Core idea

Steel is the world's most used engineering metal, and its versatility comes from one diagram. Small changes in carbon content and cooling produce structures from soft, formable sheet to hard tool steel. The **iron–iron carbide (Fe–Fe₃C) diagram** explains them.

## Phases

| Phase | Structure | Max carbon | Notes |
|---|---|---|---|
| **Ferrite** (α) | BCC | 0.022 % | Soft, ductile, magnetic |
| **Austenite** (γ) | FCC | 2.14 % | Stable above 727 °C; non-magnetic; formable |
| **Cementite** (Fe₃C) | Orthorhombic | 6.70 % | Hard, brittle carbide |
| δ-ferrite | BCC | 0.09 % | Only at very high temperature |

## Key points

- **Eutectoid**: 0.76 % C at 727 °C: γ → α + Fe₃C, forming **pearlite**, alternating thin plates of ferrite and cementite (strong and reasonably ductile).
- **Eutectic**: 4.30 % C at 1147 °C: L → γ + Fe₃C (important for cast irons).
- **Steels**: < 2.14 % C; **cast irons**: 2.14–6.70 % C (in practice 2–4 %).

## Slow cooling of steels

- **Hypoeutectoid** (< 0.76 % C): **proeutectoid ferrite** forms first along austenite grain boundaries, then the remaining austenite becomes pearlite. Low-carbon steels (mostly ferrite): soft, weldable sheet and structural steel.
- **Eutectoid** (0.76 %): 100 % pearlite.
- **Hypereutectoid** (> 0.76 %): **proeutectoid cementite** forms a brittle network on grain boundaries, then pearlite. Tool steels, bearing steels.

Lever rule just below 727 °C, e.g. for hypoeutectoid C₀:
$$W_{pearlite} = \frac{C_0 - 0.022}{0.76 - 0.022}, \qquad W_{\alpha'} = 1 - W_p$$

## Cast irons

- **Grey iron**: graphite flakes; good damping and machinability, brittle (engine blocks, machine bases).
- **Ductile (nodular) iron**: Mg/Ce added → graphite spheres; strong and ductile (crankshafts, pipes).
- **White iron**: cementite; very hard and brittle (wear parts).
- **Malleable iron**: heat-treated white iron.

## Metallography

Specimens are sectioned, mounted, ground, polished and **etched** (nital: 2 % nitric acid in alcohol) and viewed under an optical microscope. Pearlite appears as a dark "fingerprint"; ferrite as light grains. Point counting estimates phase fractions, and from them the carbon content.

## Alloying elements

Mn, Ni (austenite stabilisers), Cr, Mo, Si (ferrite stabilisers) shift the eutectoid point and improve hardenability (week 11). Stainless steels have ≥ 10.5 % Cr.

## Example

A 0.40 % C steel cooled slowly: W_p = (0.40 − 0.022)/(0.738) = 0.51 → 51 % pearlite, 49 % proeutectoid ferrite.

## Recap

- Ferrite (BCC, 0.022 % C), austenite (FCC, 2.14 %), cementite (6.70 %).
- Eutectoid 0.76 % C, 727 °C → pearlite; eutectic 4.30 % C, 1147 °C.
- Hypo-/hypereutectoid: proeutectoid ferrite or cementite + pearlite; lever rule.
- Cast irons: grey, ductile, white, malleable; metallography with nital.

## Check yourself

### What is pearlite?
- [x] Alternating layers of ferrite and cementite formed from austenite at the eutectoid
- [ ] Pure cementite
- [ ] A type of austenite
Why: γ → α + Fe₃C at 727 °C.

### What separates steels from cast irons?
- [ ] Their colour
- [x] Carbon content: below or above about 2.14 %
- [ ] Their crystal structure at room temperature only
Why: The maximum solubility of carbon in austenite.

## Final test

### A [[c]] % C hypoeutectoid steel is slowly cooled. What fraction is pearlite?
Given: c = one of 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6
- [x] [[round((c - 0.022)/(0.76 - 0.022), 3)]]
- [ ] [[round((0.76 - c)/(0.76 - 0.022), 3)]]
- [ ] [[round(c/0.76, 3)]]
- [ ] [[round(c/6.7, 3)]]
Why: $(C_0 - 0.022)/(0.76 - 0.022)$.

### A [[c]] % C hypereutectoid steel is slowly cooled. What fraction is proeutectoid cementite?
Given: c = one of 0.8, 0.9, 1, 1.1, 1.2, 1.4
- [x] [[round((c - 0.76)/(6.7 - 0.76), 4)]]
- [ ] [[round((6.7 - c)/(6.7 - 0.76), 4)]]
- [ ] [[round(c/6.7, 4)]]
- [ ] [[round((c - 0.76)/0.76, 4)]]
Why: $(C_0 - 0.76)/(6.70 - 0.76)$.

### Point counting shows [[p]] % pearlite in a slowly cooled plain carbon steel (rest ferrite). Estimate its carbon content.
Given: p = 10..90 step 10
- [x] [[round(0.022 + p/100*(0.76 - 0.022), 3)]] % C
- [ ] [[round(p/100*6.7, 3)]] % C
- [ ] [[round(p/100, 2)]] % C
- [ ] [[round(0.76 - p/100*(0.76 - 0.022), 3)]] % C
Why: Invert the lever rule: C₀ = 0.022 + W_p × 0.738.

### A [[c]] % C steel is slowly cooled. What microstructure results?
Given: c = one of 0.05, 0.2, 0.45, 0.76, 0.95, 1.2
- [x] [[if(c < 0.76, "Proeutectoid ferrite + pearlite", if(c == 0.76, "100 % pearlite", "Proeutectoid cementite + pearlite"))]]
- [ ] [[if(c < 0.76, "Proeutectoid cementite + pearlite", if(c == 0.76, "Ferrite only", "Proeutectoid ferrite + pearlite"))]]
- [ ] [[if(c < 0.76, "Martensite", if(c == 0.76, "Austenite", "Martensite + cementite"))]]
Why: 0.76 % C is the eutectoid composition.

### Ferrite in equilibrium with cementite at 727 °C. What fraction of a [[c]] % C steel is cementite in total (ferrite 0.022 %, cementite 6.70 %)?
Given: c = one of 0.2, 0.4, 0.6, 0.76, 1, 1.2
- [x] [[round((c - 0.022)/(6.7 - 0.022), 4)]]
- [ ] [[round((6.7 - c)/(6.7 - 0.022), 4)]]
- [ ] [[round((c - 0.022)/(0.76 - 0.022), 4)]]
- [ ] [[round(c/100, 4)]]
Why: Lever rule across the whole α + Fe₃C field.

### What is austenite?
- [x] FCC iron, stable above 727 °C, dissolving up to 2.14 % C
- [ ] BCC iron at room temperature
- [ ] Iron carbide
- [ ] A cast iron
Why: γ-iron.

### What is cementite?
- [x] Iron carbide Fe₃C, hard and brittle
- [ ] Pure iron
- [ ] A ductile phase
- [ ] Graphite
Why: 6.70 % C.

### What is the eutectoid composition and temperature of steel?
- [x] 0.76 % C, 727 °C
- [ ] 4.30 % C, 1147 °C
- [ ] 2.14 % C, 1147 °C
- [ ] 0.022 % C, 912 °C
Why: The eutectic is at 4.30 % C.

### What gives ductile iron its toughness?
- [x] Spherical graphite nodules instead of flakes
- [ ] No carbon
- [ ] Martensite
- [ ] Coarse cementite
Why: Spheres don't act as cracks.

### Why is grey cast iron used for machine bases?
- [x] Good vibration damping and machinability from graphite flakes
- [ ] It is very ductile
- [ ] It is the lightest metal
- [ ] It doesn't need machining
Why: Flakes absorb vibration.

### What etchant is commonly used for steel metallography?
- [x] Nital (nitric acid in alcohol)
- [ ] Water
- [ ] Oil
- [ ] Sodium chloride
Why: Reveals grain boundaries and pearlite.

### What forms first on cooling a hypoeutectoid steel through the α + γ region?
- [x] Proeutectoid ferrite at austenite grain boundaries
- [ ] Cementite
- [ ] Pearlite
- [ ] Martensite
Why: Then remaining austenite becomes pearlite.

### Why are hypereutectoid steels less tough after slow cooling?
- [x] A brittle cementite network forms on grain boundaries
- [ ] They have more ferrite
- [ ] They are FCC
- [ ] They contain graphite
Why: Cracks follow the network.

### What makes a steel stainless?
- [x] At least about 10.5 % chromium
- [ ] High carbon
- [ ] Graphite
- [ ] Copper
Why: A passive chromium oxide film.

### Which elements stabilise austenite?
- [x] Nickel and manganese
- [ ] Chromium and molybdenum
- [ ] Silicon
- [ ] Carbon only when it is absent
Why: Austenitic stainless steels use Ni.
