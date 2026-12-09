---
title: Thermal and flow simulation
word: heat transfer
week: 12
topic: Thermal and flow simulation
tier: full
minutes: 7
---
## Core idea

Electronics overheat, motors need cooling, moulds must cool evenly, and pipes must carry enough flow. CAD-integrated **thermal** and **flow (CFD)** simulation answers "how hot?" and "how fast?" before a prototype exists.

## Heat transfer modes

- **Conduction** through solids: $Q = \frac{kA\,\Delta T}{L}$ (k: thermal conductivity; copper ≈ 400, aluminium ≈ 200, steel ≈ 50, plastics ≈ 0.2 W/m·K).
- **Convection** from a surface to a fluid: $Q = hA\,(T_s - T_\infty)$. h ≈ 5–10 W/m²·K natural air, 25–250 forced air, 500–10,000 water.
- **Radiation**: $Q = \varepsilon\sigma A (T_s^4 - T_{surr}^4)$ (absolute temperatures); significant at high temperature or in still air.

**Thermal resistance** R = ΔT/Q (K/W): conduction L/(kA), convection 1/(hA). Resistances in series add, like electrical resistors: junction → case → heat sink → air.

## Thermal study setup

- Materials with conductivity (and specific heat for transient studies).
- **Heat loads**: heat power (W) from components, heat flux, fixed temperatures.
- **Convection** coefficients on exposed faces, radiation where needed.
- **Steady-state** (final temperatures) or **transient** (how temperatures change over time).
- Thermal results can feed a structural study (**thermal stress**).

## Flow simulation (CFD)

CFD solves the fluid equations (Navier–Stokes) on a mesh of the fluid region:
- **Internal flow** (pipes, valves, manifolds, enclosures with fans) or **external** (air over a product).
- Boundary conditions: inlet velocity or flow rate, outlet pressure, walls (with roughness), fans (fan curves).
- Results: velocity, pressure drop, temperature, flow trajectories.
- **Reynolds number** $Re = \frac{\rho v D}{\mu}$ tells laminar (< 2300 in pipes) from turbulent flow.
- Conjugate heat transfer couples solids and fluid (e.g. an electronics box with a fan).

## Example

A 20 W motor driver on an aluminium heat sink (R_sink = 2.5 K/W) with a 0.5 K/W pad, in 40 °C air: temperature rise = 20 × 3 = 60 K → 100 °C at the base. The limit is 85 °C, so a fan is added (R_sink → 1.2 K/W): rise 34 K → 74 °C.

## Recap

- Conduction kAΔT/L; convection hAΔT; radiation εσA(T⁴ − T⁴).
- Thermal resistances add in series; ΔT = Q × R.
- Thermal studies: heat loads, convection, steady vs transient; feed thermal stress.
- CFD: inlets/outlets/walls/fans; pressure drop; Re; conjugate heat transfer.

## Check yourself

### Which mode of heat transfer occurs through a solid wall?
- [x] Conduction
- [ ] Convection
- [ ] Radiation only
Why: Q = kAΔT/L.

### What does a transient thermal study show?
- [ ] Only final temperatures
- [x] How temperatures change over time
- [ ] Fluid velocity
Why: Needs specific heat and density.

## Final test

### A [[P]] W device sits on thermal resistances of [[a]] K/W and [[b]] K/W in series, in [[T]] °C air. What is its temperature?
Given: P = one of 5, 10, 20, 40; a = one of 0.2, 0.5, 1; b = one of 1, 1.5, 2.5, 4; T = one of 25, 40
- [x] [[round(T + P*(a + b), 1)]] °C
- [ ] [[round(P*(a + b), 1)]] °C
- [ ] [[round(T + P*a*b/(a + b), 2)]] °C
- [ ] [[round(T + (a + b)/P, 2)]] °C
Why: $T + Q(R_1 + R_2) = [[T]] + [[P]] \times [[a + b]]$.

### A [[L]] mm thick [[pick(m, "aluminium (k = 200)", "steel (k = 50)", "plastic (k = 0.2)")]] wall, area [[A]] cm², has ΔT = [[d]] K. What heat flows?
Given: L = one of 2, 5, 10; m = 0..2; A = one of 10, 25, 50, 100; d = one of 5, 10, 20
- [x] [[round(pick(m, 200, 50, 0.2)*A/10000*d/(L/1000), 2)]] W
- [ ] [[round(pick(m, 200, 50, 0.2)*A*d/L, 1)]] W
- [ ] [[round(pick(m, 200, 50, 0.2)*A/10000*d*L/1000, 6)]] W
- [ ] [[round(pick(m, 200, 50, 0.2)*d/(L/1000), 0)]] W
Why: $kA\Delta T/L$ with A = [[A/10000]] m², L = [[L/1000]] m.

