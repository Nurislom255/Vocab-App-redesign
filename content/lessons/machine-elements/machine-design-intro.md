---
title: Introduction to machine design
word: factor of safety
week: 1
topic: Introduction to machine design
tier: full
minutes: 8
---
## Core idea

Machine design turns a need ("lift 500 kg", "transmit 15 kW at 1450 rpm") into parts that work safely for their whole life at a sensible cost. Because loads, materials and models are all uncertain, designers build in a margin: the **factor of safety**. Standards and catalogues let them reuse proven solutions instead of starting from zero.

## The design process

1. **Identify the need** and write a specification: loads, speeds, life, size, cost, environment.
2. **Concept design**: generate and compare options.
3. **Analysis**: stresses, deflections, life.
4. **Detail design**: dimensions, tolerances, materials, drawings.
5. **Test and iterate**.
Design is iterative: a choice in step 4 (e.g. a smaller shaft) can send you back to step 3.

## Codes and standards

- **Standards** (ISO, ASTM, DIN, AGMA for gears, ASME for shafts and pressure vessels) define sizes, materials, test methods and calculation rules so parts are interchangeable and safe.
- **Preferred sizes** (e.g. shaft diameters 20, 25, 30 mm) and catalogue parts (bearings, bolts) cut cost and lead time.
- **Codes** are standards made legally binding.

## Factor of safety

n = strength / stress (or failure load / working load). It covers uncertainty in loads, material properties, manufacturing and the analysis itself. Typical values: 1.25–1.5 for well-known materials and loads, 2–3 for average conditions, 3–4+ for uncertain loads or brittle materials. A **design factor** n_d is the target; the **realised** factor n is checked after choosing sizes, which are rounded up, so n ≥ n_d.

## Reliability

Strength and stress both vary. If both are normally distributed, the **margin** m = S − σ has mean μ_S − μ_σ and standard deviation √(s_S² + s_σ²). The **reliability index** z = μ_m / s_m, and the reliability R is the normal probability Φ(z): z = 3 gives R ≈ 0.9987. For components in series (all must work), R_total = R₁ · R₂ · … .

## Example

A rod must carry 20 kN with n_d = 2.5; yield strength 350 MPa. Allowable stress = 350/2.5 = 140 MPa; area ≥ 20 000/140 = 143 mm², so d ≥ 13.5 mm. Choosing a preferred 14 mm rod: σ = 20 000/(π·7²) = 130 MPa, realised n = 350/130 = 2.69.

## Recap

- Need → specification → concept → analysis → detail → test; iterate.
- Standards (ISO, AGMA, ASME), preferred sizes, catalogues.
- n = strength/stress; design factor vs realised factor.
- Reliability: z = (μ_S − μ_σ)/√(s_S² + s_σ²); series R = product.

## Check yourself

### Why is the realised factor of safety usually higher than the design factor?
- [x] Sizes are rounded up to standard values
- [ ] Materials get stronger with use
- [ ] Loads always fall
Why: The chosen part is at least as big as required.

### Three parts in series each have reliability 0.99. What is the system reliability?
- [x] About 0.970
- [ ] 0.99
- [ ] 2.97
Why: 0.99³.

## Final test

### A rod carries [[f]] kN with a design factor of [[n]]. Yield strength is [[sy]] MPa. What is the minimum diameter?
Given: f = one of 10, 20, 30, 50, 80; n = one of 1.5, 2, 2.5, 3; sy = one of 250, 350, 420, 530
- [x] [[round(sqrt(4*f*1000*n/(pi*sy)), 2)]] mm
- [ ] [[round(sqrt(4*f*1000/(pi*sy)), 2)]] mm
- [ ] [[round(4*f*1000*n/(pi*sy), 1)]] mm
- [ ] [[round(sqrt(f*1000*n/(pi*sy)), 2)]] mm
Why: A = Fn/S_y = [[round(f*1000*n/sy, 1)]] mm²; d = √(4A/π).

