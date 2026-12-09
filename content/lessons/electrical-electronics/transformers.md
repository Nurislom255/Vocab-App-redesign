---
title: Transformers
word: turns ratio
week: 10
topic: Transformers
tier: full
minutes: 7
---
## Core idea

A **transformer** changes AC voltage up or down with almost no loss. It is why power can travel long distances at high voltage (low current, low losses) and then be stepped down for factories, homes and 24 V control circuits. It has no moving parts and works only on AC.

## Principle

Two coils (primary and secondary) share an iron core. AC in the primary creates a changing magnetic flux in the core; by **Faraday's law** the changing flux induces a voltage in every turn of both coils. So the voltage per turn is the same on both sides:
$$\frac{V_p}{V_s} = \frac{N_p}{N_s}$$
For an ideal transformer, power in = power out, so currents go the other way:
$$\frac{I_p}{I_s} = \frac{N_s}{N_p}$$
Step-down: fewer secondary turns, lower voltage, higher current.

DC gives no changing flux, so no secondary voltage; worse, the primary then draws a huge current limited only by its wire resistance.

## Impedance transformation

A load Z_L on the secondary looks like $Z_L (N_p/N_s)^2$ from the primary: used to match loads (e.g. audio outputs).

## Losses and efficiency

- **Copper losses** I²R in the windings: vary with load squared.
- **Core (iron) losses**: hysteresis and eddy currents; roughly constant whenever energised. Laminated cores reduce eddy currents.

$$\eta = \frac{P_{out}}{P_{out} + P_{Cu} + P_{core}}$$
Large transformers reach 98–99.5 %. Maximum efficiency occurs when copper loss equals core loss.

## Ratings and types

Rated in **kVA** (not kW), because heating depends on current regardless of power factor. Types: distribution (11 kV/400 V), **isolation** transformers (1:1, for safety), control transformers (400/24 V), current transformers (CTs, for metering), autotransformers.

## Example

A 400 V/24 V control transformer rated 250 VA: turns ratio 16.7:1; full-load secondary current = 250/24 ≈ 10.4 A; primary ≈ 0.63 A.

## Recap

- V_p/V_s = N_p/N_s; I_p/I_s = N_s/N_p.
- Works by changing flux: AC only.
- Losses: copper (I²R, ∝ load²) and core (constant); η up to 99 %+.
- Rated in kVA; distribution, isolation, control, CT.

## Check yourself

### Why doesn't a transformer work on DC?
- [x] DC produces no changing flux, so no voltage is induced
- [ ] DC is too low a voltage
- [ ] The core melts at once
Why: Faraday's law needs change.

### Why are transformers rated in kVA rather than kW?
- [x] Heating depends on current and voltage, whatever the power factor
- [ ] kW is not an SI unit
- [ ] They produce reactive power only
Why: Losses depend on S, not P.

## Final test

### A transformer has [[Np]] primary and [[Ns]] secondary turns, with [[Vp]] V in. What is the secondary voltage?
Given: Np = one of 200, 500, 1000, 1500, 2000; Ns = one of 20, 50, 100, 120, 250; Vp = one of 120, 230, 400
- [x] [[round(Vp*Ns/Np, 2)]] V
- [ ] [[round(Vp*Np/Ns, 1)]] V
- [ ] [[Vp]] V
- [ ] [[round(Vp*Ns/Np/2, 3)]] V
Why: $V_s = V_p N_s/N_p$.

### A [[S]] VA, [[Vp]]/[[Vs]] V transformer. What are the full-load primary and secondary currents?
Given: S = one of 100, 250, 500, 1000, 2000; Vp = one of 230, 400; Vs = one of 12, 24, 48, 110
- [x] [[round(S/Vp, 3)]] A and [[round(S/Vs, 2)]] A
- [ ] [[round(S/Vs, 2)]] A and [[round(S/Vp, 3)]] A
- [ ] [[round(S/Vp, 3)]] A and [[round(S/Vp, 3)]] A
- [ ] [[round(S*Vp, 0)]] A and [[round(S*Vs, 0)]] A
Why: I = S/V on each side.

