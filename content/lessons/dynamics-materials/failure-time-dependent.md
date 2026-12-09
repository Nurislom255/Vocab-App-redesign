---
title: Failure and time-dependent behaviour
word: fatigue
week: 14
topic: Failure and time-dependent behaviour
tier: full
minutes: 7
---
## Core idea

Most real failures don't happen on the first load. Parts fail after millions of smaller cycles (**fatigue**), from cracks that grow (**fracture**), or slowly under steady load (**creep**). Biological tissues add another twist: their response depends on how fast they are loaded (**viscoelasticity**).

## Fatigue

Repeated stress well below yield can start a crack (usually at a surface flaw, hole or notch), which grows a little each cycle until the remaining section breaks. Fracture surfaces show **beach marks**.

- **S–N curve**: stress amplitude against number of cycles to failure. Steels have an **endurance limit** (≈ 0.5 × UTS) below which life is effectively infinite; aluminium and titanium don't, so designers use a strength at a fixed number of cycles (e.g. 10⁷).
- **Mean stress** matters: Goodman line $\frac{\sigma_a}{S_e} + \frac{\sigma_m}{S_u} = 1$.
- **Basquin's law**: σ_a = σ_f′(2N)^b, with b ≈ −0.05 to −0.12: small stress cuts give big life gains.
- Improve fatigue life: polish surfaces, avoid sharp notches, shot-peen (compressive surface stress).

A hip implant sees ~1–2 million gait cycles a year, so 10⁷ cycles ≈ 5–10 years of walking: implants are tested to 10⁷ cycles (ISO 7206).

## Fracture

Cracks concentrate stress at their tips. **Fracture mechanics** uses the stress intensity factor $K = Y\sigma\sqrt{\pi a}$ (a: crack length, Y ≈ 1). Fracture occurs when K reaches the **fracture toughness** K_IC. Critical crack size: $a_c = \frac{1}{\pi}\left(\frac{K_{IC}}{Y\sigma}\right)^2$. Steel K_IC ≈ 50 MPa√m, bone ≈ 2–6, ceramics ≈ 1–5.

## Creep and stress relaxation

- **Creep**: strain grows over time under constant stress (lead pipes, turbine blades, polymers at room temperature, PMMA bone cement).
- **Stress relaxation**: stress falls over time at constant strain (a loosening bolt, an orthodontic wire).

## Viscoelasticity

Polymers and soft tissues (tendon, ligament, cartilage, skin) are **viscoelastic**: part elastic spring, part viscous dashpot. Consequences:
- stiffer when loaded faster (tendons protect at high rates);
- **hysteresis**: energy lost in each loading cycle;
- creep and relaxation.

Simple models: **Maxwell** (spring + dashpot in series: good for relaxation, σ(t) = σ₀e^(−t/τ)), **Kelvin–Voigt** (parallel: good for creep), and the **standard linear solid** that combines them. Relaxation time τ = η/E.

## Example

A titanium stem has a 0.5 mm surface scratch; local stress amplitude 300 MPa. With K_IC = 60 MPa√m, the critical crack is (1/π)(60/300)² ≈ 0.0127 m = 12.7 mm, so the scratch won't fracture it immediately, but it can grow by fatigue to that size over millions of cycles.

## Recap

- Fatigue: cracks grow under cyclic stress; S–N curves; endurance limit; Goodman.
- Fracture: K = Yσ√(πa); fails at K_IC; critical crack size.
- Creep (strain grows) and relaxation (stress falls).
- Viscoelasticity: rate dependence, hysteresis; Maxwell, Kelvin–Voigt; τ = η/E.

## Check yourself

### Can a part fail by fatigue below its yield strength?
- [x] Yes, under many cycles
- [ ] No, never
- [ ] Only above UTS
Why: Cracks grow a little each cycle.

### What is stress relaxation?
- [ ] Strain increasing at constant stress
- [x] Stress decreasing at constant strain
- [ ] Sudden fracture
Why: Creep is the opposite case.

## Final test

### A steel has UTS [[u]] MPa. Estimate its endurance limit (≈ 0.5 × UTS).
Given: u = 400..1200 step 50
- [x] [[u/2]] MPa
- [ ] [[u]] MPa
- [ ] [[u/10]] MPa
- [ ] [[2*u]] MPa
Why: Rough rule for steels: 0.5 × [[u]].

