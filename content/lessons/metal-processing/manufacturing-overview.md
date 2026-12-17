---
title: Overview of manufacturing
word: manufacturing process
week: 1
topic: Overview of manufacturing
tier: full
minutes: 7
---
## Core idea

Manufacturing turns raw material into useful parts. Metal-shaping processes fall into a few families, each with its own physics, limits and cost. Choosing well means knowing what each family can do, what it costs per part at a given quantity, and how to do it safely.

## Process families

- **Solidification (casting)**: pour liquid metal into a mould (week 2–3). Complex shapes, any size.
- **Deformation (forming)**: plastically shape solid metal: bulk forming (forging, rolling, extrusion, drawing) and sheet forming (weeks 4–6). Strong parts, little waste.
- **Material removal (machining)**: cut away chips (turning, milling, drilling, grinding) or use non-traditional energy (EDM, laser, waterjet) (weeks 7–10). Accurate, flexible, wasteful.
- **Joining**: welding, brazing, fastening, bonding (week 11).
- **Particulate processing**: powder metallurgy (week 12).
- **Property-enhancing** (heat treatment) and **surface** processes (coating, plating).

Parts usually go through a **sequence**: cast or forged near-net shape → machined critical surfaces → heat treated → finished.

## Manufacturing economics

Cost per part = fixed costs / quantity + variable cost per part.
- **Fixed**: tooling, dies, moulds, programming, set-up.
- **Variable**: material, machine time, labour, energy.
High-tooling processes (die casting, forging, stamping) win at large quantities; low-tooling processes (machining, sand casting) at small ones. The **break-even quantity** between processes A and B: Q = (F_A − F_B)/(v_B − v_A).

Production volume categories: low (1–100), medium (100–10 000), high (> 10 000). **Job shop**, **batch** and **mass (flow) production** match them.

## Workshop safety

- PPE: safety glasses always; hearing protection; safety shoes; no gloves near rotating spindles; tie back hair, no loose clothing or jewellery.
- Guards in place; know the emergency stop.
- Remove chuck keys; clamp work securely; never clear chips by hand.
- Hot work (casting, welding): face shields, leather, ventilation, fire watch.
- Lock-out/tag-out before maintenance.

## Example

Machining: no tooling, €25/part. Die casting: €40 000 die, €3/part. Break-even: 40 000/(25 − 3) = 1818 parts.

## Recap

- Families: casting, forming, machining, joining, powder, finishing.
- Cost per part = F/Q + v; break-even Q = ΔF/Δv.
- Job shop → batch → mass production with volume.
- Safety: glasses, no gloves at spindles, guards, chuck keys, lock-out.

## Check yourself

### Which family removes material as chips?
- [x] Machining
- [ ] Casting
- [ ] Forging
Why: Turning, milling, drilling, grinding.

### Why shouldn't you wear gloves near a rotating lathe chuck?
- [x] They can be caught and pull your hand in
- [ ] They get dirty
- [ ] They reduce accuracy
Why: Entanglement hazard.

## Final test

### Process A has tooling €[[fa]] and €[[va]]/part; process B has tooling €[[fb]] and €[[vb]]/part. At what quantity are their costs equal?
Given: fa = one of 20000, 40000, 60000, 100000; va = one of 2, 3, 5; fb = one of 0, 500, 2000; vb = one of 15, 20, 25, 30
- [x] [[round((fa - fb)/(vb - va), 0)]] parts
- [ ] [[round((fa + fb)/(vb + va), 0)]] parts
- [ ] [[round(fa/vb, 0)]] parts
- [ ] [[round((fa - fb)/vb, 0)]] parts
Why: Q = (F_A − F_B)/(v_B − v_A).

### Tooling costs €[[f]], and each part costs €[[v]] to make. What is the cost per part for [[q]] parts?
Given: f = one of 5000, 12000, 30000, 80000; v = one of 1.5, 4, 8, 12; q = one of 500, 2000, 10000, 50000
- [x] €[[round(f/q + v, 2)]]
- [ ] €[[round(f + v*q, 0)]]
- [ ] €[[round(f/q, 2)]]
- [ ] €[[round((f + v)/q, 4)]]
Why: F/Q + v.

