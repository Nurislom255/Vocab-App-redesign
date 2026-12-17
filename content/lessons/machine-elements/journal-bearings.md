---
title: Journal bearings and lubrication
word: hydrodynamic lubrication
week: 11
topic: Journal bearings and lubrication
tier: full
minutes: 9
---
## Core idea

A **journal bearing** is a shaft (the journal) turning in a sleeve with a thin film of oil between them. When the shaft spins fast enough, it drags oil into a converging wedge and builds pressure that lifts the shaft off the sleeve completely: **hydrodynamic lubrication**. Then there is no metal contact, very little wear, and the bearing can last almost indefinitely. Engine crankshafts and large turbines run on them.

## Lubrication regimes

The **Stribeck curve** plots friction coefficient against the parameter μN/P (viscosity × speed / load per unit area):
- **Boundary** (low μN/P): surfaces touch; friction high (f ≈ 0.1); wear depends on surface films and additives.
- **Mixed**: partly supported by the film, partly by asperity contact.
- **Hydrodynamic** (thick film): full separation; friction very low (f ≈ 0.001–0.01), rising slowly with μN/P because of viscous shear.
Start-up and shut-down pass through the boundary regime, which is when most wear happens.

## Viscosity

Dynamic viscosity μ in Pa·s (or mPa·s = cP). It falls sharply with temperature, so a bearing that heats up loses film thickness. Oil grades (ISO VG 32, 46, 68…) give kinematic viscosity in mm²/s at 40 °C.

## Key quantities

- Projected pressure (unit load): P = W/(l·d), with load W, length l and diameter d. Typical limits 1–5 MPa.
- Radial clearance c (about 0.001 × r).
- **Petroff's equation** (lightly loaded, concentric journal): f = 2π² · (μN/P) · (r/c), with N in rev/s.
- **Sommerfeld number** S = (r/c)² · μN/P: the main design variable; charts (Raimondi–Boyd) give minimum film thickness, friction, flow and temperature rise from S and l/d.
- Friction torque T_f = f·W·r; power lost P_loss = 2π·T_f·N.

## Design practice

l/d between 0.5 and 1.5; check the minimum film thickness exceeds surface roughness by a margin (e.g. h_min > 5–10 µm); keep the temperature rise acceptable; feed oil through a groove in the unloaded region. Bearing materials (babbitt, bronze) are soft so that dirt embeds and the shaft isn't scored.

**Boundary-lubricated** bushings (sintered bronze with oil, PTFE composites) are designed with a **pV limit** (pressure × velocity) rather than film theory.

## Example

r = 25 mm, c = 0.025 mm, μ = 0.03 Pa·s, N = 30 rev/s, W = 5 kN, l = 50 mm: P = 5000/(50·50) = 2 MPa. μN/P = 0.03·30/2 000 000 = 4.5 × 10⁻⁷. Petroff f = 2π²·4.5×10⁻⁷·1000 = 0.0089. T_f = 0.0089·5000·0.025 = 1.11 N·m; loss = 2π·1.11·30 = 209 W.

## Recap

- Boundary → mixed → hydrodynamic along the Stribeck curve (μN/P).
- Viscosity falls with temperature.
- P = W/(ld); Petroff f = 2π²(μN/P)(r/c); S = (r/c)²μN/P.
- T_f = fWr; P_loss = 2πT_fN.
- l/d 0.5–1.5, h_min check, soft liners; pV limit for boundary bushings.

## Check yourself

### When does a journal bearing wear most?
- [x] During start-up and shut-down, in the boundary regime
- [ ] At full speed
- [ ] Never
Why: The film hasn't formed yet.

### What does the Sommerfeld number combine?
- [x] Clearance ratio, viscosity, speed and unit load
- [ ] Only speed and load
- [ ] Only viscosity
Why: S = (r/c)² μN/P.

## Final test

### A journal bearing carries [[w]] kN with diameter [[d]] mm and length [[l]] mm. What is the unit load?
Given: w = one of 2, 5, 10, 20; d = one of 40, 50, 60, 80; l = one of 30, 40, 50, 60
- [x] [[round(w*1000/(l*d), 3)]] MPa
- [ ] [[round(w*1000/(pi*l*d), 3)]] MPa
- [ ] [[round(w*1000/(l*d/2), 3)]] MPa
- [ ] [[round(w/(l*d), 5)]] MPa
Why: P = W/(ld).

### With μ = [[mu]] Pa·s, N = [[n]] rev/s, P = [[p]] MPa and r/c = [[rc]], what does Petroff's equation give for the friction coefficient?
Given: mu = one of 0.01, 0.02, 0.03, 0.05; n = one of 10, 20, 30, 50; p = one of 1, 2, 3, 4; rc = one of 500, 800, 1000, 1200
- [x] [[round(2*pi^2*mu*n/(p*1000000)*rc, 5)]]
- [ ] [[round(2*pi*mu*n/(p*1000000)*rc, 5)]]
- [ ] [[round(2*pi^2*mu*n/(p*1000000)/rc, 9)]]
- [ ] [[round(2*pi^2*mu*n/p*rc, 1)]]
Why: f = 2π²(μN/P)(r/c), with P in Pa.

