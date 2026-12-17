---
title: Plastic deformation and forging
word: flow stress
week: 4
topic: Bulk forming I
tier: full
minutes: 9
---
## Core idea

Forming shapes metal by **plastic deformation**: stressing it beyond yield so it flows into a new shape without breaking. Volume stays constant, no material is cut away, and the grain flow follows the part's shape, giving strong, tough parts. **Forging** squeezes metal between dies and makes crankshafts, connecting rods, gears and wrenches.

## Flow stress and strain

- **True strain** ε = ln(L/L₀) (or ln(h₀/h) for compression).
- Cold metal strain-hardens: **flow curve** σ = K·εⁿ (K strength coefficient, n strain-hardening exponent, e.g. steel K ≈ 530 MPa, n ≈ 0.26).
- **Average flow stress** over a strain from 0 to ε: Ȳ = K·εⁿ/(1 + n).
- **Volume constancy**: A₀h₀ = A·h.

## Hot, warm and cold working

- **Cold** (room temperature): strain hardening, good finish and accuracy, higher forces, limited ductility.
- **Hot** (above recrystallisation, roughly 0.5–0.75 T_melt): low flow stress, large deformations, no hardening, but scale and poorer tolerance. Flow stress then depends on strain **rate**.
- **Warm**: in between.

## Forging types

- **Open-die**: flat dies, simple shapes, very large parts (ship shafts).
- **Impression (closed-die)**: shaped dies; excess metal escapes as **flash**, which helps fill the die and is trimmed off.
- **Flashless (precision)**: enclosed die; accurate volume needed.
- Related: **upsetting** (heading bolts), coining, ring rolling.
Equipment: **hammers** (energy, impacts), **presses** (mechanical, hydraulic: force).

## Forging force (open-die upsetting)

F = K_f·Y_f·A, where Y_f is the flow stress at the final strain, A the current contact area, and K_f = 1 + 0.4·μ·D/h a friction shape factor. Higher friction and flatter parts need more force. Closed-die forces are higher (K_f ~ 6–8 including flash).

## Example

A 50 mm diameter × 60 mm billet of steel (K = 530 MPa, n = 0.26) upset cold to 40 mm height: ε = ln(60/40) = 0.405; Y_f = 530 × 0.405^0.26 = 418 MPa. New D = 50 × √(60/40) = 61.2 mm; A = 2944 mm². With μ = 0.1: K_f = 1 + 0.04 × 61.2/40 = 1.06. F = 1.06 × 418 × 2944 = 1.30 MN.

## Recap

- Plastic flow at constant volume; grain flow strengthens forgings.
- ε = ln(h₀/h); σ = Kεⁿ; Ȳ = Kεⁿ/(1 + n).
- Cold vs hot (above recrystallisation) vs warm.
- Open-die, impression with flash, flashless; hammers vs presses.
- F = K_f Y_f A; K_f = 1 + 0.4μD/h.

## Check yourself

### What happens to volume during plastic deformation?
- [x] It stays constant
- [ ] It increases
- [ ] It decreases
Why: A₀h₀ = Ah.

### What is flash in closed-die forging?
- [x] Excess metal squeezed out between the dies
- [ ] A surface coating
- [ ] A defect inside the part
Why: Helps fill the die; trimmed later.

## Final test

### A billet is upset from [[h0]] mm to [[h]] mm height. What is the true strain?
Given: h0 = one of 40, 50, 60, 80, 100; h = one of 20, 25, 30, 35
Require: h < h0
- [x] [[round(ln(h0/h), 4)]]
- [ ] [[round((h0 - h)/h0, 4)]]
- [ ] [[round(h0/h, 4)]]
- [ ] [[round(ln(h/h0), 4)]]
Why: ε = ln(h₀/h).

### A metal has K = [[k]] MPa and n = [[n]]. What is its flow stress at true strain [[e]]?
Given: k = one of 530, 600, 760, 240; n = one of 0.15, 0.2, 0.26, 0.5; e = one of 0.2, 0.4, 0.7, 1
- [x] [[round(k*e^n, 1)]] MPa
- [ ] [[round(k*e*n, 1)]] MPa
- [ ] [[round(k*e^n/(1 + n), 1)]] MPa
- [ ] [[round(k*n^e, 1)]] MPa
Why: σ = Kεⁿ.

