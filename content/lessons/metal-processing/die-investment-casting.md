---
title: Die casting, investment casting and defects
word: investment casting
week: 3
topic: Casting II
tier: full
minutes: 8
---
## Core idea

Sand moulds are destroyed after each pour and give rough, inaccurate surfaces. Other casting processes trade cost for accuracy and speed: **permanent moulds** like **die casting** are reused thousands of times for high volumes; **investment casting** uses an expendable ceramic shell for intricate, precise parts. All castings risk **defects**, which come from how the metal flows, solidifies and reacts with gas.

## Expendable vs permanent moulds

- **Expendable mould**: sand, shell, investment (one mould per casting).
- **Permanent mould**: metal dies reused many times: gravity die casting, low-pressure, and **high-pressure die casting**.

## Die casting

Molten metal (aluminium, zinc, magnesium) is injected into a steel die at high pressure (7–100+ MPa) and high speed.
- **Hot-chamber**: the injection system sits in the molten metal; fast (for zinc, low-melting alloys).
- **Cold-chamber**: metal is ladled into a shot sleeve each cycle; for aluminium, which would attack a submerged pump.
- **Clamping force** must resist the metal pressure on the projected area: F = p × A_projected (often with a safety factor).
- Pros: thin walls (~1 mm), good finish and accuracy, cycle times of seconds. Cons: die costs high, limited to non-ferrous, porosity from trapped air (limits heat treatment and welding).

## Investment (lost-wax) casting

1. Inject **wax patterns** into a die; assemble them on a wax tree.
2. Dip in ceramic slurry and stucco several times to build a shell.
3. Melt out the wax (dewax), fire the shell.
4. Pour metal (often superalloys, steels); break off the shell; cut off parts.
Gives excellent detail and accuracy (±0.1 mm on 25 mm), no parting line, any alloy. Used for turbine blades, medical implants, jewellery. Slower and more costly per part.

## Other processes

Shell moulding, lost foam, centrifugal casting (pipes), continuous casting (steel slabs).

## Casting defects

- **Misrun / cold shut**: metal freezes before filling, or two streams don't fuse (pour too cold, thin sections).
- **Shrinkage porosity / cavities**: inadequate feeding (bad riser design).
- **Gas porosity / blowholes**: dissolved hydrogen or mould gas; smooth round holes. Degas the melt, vent the mould.
- **Hot tears**: cracks from restrained contraction while weak near the solidus.
- **Inclusions**: oxide, slag or sand trapped.
- **Sand defects**: scabs, penetration, mould shift.

## Example

Die casting a part with a projected area of 150 cm² at 60 MPa: F = 60 × 15 000 mm² = 900 kN ≈ 92 t; choose a 120 t machine with margin.

## Recap

- Expendable (sand, investment) vs permanent (die) moulds.
- Die casting: hot- vs cold-chamber; F = p·A_projected; fast, thin-walled, non-ferrous, porous.
- Investment: wax → ceramic shell → dewax → pour; precise, any alloy.
- Defects: misrun, cold shut, shrinkage, gas porosity, hot tears, inclusions.

## Check yourself

### Why is aluminium die cast in cold-chamber machines?
- [x] Molten aluminium would attack a submerged injection system
- [ ] It's too heavy
- [ ] It melts too low
Why: Ladled into a shot sleeve.

### What causes smooth, round holes in a casting?
- [x] Gas porosity
- [ ] Hot tears
- [ ] Misruns
Why: Dissolved or trapped gas.

## Final test

### A die cast part has a projected area of [[a]] cm² and the metal pressure is [[p]] MPa. What clamping force is needed (in tonnes-force, 1 t ≈ 9.81 kN)?
Given: a = one of 50, 100, 150, 250, 400; p = one of 30, 50, 70, 100
- [x] [[round(p*a*100/1000/9.81, 1)]] t
- [ ] [[round(p*a/9.81, 1)]] t
- [ ] [[round(p*a*100/1000, 0)]] t
- [ ] [[round(p*a*100/9.81, 0)]] t
Why: F = [[p]] × [[a*100]] mm² = [[p*a*100/1000]] kN.

