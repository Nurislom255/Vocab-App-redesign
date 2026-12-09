---
title: Particle kinetics
word: equation of motion
week: 3
topic: Particle kinetics
tier: full
minutes: 7
---
## Core idea

**Kinetics** connects motion to its causes. For a particle it is Newton's second law, **ΣF = ma**: the net force equals mass times acceleration, as vectors. Writing it in the right coordinates turns any problem into equations you can solve.

## Procedure

1. Draw a **free-body diagram** (all forces) and a **kinetic diagram** (the ma vector).
2. Choose coordinates that suit the motion.
3. Write ΣF = ma in each direction and solve.
4. Use kinematics to get velocities or positions.

## Coordinates

- **Rectangular**: $\sum F_x = m a_x$, $\sum F_y = m a_y$. For straight-line or projectile motion.
- **Normal–tangential**: $\sum F_t = m\,\frac{dv}{dt}$, $\sum F_n = m\,\frac{v^2}{\rho}$. For curved paths (cars on bends, a swinging limb, centrifuges).
- **Polar** (r, θ): for rotating arms and orbits, with $a_r = \ddot r - r\dot\theta^2$, $a_\theta = r\ddot\theta + 2\dot r\dot\theta$.

## Common forces

- **Weight** W = mg, downwards.
- **Normal** force N, perpendicular to the contact surface.
- **Friction**: static up to μₛN; kinetic μₖN, opposing sliding.
- **Spring** F = kx (towards its natural length).
- **Drag** (fluids): ~ ½ρC_DAv², opposite to velocity.

## Typical results

- Block on a frictionless incline at θ: a = g sin θ. With friction: a = g(sin θ − μ cos θ).
- Two masses over a pulley (Atwood): $a = \frac{(m_1 - m_2)g}{m_1 + m_2}$.
- Flat bend with friction: maximum speed $v = \sqrt{\mu g r}$.
- **Centrifuge**: a sample at radius r spinning at ω has $a_n = r\omega^2$; **relative centrifugal force** RCF = rω²/g. Lab protocols state RCF ("× g"), not rpm, because rpm alone doesn't fix the force.

## Example

A 70 kg person in a lift accelerating upward at 1.5 m/s²: N − mg = ma → N = 70 × (9.81 + 1.5) ≈ 792 N. The scale reads 80.7 kg.

## Recap

- ΣF = ma: FBD and kinetic diagram.
- Rectangular, normal–tangential, polar coordinates.
- Weight, normal, friction μN, spring kx, drag.
- Incline g sin θ; flat bend v = √(μgr); RCF = rω²/g.

## Check yourself

### A net force of 20 N acts on a 4 kg body. What is its acceleration?
- [x] 5 m/s²
- [ ] 80 m/s²
- [ ] 0.2 m/s²
Why: a = F/m.

### What provides the centripetal force for a car on a flat bend?
- [ ] Gravity
- [x] Friction between tyres and road
- [ ] The engine
Why: It points towards the centre.

## Final test

### A [[m]] kg block slides down a [[a]]° incline with μₖ = [[u]]. What is its acceleration? (g = 9.81)
Given: m = 1..20; a = one of 20, 25, 30, 35, 40, 45; u = one of 0, 0.1, 0.2, 0.3
Require: sin(a*pi/180) > u*cos(a*pi/180)
- [x] [[round(9.81*(sin(a*pi/180) - u*cos(a*pi/180)), 2)]] m/s²
- [ ] [[round(9.81*(cos(a*pi/180) - u*sin(a*pi/180)), 2)]] m/s²
- [ ] [[round(9.81*sin(a*pi/180)*m, 1)]] m/s²
- [ ] [[round(9.81*(sin(a*pi/180) + u*cos(a*pi/180)), 2)]] m/s²
Why: $a = g(\sin\theta - \mu\cos\theta)$; mass cancels.

### Masses [[m1]] kg and [[m2]] kg hang over a frictionless pulley. What is the acceleration?
Given: m1 = 2..20; m2 = 1..19
Require: m1 > m2
- [x] [[round((m1 - m2)*9.81/(m1 + m2), 3)]] m/s²
- [ ] [[round((m1 - m2)*9.81/m1, 3)]] m/s²
- [ ] [[round((m1 + m2)*9.81/(m1 - m2), 3)]] m/s²
- [ ] 9.81 m/s²
Why: $a = (m_1 - m_2)g/(m_1 + m_2)$.

