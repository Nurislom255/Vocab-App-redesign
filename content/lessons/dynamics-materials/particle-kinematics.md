---
title: Particle kinematics
word: kinematics
week: 2
topic: Particle kinematics
tier: full
minutes: 7
---
## Core idea

**Kinematics** describes motion (position, velocity, acceleration) without asking what causes it. Treating a body as a **particle** (a point with mass) works whenever its size and rotation don't matter: a car on a long road, a thrown ball, the centre of mass of a runner.

## Rectilinear motion

Along a straight line: $v = \frac{ds}{dt}$, $a = \frac{dv}{dt} = v\frac{dv}{ds}$.

For **constant acceleration** a:
$$v = v_0 + at, \qquad s = s_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a(s - s_0)$$

If acceleration varies, integrate (or integrate numerically). On a v–t graph, slope = acceleration and area = displacement.

## Projectile motion

With no air resistance, horizontal velocity is constant and vertical acceleration is −g (9.81 m/s²). Treat x and y separately:
- $x = v_0\cos\theta\,t$, $y = v_0\sin\theta\,t - \tfrac12 g t^2$.
- Range on level ground: $R = \frac{v_0^2 \sin 2\theta}{g}$ (maximum at 45°).
- Maximum height: $h = \frac{(v_0\sin\theta)^2}{2g}$.

## Normal and tangential components

On a curved path it is natural to use the **tangential** direction (along the path) and the **normal** direction (towards the centre of curvature):
$$a_t = \frac{dv}{dt}, \qquad a_n = \frac{v^2}{\rho}, \qquad a = \sqrt{a_t^2 + a_n^2}$$
ρ is the radius of curvature. Even at constant speed, a curving particle accelerates towards the centre.

## Relative motion

$\vec v_{B} = \vec v_A + \vec v_{B/A}$: velocities add as vectors. A treadmill runner moves relative to the belt but not to the room.

## Example (gait)

A sprinter accelerates uniformly from rest to 10 m/s in 4 s: a = 2.5 m/s², distance = ½ × 2.5 × 4² = 20 m. Running a bend of radius 36 m at 10 m/s, the normal acceleration is 100/36 ≈ 2.8 m/s², which the runner must supply by leaning in.

## Recap

- v = ds/dt, a = dv/dt = v dv/ds.
- Constant a: v = v₀ + at; s = v₀t + ½at²; v² = v₀² + 2as.
- Projectiles: x and y independent; R = v₀² sin 2θ / g.
- Curved paths: a_t = dv/dt, a_n = v²/ρ.

## Check yourself

### What does the area under a v–t graph give?
- [x] Displacement
- [ ] Acceleration
- [ ] Force
Why: Integral of velocity over time.

### A car drives round a bend at constant speed. Is it accelerating?
- [x] Yes, towards the centre of the curve
- [ ] No, speed is constant
- [ ] Only if it brakes
Why: a_n = v²/ρ.

## Final test

### From rest, a body accelerates at [[a]] m/s² for [[t]] s. What speed and distance does it reach?
Given: a = one of 0.5, 1, 1.5, 2, 2.5, 3, 4; t = 2..12
- [x] [[a*t]] m/s, [[0.5*a*t^2]] m
- [ ] [[a*t]] m/s, [[a*t^2]] m
- [ ] [[0.5*a*t]] m/s, [[0.5*a*t^2]] m
- [ ] [[a*t^2]] m/s, [[a*t]] m
Why: $v = [[a]] \times [[t]]$; $s = \frac12 \times [[a]] \times [[t]]^2$.

### A car at [[v]] m/s brakes at [[d]] m/s². How far does it travel before stopping?
Given: v = 10..40 step 5; d = one of 4, 5, 6, 7, 8
- [x] [[round(v^2/(2*d), 2)]] m
- [ ] [[round(v^2/d, 2)]] m
- [ ] [[round(v/d, 2)]] m
- [ ] [[round(v*d/2, 2)]] m
Why: $v^2 = 2as$: $s = [[v]]^2/(2 \times [[d]]) \approx [[round(v^2/(2*d), 2)]]$ m.