### A [[d]] mm rod carries [[f]] kN. Yield strength is [[sy]] MPa. What is the realised factor of safety?
Given: d = one of 10, 12, 16, 20, 25; f = one of 5, 10, 20, 40; sy = one of 250, 350, 420
- [x] [[round(sy/(f*1000/(pi*d^2/4)), 2)]]
- [ ] [[round((f*1000/(pi*d^2/4))/sy, 3)]]
- [ ] [[round(sy/(f*1000/(pi*d^2)), 2)]]
- [ ] [[round(sy*pi*d^2/4, 0)]]
Why: σ = F/A = [[round(f*1000/(pi*d^2/4), 1)]] MPa; n = S_y/σ.

### Strength has mean [[ms]] MPa (SD [[ss]]) and stress has mean [[mt]] MPa (SD [[st]]), both normal. What is the reliability index z?
Given: ms = one of 400, 450, 500; ss = one of 20, 30, 40; mt = one of 250, 300, 350; st = one of 15, 25, 30
- [x] [[round((ms - mt)/sqrt(ss^2 + st^2), 3)]]
- [ ] [[round((ms - mt)/(ss + st), 3)]]
- [ ] [[round(ms/mt, 3)]]
- [ ] [[round((ms - mt)/ss, 3)]]
Why: z = (μ_S − μ_σ)/√(s_S² + s_σ²).

### A machine has [[k]] parts in series, each with reliability [[r]]. What is the system reliability?
Given: k = 2..8; r = one of 0.95, 0.98, 0.99, 0.995, 0.999
- [x] [[round(r^k, 4)]]
- [ ] [[r]]
- [ ] [[round(1 - k*(1 - r)*2, 4)]]
- [ ] [[round(r*k, 3)]]
Why: All must work: [[r]]^[[k]].

### A hook's failure load is [[fl]] kN and its working load is [[wl]] kN. What is its factor of safety, and does it meet a design factor of [[nd]]?
Given: fl = one of 40, 60, 80, 100; wl = one of 15, 20, 25, 30, 40; nd = one of 2, 2.5, 3
- [x] [[round(fl/wl, 2)]]; [[if(fl/wl >= nd, "yes", "no")]]
- [ ] [[round(fl/wl, 2)]]; [[if(fl/wl >= nd, "no", "yes")]]
- [ ] [[round(wl/fl, 3)]]; [[if(fl/wl >= nd, "yes", "no")]]
- [ ] [[fl - wl]]; [[if(fl/wl >= nd, "yes", "no")]]
Why: n = failure load / working load.

### What does a factor of safety cover?
- [x] Uncertainty in loads, material properties, manufacturing and analysis
- [ ] Only material cost
- [ ] Only wear
- [ ] Nothing: it's tradition
Why: Real values vary from assumptions.

### When is a higher factor of safety appropriate?
- [x] With uncertain loads or brittle materials
- [ ] With well-tested materials and known loads
- [ ] When weight matters most
- [ ] Never
Why: More uncertainty needs more margin.

### What is a specification?
- [x] A list of requirements: loads, speeds, life, size, cost and environment
- [ ] A finished drawing
- [ ] A catalogue
- [ ] A test report
Why: Written at the start.

### Why use preferred sizes?
- [x] They are standard, cheaper and quicker to obtain
- [ ] They are always stronger
- [ ] They avoid analysis
- [ ] They are required by physics
Why: Interchangeability and stock.

### Which standard body covers gear design rating?
- [x] AGMA
- [ ] ASTM only
- [ ] IEEE
- [ ] FDA
Why: American Gear Manufacturers Association.

### What is the difference between a code and a standard?
- [x] A code is a standard that is legally required
- [ ] They are the same
- [ ] A standard is legally required, a code isn't
- [ ] Codes are only for software
Why: e.g. pressure vessel codes.

### Why is design iterative?
- [x] Later decisions can change earlier assumptions, requiring re-analysis
- [ ] Engineers like repetition
- [ ] Standards require three passes
- [ ] It's faster
Why: e.g. resizing changes stresses.

### What does reliability mean for a component?
- [x] The probability it performs without failure for its intended life
- [ ] Its strength
- [ ] Its cost
- [ ] Its weight
Why: R between 0 and 1.

### What happens to system reliability when more parts are added in series?
- [x] It falls
- [ ] It rises
- [ ] It stays the same
- [ ] It doubles
Why: The product of numbers below 1.

### What is the design factor?
- [x] The target factor of safety used to size a part
- [ ] The factor achieved after sizing
- [ ] The material's strength
- [ ] The load
Why: The realised factor is checked afterwards.
