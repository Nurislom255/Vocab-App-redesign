---
title: Diffusion
word: diffusion coefficient
week: 5
topic: Diffusion
tier: full
minutes: 7
---
## Core idea

Atoms in solids move: they jump into neighbouring vacancies or squeeze between atoms. This **diffusion** is slow at room temperature but fast when hot. It lets factories harden the surface of gears (carburising), join metals by bonding, dope silicon chips, and it drives most heat-treatment changes.

## Mechanisms

- **Vacancy diffusion**: an atom jumps into a neighbouring empty site (substitutional atoms, self-diffusion).
- **Interstitial diffusion**: small atoms (C, N, H) hop between interstitial sites: much faster, because there are many free sites.

## Fick's first law (steady state)

The flux J (atoms or kg per m² per s) flows down a concentration gradient:
$$J = -D\frac{dC}{dx}$$
Used for steady flows like hydrogen through a steel membrane or gas through a packaging film.

## Fick's second law (non-steady state)

Concentration changes with time:
$$\frac{\partial C}{\partial t} = D\frac{\partial^2 C}{\partial x^2}$$
For a surface held at C_s on a semi-infinite solid, the solution uses the error function; the key practical result is that the **diffusion distance scales as**
$$x \approx \sqrt{Dt}$$
Doubling the case depth takes **four times** as long.

## Temperature dependence

$$D = D_0\,e^{-Q_d/RT}$$
(R = 8.314 J/mol·K, T in kelvin). D rises enormously with temperature: carbon in iron is ~10⁻¹¹ m²/s at 900 °C but ~10⁻²⁰ m²/s at room temperature. Taking ln: ln D = ln D₀ − Q_d/(RT): a straight line on an **Arrhenius plot** of ln D vs 1/T.

## Industrial uses

- **Carburising**: heat low-carbon steel at ~900–950 °C in a carbon-rich atmosphere; then quench for a hard, wear-resistant case on a tough core (gears, camshafts).
- **Nitriding** (~500 °C, nitrogen): very hard case, little distortion.
- Diffusion bonding, sintering of powders, doping of semiconductors, homogenising castings.

## Example

Carbon in γ-iron: D₀ = 2.3 × 10⁻⁵ m²/s, Q = 148 kJ/mol. At 927 °C (1200 K): D = 2.3 × 10⁻⁵ × e^(−14.83) ≈ 8.3 × 10⁻¹² m²/s. In 4 hours (14,400 s): √(Dt) ≈ 0.35 mm. For a 0.7 mm case, about 16 hours at the same temperature, or raise the temperature.

## Recap

- Vacancy vs interstitial diffusion (interstitial faster).
- Fick I: J = −D dC/dx (steady); Fick II: non-steady.
- x ≈ √(Dt): double depth → 4 × time.
- D = D₀e^(−Q/RT); carburising, nitriding, sintering, doping.

## Check yourself

### Why does carbon diffuse faster in iron than nickel does?
- [x] Carbon diffuses interstitially; nickel needs vacancies
- [ ] Carbon is heavier
- [ ] Nickel is a gas
Why: Interstitial sites are plentiful.

### If case depth must double, how does carburising time change (same temperature)?
- [ ] Doubles
- [x] Quadruples
- [ ] Halves
Why: x ∝ √t.

## Final test

### D = [[D]] × 10⁻¹² m²/s. What is the characteristic diffusion distance √(Dt) after [[h]] h?
Given: D = one of 1, 2, 5, 8, 10, 20; h = one of 1, 2, 4, 8, 16
- [x] [[round(sqrt(D*h*3600)*0.001, 3)]] mm
- [ ] [[round(D*h*3600*0.000001, 4)]] mm
- [ ] [[round(sqrt(D*h)*0.001, 4)]] mm
- [ ] [[round(sqrt(D*h*3600), 1)]] mm
Why: $\sqrt{[[D]] \times 10^{-12} \times [[h*3600]]}$ m.

### A case depth of [[a]] mm takes [[t]] h. How long for [[b]] mm at the same temperature?
Given: a = one of 0.3, 0.5, 0.8; t = one of 2, 4, 6, 8; b = one of 0.6, 1, 1.2, 1.5
Require: a != b
- [x] [[round(t*(b/a)^2, 2)]] h
- [ ] [[round(t*b/a, 2)]] h
- [ ] [[round(t*sqrt(b/a), 2)]] h
- [ ] [[round(t*(b/a)^3, 2)]] h
Why: t ∝ x²: [[t]] × ([[b]]/[[a]])².