### A ball is launched at [[v]] m/s at [[a]]° over level ground. What is its range? (g = 9.81)
Given: v = 5..30; a = one of 15, 30, 60, 75
- [x] [[round(v^2*sin(2*a*pi/180)/9.81, 2)]] m
- [ ] [[round(v^2*sin(a*pi/180)/9.81, 2)]] m
- [ ] [[round(v^2/9.81, 2)]] m
- [ ] [[round(v*cos(a*pi/180), 2)]] m
Why: $R = [[v]]^2 \sin [[2*a]]° / 9.81 \approx [[round(v^2*sin(2*a*pi/180)/9.81, 2)]]$ m.

### A point moves at [[v]] m/s on a curve of radius [[r]] m while speeding up at [[at]] m/s². What is its total acceleration?
Given: v = 2..20; r = 5..50 step 5; at = 1..5
- [x] [[round(sqrt(at^2 + (v^2/r)^2), 2)]] m/s²
- [ ] [[round(at + v^2/r, 2)]] m/s²
- [ ] [[round(v^2/r, 2)]] m/s²
- [ ] [[round(v/r, 2)]] m/s²
Why: $a_n = [[v]]^2/[[r]] = [[round(v^2/r, 2)]]$; $a = \sqrt{a_t^2 + a_n^2} \approx [[round(sqrt(at^2 + (v^2/r)^2), 2)]]$.

### A ball is dropped from [[h]] m. How long does it take to land, and how fast is it going? (g = 9.81)
Given: h = 1..50
- [x] [[round(sqrt(2*h/9.81), 2)]] s, [[round(sqrt(2*9.81*h), 2)]] m/s
- [ ] [[round(h/9.81, 2)]] s, [[round(9.81*h, 1)]] m/s
- [ ] [[round(sqrt(h/9.81), 2)]] s, [[round(sqrt(9.81*h), 2)]] m/s
- [ ] [[round(2*h/9.81, 2)]] s, [[round(2*9.81*h, 1)]] m/s
Why: $t = \sqrt{2h/g}$; $v = \sqrt{2gh}$.

### What does kinematics study?
- [x] Motion itself, without its causes
- [ ] Forces only
- [ ] Materials
- [ ] Energy only
Why: Kinetics adds forces.

### When can a body be treated as a particle?
- [x] When its size and rotation don't affect the problem
- [ ] Only when it is tiny
- [ ] Never
- [ ] Only in space
Why: E.g. the centre-of-mass motion of a car.

### What is the slope of a velocity–time graph?
- [x] Acceleration
- [ ] Displacement
- [ ] Jerk
- [ ] Speed
Why: a = dv/dt.

### In projectile motion without air resistance, what is constant?
- [x] The horizontal velocity
- [ ] The vertical velocity
- [ ] The speed
- [ ] The height
Why: No horizontal force.

### At what launch angle is range maximum on level ground?
- [ ] 30°
- [x] 45°
- [ ] 60°
- [ ] 90°
Why: sin 2θ is largest at 90°.

### What is normal acceleration?
- [x] The component towards the centre of curvature, v²/ρ
- [ ] The component along the path
- [ ] Gravity
- [ ] Zero always
Why: It changes direction, not speed.

### What is tangential acceleration?
- [x] The rate of change of speed along the path
- [ ] The rate of change of direction
- [ ] Always v²/ρ
- [ ] Gravity
Why: a_t = dv/dt.

### Which formula relates v, v₀, a and distance without time?
- [x] v² = v₀² + 2as
- [ ] v = v₀ + at
- [ ] s = v₀t
- [ ] a = v/t²
Why: Useful for braking distance.

### How do velocities combine in relative motion?
- [x] As vectors: v_B = v_A + v_B/A
- [ ] They multiply
- [ ] Only speeds add
- [ ] They cancel
Why: Direction matters.

### What is a = v dv/ds used for?
- [x] Problems where acceleration depends on position
- [ ] Projectiles only
- [ ] Constant velocity
- [ ] Rotations only
Why: Separate and integrate.
