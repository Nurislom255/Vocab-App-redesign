---
title: Belts, chains, clutches and brakes
word: belt tension
week: 14
topic: Flexible elements, clutches and brakes
tier: full
minutes: 9
---
## Core idea

**Belts** and **chains** transmit power between shafts that are far apart, cheaply and with some shock absorption. **Clutches** connect and disconnect a drive; **brakes** absorb energy to slow or hold a machine. All of them work through friction (except chains and toothed belts) and must be sized for torque, heat and wear.

## Belts

- **Flat** and **V-belts** grip by friction; V-belts wedge into grooves and grip much harder. **Synchronous (toothed)** belts don't slip and keep exact timing.
- Tight side tension F₁, slack side F₂. Power P = (F₁ − F₂)·v, with belt speed v = π·d·n/60.
- At the point of slipping (flat belt): F₁/F₂ = e^(f·θ), with friction coefficient f and wrap angle θ in radians on the smaller pulley. A V-belt uses an effective f/sin(β/2) (β = groove angle, ~38°), giving a much larger ratio.
- Wrap angle on the small pulley: θ = π − 2·asin((D − d)/(2C)).
- Belts need **initial tension**, a tensioner or adjustable centre distance; they slip under overload (a safety feature) and creep slightly (speed ratio ≈ D/d less ~1–2%).

## Chains

Roller chains run on sprockets: no slip, high loads, need lubrication and some slack. Chain speed v = N·p·n/60 (teeth × pitch × rpm). Few sprocket teeth cause **chordal action** (speed fluctuation); use at least ~17 teeth on the small sprocket. Select by power rating tables with service factors.

## Clutches

Friction **plate (disc) clutches**: torque capacity depends on the clamping force F, friction coefficient f, number of friction surfaces N and effective radius:
- Uniform wear (worn-in, usual design assumption): T = N·f·F·(D + d)/4.
- Uniform pressure (new): T = N·f·F·(D³ − d³)/(3(D² − d²)).
Other types: cone clutches, centrifugal clutches, one-way (overrunning) clutches, electromagnetic clutches.

## Brakes

Drum, disc and band brakes convert kinetic energy to heat. Energy to absorb: E = ½·m·v² (+ ½·I·ω² for rotating parts). Temperature rise of the brake mass: ΔT = E/(m_b·c). Band brake: like a flat belt, F₁/F₂ = e^(fθ), braking torque = (F₁ − F₂)·r. **Self-energising** designs use friction to help apply the brake (lower lever force, but risk of locking).

## Example

Flat belt, f = 0.3, θ = 2.8 rad: F₁/F₂ = e^0.84 = 2.32. Transmitting 5 kW at v = 15 m/s: F₁ − F₂ = 333 N → F₂ = 333/1.32 = 252 N, F₁ = 585 N.

## Recap

- Belts: P = (F₁ − F₂)v; F₁/F₂ = e^(fθ); V-belt effective friction higher; toothed belts don't slip.
- Chains: v = Npn/60; ≥17 teeth to limit chordal action.
- Plate clutch (uniform wear): T = N f F (D + d)/4.
- Brakes: E = ½mv²; ΔT = E/(m c); band brake uses e^(fθ).

## Check yourself

### Why does a V-belt transmit more power than a flat belt of similar size?
- [x] It wedges into the groove, raising the effective friction
- [ ] It's made of stronger material
- [ ] It runs slower
Why: Effective f = f/sin(β/2).

### Which drive keeps exact timing without slip?
- [x] A toothed (synchronous) belt or chain
- [ ] A flat belt
- [ ] A V-belt
Why: Positive engagement.

## Final test

### A flat belt has f = [[f]] and wrap angle [[t]] rad. What is the maximum ratio F₁/F₂ before slipping?
Given: f = one of 0.2, 0.25, 0.3, 0.35, 0.4; t = one of 2.5, 2.8, 3, 3.14
- [x] [[round(exp(f*t), 4)]]
- [ ] [[round(f*t, 3)]]
- [ ] [[round(1 + f*t, 3)]]
- [ ] [[round(exp(f/t), 4)]]
Why: F₁/F₂ = e^(fθ).

### A belt transmits [[p]] kW at [[v]] m/s with F₁/F₂ = [[r]]. What are F₁ and F₂?
Given: p = one of 2, 3, 5, 7.5, 10; v = one of 8, 10, 15, 20; r = one of 2, 2.5, 3, 4
- [x] F₁ = [[round(p*1000/v*r/(r - 1), 1)]] N, F₂ = [[round(p*1000/v/(r - 1), 1)]] N
- [ ] F₁ = [[round(p*1000/v, 1)]] N, F₂ = 0 N
- [ ] F₁ = [[round(p*1000/v*r, 1)]] N, F₂ = [[round(p*1000/v, 1)]] N
- [ ] F₁ = [[round(p*1000/v/(r - 1), 1)]] N, F₂ = [[round(p*1000/v*r/(r - 1), 1)]] N
Why: F₁ − F₂ = P/v = [[round(p*1000/v, 2)]] N and F₁ = [[r]]F₂.

