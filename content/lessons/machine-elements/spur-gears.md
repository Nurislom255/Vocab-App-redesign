---
title: Spur gears
word: module
week: 12
topic: Spur gears
tier: hard
minutes: 11
---
## Core idea

Gears transmit motion and torque between shafts at an exact speed ratio. **Spur gears** have straight teeth parallel to the axis: simple, efficient (~98–99% per mesh) but noisier than helical gears. Design covers the **geometry** that makes them mesh, the **forces** on the teeth, and two failure modes: tooth **bending** fatigue and surface **pitting** (contact fatigue).

## Geometry (metric)

- **Module** m = d/N (pitch diameter ÷ number of teeth), in mm. Standard modules: 1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8…
- Circular pitch p = π·m; addendum a = m; dedendum b = 1.25m; outside diameter d_o = d + 2m.
- **Pressure angle** φ = 20° (standard).
- Meshing gears must have the same module and pressure angle.
- Centre distance C = (d₁ + d₂)/2 = m(N₁ + N₂)/2.
- Ratio i = N₂/N₁ = n₁/n₂.
- Pinions with fewer than about 17 teeth (20°) suffer **undercutting** unless profile-shifted.
- **Contact ratio** (teeth in contact on average) should be at least 1.2; typical 1.4–1.8.

## Forces

Pitch-line velocity v = π·d·n/60 (m/s with d in m, n in rpm).

- Tangential (transmitted) load W_t = P/v = 2T/d.
- Radial load W_r = W_t·tan φ.
- Total W = W_t/cos φ.

## Bending stress (Lewis and AGMA)

**Lewis equation**: σ = W_t/(F·m·Y), with face width F (typically 3p to 5p, i.e. ~9m–15m) and Lewis form factor Y (≈ 0.30 for 20 teeth, 0.35 for 30, 0.41 for 60). A **dynamic factor** accounts for impact at speed: K_v = (6.1 + v)/6.1 for cut teeth, so σ = K_v·W_t/(F·m·Y).

AGMA's full method multiplies by factors for overload, size, load distribution and rim thickness, uses a geometry factor J instead of Y, and compares with bending strength adjusted for life and reliability.

## Contact (pitting) stress

Hertzian contact between the curved tooth flanks: σ_c ∝ √(W_t/(F·d₁·I)). Pitting usually limits gear size for hardened steels; surface hardening (case carburising, nitriding) raises the allowable contact stress greatly.

## Example

Pinion 20 teeth, m = 3 mm → d = 60 mm, 5 kW at 1500 rpm. v = π·0.06·1500/60 = 4.71 m/s. W_t = 5000/4.71 = 1061 N; W_r = 386 N. F = 36 mm, Y = 0.30, K_v = (6.1 + 4.71)/6.1 = 1.77: σ = 1.77·1061/(36·3·0.30) = 58 MPa.

## Recap

- m = d/N; p = πm; a = m; b = 1.25m; d_o = d + 2m; φ = 20°.
- C = m(N₁ + N₂)/2; i = N₂/N₁.
- v = πdn/60; W_t = P/v = 2T/d; W_r = W_t tan φ.
- Lewis σ = K_v W_t/(F m Y); K_v = (6.1 + v)/6.1.
- Pitting from contact stress; surface hardening helps.

## Check yourself

### What must two meshing gears share?
- [x] The same module and pressure angle
- [ ] The same number of teeth
- [ ] The same pitch diameter
Why: Otherwise the teeth don't fit.

### What is pitting?
- [x] Surface fatigue from repeated contact stress on the tooth flanks
- [ ] Tooth breakage from bending
- [ ] Corrosion only
Why: Hertzian contact fatigue.

## Final test

### A gear has [[n]] teeth and module [[m]] mm. What are its pitch diameter and outside diameter?
Given: n = 15..80; m = one of 1.5, 2, 2.5, 3, 4, 5
- [x] [[n*m]] mm and [[n*m + 2*m]] mm
- [ ] [[n*m]] mm and [[n*m + 2.5*m]] mm
- [ ] [[round(n/m, 2)]] mm and [[round(n/m + 2*m, 2)]] mm
- [ ] [[n*m]] mm and [[n*m - 2.5*m]] mm
Why: d = mN; d_o = d + 2m.

### A pinion with [[n1]] teeth meshes with a gear of [[n2]] teeth, module [[m]] mm. What are the centre distance and the speed ratio?
Given: n1 = 17..30; n2 = 35..100; m = one of 2, 2.5, 3, 4
- [x] [[m*(n1 + n2)/2]] mm; [[round(n2/n1, 3)]]
- [ ] [[m*(n1 + n2)]] mm; [[round(n2/n1, 3)]]
- [ ] [[m*(n2 - n1)/2]] mm; [[round(n1/n2, 3)]]
- [ ] [[m*(n1 + n2)/2]] mm; [[round(n1/n2, 3)]]
Why: C = m(N₁ + N₂)/2; i = N₂/N₁.

