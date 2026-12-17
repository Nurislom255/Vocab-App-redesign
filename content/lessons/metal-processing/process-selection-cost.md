---
title: Process selection and cost estimation
word: design for manufacture
week: 13
topic: Process selection and cost
tier: full
minutes: 9
---
## Core idea

The same part can often be cast, forged, machined from bar, pressed from sheet or sintered. The right choice depends on **material**, **shape**, **size**, **tolerance and finish**, and above all **quantity**. Good engineers estimate the cost of the candidates, design the part to suit the chosen process (**design for manufacture, DFM**), and plan the sequence of operations.

## Screening

1. **Material**: some processes exclude materials (die casting: non-ferrous; forging: ductile metals; PM: powders available).
2. **Shape**: hollow, thin-walled, undercuts, rotational vs prismatic.
3. **Size and mass** limits.
4. **Tolerance and roughness**: casting ±0.5–2 mm, Ra 6–25 µm; forging ±0.3–1 mm; machining ±0.01–0.05 mm, Ra 0.8–3.2; grinding ±0.005, Ra 0.2–0.8.
5. **Economic batch size**: sand casting, machining for 1–1000; die casting, forging, stamping, PM for 10 000+.
Then rank the survivors by cost.

## Cost model

Cost per part C = C_material + C_labour+machine + C_tooling/Q + C_overhead.
- **Machine-hour rate** includes depreciation, energy, maintenance and floor space, plus the operator's wage.
- Operation cost = (set-up time / batch size + cycle time) × hourly rate.
- **Learning curve**: each doubling of cumulative output cuts time to a fraction (e.g. 80%) of before: T_n = T₁·n^b, with b = log(rate)/log 2.

## Machining economics

Faster cutting speeds shorten cycle time but use up tools faster (Taylor, week 7). The minimum-cost tool life is T = (1/n − 1)·(t_ch + C_t/C_o), where t_ch is tool change time, C_t tool cost per edge and C_o machine-and-labour cost per minute.

## Process planning

Decide the operation sequence: datum surfaces first, roughing before finishing, heat treatment before grinding, holes after faces they're perpendicular to. Record it on a **route sheet** (operations, machines, tools, times) feeding the cost estimate.

## DFM guidelines

- Reduce part count (combine parts; DFA, design for assembly).
- Use standard parts and materials.
- Specify tolerances and finishes no tighter than function needs (cost rises steeply).
- Design for the process: draft and uniform walls for castings and mouldings; generous radii for forming; accessible features and standard tool sizes for machining.
- Avoid unnecessary set-ups and features needing special tools.

## Example

A bracket: machining €18/part, no tooling. Stamping €0.90/part + €25 000 die. For 5000 parts: machining €90 000; stamping €29 500. Break-even ~1460 parts.

## Recap

- Screen by material, shape, size, tolerance/finish, quantity; then cost.
- C = material + processing + tooling/Q + overhead; set-up/batch + cycle.
- Learning curve T_n = T₁ n^b.
- Minimum-cost tool life T = (1/n − 1)(t_ch + C_t/C_o).
- Route sheet; DFM: fewer parts, looser tolerances, process-friendly features.

## Check yourself

### What usually decides between machining and die casting?
- [x] Production quantity
- [ ] The colour of the part
- [ ] The drawing size
Why: Tooling cost must be spread.

### Why avoid needlessly tight tolerances?
- [x] Cost rises steeply as tolerances tighten
- [ ] They're illegal
- [ ] They weaken parts
Why: Extra operations, slower cutting, inspection.

## Final test

### Set-up takes [[s]] min, the cycle is [[c]] min, the batch is [[b]] parts and the machine rate is €[[r]]/h. What is the processing cost per part?
Given: s = one of 30, 60, 90, 120; c = one of 2, 4.5, 8, 15; b = one of 20, 50, 200, 1000; r = one of 45, 60, 85, 120
- [x] €[[round((s/b + c)*r/60, 3)]]
- [ ] €[[round((s + c)*r/60, 2)]]
- [ ] €[[round(c*r/60, 3)]]
- [ ] €[[round((s/b + c)*r, 2)]]
Why: (set-up/batch + cycle) × rate.

### With a learning rate of [[p]]%, the first unit takes [[t]] h. How long does unit [[n]] take?
Given: p = one of 75, 80, 85, 90; t = one of 10, 20, 50, 100; n = one of 2, 4, 8, 16, 32
- [x] [[round(t*n^(log10(p/100)/log10(2)), 3)]] h
- [ ] [[round(t*(p/100)^n, 4)]] h
- [ ] [[round(t*p/100, 2)]] h
- [ ] [[round(t/n, 3)]] h
Why: T_n = T₁ n^b, b = log(0.[[p]])/log 2 = [[round(log10(p/100)/log10(2), 4)]].