### A wax pattern tree holds [[n]] parts of [[m]] g each, plus a [[s]] g sprue. What wax mass is needed?
Given: n = one of 6, 12, 20, 36; m = one of 5, 12, 25, 40; s = one of 50, 100, 200
- [x] [[n*m + s]] g
- [ ] [[n*m]] g
- [ ] [[n*(m + s)]] g
- [ ] [[n + m + s]] g
Why: Parts plus sprue.

### A die casting cycle takes [[c]] s with [[k]] cavities. How many parts per [[h]]-hour shift at [[e]]% efficiency?
Given: c = one of 20, 30, 45, 60; k = one of 1, 2, 4; h = one of 7.5, 8; e = one of 80, 85, 90
- [x] [[floor(h*3600/c*k*e/100)]]
- [ ] [[floor(h*3600/c*e/100)]]
- [ ] [[floor(h*3600/c*k)]]
- [ ] [[floor(h*60/c*k*e/100)]]
Why: Cycles × cavities × efficiency.

### An investment-cast part's tolerance is ±[[t]] mm per 25 mm. What tolerance applies to a [[l]] mm dimension (scaling linearly)?
Given: t = one of 0.08, 0.1, 0.13; l = one of 50, 75, 100, 150
- [x] ±[[round(t*l/25, 3)]] mm
- [ ] ±[[t]] mm
- [ ] ±[[round(t*25/l, 4)]] mm
- [ ] ±[[round(t*l, 2)]] mm
Why: [[t]] × [[l]]/25.

### A die costs €[[d]] and makes parts at €[[v]] each; sand casting costs €[[sv]] per part with €[[sp]] pattern. Above what quantity is die casting cheaper?
Given: d = one of 30000, 60000, 90000; v = one of 2, 3, 4; sv = one of 12, 18, 25; sp = one of 1000, 3000
- [x] [[ceil((d - sp)/(sv - v))]] parts
- [ ] [[ceil(d/sv)]] parts
- [ ] [[ceil((d + sp)/(sv + v))]] parts
- [ ] [[ceil((d - sp)/v)]] parts
Why: Break-even (F_die − F_sand)/(v_sand − v_die).

### What is an expendable mould?
- [x] A mould destroyed to remove each casting
- [ ] A reusable metal die
- [ ] A mould for plastics
- [ ] A pattern
Why: Sand and investment moulds.

### What is the main limitation of high-pressure die casting?
- [x] High die cost and porosity from trapped air; mostly non-ferrous alloys
- [ ] It's slow
- [ ] It can't make thin walls
- [ ] It's only for steel
Why: Suits high volumes of Al, Zn, Mg.

### Which metals use hot-chamber die casting?
- [x] Low-melting alloys like zinc
- [ ] Steel
- [ ] Titanium
- [ ] Aluminium
Why: The pump sits in the melt.

### What is investment casting used for?
- [x] Intricate, precise parts like turbine blades and implants
- [ ] Huge machine beds
- [ ] Steel slabs
- [ ] Pipes
Why: Fine detail, any alloy.

### What is a cold shut?
- [x] A seam where two metal streams met but didn't fuse
- [ ] A crack from contraction
- [ ] A gas hole
- [ ] A sand inclusion
Why: Metal too cold.

### What causes hot tears?
- [x] Restrained contraction while the metal is weak near solidification
- [ ] Gas
- [ ] Overfilling
- [ ] Sand erosion
Why: Design for free contraction.

### How can gas porosity be reduced?
- [x] Degas the melt and vent the mould
- [ ] Pour colder
- [ ] Use bigger risers only
- [ ] Add more water to sand
Why: Remove hydrogen; let gas escape.

### What makes centrifugal casting suited to pipes?
- [x] Spinning the mould forces metal against the wall, forming a hollow cylinder
- [ ] It uses wax
- [ ] It needs no mould
- [ ] It's high pressure
Why: No core needed.

### What is a misrun?
- [x] A casting that didn't fill completely because the metal froze early
- [ ] Gas porosity
- [ ] Mould shift
- [ ] Hot tear
Why: Thin sections, low pour temperature.

### Why can't porous die castings be heat treated easily?
- [x] Trapped gas expands and causes blisters
- [ ] They melt
- [ ] They shrink
- [ ] It's illegal
Why: Vacuum die casting helps.
