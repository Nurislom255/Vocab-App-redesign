---
title: Energy and momentum
word: momentum
week: 3
topic: Energy and momentum
tier: hard
minutes: 6
weeks: cs=2
---
## Core idea

Newton's laws track forces moment by moment. **Energy** and **momentum** are shortcuts: quantities that are **conserved**, so you can compare "before" and "after" without following every detail in between.

## Work and energy

A constant force $F$ moving an object a distance $d$ along its direction does **work** $W = Fd$, in joules (J). If the force is at angle $\theta$ to the motion, only the part along the motion counts: $W = Fd\cos\theta$. A force perpendicular to the motion does no work.

- **Kinetic energy** (energy of motion): $K = \tfrac12 m v^2$.
- **Gravitational potential energy** (energy of height): $U = mgh$.

**Work-energy theorem:** the net work done on an object equals its change in kinetic energy, $W_{\text{net}} = \Delta K$.

**Power** is how fast work is done: $P = \dfrac{W}{t}$, in watts (1 W = 1 J/s).

## Conservation of energy

Without friction, $K + U$ stays constant. A ball dropped from height $h$ turns all its $mgh$ into $\tfrac12 mv^2$ at the bottom:

$$mgh = \tfrac12 m v^2 \;\Rightarrow\; v = \sqrt{2gh}$$

The mass cancels: heavy and light objects reach the same speed. With friction, some energy becomes heat, but the total energy is still conserved.

## Momentum and collisions

**Momentum** $p = mv$ is a vector, in kg·m/s. When no outside force acts on a system, its **total momentum is conserved**, even in a crash.

- In a **perfectly inelastic** collision the objects stick together. Momentum is conserved but kinetic energy is not (some becomes heat and sound).
- In an **elastic** collision both momentum and kinetic energy are conserved.

## Worked example

A 3 kg cart at 4 m/s hits a resting 1 kg cart and they stick. Momentum before: $3 \cdot 4 + 1 \cdot 0 = 12$ kg·m/s. After, they move together: $(3 + 1)v = 12$, so $v = 3$ m/s.

Kinetic energy before: $\tfrac12 \cdot 3 \cdot 16 = 24$ J; after: $\tfrac12 \cdot 4 \cdot 9 = 18$ J. 6 J became heat and sound.

## In code: Verlet integration

The Euler method slowly gains or loses energy over long runs. **Velocity Verlet** uses the average of the old and new accelerations and keeps the energy almost constant, so the labs prefer it for orbits and oscillations:

```python
x = x + v*dt + 0.5*a*dt**2
a_new = force(x) / m
v = v + 0.5*(a + a_new)*dt
a = a_new
```

## Recap

- $W = Fd\cos\theta$; $K = \tfrac12 mv^2$; $U = mgh$; $P = W/t$.
- Net work = change in kinetic energy.
- Without friction $K + U$ is constant; a drop from $h$ gives $v = \sqrt{2gh}$.
- $p = mv$; total momentum is conserved in collisions. Sticking together loses kinetic energy.

## Check yourself

### A 2 kg ball moves at 3 m/s. What is its kinetic energy?
- [ ] $6$ J
- [x] $9$ J
- [ ] $18$ J
Why: $\tfrac12 \cdot 2 \cdot 3^2 = 9$ J.

### A 3 kg cart at 4 m/s sticks to a resting 1 kg cart. How fast do they move together?
- [ ] $4$ m/s
- [x] $3$ m/s
- [ ] $12$ m/s
Why: Momentum $12$ kg·m/s is shared by $4$ kg: $v = 3$ m/s.

### You carry a bag horizontally at constant height. How much work does the upward force of your hand do on it?
- [x] None
- [ ] Its weight times the distance
- [ ] It depends on your speed
Why: The force is perpendicular to the motion ($\cos 90° = 0$), so it does no work.

## Final test

### A $[[m]]$ kg object moves at $[[v]]$ m/s. What is its kinetic energy?
Given: m = 2..10 step 2; v = 2..12
- [x] $[[m*v^2/2]]$ J
- [ ] $[[m*v^2]]$ J
- [ ] $[[m*v/2]]$ J
- [ ] $[[m*v]]$ J
Why: $K = \tfrac12 mv^2 = \tfrac12 \cdot [[m]] \cdot [[v^2]] = [[m*v^2/2]]$ J. $[[m*v]]$ is the momentum, in kg·m/s.

### A $[[m]]$ kg box is lifted $[[h]]$ m. How much does its potential energy increase ($g = 9.8\ \text{m/s}^2$)?
Given: m = 2..20; h = 2..10
- [x] $[[m*9.8*h]]$ J
- [ ] $[[m*h]]$ J
- [ ] $[[m*9.8]]$ J
- [ ] $[[m*9.8*h/2]]$ J
Why: $\Delta U = mgh = [[m]] \cdot 9.8 \cdot [[h]] = [[m*9.8*h]]$ J.