### A plate has a [[a]] mm edge crack under [[s]] MPa (Y = 1). What is K?
Given: a = one of 1, 2, 5, 10, 20; s = 50..300 step 50
- [x] [[round(s*sqrt(pi*a/1000), 2)]] MPa√m
- [ ] [[round(s*sqrt(pi*a), 2)]] MPa√m
- [ ] [[round(s*pi*a/1000, 3)]] MPa√m
- [ ] [[round(s*sqrt(a/1000), 2)]] MPa√m
Why: $K = \sigma\sqrt{\pi a}$ with a = [[a/1000]] m.

### K_IC = [[k]] MPa√m and σ = [[s]] MPa (Y = 1). What is the critical crack length?
Given: k = one of 2, 5, 20, 50, 100; s = one of 50, 100, 200, 400
- [x] [[round((k/s)^2/pi*1000, 3)]] mm
- [ ] [[round((k/s)/pi*1000, 2)]] mm
- [ ] [[round((k/s)^2*1000, 3)]] mm
- [ ] [[round(k/s*1000, 1)]] mm
Why: $a_c = \frac{1}{\pi}(K_{IC}/\sigma)^2$, in metres × 1000.

### A Maxwell material relaxes with τ = [[t]] s from σ₀ = [[s]] MPa. What stress remains after [[n]] s?
Given: t = one of 1, 2, 5, 10, 30; s = 10..100 step 10; k = one of 0.5, 1, 2, 3; n = t*k
- [x] [[round(s*exp(-k), 2)]] MPa
- [ ] [[round(s*(1 - exp(-k)), 2)]] MPa
- [ ] [[round(s/k, 2)]] MPa
- [ ] [[s]] MPa
Why: $\sigma = [[s]] e^{-[[n]]/[[t]]} = [[s]] e^{-[[k]]}$.

### A hip implant patient walks [[m]] million steps per year (half on the implanted leg). How many years until 10⁷ load cycles?
Given: m = one of 1, 1.5, 2, 3, 4
- [x] [[round(10/(m/2), 1)]] years
- [ ] [[round(10/m, 1)]] years
- [ ] [[round(m*10, 0)]] years
- [ ] [[round(1/(m/2), 2)]] years
Why: Cycles per year = [[m/2]] million; 10 / [[m/2]].

### What is fatigue?
- [x] Failure under repeated loading, often below yield strength
- [ ] Failure under one large load
- [ ] Slow deformation under constant load
- [ ] Corrosion
Why: Cracks start and grow cycle by cycle.

### What is an S–N curve?
- [x] A plot of stress amplitude against cycles to failure
- [ ] A stress–strain curve
- [ ] A creep curve
- [ ] A Mohr's circle
Why: Used to predict fatigue life.

### What is the endurance limit?
- [x] A stress amplitude below which (some) steels survive essentially infinite cycles
- [ ] The UTS
- [ ] The yield strength
- [ ] The fracture toughness
Why: Aluminium and titanium have none.

### Where do fatigue cracks usually start?
- [x] At surface flaws, notches and holes
- [ ] At the centre of a smooth section
- [ ] In the paint
- [ ] Randomly in the bulk
Why: Stress concentrations.

### How does shot peening improve fatigue life?
- [x] It creates compressive residual stress at the surface
- [ ] It removes material
- [ ] It makes the part softer
- [ ] It adds weight
Why: Compression closes cracks.

### What is fracture toughness?
- [x] A material's resistance to crack growth, K_IC
- [ ] Its hardness
- [ ] Its stiffness
- [ ] Its fatigue limit
Why: Fracture when K reaches K_IC.

### What is creep?
- [x] Strain increasing over time under constant stress
- [ ] Stress falling at constant strain
- [ ] Sudden fracture
- [ ] Fatigue
Why: Polymers creep at room temperature.

### What does viscoelastic mean?
- [x] Behaving partly like an elastic solid and partly like a viscous fluid
- [ ] Perfectly elastic
- [ ] Perfectly plastic
- [ ] Liquid only
Why: Response depends on loading rate.

### What happens to a tendon loaded faster?
- [x] It behaves stiffer
- [ ] It becomes softer
- [ ] No change
- [ ] It loses all strength
Why: Viscoelastic rate dependence.

### What does hysteresis in a loading cycle mean?
- [x] Energy is lost (dissipated) in each cycle
- [ ] Energy is created
- [ ] The material is perfectly elastic
- [ ] The cycle is faster
Why: The loading and unloading curves differ.
