---
title: Machining fundamentals
word: tool life
week: 7
topic: Machining fundamentals
tier: full
minutes: 9
---
## Core idea

Machining removes material as **chips** with a hard, sharp cutting tool. It is the most flexible way to get accurate dimensions and good surfaces, and almost every precision part sees a machining step. Understanding the **mechanics** of the cut, the **tool materials** and how tools **wear** lets you pick speeds that balance productivity against tool cost.

## Orthogonal cutting

A simple 2D model: a tool with **rake angle** α cuts a layer of thickness t₀; the chip is thicker, t_c, because the metal shears along a **shear plane** at angle φ.
- **Chip thickness ratio** r = t₀/t_c (< 1).
- Shear angle: tan φ = r·cos α / (1 − r·sin α).
- **Merchant's equation**: φ = 45° + α/2 − β/2 (β friction angle). Larger rake and less friction → larger shear angle → less energy.
- Cutting force F_c and thrust F_t are measured with a dynamometer. Power P = F_c·v. **Specific energy** u = P/MRR (J/mm³): ~0.7 for aluminium, 2–3 for steels.

Chip types: **continuous** (ductile, high speed), **with built-up edge** (low speed, ductile; spoils finish), **discontinuous** (brittle like cast iron), **serrated** (titanium).

## Tool materials

Need hot hardness, toughness and wear resistance.
- **High-speed steel (HSS)**: tough, cheap, low speeds; drills and taps.
- **Cemented carbide** (WC in cobalt), usually **coated** (TiN, TiAlN, Al₂O₃): the workhorse, as indexable inserts.
- **Ceramics**, **cermets**: high speeds on cast iron and hardened steel.
- **CBN**: hardened steels. **Polycrystalline diamond (PCD)**: aluminium, composites (not steel: carbon diffuses into iron).

## Tool wear and life

Wear types: **flank wear** (on the clearance face; most common life criterion, e.g. VB = 0.3 mm), **crater wear** (on the rake face, diffusion at high temperature), notch wear, chipping, plastic deformation.

**Taylor's tool life equation**: v·Tⁿ = C. v cutting speed (m/min), T tool life (min). Typical n: HSS 0.125, carbide 0.25, ceramic 0.6. Doubling speed cuts carbide tool life by 2^(1/0.25) = 16×.

## Cutting fluids

Coolants (water-based emulsions) remove heat; lubricants (oils) reduce friction at lower speeds. They also flush chips. **Dry** and **minimum quantity lubrication (MQL)** reduce cost and environmental impact.

## Example

Carbide with n = 0.25, C = 400: at v = 200 m/min, T = (400/200)^(1/0.25) = 16 min.

## Recap

- Orthogonal cutting: r = t₀/t_c; tan φ = r cos α/(1 − r sin α); Merchant φ = 45 + α/2 − β/2.
- P = F_c v; specific energy u = P/MRR.
- Chips: continuous, BUE, discontinuous, serrated.
- HSS → carbide → ceramic/CBN/PCD.
- Flank and crater wear; Taylor vTⁿ = C.
- Coolants vs lubricants; MQL.

## Check yourself

### Why isn't diamond used to cut steel?
- [x] Carbon diffuses into hot iron, wearing the tool rapidly
- [ ] It's too soft
- [ ] It's too cheap
Why: Chemical wear.

### What does a larger rake angle usually do?
- [x] Increases shear angle and reduces cutting force
- [ ] Increases cutting force
- [ ] Always breaks the tool
Why: Merchant's equation.

## Final test

### Taylor constants are n = [[n]] and C = [[c]]. What tool life results at [[v]] m/min?
Given: n = one of 0.125, 0.2, 0.25, 0.3; c = one of 80, 300, 400, 500; v = one of 50, 100, 150, 200, 250
Require: v < c
- [x] [[round((c/v)^(1/n), 2)]] min
- [ ] [[round((c/v)^n, 4)]] min
- [ ] [[round(c/v/n, 3)]] min
- [ ] [[round((c/v)^(1/n)/60, 3)]] min
Why: T = (C/v)^(1/n).

