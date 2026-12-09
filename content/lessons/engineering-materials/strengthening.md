---
title: Strengthening mechanisms
word: strain hardening
week: 7
topic: Strengthening mechanisms
tier: full
minutes: 7
---
## Core idea

Metals deform plastically by dislocation motion (week 4). So the rule for making a metal stronger is simple: **make it harder for dislocations to move**. There are four main ways, and each has a cost, usually in ductility.

## 1. Grain-size reduction

Grain boundaries block dislocations; smaller grains mean more boundaries. The **Hall–Petch** equation:
$$\sigma_y = \sigma_0 + k_y\,d^{-1/2}$$
(d = grain diameter). Finer grains also **improve toughness**, which is unusual: it is the only mechanism that raises both. Achieved by controlled rolling, normalising, and grain-refining additions (Al, Nb, Ti in steels).

## 2. Solid-solution strengthening

Dissolved atoms of a different size distort the lattice and pin dislocations. Brass (Cu + Zn) is stronger than copper; carbon in iron and alloying in stainless steels work the same way.

## 3. Strain hardening (cold work)

Plastic deformation at room temperature multiplies dislocations; they tangle and block each other. Strength and hardness rise; ductility falls.
$$\%CW = \frac{A_0 - A_d}{A_0} \times 100$$
Cold-drawn wire, cold-rolled sheet and work-hardened stainless steel use it. Flow curve: $\sigma_T = K\varepsilon_T^n$, where n is the strain-hardening exponent (higher n → more uniform stretching, better formability).

## 4. Precipitation (and dispersion) hardening

Fine particles of a second phase block dislocations. Heat treat: **solution treat** (dissolve everything), **quench** (trap it in solution), **age** (grow tiny precipitates). Aluminium alloys 2xxx, 6xxx, 7xxx (e.g. 6061-T6), some stainless steels and nickel superalloys. Over-ageing coarsens precipitates and softens the alloy.

## Undoing cold work: annealing

Heating a cold-worked metal:
1. **Recovery**: dislocations rearrange; internal stresses fall.
2. **Recrystallisation**: new strain-free grains form; strength drops and ductility returns. **Recrystallisation temperature** ≈ 0.3–0.5 T_m (in kelvin).
3. **Grain growth**: grains coarsen if held too long.

Working above the recrystallisation temperature is **hot working**: no strain hardening, large deformations possible. Lead recrystallises below room temperature, so it doesn't work-harden in daily use.

## Example

Copper rod 15 mm → drawn to 12 mm: %CW = (1 − (12/15)²) × 100 = 36 %. Yield strength rises from ~70 MPa to ~300 MPa; elongation falls from ~45 % to ~10 %. Annealing at 400 °C restores softness.

## Recap

- Strengthen by blocking dislocations.
- Hall–Petch σ_y = σ₀ + k d^(−½); solid solution; cold work (%CW); precipitates.
- Recovery → recrystallisation (0.3–0.5 T_m) → grain growth.
- Hot vs cold working; fine grains raise strength and toughness.

## Check yourself

### Which strengthening mechanism also improves toughness?
- [x] Grain refinement
- [ ] Cold work
- [ ] Precipitation hardening
Why: More boundaries also stop cracks.

### What happens during recrystallisation?
- [x] New strain-free grains form, lowering strength and restoring ductility
- [ ] Precipitates form
- [ ] The metal melts
Why: Removes cold work.

## Final test

### Hall–Petch: σ₀ = [[s0]] MPa, k = [[k]] MPa·mm^½, grain size d = [[d]] µm. What is σ_y?
Given: s0 = one of 25, 70, 150; k = one of 0.12, 0.6, 0.74; d = one of 4, 9, 16, 25, 64, 100
- [x] [[round(s0 + k/sqrt(d/1000), 1)]] MPa
- [ ] [[round(s0 + k*sqrt(d/1000), 2)]] MPa
- [ ] [[round(s0 + k/(d/1000), 1)]] MPa
- [ ] [[round(k/sqrt(d/1000), 1)]] MPa
Why: d = [[d/1000]] mm; $[[s0]] + [[k]]/\sqrt{[[d/1000]]}$.