### A cylinder [[d0]] mm diameter × [[h0]] mm tall is upset to [[h]] mm. What is its new diameter?
Given: d0 = one of 20, 30, 40, 50; h0 = one of 50, 60, 80; h = one of 20, 25, 30, 40
Require: h < h0
- [x] [[round(d0*sqrt(h0/h), 2)]] mm
- [ ] [[round(d0*h0/h, 2)]] mm
- [ ] [[round(d0*sqrt(h/h0), 2)]] mm
- [ ] [[round(d0 + (h0 - h), 2)]] mm
Why: Volume constancy: D² h = D₀² h₀.

### A metal has K = [[k]] MPa and n = [[n]]. What is the average flow stress from 0 to strain [[e]]?
Given: k = one of 530, 600, 760; n = one of 0.15, 0.2, 0.26; e = one of 0.3, 0.5, 0.8, 1
- [x] [[round(k*e^n/(1 + n), 1)]] MPa
- [ ] [[round(k*e^n, 1)]] MPa
- [ ] [[round(k*e^n/n, 1)]] MPa
- [ ] [[round(k*e/(1 + n), 1)]] MPa
Why: Ȳ = Kεⁿ/(1 + n).

### At the end of upsetting, flow stress is [[y]] MPa, diameter [[d]] mm, height [[h]] mm, μ = [[mu]]. What is the forging force?
Given: y = one of 300, 400, 500, 600; d = one of 40, 60, 80; h = one of 20, 30, 40; mu = one of 0.05, 0.1, 0.2
- [x] [[round((1 + 0.4*mu*d/h)*y*pi*d^2/4/1000, 1)]] kN
- [ ] [[round(y*pi*d^2/4/1000, 1)]] kN
- [ ] [[round((1 + 0.4*mu*h/d)*y*pi*d^2/4/1000, 1)]] kN
- [ ] [[round((1 + 0.4*mu*d/h)*y*pi*d/1000, 2)]] kN
Why: K_f = [[round(1 + 0.4*mu*d/h, 4)]]; A = [[round(pi*d^2/4, 1)]] mm².

### Why are forged parts stronger than machined-from-bar parts?
- [x] Grain flow follows the part's contour
- [ ] They're heavier
- [ ] They're always hardened
- [ ] They have no surface
Why: No cut grain ends at critical sections.

### What is hot working?
- [x] Deforming above the recrystallisation temperature
- [ ] Deforming at room temperature
- [ ] Deforming above melting point
- [ ] Heat treatment only
Why: Roughly 0.5–0.75 T_m.

### What is a drawback of hot working?
- [x] Oxide scale and poorer tolerances
- [ ] High forces
- [ ] Strain hardening
- [ ] Low ductility
Why: Surfaces oxidise; parts shrink on cooling.

### What is an advantage of cold working?
- [x] Better accuracy and finish, plus strengthening from strain hardening
- [ ] Lower forces
- [ ] Unlimited deformation
- [ ] No tooling
Why: E.g. cold-headed bolts.

### What is open-die forging used for?
- [x] Simple shapes and very large parts
- [ ] Precise small gears
- [ ] Sheet parts
- [ ] Wire
Why: Flat dies, manipulation between blows.

### What does the strain-hardening exponent n describe?
- [x] How quickly flow stress rises with strain
- [ ] Melting point
- [ ] Elastic modulus
- [ ] Friction
Why: σ = Kεⁿ.

### Why does friction raise forging force?
- [x] It resists outward metal flow at the die faces
- [ ] It cools the metal
- [ ] It reduces the area
- [ ] It doesn't
Why: Shape factor K_f.

### What is upsetting?
- [x] Compressing a bar end to increase its diameter, e.g. bolt heads
- [ ] Cutting
- [ ] Bending
- [ ] Rolling
Why: Heading.

### How do hammers and presses differ?
- [x] Hammers deliver energy by impact; presses apply force by squeezing
- [ ] They're the same
- [ ] Presses only work cold
- [ ] Hammers can't forge steel
Why: Rate and control differ.

### Why does hot-working flow stress depend on strain rate?
- [x] At high temperature, faster deformation resists flow more
- [ ] It doesn't
- [ ] Because of strain hardening
- [ ] Because of friction
Why: σ = C·(strain rate)^m.
