---
title: Shafts
word: critical speed
week: 5
topic: Shafts
tier: full
minutes: 9
---
## Core idea

A shaft carries gears, pulleys and bearings and transmits **torque** while being **bent** by the forces on those parts. Shaft design means choosing a layout, a material and diameters so the shaft doesn't yield, doesn't fail in fatigue, doesn't deflect too much at gears and bearings, and doesn't spin near a speed where it would resonate.

## Power, torque and speed

P = T·ω, with ω = 2πn/60 (n in rpm). So T = 9550 · P(kW) / n(rpm) N·m. A 15 kW motor at 1450 rpm gives 98.8 N·m.

## Layout

- Use **shoulders** to locate parts axially, with fillets to limit stress concentrations; retaining rings, keys (week 6) and press fits hold parts.
- Keep shafts short; put gears close to bearings to reduce bending.
- Two bearings support a shaft: one fixed axially, one free to float, to allow thermal expansion.

## Stress and diameter

At a critical section, bending moment M (fully reversed as the shaft rotates) and steady torque T give σ_a = K_f·32M/(πd³) and τ_m = K_fs·16T/(πd³). Using von Mises and Goodman (weeks 3–4), the **DE-Goodman** equation gives:

d = { (16n/π) [ 2K_f M / S_e + √3 · K_fs T / S_ut ] }^(1/3)

(for fully reversed bending and steady torsion). For a quick static check, σ' = √(σ² + 3τ²) ≤ S_y/n.

## Deflection

Gears need small slopes and deflections to mesh properly (typically deflection < 0.13 mm at spur gears, slope < 0.0005 rad); bearings have slope limits too (about 0.001 rad for cylindrical roller bearings). For a simply supported shaft with a central load F: y_max = F·L³ / (48·E·I), where I = πd⁴/64.

## Critical speed

