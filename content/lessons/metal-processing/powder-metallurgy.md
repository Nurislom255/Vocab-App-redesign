---
title: Powder metallurgy
word: sintering
week: 12
topic: Powder metallurgy
tier: full
minutes: 8
---
## Core idea

**Powder metallurgy (PM)** makes parts by pressing metal powder into shape and heating it below the melting point so the particles bond (**sintering**). It produces net-shape parts with almost no waste, controlled porosity, and material combinations impossible by melting. Typical products: gears, bushings, cams, filters, cutting-tool inserts, magnets.

## Powder production

- **Atomisation**: a molten stream broken up by gas or water jets: the main method (spherical or irregular particles).
- **Chemical reduction** of oxides (iron sponge), **electrolysis** (pure copper), **mechanical** milling.
Characterised by particle size (sieve **mesh** number: higher = finer), shape, size distribution, flow rate and **apparent density**. Powders are blended with lubricants (e.g. zinc stearate) and alloy additions.

## Compaction

Powder fills a die and is pressed by upper and lower punches (often 70–800 MPa) into a **green compact**.
- **Green density** rises with pressure; friction with the die walls makes density uneven, which is why double-acting presses press from both ends.
- **Press force** F = p·A (A projected area of the part).
- Shapes must eject vertically: no undercuts or cross holes; limited height-to-width ratios.
- **Isostatic pressing** (cold or hot, CIP/HIP) presses from all sides for uniform density.

## Sintering

Heated to ~0.7–0.9 of the melting temperature (iron ~1120 °C) in a protective atmosphere for 20–60 min. Atoms diffuse at contacts, forming **necks** that grow; pores shrink and round off. Parts **shrink** slightly and gain strength.
- **Density** ratio ρ/ρ_theoretical; porosity = 1 − density ratio. Typical PM steel 85–92%.
- Linear shrinkage from volume change: if volume shrinks by fraction s_v, linear shrinkage ≈ 1 − (1 − s_v)^(1/3).

## Secondary operations

**Sizing/coining** (repress for accuracy), **infiltration** (fill pores with copper), **impregnation** (with oil: **self-lubricating bearings**), heat treatment, machining (limited), steam treating.

## Related processes

**Metal injection moulding (MIM)**: fine powder in a polymer binder, injected like plastic, debound and sintered: small, complex parts. **Additive manufacturing** with metal powders (laser powder-bed fusion).

## Pros and limits

Net shape, little scrap (> 95% material use), controlled porosity, high volume; but costly dies and powder, size and shape limits, lower strength than wrought parts unless fully dense.

## Example

A part with 1500 mm² projected area pressed at 500 MPa needs F = 750 kN (≈ 76 t).

## Recap

- Atomise → blend → compact (green) → sinter → secondary ops.
- F = pA; uneven density from wall friction; isostatic pressing.
- Sintering at 0.7–0.9 T_m; necks; shrinkage; density ratio.
- Self-lubricating bearings, infiltration; MIM.

## Check yourself

### Is the metal melted during sintering?
- [x] No, it's heated below the melting point
- [ ] Yes, completely
- [ ] Only the surface
Why: Bonding by diffusion.

### Why are PM bearings self-lubricating?
- [x] Their pores are impregnated with oil
- [ ] They're made of graphite
- [ ] They need no shaft
Why: Controlled porosity.

## Final test

### A PM part has a projected area of [[a]] mm² and is compacted at [[p]] MPa. What press force is needed?
Given: a = one of 500, 800, 1500, 2500, 4000; p = one of 300, 400, 500, 600, 700
- [x] [[a*p/1000]] kN
- [ ] [[a*p]] kN
- [ ] [[round(a*p/1000/9.81, 2)]] kN
- [ ] [[round(p/a*1000, 2)]] kN
Why: F = pA.

### A sintered steel part has density [[d]] g/cm³; full density is 7.87 g/cm³. What are its density ratio and porosity?
Given: d = one of 6.4, 6.8, 7, 7.2, 7.4
- [x] [[round(d/7.87*100, 2)]]%; porosity [[round(100 - d/7.87*100, 2)]]%
- [ ] [[round(7.87/d*100, 2)]]%; porosity [[round(7.87/d*100 - 100, 2)]]%
- [ ] [[round(d/7.87*100, 2)]]%; porosity [[round(d/7.87*100, 2)]]%
- [ ] [[d]]%; porosity [[round(100 - d, 2)]]%
Why: Porosity = 1 − density ratio.