### Taylor n = [[n]]; tool change takes [[tc]] min; an edge costs €[[ct]]; machine and labour cost €[[co]]/min. What is the minimum-cost tool life?
Given: n = one of 0.125, 0.2, 0.25, 0.3; tc = one of 1, 2, 3; ct = one of 2, 4, 8; co = one of 0.8, 1, 1.5
- [x] [[round((1/n - 1)*(tc + ct/co), 2)]] min
- [ ] [[round((1/n - 1)*tc, 2)]] min
- [ ] [[round((1/n + 1)*(tc + ct/co), 2)]] min
- [ ] [[round((1/n - 1)*(tc + co/ct), 2)]] min
Why: T = (1/n − 1)(t_ch + C_t/C_o).

### Part material costs €[[m]], processing €[[pr]], tooling €[[tl]] over [[q]] parts, and overhead is [[o]]% of processing. What is the cost per part?
Given: m = one of 1.5, 3, 6, 12; pr = one of 2, 5, 9, 15; tl = one of 5000, 20000, 50000; q = one of 1000, 10000, 50000; o = one of 50, 100, 150
- [x] €[[round(m + pr*(1 + o/100) + tl/q, 3)]]
- [ ] €[[round(m + pr + tl/q, 3)]]
- [ ] €[[round(m + pr*(1 + o/100) + tl, 0)]]
- [ ] €[[round((m + pr)*(1 + o/100), 3)]]
Why: Material + processing with overhead + tooling share.

### Machining costs €[[a]]/part; stamping costs €[[b]]/part plus a €[[d]] die. For [[q]] parts, which is cheaper, and by how much?
Given: a = one of 8, 12, 18, 25; b = one of 0.5, 0.9, 1.5; d = one of 10000, 25000, 40000; q = one of 500, 2000, 5000, 20000
- [x] [[if(a*q < b*q + d, "Machining", "Stamping")]], by €[[round(abs(a*q - (b*q + d)), 0)]]
- [ ] [[if(a*q < b*q + d, "Stamping", "Machining")]], by €[[round(abs(a*q - (b*q + d)), 0)]]
- [ ] [[if(a*q < b*q + d, "Machining", "Stamping")]], by €[[round(abs(a*q - b*q), 0)]]
- [ ] [[if(a < b, "Machining", "Stamping")]], by €[[round(abs(a - b), 2)]]
Why: Machining €[[a*q]]; stamping €[[b*q + d]].

### What is design for manufacture?
- [x] Designing parts so they are easy and cheap to make with the chosen process
- [ ] Making drawings faster
- [ ] Choosing colours
- [ ] Marketing
Why: Most cost is fixed at the design stage.

### What is a route sheet?
- [x] A document listing the sequence of operations, machines, tools and times
- [ ] A delivery map
- [ ] A drawing
- [ ] A bill of materials only
Why: Basis for planning and costing.

### Why machine datum surfaces first?
- [x] Later operations locate from them, keeping features accurate to each other
- [ ] They're the easiest
- [ ] For appearance
- [ ] It's random
Why: Consistent reference.

### Why heat treat before grinding?
- [x] Grinding can correct distortion and finish the hardened surface
- [ ] Grinding softens steel
- [ ] Heat treatment needs a ground surface
- [ ] It doesn't matter
Why: Hardening distorts parts.

### What does reducing part count achieve?
- [x] Lower assembly, inventory and handling costs
- [ ] Heavier products
- [ ] More suppliers
- [ ] Higher tooling always
Why: Design for assembly.

### What is a machine-hour rate?
- [x] The cost of running a machine per hour, including depreciation, energy and overheads
- [ ] The spindle speed
- [ ] Parts per hour
- [ ] The operator's wage only
Why: Used in cost estimates.

### Which process suits a complex aluminium housing at 100 000 per year?
- [x] High-pressure die casting
- [ ] Machining from solid
- [ ] Sand casting
- [ ] Hand forging
Why: High tooling spread over high volume.

### Which process suits 5 large steel valve bodies?
- [x] Sand casting plus machining
- [ ] Die casting
- [ ] Powder metallurgy
- [ ] Progressive die stamping
Why: Low tooling cost, any size.

### What does a learning curve describe?
- [x] Time per unit falling as cumulative output grows
- [ ] Students' grades
- [ ] Tool wear
- [ ] Rising costs
Why: Workers and processes improve.

### Why use standard parts?
- [x] They're cheaper, available and proven
- [ ] They look better
- [ ] They're always lighter
- [ ] They need special tools
Why: Fasteners, bearings, seals.
