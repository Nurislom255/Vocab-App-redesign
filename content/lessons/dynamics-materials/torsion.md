---
title: Torsion
word: torque
week: 11
topic: Torsion
tier: full
minutes: 7
---
## Core idea

Shafts in motors, gearboxes, drills and wheelchairs carry **torque**: a twisting moment. Twisting produces **shear stress** that is zero at the centre and largest at the surface, and the shaft twists through an angle. Long bones are twisted too: a skiing fall often snaps the tibia in a spiral, the signature of torsion.

## Shear stress in a circular shaft

$$\tau = \frac{T\rho}{J}, \qquad \tau_{max} = \frac{T c}{J}$$
ρ is the distance from the centre, c the outer radius, and J the **polar moment of inertia** (of area):

- Solid shaft: $J = \frac{\pi c^4}{2} = \frac{\pi d^4}{32}$, so $\tau_{max} = \frac{16T}{\pi d^3}$.
- Hollow shaft: $J = \frac{\pi}{2}(c_o^4 - c_i^4)$.

Because stress near the centre is low, **hollow shafts** use material much more efficiently: a tube can be almost as strong as a solid bar at a fraction of the mass. Bones are hollow for the same reason.

## Angle of twist

$$\phi = \frac{T L}{G J}$$
in radians, with G the shear modulus. GJ is the **torsional rigidity**. For segments, add them.

## Power transmission

$$P = T\omega = T \times \frac{2\pi n}{60}$$
(P in W, T in N·m, n in rpm). For a given power, faster shafts carry less torque and can be thinner: motors run fast and gearboxes reduce speed to increase torque.

## Design

Choose d so τ_max ≤ τ_allow: $d = \sqrt[3]{\frac{16T}{\pi\tau_{allow}}}$, then check twist (stiffness may govern). Keyways and shoulders concentrate stress.

## Why torsion causes spiral fractures

Pure torsion creates maximum tensile stress on planes at **45°** to the axis (week 13). Brittle materials, like chalk or bone, crack along that helix: a spiral fracture. Ductile materials fail by shear across the section.

## Example

A 2 kW motor at 1450 rpm: ω = 151.8 rad/s, T = 2000/151.8 ≈ 13.2 N·m. With τ_allow = 40 MPa: d = ∛(16 × 13,200/(π × 40)) ≈ 11.9 mm; choose 12 mm.

## Recap

- τ = Tρ/J; τ_max = 16T/(πd³) for solid shafts.
- J = πd⁴/32 solid; π/32 (D⁴ − d⁴) hollow; hollow is efficient.
- φ = TL/(GJ).
- P = Tω; torsion fails brittle materials at 45° (spiral fractures).

## Check yourself

### Where is shear stress largest in a twisted shaft?
- [ ] At the centre
- [x] At the outer surface
- [ ] Uniform everywhere
Why: τ ∝ ρ.

### For a given power, what happens to torque if shaft speed doubles?
- [x] It halves
- [ ] It doubles
- [ ] It stays the same
Why: P = Tω.

## Final test

