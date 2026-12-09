---
title: Failure
word: ductile-to-brittle transition
week: 8
topic: Failure
tier: full
minutes: 7
---
## Core idea

The Titanic's hull, Liberty ships cracking in half in cold harbours, Comet airliners breaking up mid-flight: famous failures came from **fracture**, **fatigue** and the effect of **temperature**. Understanding how materials fail, and testing for it, prevents such disasters.

## Fracture

- **Ductile fracture**: large plastic deformation, necking, cup-and-cone surface with dimples (microvoid coalescence). Gives warning before failure.
- **Brittle fracture**: little deformation, fast crack growth, flat shiny surface with chevron or river marks; cleavage through grains or along grain boundaries.
- **Fracture mechanics**: K = Yσ√(πa); fracture when K ≥ K_IC (fracture toughness). Design either limits stress or ensures inspection can find cracks before they reach a_c = (1/π)(K_IC/Yσ)².

## Impact testing and the ductile-to-brittle transition

The **Charpy** test (ISO 148, ASTM E23) breaks a notched bar with a swinging pendulum; the energy absorbed (J) measures toughness at high strain rate. Energy = mg(h₀ − h_f).

**BCC metals (ferritic steels)** show a **ductile-to-brittle transition temperature** (DBTT): tough when warm, brittle when cold. FCC metals (Al, Cu, austenitic stainless steel) don't, which is why they are used for cryogenic tanks. Steels for cold service are specified by Charpy energy at low temperature (e.g. 27 J at −20 °C).

## Fatigue

Cyclic stress well below yield can start and grow cracks (beach marks, then a final overload zone). Characterised by **S–N curves**; ferrous metals have an **endurance limit** (~0.5 × UTS); aluminium doesn't. Stress amplitude $\sigma_a = (\sigma_{max} - \sigma_{min})/2$, mean $\sigma_m = (\sigma_{max} + \sigma_{min})/2$, ratio R = σ_min/σ_max. Improve fatigue life with smooth surfaces, fillets, shot peening, and by avoiding corrosion.

## Creep

At high temperature (above ~0.4 T_m) materials slowly deform under constant load: primary, **steady-state** (secondary), and tertiary creep to rupture. Turbine blades, boiler tubes and lead pipes are affected. Design uses creep rate or rupture-time data, often with the **Larson–Miller parameter** LMP = T(C + log t_r), with C ≈ 20.

## Example

A Charpy pendulum of 20 kg released from 1.5 m swings up to 0.9 m after breaking the specimen: E = 20 × 9.81 × 0.6 ≈ 118 J: tough. At −40 °C it rises to 1.45 m: 9.8 J: brittle.

## Recap

- Ductile (dimples, warning) vs brittle (flat, fast) fracture; K_IC and critical crack size.
- Charpy energy mg(h₀ − h_f); DBTT in BCC steels; FCC has none.
- Fatigue: σ_a, σ_m, R; S–N curve; endurance limit.
- Creep above ~0.4 T_m; three stages; Larson–Miller.

## Check yourself

### Which metals show a ductile-to-brittle transition?
- [x] BCC metals such as ferritic steels
- [ ] FCC metals such as aluminium
- [ ] All metals equally
Why: Liberty ships cracked in cold water.

### What does a Charpy test measure?
- [x] Energy absorbed in breaking a notched specimen by impact
- [ ] Hardness
- [ ] Fatigue life
Why: Toughness at high strain rate.

## Final test

### A [[m]] kg Charpy pendulum falls from [[h0]] m and rises to [[hf]] m. What energy did the specimen absorb?
Given: m = one of 20, 22.5, 30; h0 = one of 1.2, 1.5, 1.6; hf = one of 0.4, 0.8, 1.0, 1.1, 1.45
Require: hf < h0
- [x] [[round(m*9.81*(h0 - hf), 1)]] J
- [ ] [[round(m*9.81*h0, 1)]] J
- [ ] [[round(m*9.81*hf, 1)]] J
- [ ] [[round(m*(h0 - hf), 2)]] J
Why: $mg(h_0 - h_f)$.

### σ_max = [[a]] MPa, σ_min = [[b]] MPa. What are σ_a, σ_m and R?
Given: a = 100..400 step 50; b = -200..100 step 50
Require: b < a and b != 0 and a + b != 0
- [x] [[(a - b)/2]], [[(a + b)/2]] MPa, R = [[round(b/a, 3)]]
- [ ] [[(a + b)/2]], [[(a - b)/2]] MPa, R = [[round(b/a, 3)]]
- [ ] [[a - b]], [[a + b]] MPa, R = [[round(a/b, 3)]]
- [ ] [[(a - b)/2]], [[(a + b)/2]] MPa, R = [[round(a/b, 3)]]
Why: σ_a = range/2; σ_m = average; R = σ_min/σ_max.