### A [[d]] mm pinion at [[n]] rpm transmits [[p]] kW. What are W_t and W_r (φ = 20°)?
Given: d = one of 40, 60, 80, 100, 120; n = one of 720, 960, 1450, 2900; p = one of 2, 5, 7.5, 15
- [x] W_t = [[round(p*1000/(pi*d/1000*n/60), 1)]] N, W_r = [[round(p*1000/(pi*d/1000*n/60)*tan(20*pi/180), 1)]] N
- [ ] W_t = [[round(p*1000/(pi*d/1000*n/60), 1)]] N, W_r = [[round(p*1000/(pi*d/1000*n/60)*sin(20*pi/180), 1)]] N
- [ ] W_t = [[round(p*1000/(d/1000*n/60), 1)]] N, W_r = [[round(p*1000/(d/1000*n/60)*tan(20*pi/180), 1)]] N
- [ ] W_t = [[round(p*1000/(pi*d/1000*n/60)*tan(20*pi/180), 1)]] N, W_r = [[round(p*1000/(pi*d/1000*n/60), 1)]] N
Why: v = πdn/60 = [[round(pi*d/1000*n/60, 3)]] m/s; W_t = P/v; W_r = W_t tan 20°.

### Pitch-line velocity is [[v]] m/s for cut teeth. What is the dynamic factor K_v?
Given: v = one of 1, 2.5, 4, 5, 8, 10, 15
- [x] [[round((6.1 + v)/6.1, 4)]]
- [ ] [[round(6.1/(6.1 + v), 4)]]
- [ ] [[round((3.05 + v)/3.05, 4)]]
- [ ] [[round(1 + v, 2)]]
Why: K_v = (6.1 + v)/6.1.

### W_t = [[wt]] N, face width [[f]] mm, module [[m]] mm, Y = [[y]] and K_v = [[kv]]. What is the Lewis bending stress?
Given: wt = one of 500, 1000, 2000, 3500; f = one of 20, 30, 40, 50; m = one of 2, 2.5, 3, 4; y = one of 0.3, 0.35, 0.41; kv = one of 1.2, 1.5, 1.8
- [x] [[round(kv*wt/(f*m*y), 2)]] MPa
- [ ] [[round(wt/(f*m*y), 2)]] MPa
- [ ] [[round(kv*wt/(f*m), 2)]] MPa
- [ ] [[round(kv*wt*y/(f*m), 2)]] MPa
Why: σ = K_v W_t/(F m Y).

### A gear has module [[m]] mm. What are its circular pitch, addendum and dedendum?
Given: m = one of 1, 1.5, 2, 2.5, 3, 4, 5, 6
- [x] [[round(pi*m, 3)]] mm, [[m]] mm, [[1.25*m]] mm
- [ ] [[round(pi*m, 3)]] mm, [[1.25*m]] mm, [[m]] mm
- [ ] [[round(m/pi, 3)]] mm, [[m]] mm, [[1.25*m]] mm
- [ ] [[2*m]] mm, [[m]] mm, [[1.5*m]] mm
Why: p = πm; a = m; b = 1.25m.

### What is the module of a gear?
- [x] Pitch diameter divided by number of teeth
- [ ] Number of teeth per mm
- [ ] The tooth height
- [ ] The face width
Why: m = d/N, in mm.

### What is the standard pressure angle?
- [x] 20°
- [ ] 45°
- [ ] 10°
- [ ] 30°
Why: 14.5° is an older standard.

### What causes undercutting?
- [x] Too few teeth on a pinion, so the cutter removes the tooth root
- [ ] Too many teeth
- [ ] Too large a module
- [ ] Poor lubrication
Why: Below about 17 teeth at 20°.

### What does the dynamic factor account for?
- [x] Extra loads from tooth impacts at speed due to errors
- [ ] Static load only
- [ ] Temperature
- [ ] Material strength
Why: Higher speed, higher factor.

### Why is contact ratio important?
- [x] More than one tooth pair sharing the load gives smoother, quieter running
- [ ] It sets the gear ratio
- [ ] It reduces the module
- [ ] It removes the need for lubrication
Why: Should be ≥ 1.2.

### How can a gear's pitting resistance be greatly increased?
- [x] Surface hardening such as carburising or nitriding
- [ ] Using a smaller module
- [ ] Reducing face width
- [ ] Removing lubrication
Why: Higher allowable contact stress.

### What does the radial force W_r do?
- [x] Pushes the gears apart, loading the shafts and bearings
- [ ] Transmits power
- [ ] Drives the gear around
- [ ] Nothing
Why: W_r = W_t tan φ.

### What is a typical spur gear mesh efficiency?
- [x] About 98–99%
- [ ] About 50%
- [ ] About 80%
- [ ] 100%
Why: Very efficient.
