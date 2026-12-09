---
title: Energy and momentum methods
word: impulse
week: 4
topic: Energy and momentum methods
tier: full
minutes: 7
---
## Core idea

ΣF = ma gives accelerations. Two integrated forms often answer questions faster: the **work–energy principle** links forces over a **distance** to changes in speed; the **impulse–momentum principle** links forces over **time** to changes in velocity. Impacts, falls and jumps are solved this way.

## Work and energy

- **Work** of a constant force along a displacement: U = F s cos θ.
- **Kinetic energy** T = ½mv².
- **Principle of work and energy**: T₁ + ΣU₁→₂ = T₂.
- **Potential energy**: gravity V_g = mgh; spring V_e = ½kx².
- If only conservative forces work: **T₁ + V₁ = T₂ + V₂** (conservation of energy). Friction removes energy as heat.
- **Power** P = dU/dt = F v; **efficiency** = power out ÷ power in.

## Impulse and momentum

- **Linear momentum** p = mv.
- **Impulse** = ∫F dt (area under force–time curve) = F_avg Δt.
- **Principle**: $m\vec v_1 + \sum \int \vec F\,dt = m\vec v_2$.
- With no external impulse, total momentum is **conserved**: $\sum m v_1 = \sum m v_2$.

Spreading the same impulse over more time lowers the peak force: helmets, airbags, running shoes, bending knees on landing, hip protectors for the elderly.

## Impact

For a collision along a line, momentum is conserved and the **coefficient of restitution**
$$e = \frac{v_{B2} - v_{A2}}{v_{A1} - v_{B1}}$$
measures bounciness: e = 1 perfectly elastic (no energy lost), e = 0 perfectly plastic (bodies stick). A ball dropped from h₁ rebounds to h₂ = e²h₁.

## Example (biomechanics)

A 70 kg person jumps down 0.5 m: landing speed √(2 × 9.81 × 0.5) ≈ 3.13 m/s; momentum 219 kg·m/s. Stiff-legged stopping in 0.02 s: average force 219/0.02 ≈ 11 kN plus body weight. Bending the knees over 0.2 s: about 1.1 kN plus weight, ten times less. Same impulse, longer time.

## Recap

- T₁ + ΣU = T₂; T₁ + V₁ = T₂ + V₂ if conservative.
- P = Fv; efficiency.
- Impulse ∫F dt = Δ(mv); momentum conserved without external impulse.
- Restitution e; longer stopping time → smaller force.

## Check yourself

### Why do airbags reduce injury?
- [x] They make the stopping time longer, lowering the average force
- [ ] They reduce the momentum change
- [ ] They increase the person's mass
Why: Impulse is fixed; time goes up, force down.

### What does e = 0 mean in an impact?
- [ ] Perfectly elastic
- [x] Perfectly plastic: the bodies stick together
- [ ] No impact
Why: No separation velocity.

## Final test

### A [[m]] kg body at [[v]] m/s. What is its kinetic energy and momentum?
Given: m = 1..100; v = 1..30
- [x] [[0.5*m*v^2]] J, [[m*v]] kg·m/s
- [ ] [[m*v^2]] J, [[m*v]] kg·m/s
- [ ] [[0.5*m*v^2]] J, [[0.5*m*v]] kg·m/s
- [ ] [[m*v]] J, [[0.5*m*v^2]] kg·m/s
Why: $T = \frac12 m v^2$; $p = mv$.

### A ball is dropped from [[h]] m. Ignoring air, how fast is it going at the bottom? (g = 9.81)
Given: h = 1..40
- [x] [[round(sqrt(2*9.81*h), 2)]] m/s
- [ ] [[round(9.81*h, 1)]] m/s
- [ ] [[round(sqrt(9.81*h), 2)]] m/s
- [ ] [[round(2*9.81*h, 1)]] m/s
Why: $mgh = \frac12 mv^2$: $v = \sqrt{2gh}$.

### A [[m]] kg person lands at [[v]] m/s and stops in [[t]] s. What average force (above body weight) acts?
Given: m = 50..100 step 10; v = one of 2, 3, 4, 5; t = one of 0.02, 0.05, 0.1, 0.2, 0.5
- [x] [[round(m*v/t, 0)]] N
- [ ] [[round(m*v*t, 2)]] N
- [ ] [[m*v]] N
- [ ] [[round(m*v^2/t, 0)]] N
Why: $F = \Delta p/\Delta t = [[m*v]]/[[t]] \approx [[round(m*v/t, 0)]]$ N.

### A [[m1]] kg cart at [[v1]] m/s hits a stationary [[m2]] kg cart and they stick. What is their speed?
Given: m1 = 1..10; v1 = 1..10; m2 = 1..10
Require: m1 != m2
- [x] [[round(m1*v1/(m1 + m2), 3)]] m/s
- [ ] [[v1]] m/s
- [ ] [[round(m1*v1/m2, 3)]] m/s
- [ ] [[round(m2*v1/(m1 + m2), 3)]] m/s
Why: Momentum: $[[m1]] \times [[v1]] = ([[m1 + m2]])v$.

### A ball dropped from [[h]] m rebounds with e = [[e]]. How high does it bounce?
Given: h = 1..5; e = one of 0.3, 0.5, 0.6, 0.7, 0.8, 0.9
- [x] [[round(e^2*h, 3)]] m
- [ ] [[round(e*h, 3)]] m
- [ ] [[h]] m
- [ ] [[round(h/e, 3)]] m
Why: $h_2 = e^2 h_1 = [[e]]^2 \times [[h]]$.

### What is work?
- [x] Force times displacement in the direction of the force
- [ ] Force times time
- [ ] Mass times velocity
- [ ] Power times distance
Why: U = Fs cos θ.

### What is impulse?
- [x] The integral of force over time, equal to the change in momentum
- [ ] Force times distance
- [ ] Kinetic energy
- [ ] Power
Why: Area under the F–t curve.

### When is mechanical energy conserved?
- [x] When only conservative forces (gravity, springs) do work
- [ ] Always
- [ ] Only with friction
- [ ] Never
Why: Friction turns energy into heat.

### When is linear momentum conserved?
- [x] When no external impulse acts on the system
- [ ] When energy is conserved
- [ ] Only in elastic collisions
- [ ] Never
Why: Internal forces cancel in pairs.

### What is power?
- [x] The rate of doing work, P = Fv
- [ ] Force times time
- [ ] Energy stored in a spring
- [ ] Mass times acceleration
Why: Watts = joules per second.

### What is the potential energy of a spring stretched by x?
- [x] ½kx²
- [ ] kx
- [ ] mgx
- [ ] ½kx
Why: Area under the force–extension line.

### Why do hip protectors help elderly people who fall?
- [x] They spread the impact over more time and area, lowering peak force on the bone
- [ ] They increase body mass
- [ ] They prevent falls
- [ ] They change gravity
Why: Same impulse, lower peak.

### Is kinetic energy conserved in a perfectly plastic collision?
- [ ] Yes
- [x] No, some is lost
- [ ] Only if masses are equal
- [ ] It doubles
Why: Momentum is conserved; energy isn't.

### What does e = 1 mean?
- [x] A perfectly elastic collision with no energy loss
- [ ] The bodies stick
- [ ] No collision
- [ ] Infinite force
Why: Separation speed equals approach speed.

### What is efficiency?
- [x] Useful power out ÷ power in
- [ ] Power in ÷ power out
- [ ] Work ÷ time
- [ ] Force ÷ speed
Why: Always ≤ 1.