### A rod is cold drawn from [[a]] mm to [[b]] mm diameter. What is the percent cold work?
Given: a = one of 10, 12, 15, 20, 25; k = one of 0.6, 0.7, 0.8, 0.9; b = a*k
- [x] [[round((1 - k^2)*100, 1)]] %
- [ ] [[round((1 - k)*100, 1)]] %
- [ ] [[round(k^2*100, 1)]] %
- [ ] [[round(a - b, 1)]] %
Why: Areas: 1 − ([[b]]/[[a]])².

### A metal melts at [[T]] °C. Estimate its recrystallisation temperature (0.4 T_m in kelvin).
Given: T = one of 327, 420, 660, 1085, 1455, 1538
- [x] [[round(0.4*(T + 273) - 273, 0)]] °C
- [ ] [[round(0.4*T, 0)]] °C
- [ ] [[round(0.4*(T + 273), 0)]] °C
- [ ] [[round(0.8*T, 0)]] °C
Why: 0.4 × [[T + 273]] K = [[round(0.4*(T + 273), 0)]] K.

### Flow curve σ = K εⁿ with K = [[K]] MPa and n = [[n]]. What is the true stress at true strain [[e]]?
Given: K = one of 500, 530, 1275; n = one of 0.2, 0.26, 0.45; e = one of 0.05, 0.1, 0.2, 0.3
- [x] [[round(K*e^n, 1)]] MPa
- [ ] [[round(K*e*n, 1)]] MPa
- [ ] [[round(K*n^e, 1)]] MPa
- [ ] [[round(K*e, 1)]] MPa
Why: $[[K]] \times [[e]]^{[[n]]}$.

### What is the basic principle of strengthening metals?
- [x] Make dislocation motion more difficult
- [ ] Add more dislocations that move freely
- [ ] Make the metal amorphous
- [ ] Increase density
Why: Plastic flow needs dislocation glide.

### What is solid-solution strengthening?
- [x] Dissolved atoms distort the lattice and hinder dislocations
- [ ] Adding fibres
- [ ] Cold rolling
- [ ] Coating
Why: e.g. Zn in Cu (brass).

### What is strain hardening?
- [x] Strengthening by plastic deformation that multiplies and tangles dislocations
- [ ] Hardening by heat
- [ ] Hardening by diffusion of carbon
- [ ] Softening by annealing
Why: Cold work.

### What are the steps of precipitation hardening?
- [x] Solution treat, quench, age
- [ ] Quench, temper, anneal
- [ ] Melt, cast, roll
- [ ] Carburise, quench
Why: Fine precipitates form during ageing.

### What is over-ageing?
- [x] Ageing too long so precipitates coarsen and the alloy softens
- [ ] Not ageing at all
- [ ] Ageing at room temperature
- [ ] A type of corrosion
Why: Peak strength is at an optimum size.

### What is hot working?
- [x] Deformation above the recrystallisation temperature, without strain hardening
- [ ] Deformation below room temperature
- [ ] Heat treatment without deformation
- [ ] Welding
Why: Allows large deformations.

### What does recovery do?
- [x] Rearranges dislocations and relieves internal stress with little change in strength
- [ ] Forms new grains
- [ ] Melts the metal
- [ ] Hardens it
Why: The first stage of annealing.

### What is the cost of most strengthening mechanisms?
- [x] Reduced ductility
- [ ] Higher density
- [ ] Lower melting point
- [ ] Colour change
Why: Except grain refinement.

### What does the strain-hardening exponent n indicate?
- [x] How strongly the metal hardens with strain; higher n gives better formability
- [ ] Its melting point
- [ ] Its grain size
- [ ] Its density
Why: From σ = Kεⁿ.

### Why doesn't lead work-harden at room temperature?
- [x] Its recrystallisation temperature is below room temperature
- [ ] It has no dislocations
- [ ] It is a ceramic
- [ ] It is too hard
Why: Room temperature is hot working for lead.

### Which alloys are precipitation hardened?
- [x] Aluminium 2xxx, 6xxx and 7xxx alloys
- [ ] Pure copper
- [ ] Plain carbon steel only
- [ ] Glass
Why: e.g. 6061-T6.

### Which strengthening mechanism do brass and most stainless steels rely on?
- [x] Solid-solution strengthening
- [ ] Precipitation of carbides only
- [ ] Grain growth
- [ ] Fibre reinforcement
Why: Alloying atoms dissolved in the lattice.