### K_IC = [[K]] MPa√m, σ = [[s]] MPa, Y = [[Y]]. What is the critical crack length?
Given: K = one of 25, 50, 75, 100; s = one of 100, 200, 300, 400; Y = one of 1, 1.12
- [x] [[round((K/(Y*s))^2/pi*1000, 2)]] mm
- [ ] [[round((K/(Y*s))/pi*1000, 1)]] mm
- [ ] [[round((K/(Y*s))^2*1000, 2)]] mm
- [ ] [[round((Y*s/K)^2/pi*1000, 0)]] mm
Why: $a_c = \frac{1}{\pi}(K_{IC}/(Y\sigma))^2$ m.

### A part runs at [[T]] °C (T_m = [[Tm]] °C). Is creep a concern (above ≈ 0.4 T_m in kelvin)?
Given: T = one of 20, 150, 300, 450, 600; Tm = one of 327, 660, 1085, 1538
Require: abs((T + 273) - 0.4*(Tm + 273)) > 15
- [x] [[if(T + 273 > 0.4*(Tm + 273), "Yes", "No")]]: T/T_m = [[round((T + 273)/(Tm + 273), 2)]]
- [ ] [[if(T + 273 > 0.4*(Tm + 273), "No", "Yes")]]: T/T_m = [[round((T + 273)/(Tm + 273), 2)]]
- [ ] [[if(T > 0.4*Tm, "Yes", "No")]]: T/T_m = [[round(T/Tm, 2)]]
Why: Homologous temperature [[T + 273]]/[[Tm + 273]] K.

### What does a ductile fracture surface look like?
- [x] Rough with dimples, often cup-and-cone, after necking
- [ ] Flat and shiny
- [ ] With beach marks only
- [ ] Perfectly smooth
Why: Microvoid coalescence.

### What does a brittle fracture surface look like?
- [x] Flat, often with chevron or river marks
- [ ] Cup-and-cone
- [ ] Heavily necked
- [ ] Dimpled
Why: Fast crack growth.

### Why are austenitic stainless steels used for cryogenic tanks?
- [x] They are FCC and stay tough at low temperatures
- [ ] They are BCC
- [ ] They are cheaper
- [ ] They are magnetic
Why: No DBTT.

### What are beach marks?
- [x] Curved bands on a fatigue fracture showing crack-front positions
- [ ] Corrosion pits
- [ ] Weld ripples
- [ ] Grinding marks
Why: Crack growth in stages.

### What is creep?
- [x] Slow, time-dependent deformation under constant load at high temperature
- [ ] Sudden fracture
- [ ] Elastic deformation
- [ ] Corrosion
Why: Above ~0.4 T_m.

### Which stage of creep is used for design?
- [x] Steady-state (secondary) creep
- [ ] Primary only
- [ ] Tertiary only
- [ ] None
Why: Its rate is roughly constant.

### What is fracture toughness?
- [x] A material's resistance to crack propagation, K_IC
- [ ] Hardness
- [ ] Yield strength
- [ ] Modulus
Why: Fracture when K ≥ K_IC.

### What is the endurance limit?
- [x] A stress amplitude below which ferrous metals can survive essentially infinite cycles
- [ ] The UTS
- [ ] The maximum creep stress
- [ ] The DBTT
Why: About 0.5 × UTS.

### What causes the ductile-to-brittle transition?
- [x] Dislocation motion in BCC metals becomes much harder at low temperature
- [ ] Melting
- [ ] Corrosion
- [ ] Grain growth
Why: Cleavage then becomes easier than slip.

### How can fatigue life be improved?
- [x] Smooth surfaces, generous fillets, shot peening and avoiding corrosion
- [ ] Sharp notches
- [ ] Rough machining
- [ ] Higher mean tensile stress
Why: Delay crack initiation.

### What does the Larson–Miller parameter combine?
- [x] Temperature and rupture time, to compare creep data
- [ ] Hardness and strength
- [ ] Grain size and toughness
- [ ] Crack length and stress
Why: LMP = T(C + log t).

### What is the stress ratio R for fully reversed loading?
- [x] −1
- [ ] 0
- [ ] 1
- [ ] 0.5
Why: σ_min = −σ_max.