### D₀ = [[D0]] × 10⁻⁵ m²/s, Q = [[Q]] kJ/mol, T = [[T]] °C. What is D?
Given: D0 = one of 2.3, 6.2, 0.5; Q = one of 80, 110, 148, 200; T = one of 600, 700, 900, 1100
Require: D0*exp(-Q*1000/(8.314*(T + 273)))*10000000 > 0.05
- [x] [[round(D0*exp(-Q*1000/(8.314*(T + 273)))*10000000, 3)]] × 10⁻¹² m²/s
- [ ] [[round(D0*exp(-Q*1000/(8.314*T))*10000000, 3)]] × 10⁻¹² m²/s
- [ ] [[round(D0*exp(-Q/(8.314*(T + 273)))*10000000, 0)]] × 10⁻¹² m²/s
Why: $D_0 e^{-Q/RT}$ with T = [[T + 273]] K, R = 8.314.

### A steel membrane [[x]] mm thick has hydrogen concentrations [[c1]] and [[c2]] kg/m³ on its faces. D = [[D]] × 10⁻⁸ m²/s. What is the flux?
Given: x = one of 1, 2, 5, 10; c1 = one of 1.2, 2, 3; c2 = one of 0.2, 0.4, 0.8; D = one of 1, 2, 3
- [x] [[round(D*(c1 - c2)/(x/1000)*10, 3)]] × 10⁻⁷ kg/m²·s
- [ ] [[round(D*(c1 - c2)/x*10, 4)]] × 10⁻⁷ kg/m²·s
- [ ] [[round(D*(c1 + c2)/(x/1000)*10, 3)]] × 10⁻⁷ kg/m²·s
- [ ] [[round(D*(c1 - c2)*(x/1000)*10, 6)]] × 10⁻⁷ kg/m²·s
Why: $J = D\,\Delta C/\Delta x$.

### What is diffusion?
- [x] The movement of atoms through a material, driven by concentration differences and heat
- [ ] Melting
- [ ] Crystal growth only
- [ ] A crack growing
Why: Atoms jump between sites.

### What does Fick's first law describe?
- [x] Steady-state flux proportional to the concentration gradient
- [ ] Concentration changing over time
- [ ] Temperature dependence
- [ ] Crystal structure
Why: J = −D dC/dx.

### What does Fick's second law describe?
- [x] How concentration changes with time and position (non-steady state)
- [ ] Steady flux
- [ ] Stress–strain
- [ ] Bond energy
Why: ∂C/∂t = D ∂²C/∂x².

### How does the diffusion coefficient depend on temperature?
- [x] Exponentially, D = D₀e^(−Q/RT)
- [ ] Linearly
- [ ] It decreases with temperature
- [ ] It doesn't
Why: Arrhenius behaviour.

### What is carburising?
- [x] Diffusing carbon into the surface of low-carbon steel to make a hard case
- [ ] Removing carbon
- [ ] Coating with paint
- [ ] Melting steel
Why: Followed by quenching.

### Why is nitriding done at a lower temperature than carburising?
- [x] It forms hard nitrides without needing a quench, so distortion is small
- [ ] Nitrogen can't diffuse at high temperature
- [ ] It's cheaper electricity
- [ ] It removes carbon
Why: About 500 °C.

### What is an Arrhenius plot of diffusion?
- [x] ln D against 1/T, giving a straight line with slope −Q/R
- [ ] D against T
- [ ] Stress against strain
- [ ] Concentration against depth only
Why: Used to find Q.

### What is the activation energy Q_d?
- [x] The energy barrier an atom must overcome to jump
- [ ] The melting energy
- [ ] The bond energy of carbon
- [ ] Heat lost to air
Why: Higher Q → slower diffusion.

### Which mechanism does substitutional diffusion use?
- [x] Vacancy diffusion
- [ ] Interstitial diffusion
- [ ] Grain-boundary melting
- [ ] Dislocation climb only
Why: Atoms swap with vacancies.

### What is sintering?
- [x] Bonding powder particles by diffusion at high temperature below melting
- [ ] Melting powder
- [ ] Painting
- [ ] Forging
Why: Used for ceramics and powder metals.

### Why is diffusion negligible at room temperature in steel?
- [x] D is extremely small at low temperature
- [ ] Atoms can't move in solids
- [ ] There are no vacancies
- [ ] Carbon is absent
Why: e^(−Q/RT) is tiny.

### Why does a smaller atom such as hydrogen diffuse quickly through steel?
- [x] It moves interstitially through the many gaps between iron atoms
- [ ] It needs vacancies
- [ ] It melts the steel
- [ ] It is heavier than iron
Why: Hydrogen embrittlement is one consequence.