### A ball is dropped from $[[h]]$ m. Ignoring air, how fast is it moving at the bottom ($g = 9.8\ \text{m/s}^2$)?
Given: h = one of 5, 10, 20, 40, 45, 80
- [x] $[[round(sqrt(2*9.8*h), 2)]]$ m/s
- [ ] $[[2*9.8*h]]$ m/s
- [ ] $[[round(sqrt(9.8*h), 2)]]$ m/s
- [ ] $[[9.8*h]]$ m/s
Why: $mgh = \tfrac12 mv^2$ gives $v = \sqrt{2gh} = \sqrt{2 \cdot 9.8 \cdot [[h]]} = \sqrt{[[2*9.8*h]]} \approx [[round(sqrt(2*9.8*h), 2)]]$ m/s.

### A $[[m1]]$ kg cart at $[[v1]]$ m/s hits a resting $[[m2]]$ kg cart and they stick together. How fast do they move?
Given: m2 = 1..5; v = 1..5; m1 = 1..6; v1 = v*(m1 + m2)/m1
Require: v1 == round(v1, 2) and m1 != m2
- [x] $[[v]]$ m/s
- [ ] $[[v1]]$ m/s
- [ ] $[[round(v1*m2/(m1 + m2), 2)]]$ m/s
- [ ] $[[round(v1/2, 2)]]$ m/s
Why: Momentum before: $[[m1]] \cdot [[v1]] = [[m1*v1]]$ kg·m/s. After, $[[m1 + m2]]$ kg move together: $v = [[m1*v1]] / [[m1 + m2]] = [[v]]$ m/s.

### A force of $[[F]]$ N pushes a box $[[d]]$ m along the floor, at $[[pick(t, 0, 60, 90)]]°$ to the direction of motion. How much work does it do?
Given: F = 10..100 step 10; d = 2..10; t = 0..2
- [x] $[[pick(t, F*d, F*d/2, 0)]]$ J
- [ ] $[[pick(t, F*d/2, F*d, F*d)]]$ J
- [ ] $[[F + d]]$ J
- [ ] $[[pick(t, round(F/d, 2), 2*F*d, F*d/2)]]$ J
Why: $W = Fd\cos\theta = [[F]] \cdot [[d]] \cdot [[pick(t, 1, 0.5, 0)]] = [[pick(t, F*d, F*d/2, 0)]]$ J, since $\cos [[pick(t, 0, 60, 90)]]° = [[pick(t, 1, 0.5, 0)]]$.

### A motor does $[[W]]$ J of work in $[[t]]$ s. What is its power?
Given: t = 2..20; P = 10..200 step 10; W = P*t
- [x] $[[P]]$ W
- [ ] $[[W*t]]$ W
- [ ] $[[W]]$ W
- [ ] $[[round(t/W, 4)]]$ W
Why: $P = W/t = [[W]] / [[t]] = [[P]]$ W.

### A $[[m]]$ kg ball moves at $[[v]]$ m/s. What is its momentum?
Given: m = 2..9; v = 2..15
Require: v != 2 and m != 2
- [x] $[[m*v]]$ kg·m/s
- [ ] $[[m*v^2/2]]$ kg·m/s
- [ ] $[[m + v]]$ kg·m/s
- [ ] $[[m*v^2]]$ kg·m/s
Why: $p = mv = [[m]] \cdot [[v]] = [[m*v]]$ kg·m/s.

### What does the work-energy theorem say?
- [x] The net work done on an object equals its change in kinetic energy
- [ ] Work always equals potential energy
- [ ] Energy is force times time
- [ ] Work is the same as power
Why: Positive net work speeds the object up; negative net work slows it down.

### When is total momentum conserved?
- [ ] Only when objects bounce apart
- [x] When no outside force acts on the system
- [ ] Only when kinetic energy is conserved
- [ ] Never in a crash
Why: The forces the objects exert on each other come in equal and opposite pairs, so they cancel in the total.

### In a perfectly inelastic collision, what is conserved?
- [x] Momentum, but not kinetic energy
- [ ] Kinetic energy, but not momentum
- [ ] Both
- [ ] Neither
Why: The objects stick; some kinetic energy turns into heat and sound, but momentum is still conserved.

### In an elastic collision, what is conserved?
- [ ] Only momentum
- [ ] Only kinetic energy
- [x] Both momentum and kinetic energy
- [ ] Neither
Why: That is what "elastic" means: no kinetic energy is lost.

### A heavy and a light ball are dropped from the same height. Ignoring air, how do their speeds at the bottom compare?
- [x] They are equal
- [ ] The heavy one is faster
- [ ] The light one is faster
- [ ] It depends on their size
Why: $v = \sqrt{2gh}$: the mass cancels.

### What is power?
- [ ] Force times distance
- [x] The rate of doing work, $P = W/t$
- [ ] Mass times velocity
- [ ] Energy times time
Why: The same work done in half the time needs twice the power. 1 W = 1 J/s.

### Why do the labs prefer Verlet integration to Euler for long runs?
- [ ] It needs no time step
- [x] It keeps the total energy almost constant, while Euler slowly drifts
- [ ] It is exact for every problem
- [ ] It doesn't use forces
Why: Euler's small errors add up and change the energy; Verlet's average of old and new accelerations avoids that drift.

### Which force does no work on a moving object?
- [ ] A force along the motion
- [ ] Friction
- [x] A force perpendicular to the motion
- [ ] Gravity on a falling ball
Why: $W = Fd\cos 90° = 0$: a perpendicular force doesn't push the object along.