### For [[q]] parts, which is cheaper: machining at €[[m]]/part (no tooling) or forging at €[[ft]] tooling + €[[fv]]/part?
Given: q = one of 200, 1000, 5000, 20000; m = one of 18, 25, 40; ft = one of 15000, 30000, 60000; fv = one of 4, 6, 9
- [x] [[if(m*q < ft + fv*q, "Machining", "Forging")]]: €[[min(m*q, ft + fv*q)]] vs €[[max(m*q, ft + fv*q)]]
- [ ] [[if(m*q < ft + fv*q, "Forging", "Machining")]]: €[[min(m*q, ft + fv*q)]] vs €[[max(m*q, ft + fv*q)]]
- [ ] They cost exactly the same
Why: Machining €[[m*q]]; forging €[[ft + fv*q]].

### A batch of [[q]] parts needs [[s]] min of set-up and [[c]] min per part. What is the average time per part?
Given: q = one of 10, 25, 50, 100, 500; s = one of 30, 60, 90, 120; c = one of 2, 4.5, 8, 12
- [x] [[round(s/q + c, 2)]] min
- [ ] [[s + c]] min
- [ ] [[round((s + c)/q, 2)]] min
- [ ] [[c]] min
Why: Set-up shared over the batch.

### Material costs €[[p]]/kg. A part weighs [[w]] kg finished, and machining wastes [[x]]% of the starting bar. What is the material cost?
Given: p = one of 1.2, 2.5, 4, 9; w = one of 0.5, 1.2, 3, 8; x = one of 20, 40, 60, 75
- [x] €[[round(p*w/(1 - x/100), 2)]]
- [ ] €[[round(p*w, 2)]]
- [ ] €[[round(p*w*(1 + x/100), 2)]]
- [ ] €[[round(p*w*x/100, 2)]]
Why: Starting mass = [[w]]/(1 − [[x/100]]).

### Which process family suits complex shapes of any size from liquid metal?
- [x] Casting
- [ ] Sheet forming
- [ ] Grinding
- [ ] Brazing
Why: The mould gives the shape.

### Which costs are fixed costs?
- [x] Tooling, dies, programming and set-up
- [ ] Material per part
- [ ] Energy per part
- [ ] Machine time per part
Why: Independent of quantity.

### When does a high-tooling process like die casting win?
- [x] At large production quantities
- [ ] For one-off parts
- [ ] Never
- [ ] Only for plastics
Why: Tooling is spread over many parts.

### What is a job shop?
- [x] A flexible shop making small quantities of varied parts
- [ ] A mass-production line
- [ ] A recruitment office
- [ ] A foundry only
Why: Low volume, high variety.

### What is a near-net-shape process?
- [x] One that produces parts close to final shape, needing little machining
- [ ] A process making nets
- [ ] Machining from bar
- [ ] A finishing process
Why: e.g. precision forging, die casting.

### What must you do before maintenance on a machine?
- [x] Lock out and tag out its energy sources
- [ ] Turn it to low speed
- [ ] Ask a colleague to watch
- [ ] Nothing special
Why: Prevents unexpected start-up.

### Why remove the chuck key immediately after use?
- [x] It can be thrown out when the spindle starts
- [ ] To keep it clean
- [ ] It's heavy
- [ ] It's a tradition
Why: Serious injury risk.

### Why do forming processes waste little material?
- [x] The metal is reshaped rather than cut away
- [ ] They use less metal
- [ ] They recycle chips
- [ ] They don't
Why: Volume is conserved.

### What is a typical process sequence for a gear?
- [x] Forge a blank, machine the teeth, heat treat, then grind
- [ ] Grind, then cast
- [ ] Weld from sheet
- [ ] Paint, then forge
Why: Each step does what it's best at.

### What PPE is always needed in a machine shop?
- [x] Safety glasses
- [ ] Gloves at the spindle
- [ ] A tie
- [ ] Sandals
Why: Flying chips.