### A transformer delivers [[P]] kW with copper loss [[c]] W and core loss [[k]] W. What is its efficiency?
Given: P = one of 5, 10, 25, 50, 100; c = 50..500 step 50; k = 20..300 step 20
- [x] [[round(100*P*1000/(P*1000 + c + k), 2)]] %
- [ ] [[round(100*(P*1000 - c - k)/(P*1000 + c + k), 2)]] %
- [ ] [[round(100*P*1000/(P*1000 + c), 2)]] %
- [ ] [[round(100*(c + k)/(P*1000), 2)]] %
Why: $\eta = P/(P + P_{Cu} + P_{core})$.

### A [[R]] Ω load sits on the secondary of a [[n]]:1 step-down transformer. What resistance does the primary see?
Given: R = one of 4, 8, 16, 50; n = one of 2, 4, 5, 10
- [x] [[R*n^2]] Ω
- [ ] [[R*n]] Ω
- [ ] [[round(R/n^2, 3)]] Ω
- [ ] [[R]] Ω
Why: $Z' = Z_L (N_p/N_s)^2 = [[R]] \times [[n]]^2$.

### Copper loss is [[c]] W at full load. What is it at [[f]] % load?
Given: c = 100..1000 step 100; f = one of 25, 50, 75
- [x] [[round(c*(f/100)^2, 2)]] W
- [ ] [[round(c*f/100, 1)]] W
- [ ] [[c]] W
- [ ] [[round(c*sqrt(f/100), 1)]] W
Why: Copper loss ∝ I² ∝ (load)².

### What law explains transformer action?
- [x] Faraday's law of induction
- [ ] Ohm's law
- [ ] Kirchhoff's current law
- [ ] Newton's second law
Why: Changing flux induces voltage.

### Why is power transmitted at high voltage?
- [x] Lower current means lower I²R losses in the lines
- [ ] High voltage is safer
- [ ] It increases frequency
- [ ] Cables are cheaper at high current
Why: Same power, less current.

### Why are transformer cores laminated?
- [x] To reduce eddy-current losses
- [ ] To increase copper losses
- [ ] To make them lighter only
- [ ] For decoration
Why: Thin insulated sheets block circulating currents.

### When does a transformer have maximum efficiency?
- [x] When copper loss equals core loss
- [ ] At no load
- [ ] At double load
- [ ] Never
Why: The standard result.

### What is an isolation transformer?
- [x] A 1:1 transformer that separates a circuit from the supply earth, for safety
- [ ] A step-up transformer
- [ ] A current transformer
- [ ] A DC converter
Why: Used for test benches and medical equipment.

### What happens to current in a step-down transformer?
- [x] Secondary current is higher than primary current
- [ ] Secondary current is lower
- [ ] They are equal
- [ ] It becomes DC
Why: Power is conserved.

### What are core losses?
- [x] Hysteresis and eddy-current losses in the iron, roughly constant when energised
- [ ] I²R in the windings
- [ ] Losses in the load
- [ ] Mechanical friction
Why: They occur even at no load.

### What is a current transformer (CT) used for?
- [x] Measuring large currents safely by stepping them down for meters
- [ ] Stepping up voltage
- [ ] Rectifying AC
- [ ] Storing energy
Why: Common in metering and protection.

### What is the turns ratio?
- [x] The ratio of primary to secondary turns, N_p/N_s
- [ ] The number of laminations
- [ ] The kVA rating
- [ ] Efficiency
Why: It sets the voltage ratio.

### What efficiency do large power transformers achieve?
- [x] About 98–99.5 %
- [ ] About 50 %
- [ ] About 75 %
- [ ] Exactly 100 %
Why: No moving parts.