### A solid shaft of diameter [[d]] mm carries [[T]] N·m. What is the maximum shear stress?
Given: d = 10..60 step 5; T = 10..1000 step 10
- [x] [[round(16*T*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(32*T*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(16*T/(pi*d^3), 5)]] MPa
- [ ] [[round(T*1000/(pi*d^2/4), 2)]] MPa
Why: $\tau = 16T/(\pi d^3) = 16 \times [[T*1000]]/(\pi \times [[d]]^3)$ N/mm².

### What is J for a hollow shaft with D = [[D]] mm and d = [[d]] mm?
Given: D = 20..80 step 10; k = one of 0.5, 0.6, 0.7, 0.8; d = D*k
- [x] [[round(pi*(D^4 - d^4)/32, 0)]] mm⁴
- [ ] [[round(pi*(D^4 - d^4)/64, 0)]] mm⁴
- [ ] [[round(pi*(D - d)^4/32, 0)]] mm⁴
- [ ] [[round(pi*D^4/32, 0)]] mm⁴
Why: $J = \pi(D^4 - d^4)/32$.

### A [[P]] kW motor runs at [[n]] rpm. What torque does it deliver?
Given: P = one of 0.5, 1, 2, 5, 10, 20; n = one of 500, 750, 1000, 1450, 2900, 3000
- [x] [[round(P*1000/(2*pi*n/60), 2)]] N·m
- [ ] [[round(P*1000/n, 3)]] N·m
- [ ] [[round(P*1000*2*pi*n/60, 0)]] N·m
- [ ] [[round(P*60/(2*pi*n), 4)]] N·m
Why: $T = P/\omega = [[P*1000]]/(2\pi \times [[n]]/60)$.

### A steel shaft (G = 80 GPa), d = [[d]] mm, L = [[L]] m, carries [[T]] N·m. What is the angle of twist?
Given: d = 20..60 step 5; L = one of 0.5, 1, 1.5, 2; T = 50..500 step 50
- [x] [[round(T*1000*L*1000/(80000*pi*d^4/32)*180/pi, 3)]]°
- [ ] [[round(T*1000*L*1000/(80000*pi*d^4/32), 4)]]°
- [ ] [[round(T*1000*L*1000/(80000*pi*d^4/64)*180/pi, 3)]]°
- [ ] [[round(T*L/(80*d), 3)]]°
Why: $\phi = TL/(GJ)$ in radians, × 180/π.

### What diameter of solid shaft keeps τ ≤ [[t]] MPa under [[T]] N·m?
Given: t = one of 30, 40, 50, 60, 80; T = 10..500 step 10
- [x] [[round((16*T*1000/(pi*t))^(1/3), 2)]] mm
- [ ] [[round((32*T*1000/(pi*t))^(1/3), 2)]] mm
- [ ] [[round(sqrt(16*T*1000/(pi*t)), 2)]] mm
- [ ] [[round(16*T*1000/(pi*t), 0)]] mm
Why: $d = \sqrt[3]{16T/(\pi\tau)}$.

### What is torque?
- [x] A twisting moment about an axis
- [ ] An axial force
- [ ] A bending stress
- [ ] Power
Why: Measured in N·m.

### What is the polar moment of inertia J?
- [x] A section property describing resistance to twisting
- [ ] Mass times radius squared
- [ ] The shaft's length
- [ ] Its density
Why: J = πd⁴/32 for a solid circle.

### Why are hollow shafts efficient?
- [x] Material near the centre carries little stress, so removing it saves mass with little strength loss
- [ ] They are stiffer than solid ones of the same diameter
- [ ] They are cheaper to drill
- [ ] They have no shear stress
Why: Most stress is near the surface.

### What is torsional rigidity?
- [x] GJ: resistance to angle of twist
- [ ] EA
- [ ] EI
- [ ] T/P
Why: φ = TL/(GJ).

### Why do bones break in a spiral under twisting?
- [x] Maximum tension acts on 45° planes, and bone is weaker in tension
- [ ] Bones are hollow
- [ ] Muscles pull in spirals
- [ ] Bone is ductile
Why: Brittle torsion failure.

### How does a gearbox help a fast motor drive a slow load?
- [x] It reduces speed and increases torque for the same power
- [ ] It increases power
- [ ] It removes torque
- [ ] It increases speed and torque
Why: P = Tω (less losses).

### How does τ vary across a solid shaft?
- [x] Linearly from zero at the centre to maximum at the surface
- [ ] Uniformly
- [ ] Maximum at the centre
- [ ] As a parabola
Why: τ = Tρ/J.

### What does the angle of twist depend on?
- [x] Torque, length, shear modulus and J
- [ ] Only torque
- [ ] Only material
- [ ] Only length
Why: φ = TL/(GJ).

### Why might stiffness govern shaft design instead of strength?
- [x] Too much twist can misalign gears or cause vibration even when stress is safe
- [ ] Stiffness never matters
- [ ] Strength is always lower
- [ ] Shafts don't twist
Why: Check both.

### What is the relation between power, torque and speed?
- [x] P = Tω
- [ ] P = T/ω
- [ ] P = Tω²
- [ ] P = T + ω
Why: ω in rad/s.
