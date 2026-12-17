---
title: Threaded fasteners and power screws
word: preload
week: 7
topic: Threaded fasteners
tier: hard
minutes: 11
---
## Core idea

A bolted joint works because the bolt is **tightened**: it is stretched like a stiff spring and squeezes the parts (the **members**) together with a **preload** F_i. External loads then mostly change the squeeze on the members rather than the bolt's tension, which is why a properly preloaded bolt survives loads that would quickly fatigue a loose one.

## Threads and strength

- Metric threads: M12 × 1.75 = 12 mm nominal diameter, 1.75 mm pitch.
- Tensile stresses use the **tensile stress area** A_t (e.g. M10: 58.0 mm², M12: 84.3 mm², M16: 157 mm², M20: 245 mm²), slightly smaller than the nominal area.
- **Property class** 8.8: S_ut = 800 MPa, S_y = 0.8 × 800 = 640 MPa; **proof strength** S_p ≈ 600 MPa. Class 10.9: S_p ≈ 830 MPa.

## Preload and tightening torque

- Recommended preload: F_i = 0.75·A_t·S_p for reusable joints, 0.9·A_t·S_p for permanent ones.
- Tightening torque: T = K·F_i·d, with nut factor K ≈ 0.2 for dry steel (≈ 0.15 lubricated). Friction scatter makes torque control imprecise (±25%); turn-of-nut or direct tension methods are better.

## Load sharing

The bolt (stiffness k_b) and members (stiffness k_m) act like springs in parallel under an external tensile load P. The **joint constant** C = k_b/(k_b + k_m), typically 0.2–0.3 because members are stiffer.
- Bolt load: F_b = F_i + C·P.
- Member load: F_m = (1 − C)·P − F_i (negative = still compressed).
- **Separation** occurs when F_m = 0: P₀ = F_i/(1 − C).
- Load factor of safety against yielding (proof): n_L = (S_p·A_t − F_i)/(C·P).
- Bolt stiffness (simplified, one diameter): k_b = A·E/l.

## Fatigue

Only the C·P part fluctuates, so σ_a = C·P/(2A_t) for a load cycling 0 → P. Rolled threads, adequate preload and low C (long, slim bolts; stiff members) improve fatigue life. Typical endurance limits for bolts already include thread stress concentration (e.g. 129 MPa for class 8.8).

## Power screws