### A green compact of [[m]] g is [[v]] cm³. After sintering its volume shrinks [[s]]%. What is the sintered density?
Given: m = one of 50, 80, 120, 200; v = one of 8, 12, 18, 30; s = one of 3, 5, 8
- [x] [[round(m/(v*(1 - s/100)), 3)]] g/cm³
- [ ] [[round(m/v, 3)]] g/cm³
- [ ] [[round(m/(v*(1 + s/100)), 3)]] g/cm³
- [ ] [[round(m*(1 - s/100)/v, 3)]] g/cm³
Why: Mass is unchanged; volume falls.

### Volume shrinks by [[s]]% on sintering (uniformly). What is the linear shrinkage?
Given: s = one of 3, 5, 8, 10, 15, 20
- [x] [[round((1 - (1 - s/100)^(1/3))*100, 3)]]%
- [ ] [[s]]%
- [ ] [[round(s/3, 3)]]%
- [ ] [[round((1 - (1 - s/100)^2)*100, 3)]]%
Why: L ∝ V^(1/3).

### A press makes [[r]] parts per minute of [[m]] g each, with [[w]]% material loss. How much powder is used per [[h]]-hour shift?
Given: r = one of 10, 15, 20, 30; m = one of 20, 50, 120; w = one of 2, 3, 5; h = one of 7.5, 8
- [x] [[round(r*60*h*m/(1 - w/100)/1000, 2)]] kg
- [ ] [[round(r*60*h*m/1000, 2)]] kg
- [ ] [[round(r*h*m/(1 - w/100)/1000, 3)]] kg
- [ ] [[round(r*60*h*m*(1 - w/100)/1000, 2)]] kg
Why: Parts × mass ÷ yield.

### What is atomisation?
- [x] Breaking a molten metal stream into droplets with gas or water jets
- [ ] Splitting atoms
- [ ] Grinding solid metal
- [ ] Electrolysis
Why: Main powder production method.

### What is a green compact?
- [x] A pressed but unsintered powder part
- [ ] A painted part
- [ ] A recycled part
- [ ] A finished part
Why: Fragile until sintered.

### Why do PM part shapes avoid undercuts?
- [x] The compact must be ejected vertically from a rigid die
- [ ] Undercuts are too strong
- [ ] Powder can't flow
- [ ] They cost less
Why: Uniaxial pressing.

### What happens during sintering?
- [x] Atoms diffuse at particle contacts, forming necks and strengthening the part
- [ ] The powder melts completely
- [ ] It's painted
- [ ] It's cut
Why: Solid-state bonding.

### Why does green density vary along a pressed part?
- [x] Friction with the die walls reduces pressure away from the punch
- [ ] Gravity
- [ ] Uneven powder colour
- [ ] Sintering
Why: Press from both ends.

### What is infiltration?
- [x] Filling the pores of a sintered part with a lower-melting metal like copper
- [ ] Adding oil
- [ ] Compacting
- [ ] Atomising
Why: Increases density and strength.

### What is metal injection moulding?
- [x] Injecting fine powder in a binder into a mould, then debinding and sintering
- [ ] Die casting
- [ ] Forging powder
- [ ] Spraying coatings
Why: Small, complex parts.

### What does HIP do?
- [x] Applies high pressure from all directions at high temperature to reach full density
- [ ] Heats parts in air only
- [ ] Cuts parts
- [ ] Measures porosity
Why: Hot isostatic pressing.

### What is a key advantage of PM?
- [x] Near-net shape with very little material waste
- [ ] Unlimited part size
- [ ] Cheapest for one-off parts
- [ ] Always stronger than forgings
Why: > 95% material use.

### Why are powders blended with lubricants?
- [x] To reduce friction in the die and ease ejection
- [ ] To make them burn
- [ ] To colour them
- [ ] To speed up atomisation
Why: Burned off during sintering.