### A tool lasts [[t1]] min at [[v1]] m/min, with n = [[n]]. What speed gives a [[t2]] min life?
Given: t1 = one of 10, 15, 20; v1 = one of 100, 150, 200, 300; n = one of 0.2, 0.25, 0.3; t2 = one of 30, 45, 60
- [x] [[round(v1*(t1/t2)^n, 2)]] m/min
- [ ] [[round(v1*t1/t2, 2)]] m/min
- [ ] [[round(v1*(t2/t1)^n, 2)]] m/min
- [ ] [[round(v1*(t1/t2)^(1/n), 3)]] m/min
Why: v₁T₁ⁿ = v₂T₂ⁿ.

### Uncut chip thickness is [[t0]] mm and the chip is [[tc]] mm thick. With rake angle [[a]]° and friction angle [[be]]°, what are the chip thickness ratio and Merchant's shear angle?
Given: t0 = one of 0.2, 0.25, 0.3; tc = one of 0.5, 0.6, 0.75, 0.9; a = one of 0, 5, 10, 15; be = one of 30, 35, 40, 45
- [x] r = [[round(t0/tc, 4)]]; φ = [[45 + a/2 - be/2]]°
- [ ] r = [[round(tc/t0, 4)]]; φ = [[45 + a/2 - be/2]]°
- [ ] r = [[round(t0/tc, 4)]]; φ = [[45 - a/2 + be/2]]°
- [ ] r = [[round(t0/tc, 4)]]; φ = [[45 + a - be]]°
Why: r = t₀/t_c; φ = 45° + α/2 − β/2.

### The cutting force is [[f]] N at [[v]] m/min. What is the cutting power?
Given: f = one of 500, 800, 1200, 2000, 3000; v = one of 60, 100, 150, 200, 300
- [x] [[round(f*v/60/1000, 3)]] kW
- [ ] [[round(f*v/1000, 1)]] kW
- [ ] [[round(f*v/60, 0)]] kW
- [ ] [[round(f/v, 3)]] kW
Why: P = F v, with v in m/s.

### Machining removes [[m]] cm³/min with specific energy [[u]] J/mm³. What power is needed?
Given: m = one of 10, 25, 50, 100, 200; u = one of 0.7, 1.4, 2.5, 3
- [x] [[round(m*1000*u/60/1000, 3)]] kW
- [ ] [[round(m*u, 1)]] kW
- [ ] [[round(m*u/6, 3)]] kW
- [ ] [[round(m*u*60/1000, 3)]] kW
Why: P = u × MRR, MRR = [[round(m*1000/60, 2)]] mm³/s.

### What is flank wear?
- [x] Wear on the tool's clearance face rubbing against the new surface
- [ ] Wear on the rake face
- [ ] Tool fracture
- [ ] A chip type
Why: Usual tool-life criterion.

### What causes crater wear?
- [x] Diffusion and abrasion on the rake face at high temperature
- [ ] Low speeds
- [ ] Coolant
- [ ] Vibration only
Why: Chip slides over the rake face.

### What is a built-up edge?
- [x] Work material welded onto the tool tip at low speeds
- [ ] A chipped edge
- [ ] A coating
- [ ] A type of insert
Why: Spoils surface finish.

### Which chip type does cast iron produce?
- [x] Discontinuous
- [ ] Continuous
- [ ] Built-up edge
- [ ] Serrated
Why: Brittle material.

### What is the main advantage of coated carbide inserts?
- [x] High wear resistance and hot hardness at much higher speeds than HSS
- [ ] Cheapest tools
- [ ] Toughest tools
- [ ] Used for diamond cutting
Why: The modern workhorse.

### What does Taylor's equation describe?
- [x] How tool life falls as cutting speed rises
- [ ] Chip formation
- [ ] Surface finish
- [ ] Coolant flow
Why: vTⁿ = C.

### What does a coolant mainly do?
- [x] Removes heat from the cutting zone
- [ ] Sharpens the tool
- [ ] Increases friction
- [ ] Makes chips bigger
Why: Lubricants reduce friction.

### What is MQL?
- [x] Minimum quantity lubrication: a tiny oil mist instead of flood coolant
- [ ] A tool material
- [ ] A machine type
- [ ] A chip type
Why: Cheaper and cleaner.

### What is CBN used to cut?
- [x] Hardened steels
- [ ] Aluminium only
- [ ] Wood
- [ ] Plastics only
Why: Very hard, chemically stable with iron.

### What is specific cutting energy?
- [x] Energy needed to remove a unit volume of material
- [ ] Tool life
- [ ] Spindle speed
- [ ] Chip ratio
Why: J/mm³.
