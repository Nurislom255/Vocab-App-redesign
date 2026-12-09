---
title: Rigid-body kinematics
word: angular velocity
week: 5
topic: Rigid-body kinematics
tier: full
minutes: 7
---
## Core idea

Real parts rotate: gears, wheels, linkages, limbs. A **rigid body** keeps its shape, so the motion of every point follows from a few quantities: the velocity of one point and the body's **angular velocity** ω and **angular acceleration** α.

## Types of motion

- **Translation**: every line in the body keeps its direction (all points move identically).
- **Rotation about a fixed axis**: points move in circles (a wheel on an axle, a door).
- **General plane motion**: translation plus rotation (a rolling wheel, a connecting rod, the shank during walking).

## Fixed-axis rotation

Angular quantities: θ (rad), ω = dθ/dt (rad/s), α = dω/dt (rad/s²). With constant α, the same equations as linear motion apply:
$$\omega = \omega_0 + \alpha t, \quad \theta = \omega_0 t + \tfrac12\alpha t^2, \quad \omega^2 = \omega_0^2 + 2\alpha\theta$$

A point at radius r:
$$v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r$$

Conversions: 1 rev = 2π rad; ω (rad/s) = 2π × rpm / 60.

## Gears and belts

Meshing gears or a belt share the contact-point speed: $\omega_A r_A = \omega_B r_B$, so the speed ratio is the inverse of the radius (or tooth) ratio. Gear trains multiply ratios.

## General plane motion

Relative velocity: $\vec v_B = \vec v_A + \vec\omega \times \vec r_{B/A}$. The velocity of B relative to A is perpendicular to AB with magnitude ωr.

**Instantaneous centre of zero velocity** (IC): at each instant, the body moves as if rotating about one point with zero velocity. For a wheel **rolling without slipping**, the IC is the contact point: centre speed v = ωr, top speed 2v, contact point 0.

## Example (gait)

During swing, the shank (40 cm, knee to ankle) rotates at 6 rad/s about the knee while the knee moves forward at 1.5 m/s. Ankle speed relative to the knee = 6 × 0.4 = 2.4 m/s; when aligned with the knee's motion, ankle speed ≈ 1.5 + 2.4 = 3.9 m/s. Motion-capture systems compute this from marker positions frame by frame.

## Recap

- Translation, fixed-axis rotation, general plane motion.
- ω = dθ/dt, α = dω/dt; constant-α equations.
- v = ωr, a_t = αr, a_n = ω²r; rpm → rad/s: × 2π/60.
- Gears: ω_A r_A = ω_B r_B; rolling: v = ωr, IC at contact.

## Check yourself

### A wheel rolls without slipping. What is the velocity of its contact point?
- [x] Zero
- [ ] Equal to the centre's velocity
- [ ] Twice the centre's velocity
Why: It is the instantaneous centre.

### What is 1 revolution in radians?
- [ ] π
- [x] 2π
- [ ] 360
Why: Circumference / radius.

## Final test

### Convert [[n]] rpm to rad/s.
Given: n = one of 30, 60, 100, 300, 600, 1000, 1500, 3000
- [x] [[round(2*pi*n/60, 2)]] rad/s
- [ ] [[round(n/60, 2)]] rad/s
- [ ] [[round(2*pi*n, 1)]] rad/s
- [ ] [[round(n*60/(2*pi), 1)]] rad/s
Why: $2\pi \times [[n]]/60 \approx [[round(2*pi*n/60, 2)]]$.

### A disc spins at ω = [[w]] rad/s with α = [[a]] rad/s². A point is [[r]] m from the axis. What are its speed, a_t and a_n?
Given: w = 1..20; a = 0..10; r = one of 0.05, 0.1, 0.2, 0.25, 0.5
Require: a != w^2
- [x] [[round(w*r, 3)]] m/s; [[round(a*r, 3)]] m/s²; [[round(w^2*r, 3)]] m/s²
- [ ] [[round(w*r, 3)]] m/s; [[round(w^2*r, 3)]] m/s²; [[round(a*r, 3)]] m/s²
- [ ] [[round(w/r, 2)]] m/s; [[round(a/r, 2)]] m/s²; [[round(w^2/r, 2)]] m/s²
- [ ] [[w]] m/s; [[a]] m/s²; [[w^2]] m/s²
Why: v = ωr, a_t = αr, a_n = ω²r.

