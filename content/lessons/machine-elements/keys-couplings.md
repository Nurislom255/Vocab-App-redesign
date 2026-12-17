---
title: Keys, splines and couplings
word: keyway
week: 6
topic: Keys, splines and couplings
tier: full
minutes: 8
---
## Core idea

Torque must pass from a shaft into a gear or pulley (the **hub**) and from one shaft to another. **Keys** and **splines** connect shafts to hubs; **couplings** connect shafts end to end while allowing for small misalignments. Each is sized so it fails, if anything, in a predictable and cheap way.

## Keys

A **parallel (square) key** sits half in a **keyway** in the shaft and half in the hub. Standard sizes depend on shaft diameter (e.g. 8 × 7 mm for a 22–30 mm shaft; ISO/DIN 6885). Other types: **Woodruff** (half-moon, self-aligning, for light loads and tapers), **taper** and **gib-head** keys.

The force on the key at the shaft surface: F = 2T/d. A key of width w, height h and length l can fail by:
- **Shear** across its width: τ = F/(w·l). Using S_sy = 0.577 S_y: n = 0.577 S_y·w·l / F.
- **Crushing (bearing)** on the side in contact (h/2 deep): σ = F/(l·h/2). n = S_y·l·h/(2F).

The key material is usually softer and cheaper than shaft and hub, so it fails first if overloaded. The keyway is a stress concentration in the shaft (K_t ≈ 2–3 for bending).

## Splines

Many key-like teeth machined around the shaft. They carry much more torque, centre the hub better, and allow axial sliding (e.g. gearbox shafts, drive shafts). Involute splines are standard.

## Other shaft–hub connections

**Press (interference) fits**, **shrink fits** (hub heated to expand), **taper locks** and keyless **clamping bushings**: no keyway, so less stress concentration, but more precise machining.

## Couplings

- **Rigid** (sleeve, flanged): need accurate alignment; act as one shaft.
- **Flexible**: accommodate angular, parallel and axial misalignment and damp shocks: jaw (elastomer spider), gear, disc, bellows, grid.
- **Universal (Cardan) joints**: large angles; a single joint gives non-uniform output speed, so they're used in pairs.
- Select by torque × **service factor** (1.0 for smooth electric motors, up to 2–3 for shock loads like crushers), speed, misalignment and bore size.

## Example

T = 200 N·m, d = 30 mm: F = 2·200 000/30 = 13 333 N. Key 8 × 7 mm, l = 40 mm, S_y = 350 MPa. Shear: τ = 13 333/(8·40) = 41.7 MPa → n = 202/41.7 = 4.8. Crushing: σ = 13 333/(40·3.5) = 95.2 MPa → n = 3.7.

## Recap

- Keys: F = 2T/d; shear τ = F/(wl), crushing σ = 2F/(lh); key fails first by design.
- Keyways raise shaft stress (K_t ≈ 2–3).
- Splines: more torque, centring, sliding.
- Press/shrink fits and clamping bushings: no keyway.
- Couplings: rigid vs flexible; U-joints in pairs; size with a service factor.

## Check yourself

### Why is a key usually made softer than the shaft and hub?
- [x] So it fails first, which is cheap and easy to replace
- [ ] To reduce weight
- [ ] Softer keys carry more torque
Why: A designed "fuse".

### Why use flexible couplings?
- [x] To allow small misalignments and absorb shocks
- [ ] To increase torque capacity beyond the shafts
- [ ] To lock shafts rigidly
Why: Perfect alignment is hard.

## Final test

### A [[d]] mm shaft transmits [[t]] N·m through a key. What force does the key carry at the shaft surface?
Given: d = one of 20, 25, 30, 40, 50; t = one of 50, 100, 200, 400, 800
- [x] [[round(2*t*1000/d, 1)]] N
- [ ] [[round(t*1000/d, 1)]] N
- [ ] [[round(t/d, 3)]] N
- [ ] [[round(4*t*1000/d, 1)]] N
Why: F = T/(d/2) = 2T/d.

### A key [[w]] mm wide and [[l]] mm long carries [[f]] N. S_y = [[sy]] MPa. What is the shear stress and the factor of safety (S_sy = 0.577 S_y)?
Given: w = one of 6, 8, 10, 12; l = one of 25, 30, 40, 50; f = one of 5000, 10000, 15000, 20000; sy = one of 300, 350, 420
- [x] [[round(f/(w*l), 2)]] MPa; n = [[round(0.577*sy/(f/(w*l)), 2)]]
- [ ] [[round(f/(w*l), 2)]] MPa; n = [[round(sy/(f/(w*l)), 2)]]
- [ ] [[round(2*f/(w*l), 2)]] MPa; n = [[round(0.577*sy/(2*f/(w*l)), 2)]]
- [ ] [[round(f/(w*l*2), 2)]] MPa; n = [[round(0.577*sy/(f/(w*l*2)), 2)]]
Why: τ = F/(wl).