### With μ = [[mu]] Pa·s, N = [[n]] rev/s, P = [[p]] MPa and r/c = [[rc]], what is the Sommerfeld number?
Given: mu = one of 0.01, 0.02, 0.03, 0.05; n = one of 10, 20, 30, 50; p = one of 1, 2, 3, 4; rc = one of 500, 800, 1000
- [x] [[round(rc^2*mu*n/(p*1000000), 4)]]
- [ ] [[round(rc*mu*n/(p*1000000), 6)]]
- [ ] [[round(rc^2*mu*n/p, 0)]]
- [ ] [[round(rc^2*p*1000000/(mu*n), 0)]]
Why: S = (r/c)² μN/P.

### A bearing with friction coefficient [[f]] carries [[w]] kN on a journal of radius [[r]] mm at [[n]] rev/s. What power is lost to friction?
Given: f = one of 0.002, 0.005, 0.01, 0.02; w = one of 2, 5, 10, 20; r = one of 20, 25, 30, 40; n = one of 10, 25, 50
- [x] [[round(2*pi*f*w*1000*r/1000*n, 2)]] W
- [ ] [[round(f*w*1000*r/1000*n, 2)]] W
- [ ] [[round(2*pi*f*w*1000*r*n, 0)]] W
- [ ] [[round(f*w*1000*n, 2)]] W
Why: T_f = fWr = [[round(f*w*1000*r/1000, 4)]] N·m; P = 2πT_fN.

### A bushing has a pV limit of [[lim]] MPa·m/s. Its pressure is [[p]] MPa and the sliding speed is [[v]] m/s. Is it within the limit?
Given: lim = one of 1.75, 2, 3.5; p = one of 0.5, 1, 2, 3; v = one of 0.5, 1, 1.5, 2
- [x] [[if(p*v <= lim, "Yes", "No")]]: pV = [[p*v]]
- [ ] [[if(p*v <= lim, "No", "Yes")]]: pV = [[p*v]]
- [ ] [[if(p + v <= lim, "Yes", "No")]]: pV = [[p + v]]
Why: Compare p × v with the limit.

### What is hydrodynamic lubrication?
- [x] A full oil film created by the journal's motion that separates the surfaces
- [ ] Oil pumped in under high pressure from outside
- [ ] Dry sliding
- [ ] Grease packing
Why: Pressure builds in a converging wedge.

### What does the Stribeck curve show?
- [x] Friction coefficient against μN/P across lubrication regimes
- [ ] Bearing life against load
- [ ] Viscosity against temperature
- [ ] Wear against time
Why: Boundary, mixed, hydrodynamic.

### How does oil viscosity change with temperature?
- [x] It falls sharply as temperature rises
- [ ] It rises with temperature
- [ ] It doesn't change
- [ ] It becomes zero at 40 °C
Why: Hot bearings have thinner films.

### Why are bearing liners like babbitt soft?
- [x] Dirt particles embed in them instead of scoring the shaft
- [ ] Soft materials carry more load
- [ ] They are cheaper only
- [ ] To increase friction
Why: Embeddability and conformability.

### What is a typical l/d ratio for journal bearings?
- [x] 0.5 to 1.5
- [ ] 5 to 10
- [ ] 0.01 to 0.1
- [ ] Exactly 3
Why: Balances load capacity and misalignment.

### Why must minimum film thickness exceed surface roughness?
- [x] Otherwise asperities touch and the bearing wears
- [ ] To increase friction
- [ ] It's irrelevant
- [ ] To raise temperature
Why: A safety margin of several microns.

### What does ISO VG 46 mean?
- [x] An oil with kinematic viscosity about 46 mm²/s at 40 °C
- [ ] An oil for 46 °C only
- [ ] 46 Pa·s
- [ ] A bearing size
Why: Viscosity grade.

### Why is the oil feed groove placed in the unloaded region?
- [x] So it doesn't break up the pressure film where load is carried
- [ ] To increase load
- [ ] For appearance
- [ ] To reduce flow
Why: The film builds on the loaded side.

### Where are journal bearings commonly used?
- [x] Engine crankshafts and large turbines
- [ ] Bicycle hubs
- [ ] Skateboard wheels
- [ ] Computer fans only
Why: High loads and long life.

### How are boundary-lubricated bushings designed?
- [x] Using a pressure × velocity (pV) limit
- [ ] With Petroff's equation
- [ ] With the Sommerfeld number
- [ ] With L10 life
Why: No full film forms.