A rotating shaft whirls violently at its **critical speed**, the natural bending frequency. With static deflection δ under its own loads (Rayleigh's simple estimate for one mass): ω_c = √(g/δ). Keep the operating speed well away (below about half, or well above with care).

## Example

F = 2 kN at the centre of a 400 mm steel shaft (E = 207 GPa), d = 35 mm: I = π·35⁴/64 = 73 662 mm⁴; y = 2000·400³/(48·207 000·73 662) = 0.175 mm. Critical speed ω_c = √(9810/0.175) = 237 rad/s ≈ 2260 rpm (if the load were a mass of the same weight).

## Recap

- T = 9550 P/n; bending fully reversed, torque usually steady.
- Layout: shoulders + fillets, short shafts, one fixed and one floating bearing.
- DE-Goodman for diameter; σ' = √(σ² + 3τ²) for static check.
- y = FL³/(48EI), I = πd⁴/64; limits at gears and bearings.
- ω_c = √(g/δ); stay well away from it.

## Check yourself

### Why is the bending stress in a rotating shaft fully reversed?
- [x] Each point on the surface moves from the tension side to the compression side every turn
- [ ] The load changes direction
- [ ] The torque reverses
Why: The load is fixed in space while the shaft turns.

### Why should one bearing float axially?
- [x] To allow thermal expansion without loading the bearings
- [ ] To reduce cost
- [ ] To increase stiffness
Why: Two fixed bearings would fight expansion.

## Final test

### A motor delivers [[p]] kW at [[n]] rpm. What torque does the shaft carry?
Given: p = one of 1.5, 4, 7.5, 15, 22, 45; n = one of 720, 960, 1450, 2900
- [x] [[round(9550*p/n, 2)]] N·m
- [ ] [[round(p*1000/n, 2)]] N·m
- [ ] [[round(9550*n/p, 0)]] N·m
- [ ] [[round(p*n/9550, 3)]] N·m
Why: T = 9550 P/n.

### A simply supported steel shaft (E = 207 GPa) of length [[l]] mm and diameter [[d]] mm carries [[f]] kN at mid-span. What is the maximum deflection?
Given: l = one of 300, 400, 500, 600; d = one of 25, 30, 40, 50; f = one of 1, 2, 5
- [x] [[round(f*1000*l^3/(48*207000*pi*d^4/64), 4)]] mm
- [ ] [[round(f*1000*l^3/(3*207000*pi*d^4/64), 4)]] mm
- [ ] [[round(f*1000*l^3/(48*207000*pi*d^4/32), 4)]] mm
- [ ] [[round(f*1000*l^2/(48*207000*pi*d^4/64), 6)]] mm
Why: y = FL³/(48EI), I = πd⁴/64 = [[round(pi*d^4/64, 0)]] mm⁴.

### A shaft's static deflection under its masses is [[dl]] mm. Using ω = √(g/δ), what is its critical speed in rpm?
Given: dl = one of 0.05, 0.1, 0.2, 0.5, 1
- [x] [[round(sqrt(9.81/(dl/1000))*60/(2*pi), 0)]] rpm
- [ ] [[round(sqrt(9.81/(dl/1000)), 1)]] rpm
- [ ] [[round(sqrt(9.81/dl)*60/(2*pi), 1)]] rpm
- [ ] [[round(9.81/(dl/1000)*60/(2*pi), 0)]] rpm
Why: ω = √(9.81/[[dl/1000]]) rad/s, × 60/(2π).

### A shaft surface has M = [[m]] N·m and T = [[t]] N·m, diameter [[d]] mm (no notches). S_y = [[sy]] MPa. What is the static von Mises factor of safety?
Given: m = one of 100, 200, 300; t = one of 100, 200, 400; d = one of 25, 30, 40; sy = one of 350, 420, 530
- [x] [[round(sy/sqrt((32*m*1000/(pi*d^3))^2 + 3*(16*t*1000/(pi*d^3))^2), 3)]]
- [ ] [[round(sy/sqrt((32*m*1000/(pi*d^3))^2 + (16*t*1000/(pi*d^3))^2), 3)]]
- [ ] [[round(sy/(32*m*1000/(pi*d^3)), 3)]]
- [ ] [[round(sy/sqrt((16*m*1000/(pi*d^3))^2 + 3*(32*t*1000/(pi*d^3))^2), 3)]]
Why: σ = [[round(32*m*1000/(pi*d^3), 2)]] MPa, τ = [[round(16*t*1000/(pi*d^3), 2)]] MPa; σ' = √(σ² + 3τ²).

### A shaft runs at [[n]] rpm and its critical speed is [[c]] rpm. What is the ratio, and is it below the guideline of 0.5?
Given: n = one of 600, 1000, 1450, 2900; c = one of 1500, 2500, 4000, 6000
- [x] [[round(n/c, 3)]]; [[if(n/c < 0.5, "yes", "no")]]
- [ ] [[round(n/c, 3)]]; [[if(n/c < 0.5, "no", "yes")]]
- [ ] [[round(c/n, 3)]]; [[if(n/c < 0.5, "yes", "no")]]
- [ ] [[c - n]]; [[if(n/c < 0.5, "yes", "no")]]
Why: [[n]] ÷ [[c]].

### What loads does a typical transmission shaft carry?
- [x] Bending from gear and pulley forces plus torque
- [ ] Only axial tension
- [ ] Only torque
- [ ] No loads
Why: Combined loading.

### What is critical speed?
- [x] The speed at which the shaft resonates in bending and whirls
- [ ] The maximum motor speed
- [ ] The speed at which bearings fail
- [ ] The speed at maximum torque
Why: Equal to its natural frequency.

### Why place gears close to bearings?
- [x] To reduce bending moments and deflection
- [ ] To make assembly harder
- [ ] To raise critical speed by adding mass
- [ ] To lower torque
Why: Shorter lever arms.

### Why do gears need small shaft deflections?
- [x] Large deflections misalign the teeth, causing noise and wear
- [ ] Gears can't carry torque otherwise
- [ ] Deflection raises speed
- [ ] It reduces cost
Why: Typically < 0.13 mm.

### What do shaft shoulders do?
- [x] Locate parts such as bearings and gears axially
- [ ] Reduce torque
- [ ] Increase critical speed only
- [ ] Remove stress concentrations
Why: They need fillets to limit K_t.

### Which failure mode usually governs shaft diameter?
- [x] Fatigue from fully reversed bending
- [ ] Static compression
- [ ] Buckling
- [ ] Corrosion
Why: Millions of rotations.

### How does deflection depend on diameter?
- [x] It falls with d⁴, so a slightly larger shaft is much stiffer
- [ ] It falls with d
- [ ] It rises with d
- [ ] It doesn't depend on d
Why: I = πd⁴/64.

### What is the formula for torque from power and speed?
- [x] T = P/ω, with ω = 2πn/60
- [ ] T = P·ω
- [ ] T = P·n
- [ ] T = ω/P
Why: T = 9550 P/n in N·m with kW and rpm.

### What holds gears on shafts besides shoulders?
- [x] Keys, retaining rings and press fits
- [ ] Only glue
- [ ] Bearings
- [ ] Belts
Why: Axial and torsional location.

### Is the torque in a steadily running shaft usually alternating or steady?
- [x] Steady (mean stress)
- [ ] Fully reversed
- [ ] Zero
- [ ] Random
Why: Bending alternates; torque is steady.