### A plate clutch has [[n]] friction surfaces, f = [[f]], clamping force [[fc]] kN, outer diameter [[dd]] mm and inner [[d]] mm. Using uniform wear, what torque can it carry?
Given: n = 2..6; f = one of 0.25, 0.3, 0.35, 0.4; fc = one of 2, 3, 5, 8; dd = one of 200, 250, 300; d = one of 100, 120, 150
- [x] [[round(n*f*fc*1000*(dd + d)/4/1000, 2)]] N·m
- [ ] [[round(f*fc*1000*(dd + d)/4/1000, 2)]] N·m
- [ ] [[round(n*f*fc*1000*(dd + d)/2/1000, 2)]] N·m
- [ ] [[round(n*f*fc*1000*(dd - d)/4/1000, 2)]] N·m
Why: T = N f F (D + d)/4.

### A [[m]] kg vehicle brakes from [[v]] km/h to rest. How much energy must the brakes absorb, and by how much do [[mb]] kg of steel brake parts (c = 460 J/kg·K) heat up?
Given: m = one of 800, 1200, 1500, 2000; v = one of 30, 50, 80, 100; mb = one of 8, 12, 20
- [x] [[round(0.5*m*(v/3.6)^2/1000, 1)]] kJ; [[round(0.5*m*(v/3.6)^2/(mb*460), 1)]] K
- [ ] [[round(0.5*m*v^2/1000, 1)]] kJ; [[round(0.5*m*v^2/(mb*460), 1)]] K
- [ ] [[round(m*(v/3.6)^2/1000, 1)]] kJ; [[round(m*(v/3.6)^2/(mb*460), 1)]] K
- [ ] [[round(0.5*m*(v/3.6)^2/1000, 1)]] kJ; [[round(0.5*m*(v/3.6)^2/(m*460), 2)]] K
Why: v = [[round(v/3.6, 2)]] m/s; E = ½mv²; ΔT = E/(m_b c).

### A chain with pitch [[p]] mm runs on a [[n]]-tooth sprocket at [[r]] rpm. What is the chain speed?
Given: p = one of 12.7, 15.875, 19.05, 25.4; n = 15..30; r = one of 200, 500, 960, 1450
- [x] [[round(n*p*r/60/1000, 3)]] m/s
- [ ] [[round(n*p*r/1000, 1)]] m/s
- [ ] [[round(pi*n*p*r/60/1000, 3)]] m/s
- [ ] [[round(p*r/60/1000, 4)]] m/s
Why: v = N p n/60.

### What is the slack side of a belt?
- [x] The side with the lower tension
- [ ] The side with the higher tension
- [ ] The inside of the belt
- [ ] The belt's back
Why: Power comes from the tension difference.

### Why can belt slip be useful?
- [x] It protects the machine under overload
- [ ] It improves timing
- [ ] It increases power
- [ ] It removes the need for tension
Why: A built-in safety limit.

### What is chordal action in chain drives?
- [x] Speed fluctuation caused by the chain riding on a polygon of sprocket teeth
- [ ] Chain stretch
- [ ] Lubricant loss
- [ ] Tooth breakage
Why: Worse with few teeth.

### What does a one-way (overrunning) clutch do?
- [x] Transmits torque in one direction and freewheels in the other
- [ ] Engages only at high speed
- [ ] Works electrically
- [ ] Slips constantly
Why: e.g. bicycle freewheel.

### Why is the uniform-wear assumption used for clutch design?
- [x] It's conservative and represents a worn-in clutch
- [ ] It gives the highest torque
- [ ] New clutches always wear uniformly
- [ ] It removes friction
Why: Gives slightly lower torque than uniform pressure.

### Where does braking energy go?
- [x] Into heat in the brake parts
- [ ] Into the battery always
- [ ] Into sound only
- [ ] Nowhere
Why: Kinetic energy becomes heat.

### What is a self-energising brake?
- [x] One where friction helps pull the shoe tighter, reducing the required force
- [ ] An electrically powered brake
- [ ] A brake with no friction
- [ ] A brake that cools itself
Why: Risk of grabbing.

### Why do belts need initial tension?
- [x] So there is enough slack-side tension for friction to transmit torque
- [ ] To make them longer
- [ ] To stop them wearing
- [ ] To reduce power
Why: Without it they slip.

### Why do chains need lubrication?
- [x] To reduce wear in the pin–bushing joints
- [ ] To increase slip
- [ ] To add tension
- [ ] To reduce speed
Why: Wear causes chain elongation.

### What does wrap angle on the small pulley affect?
- [x] How much tension ratio, and so power, the belt can transmit
- [ ] The belt's colour
- [ ] The speed ratio only
- [ ] Nothing
Why: Appears in e^(fθ).