### A [[A]] cm² surface at [[Ts]] °C is cooled by air at [[Ta]] °C with h = [[h]] W/m²·K. What heat does it lose?
Given: A = one of 50, 100, 200, 500; Ts = 50..90 step 10; Ta = one of 20, 25, 30; h = one of 10, 25, 50, 100
- [x] [[round(h*A/10000*(Ts - Ta), 2)]] W
- [ ] [[round(h*A*(Ts - Ta), 0)]] W
- [ ] [[round(h*A/10000*Ts, 2)]] W
- [ ] [[round(h*(Ts - Ta), 1)]] W
Why: $hA(T_s - T_\infty)$.

### Water (ρ = 1000 kg/m³, µ = 0.001 Pa·s) flows at [[v]] m/s in a [[D]] mm pipe. What is Re, and is the flow laminar?
Given: v = one of 0.01, 0.02, 0.05, 0.5, 1, 2; D = one of 10, 15, 25, 50
- [x] [[round(1000*v*D/1000/0.001, 0)]], [[if(1000*v*D/1000/0.001 < 2300, "laminar", "turbulent")]]
- [ ] [[round(1000*v*D/0.001, 0)]], [[if(1000*v*D/0.001 < 2300, "laminar", "turbulent")]]
- [ ] [[round(1000*v*D/1000/0.001, 0)]], [[if(1000*v*D/1000/0.001 < 2300, "turbulent", "laminar")]]
Why: $Re = \rho v D/\mu$ with D in metres.

### A heat sink has R = [[r]] K/W. The device makes [[P]] W and must stay below [[Tm]] °C in [[T]] °C air. Does it pass?
Given: r = one of 0.8, 1.2, 2, 2.5, 4; P = one of 5, 10, 20, 30; Tm = one of 85, 100, 125; T = one of 25, 40
Require: abs(T + P*r - Tm) > 0.5
- [x] [[round(T + P*r, 1)]] °C, [[if(T + P*r < Tm, "passes", "fails")]]
- [ ] [[round(T + P*r, 1)]] °C, [[if(T + P*r < Tm, "fails", "passes")]]
- [ ] [[round(P*r, 1)]] °C, [[if(P*r < Tm, "passes", "fails")]]
Why: $[[T]] + [[P]] \times [[r]]$ vs [[Tm]] °C.

### What is convection?
- [x] Heat transfer between a surface and a moving fluid
- [ ] Heat transfer through a solid
- [ ] Heat transfer by electromagnetic waves
- [ ] A type of FEA mesh
Why: Q = hAΔT.

### What is thermal resistance?
- [x] Temperature difference per watt of heat flow, K/W
- [ ] Electrical resistance
- [ ] Heat capacity
- [ ] Conductivity
Why: R = ΔT/Q.

### Which material conducts heat best?
- [x] Copper
- [ ] Steel
- [ ] Plastic
- [ ] Air
Why: k ≈ 400 W/m·K.

### What does CFD stand for?
- [x] Computational fluid dynamics
- [ ] Central force design
- [ ] Computer finite drawing
- [ ] Constant flow distribution
Why: Solves the Navier–Stokes equations.

### What does the Reynolds number indicate?
- [x] Whether flow is laminar or turbulent
- [ ] Temperature
- [ ] Pressure
- [ ] Material strength
Why: Below ~2300 in pipes = laminar.

### What is conjugate heat transfer?
- [x] Simulating heat flow in solids and fluids together
- [ ] Only conduction
- [ ] Only radiation
- [ ] A cooling fan
Why: e.g. an electronics box with airflow.

### How much better is forced air than natural convection, roughly?
- [x] Several times to tens of times higher h
- [ ] The same
- [ ] Worse
- [ ] A million times
Why: 5–10 vs 25–250 W/m²·K.

### What can thermal results feed into?
- [x] A structural study of thermal stress
- [ ] A drawing border
- [ ] A BOM
- [ ] A rendering only
Why: Expansion causes stress.

### What boundary conditions does an internal CFD study need?
- [x] Inlet flow or velocity, outlet pressure and walls
- [ ] Only gravity
- [ ] Only material
- [ ] Only mesh size
Why: Plus fans where present.

### When does radiation matter most?
- [x] At high temperatures or in still air
- [ ] Never
- [ ] Only under water
- [ ] Only at low temperatures
Why: It grows with T⁴.