### A motor accelerates uniformly from rest to [[w]] rad/s in [[t]] s. How many revolutions does it make?
Given: w = 10..200 step 10; t = 1..10
- [x] [[round(w*t/2/(2*pi), 2)]] rev
- [ ] [[round(w*t/(2*pi), 2)]] rev
- [ ] [[round(w*t/2, 1)]] rev
- [ ] [[round(w/t, 2)]] rev
Why: θ = ½ωt = [[w*t/2]] rad = [[round(w*t/2/(2*pi), 2)]] rev.

### A [[a]]-tooth gear at [[n]] rpm drives a [[b]]-tooth gear. What is the driven gear's speed?
Given: a = 10..40 step 2; b = 20..80 step 4; n = 100..3000 step 100
- [x] [[round(n*a/b, 1)]] rpm
- [ ] [[round(n*b/a, 1)]] rpm
- [ ] [[n]] rpm
- [ ] [[round(n*a*b/1000, 1)]] rpm
Why: $\omega_B = \omega_A \times [[a]]/[[b]]$.

### A wheel of radius [[r]] m rolls without slipping at [[v]] m/s. What are its ω and the speed of the top point?
Given: r = one of 0.2, 0.25, 0.3, 0.35, 0.5; v = 1..20
- [x] [[round(v/r, 2)]] rad/s, [[2*v]] m/s
- [ ] [[round(v*r, 2)]] rad/s, [[2*v]] m/s
- [ ] [[round(v/r, 2)]] rad/s, [[v]] m/s
- [ ] [[round(v/r, 2)]] rad/s, 0 m/s
Why: ω = v/r; the top moves at ω × 2r = 2v.

### What is translation?
- [x] Motion where every line in the body keeps its direction
- [ ] Rotation about an axis
- [ ] Rolling
- [ ] Vibration
Why: All points have the same velocity.

### What is general plane motion?
- [x] A combination of translation and rotation in a plane
- [ ] Pure rotation
- [ ] Pure translation
- [ ] Motion in 3D only
Why: A rolling wheel or connecting rod.

### What is angular acceleration?
- [x] The rate of change of angular velocity
- [ ] The speed of rotation
- [ ] The angle turned
- [ ] Centripetal acceleration
Why: α = dω/dt.

### What is the instantaneous centre of zero velocity?
- [x] The point about which a body is rotating at that instant
- [ ] The centre of mass always
- [ ] A fixed pivot
- [ ] The fastest point
Why: Velocities are perpendicular to lines from it.

### What do meshing gears share?
- [x] The same speed at the contact point
- [ ] The same angular velocity
- [ ] The same number of teeth
- [ ] The same radius
Why: Hence ω_A r_A = ω_B r_B.

### In relative velocity, v_B/A is:
- [x] Perpendicular to AB with magnitude ω × AB
- [ ] Along AB
- [ ] Always zero
- [ ] Equal to v_A
Why: B circles A in the body's frame.

### Does the normal acceleration depend on α?
- [ ] Yes
- [x] No, a_n = ω²r
- [ ] Only for rolling
- [ ] Only at the centre
Why: a_t = αr carries α.

### What motion does the shank make during walking?
- [x] General plane motion
- [ ] Pure translation
- [ ] Fixed-axis rotation only
- [ ] No motion
Why: The knee moves while the shank rotates.

### How do the constant-α rotation equations compare with linear ones?
- [x] Same form, with θ, ω, α replacing s, v, a
- [ ] Completely different
- [ ] They need calculus every time
- [ ] There are none
Why: The mathematics is identical.

### How is gear train speed ratio found?
- [x] Multiply the ratios of each meshing pair
- [ ] Add the teeth
- [ ] Use only the first and last gear, always
- [ ] It is always 1
Why: Idler gears cancel out.