Convert rotation to linear motion (jacks, vises, lead screws). Torque to raise a load F with pitch diameter d_m, lead L and friction f (square thread): T_R = (F·d_m/2)·(L + π f d_m)/(π d_m − f L). Efficiency e = F·L/(2π T_R). **Self-locking** if π f d_m > L (the load can't drive the screw backwards).

## Example

M12 class 8.8 (A_t = 84.3 mm², S_p = 600 MPa): F_i = 0.75·84.3·600 = 37.9 kN; T = 0.2·37 935·12 = 91 N·m. With C = 0.25 and P = 20 kN: F_b = 42.9 kN; P₀ = 50.6 kN; n_L = (50 580 − 37 935)/(0.25·20 000) = 2.5.

## Recap

- A_t for stresses; class 8.8: S_p ≈ 600 MPa.
- F_i = 0.75 A_t S_p (reusable); T = K F_i d, K ≈ 0.2.
- C = k_b/(k_b + k_m); F_b = F_i + CP; P₀ = F_i/(1 − C); n_L = (S_p A_t − F_i)/(CP).
- Fatigue sees only CP; preload and low C help.
- Power screws: self-locking if π f d_m > L.

## Check yourself

### Why does preload help a bolt in fatigue?
- [x] Only a small fraction C of the external load reaches the bolt
- [ ] It makes the bolt stronger
- [ ] It removes the thread stress concentration
Why: Members carry most of the load change.

### What happens at the separation load?
- [x] The members stop being clamped together
- [ ] The bolt yields
- [ ] The nut loosens immediately
Why: F_m reaches zero.

## Final test

### A bolt has A_t = [[at]] mm² and proof strength [[sp]] MPa. What preload is recommended for a reusable joint, and what torque (K = 0.2, d = [[d]] mm) gives it?
Given: at = one of 58, 84.3, 157, 245; sp = one of 600, 830; d = one of 10, 12, 16, 20
- [x] [[round(0.75*at*sp/1000, 2)]] kN; [[round(0.2*0.75*at*sp*d/1000, 1)]] N·m
- [ ] [[round(0.9*at*sp/1000, 2)]] kN; [[round(0.2*0.9*at*sp*d/1000, 1)]] N·m
- [ ] [[round(0.75*at*sp/1000, 2)]] kN; [[round(0.75*at*sp*d/1000, 1)]] N·m
- [ ] [[round(at*sp/1000, 2)]] kN; [[round(0.2*at*sp*d/1000, 1)]] N·m
Why: F_i = 0.75 A_t S_p; T = K F_i d (N·mm → N·m).

### Bolt stiffness is [[kb]] MN/m and member stiffness [[km]] MN/m. What is the joint constant C?
Given: kb = one of 200, 300, 500, 800; km = one of 800, 1200, 2000, 3000
- [x] [[round(kb/(kb + km), 4)]]
- [ ] [[round(km/(kb + km), 4)]]
- [ ] [[round(kb/km, 4)]]
- [ ] [[round(kb*km/(kb + km), 1)]]
Why: C = k_b/(k_b + k_m).

### Preload is [[fi]] kN, C = [[c]] and the external load is [[p]] kN. What are the bolt load and the separation load?
Given: fi = one of 20, 30, 38, 50; c = one of 0.2, 0.25, 0.3; p = one of 10, 15, 20, 30
- [x] [[fi + c*p]] kN; [[round(fi/(1 - c), 2)]] kN
- [ ] [[fi + p]] kN; [[round(fi/c, 2)]] kN
- [ ] [[fi + (1 - c)*p]] kN; [[round(fi/(1 - c), 2)]] kN
- [ ] [[fi + c*p]] kN; [[fi]] kN
Why: F_b = F_i + CP; P₀ = F_i/(1 − C).

### A bolt has A_t = [[at]] mm², S_p = [[sp]] MPa, preload [[fi]] kN, C = [[c]] and external load [[p]] kN. What is the load factor of safety?
Given: at = one of 84.3, 157, 245; sp = one of 600, 830; fi = one of 20, 30, 40; c = one of 0.2, 0.25, 0.3; p = one of 10, 20, 30
Require: at*sp/1000 > fi
- [x] [[round((sp*at/1000 - fi)/(c*p), 3)]]
- [ ] [[round(sp*at/1000/(fi + c*p), 3)]]
- [ ] [[round((sp*at/1000 - fi)/p, 3)]]
- [ ] [[round((sp*at/1000)/(c*p), 3)]]
Why: n_L = (S_p A_t − F_i)/(CP).

### A bolt of A_t = [[at]] mm² in a joint with C = [[c]] sees a load cycling 0 to [[p]] kN. What is the alternating stress in the bolt?
Given: at = one of 58, 84.3, 157, 245; c = one of 0.2, 0.25, 0.3; p = one of 5, 10, 20, 30
- [x] [[round(c*p*1000/(2*at), 2)]] MPa
- [ ] [[round(p*1000/(2*at), 2)]] MPa
- [ ] [[round(c*p*1000/at, 2)]] MPa
- [ ] [[round((1 - c)*p*1000/(2*at), 2)]] MPa
Why: Only CP varies; amplitude is half of it.

### A square-thread screw has d_m = [[dm]] mm, lead [[l]] mm and friction f = [[f]]. Is it self-locking?
Given: dm = one of 10, 20, 30, 40; l = one of 2, 4, 6, 10, 20; f = one of 0.08, 0.1, 0.15
- [x] [[if(pi*f*dm > l, "Yes", "No")]]: π f d_m = [[round(pi*f*dm, 2)]] mm vs L = [[l]] mm
- [ ] [[if(pi*f*dm > l, "No", "Yes")]]: π f d_m = [[round(pi*f*dm, 2)]] mm vs L = [[l]] mm
- [ ] [[if(f*dm > l, "Yes", "No")]]: f d_m = [[round(f*dm, 2)]] mm vs L = [[l]] mm
Why: Self-locking when π f d_m > L.

### What does "M16 × 2" mean?
- [x] Metric thread, 16 mm nominal diameter, 2 mm pitch
- [ ] 16 threads per inch, 2 inches long
- [ ] Class 16, size 2
- [ ] 16 mm long, 2 mm diameter
Why: Metric designation.

### What is the tensile stress area?
- [x] An effective area, a bit smaller than nominal, used for bolt tensile stress
- [ ] The head area
- [ ] The nominal area exactly
- [ ] The thread flank area
Why: Accounts for the threads.

### Why is torque a poor measure of preload?
- [x] Friction varies, so the same torque gives preloads scattered by about ±25%
- [ ] Torque has no effect on preload
- [ ] It always gives too much preload
- [ ] Wrenches can't measure torque
Why: Most torque goes into friction.

### What is the proof strength?
- [x] The maximum stress a bolt can take without permanent set
- [ ] The ultimate strength
- [ ] The fatigue limit
- [ ] The torque rating
Why: Slightly below yield.

### Why is the joint constant C usually small?
- [x] The clamped members are much stiffer than the bolt
- [ ] Bolts are very stiff
- [ ] Preload is low
- [ ] Threads are weak
Why: Typically 0.2–0.3.

### How can bolt fatigue life be improved?
- [x] Adequate preload, rolled threads and a low joint constant
- [ ] Lower preload
- [ ] Shorter, thicker bolts always
- [ ] Cutting the threads instead of rolling
Why: Less load variation and fewer crack starters.

### What does a property class 8.8 bolt mean?
- [x] Ultimate strength 800 MPa, yield 0.8 of that
- [ ] 8.8 mm diameter
- [ ] 8.8 kN preload
- [ ] 88 threads
Why: First number × 100 = S_ut; second is the yield ratio.

### What is a self-locking power screw?
- [x] One that the load can't drive backwards
- [ ] One with a locking nut
- [ ] One that is very efficient
- [ ] One with no friction
Why: Useful for jacks.