### A centrifuge spins at [[n]] rpm with the sample at [[r]] cm. What is the RCF?
Given: n = one of 1000, 2000, 3000, 5000, 10000, 15000; r = one of 5, 8, 10, 12, 15
- [x] [[round((r/100)*(2*pi*n/60)^2/9.81, 0)]] × g
- [ ] [[round((r/100)*(n)^2/9.81, 0)]] × g
- [ ] [[round((r/100)*(2*pi*n/60)/9.81, 2)]] × g
- [ ] [[n]] × g
Why: $\omega = 2\pi \times [[n]]/60$; RCF = $r\omega^2/g \approx [[round((r/100)*(2*pi*n/60)^2/9.81, 0)]]$.

### A [[m]] kg person stands in a lift accelerating [[pick(t, "upward", "downward")]] at [[a]] m/s². What does the scale read (in newtons)?
Given: m = 50..100 step 5; a = one of 0.5, 1, 1.5, 2, 3; t = 0..1
- [x] [[round(m*(9.81 + pick(t, a, -a)), 1)]] N
- [ ] [[round(m*(9.81 - pick(t, a, -a)), 1)]] N
- [ ] [[round(m*9.81, 1)]] N
- [ ] [[round(m*a, 1)]] N
Why: $N = m(g [[pick(t, "+", "-")]] a)$.

### What is the maximum speed round a flat bend of radius [[r]] m with μ = [[u]]? (g = 9.81)
Given: r = 20..200 step 10; u = one of 0.3, 0.5, 0.7, 0.9
- [x] [[round(sqrt(u*9.81*r), 2)]] m/s
- [ ] [[round(u*9.81*r, 1)]] m/s
- [ ] [[round(sqrt(9.81*r), 2)]] m/s
- [ ] [[round(sqrt(u*r), 2)]] m/s
Why: $\mu mg = mv^2/r$: $v = \sqrt{[[u]] \times 9.81 \times [[r]]} \approx [[round(sqrt(u*9.81*r), 2)]]$ m/s.

### What does Newton's second law state?
- [x] The net force equals mass times acceleration
- [ ] Every action has an equal and opposite reaction
- [ ] Bodies stay at rest unless pushed
- [ ] Energy is conserved
Why: ΣF = ma.

### What is a kinetic diagram?
- [x] A sketch of the body showing its ma vector(s)
- [ ] An FBD with no forces
- [ ] A velocity graph
- [ ] An exploded view
Why: Set FBD equal to kinetic diagram.

### Which coordinates suit motion on a curved path?
- [x] Normal–tangential
- [ ] Only rectangular
- [ ] Spherical always
- [ ] None
Why: Components match the path.

### Why do lab protocols specify RCF rather than rpm?
- [x] The force depends on radius as well as speed
- [ ] rpm is not a unit
- [ ] Centrifuges don't show rpm
- [ ] RCF is always smaller
Why: Different rotors give different forces at the same rpm.

### What is the maximum static friction?
- [x] μₛN
- [ ] μₖ mg always
- [ ] mg
- [ ] Zero
Why: It adjusts up to that limit.

### Does mass affect a block's acceleration down a frictionless incline?
- [ ] Yes, heavier is faster
- [x] No, a = g sin θ
- [ ] Yes, lighter is faster
- [ ] Only above 45°
Why: Mass cancels.

### What direction is drag?
- [x] Opposite to the velocity
- [ ] Along the velocity
- [ ] Always vertical
- [ ] Towards the centre
Why: It resists motion through a fluid.

### What is the weight of a 70 kg person?
- [x] About 687 N
- [ ] 70 N
- [ ] 7 N
- [ ] 7000 N
Why: 70 × 9.81.

### What is the spring force for extension x?
- [x] kx, towards the natural length
- [ ] k/x
- [ ] kx²
- [ ] Zero
Why: Hooke's law for springs.

### In normal–tangential coordinates, what is ΣFn?
- [x] m v²/ρ
- [ ] m dv/dt
- [ ] Zero always
- [ ] mg
Why: The centripetal requirement.