### A key [[h]] mm high and [[l]] mm long carries [[f]] N. S_y = [[sy]] MPa. What is the bearing (crushing) stress and the factor of safety?
Given: h = one of 6, 7, 8, 10; l = one of 25, 30, 40, 50; f = one of 5000, 10000, 15000; sy = one of 300, 350, 420
- [x] [[round(2*f/(l*h), 2)]] MPa; n = [[round(sy*l*h/(2*f), 2)]]
- [ ] [[round(f/(l*h), 2)]] MPa; n = [[round(sy*l*h/f, 2)]]
- [ ] [[round(2*f/(l*h), 2)]] MPa; n = [[round(0.577*sy*l*h/(2*f), 2)]]
- [ ] [[round(4*f/(l*h), 2)]] MPa; n = [[round(sy*l*h/(4*f), 2)]]
Why: Contact area is l × h/2.

### A key [[w]] mm wide carries [[f]] N. S_y = [[sy]] MPa. What key length gives a shear factor of safety of [[n]]?
Given: w = one of 6, 8, 10; f = one of 8000, 12000, 16000; sy = one of 300, 350; n = one of 2, 2.5, 3
- [x] [[round(n*f/(0.577*sy*w), 2)]] mm
- [ ] [[round(n*f/(sy*w), 2)]] mm
- [ ] [[round(f/(0.577*sy*w), 2)]] mm
- [ ] [[round(n*f*w/(0.577*sy), 1)]] mm
Why: l = nF/(0.577 S_y w).

### A coupling is rated [[r]] N·m. The drive delivers [[t]] N·m with a service factor of [[sf]]. Is it adequate?
Given: r = one of 250, 400, 630, 1000; t = one of 150, 200, 300, 400; sf = one of 1, 1.5, 2, 2.5
- [x] [[if(r >= t*sf, "Yes", "No")]]: required [[t*sf]] N·m
- [ ] [[if(r >= t*sf, "No", "Yes")]]: required [[t*sf]] N·m
- [ ] [[if(r >= t, "Yes", "No")]]: required [[t]] N·m
- [ ] [[if(r >= t*sf, "Yes", "No")]]: required [[round(t/sf, 1)]] N·m
Why: Required rating = torque × service factor.

### What is a keyway?
- [x] A slot in the shaft or hub that holds the key
- [ ] A type of coupling
- [ ] A spline tooth
- [ ] A bearing seat
Why: It also raises stress.

### What is a Woodruff key?
- [x] A half-moon key that can self-align in its seat
- [ ] A square key
- [ ] A spline
- [ ] A coupling
Why: Good for light loads and tapers.

### What advantage do splines have over a single key?
- [x] They carry more torque, centre the hub and allow axial sliding
- [ ] They're cheaper to make
- [ ] They need no machining
- [ ] They remove all stress concentration
Why: Many teeth share the load.

### Why are universal joints used in pairs?
- [x] A single joint gives non-uniform output speed; a pair cancels it
- [ ] For extra strength only
- [ ] To reduce cost
- [ ] Standards require pairs
Why: Correct phasing gives constant velocity.

### What is a shrink fit?
- [x] A hub heated to expand, fitted on the shaft and gripping it as it cools
- [ ] A key that shrinks
- [ ] A flexible coupling
- [ ] A loose fit
Why: No keyway needed.

### What does a service factor account for?
- [x] Shock and variation in the real load compared with the nominal torque
- [ ] The motor's efficiency
- [ ] The coupling's colour
- [ ] Shaft deflection
Why: Higher for crushers, lower for electric motors.

### What two ways can a key fail?
- [x] Shear across its width and crushing on its side
- [ ] Bending and buckling
- [ ] Torsion and tension
- [ ] Fatigue only
Why: Check both.

### What does a rigid coupling require?
- [x] Accurate alignment of the two shafts
- [ ] Large misalignment
- [ ] An elastomer element
- [ ] A universal joint
Why: It can't flex.

### Why do keyless clamping bushings reduce shaft fatigue problems?
- [x] They avoid the stress concentration of a keyway
- [ ] They are stronger than steel
- [ ] They allow misalignment
- [ ] They increase shaft diameter
Why: No slot is cut.

### What sets the standard key size?
- [x] The shaft diameter
- [ ] The torque only
- [ ] The hub material
- [ ] The motor speed
Why: Tables like ISO/DIN 6885.
