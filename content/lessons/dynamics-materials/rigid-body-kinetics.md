---
title: Rigid-body kinetics
word: moment of inertia
week: 6
topic: Rigid-body kinetics
tier: full
minutes: 7
---
## Core idea

For rotation, mass alone doesn't decide how hard a body is to spin up; what matters is how the mass is spread around the axis: the **mass moment of inertia** I. Newton's law for rotation is **ΣM = Iα**, alongside ΣF = ma for the centre of mass.

## Mass moment of inertia

$$I = \int r^2\,dm$$
Mass far from the axis counts much more (r²). Units kg·m².

| Body | Axis | I |
|---|---|---|
| Thin rod, length L | through centre, ⊥ | mL²/12 |
| Thin rod | through end, ⊥ | mL²/3 |
| Solid disc/cylinder, radius r | central axis | ½mr² |
| Thin ring/hoop | central axis | mr² |
| Solid sphere | diameter | ⅖mr² |

**Radius of gyration** k: I = mk², the distance at which all the mass could sit for the same I.

**Parallel-axis theorem**: about an axis a distance d from a parallel axis through the centre of mass G,
$$I = I_G + m d^2$$

Biomechanics uses tables of segment masses, centre-of-mass positions and radii of gyration (e.g. the shank is ~4.5 % of body mass).

## Equations of motion (plane motion)

$$\sum F_x = m(a_G)_x, \qquad \sum F_y = m(a_G)_y, \qquad \sum M_G = I_G\,\alpha$$
For rotation about a fixed pivot O: $\sum M_O = I_O\,\alpha$.

## Energy and momentum for rigid bodies

- Kinetic energy: $T = \tfrac12 m v_G^2 + \tfrac12 I_G\omega^2$.
- Rotational work: U = Mθ; power P = Mω.
- Angular momentum about G: H_G = I_Gω; conserved when no external moment acts (a figure skater pulling in their arms spins faster: I falls, ω rises).

## Rolling

A cylinder rolling down an incline without slipping accelerates more slowly than a sliding block because some energy goes into rotation: $a = \frac{g\sin\theta}{1 + I/(mr^2)}$ (solid cylinder: ⅔ g sin θ; hoop: ½ g sin θ).

## Example

A 4 kg, 0.4 m shank swings about the knee. Treating it as a rod about its end: I = 4 × 0.4²/3 ≈ 0.213 kg·m². To give it α = 50 rad/s² takes M = 0.213 × 50 ≈ 10.7 N·m from the knee muscles (ignoring gravity).

## Recap

- I = ∫r² dm; rod mL²/12 (centre), mL²/3 (end); disc ½mr²; ring mr².
- Parallel axis: I = I_G + md²; radius of gyration I = mk².
- ΣF = ma_G; ΣM_G = I_Gα; pivot: ΣM_O = I_Oα.
- T = ½mv² + ½Iω²; P = Mω; H = Iω conserved without external moment.

## Check yourself

### Which has the larger I about its axis for the same mass and radius?
- [ ] A solid disc
- [x] A thin ring
- [ ] A solid sphere
Why: All its mass is at the full radius.

### Why does a skater spin faster when pulling in their arms?
- [x] Angular momentum is conserved and I decreases
- [ ] They push harder
- [ ] Friction drops
Why: H = Iω.

## Final test

### What is the moment of inertia of a [[m]] kg solid disc of radius [[r]] m about its axis?
Given: m = 1..50; r = one of 0.1, 0.2, 0.25, 0.3, 0.5
- [x] [[round(0.5*m*r^2, 4)]] kg·m²
- [ ] [[round(m*r^2, 4)]] kg·m²
- [ ] [[round(m*r^2/12, 5)]] kg·m²
- [ ] [[round(0.5*m*r, 3)]] kg·m²
Why: $\frac12 \times [[m]] \times [[r]]^2$.

### A [[m]] kg rod is [[L]] m long. What is I about one end, using the parallel-axis theorem from I_G = mL²/12?
Given: m = 1..20; L = one of 0.3, 0.4, 0.5, 1, 1.5, 2
- [x] [[round(m*L^2/3, 4)]] kg·m²
- [ ] [[round(m*L^2/12, 4)]] kg·m²
- [ ] [[round(m*L^2/12 + m*L^2, 4)]] kg·m²
- [ ] [[round(m*L^2/6, 4)]] kg·m²
Why: $mL^2/12 + m(L/2)^2 = mL^2/3$.

### A wheel with I = [[I]] kg·m² is driven by a [[M]] N·m torque. What is its angular acceleration, and its speed after [[t]] s from rest?
Given: I = one of 0.1, 0.2, 0.5, 1, 2; M = 1..20; t = 1..10
- [x] [[round(M/I, 2)]] rad/s², [[round(M/I*t, 1)]] rad/s
- [ ] [[round(M*I, 2)]] rad/s², [[round(M*I*t, 1)]] rad/s
- [ ] [[round(M/I, 2)]] rad/s², [[round(M/I, 2)]] rad/s
- [ ] [[M]] rad/s², [[M*t]] rad/s
Why: α = M/I; ω = αt.

### A [[m]] kg solid cylinder rolls at [[v]] m/s without slipping. What is its total kinetic energy?
Given: m = 1..20; v = 1..10
- [x] [[0.75*m*v^2]] J
- [ ] [[0.5*m*v^2]] J
- [ ] [[m*v^2]] J
- [ ] [[0.25*m*v^2]] J
Why: $\frac12 mv^2 + \frac12(\frac12 mr^2)(v/r)^2 = \frac34 mv^2$.

### A spinning body has I₁ = [[I1]] kg·m² and ω₁ = [[w]] rad/s. Its I changes to [[I2]] with no external moment. What is ω₂?
Given: I1 = one of 2, 3, 4, 5, 6; I2 = one of 1, 1.5, 2.5, 8; w = 1..10
Require: I1 != I2
- [x] [[round(I1*w/I2, 3)]] rad/s
- [ ] [[round(I2*w/I1, 3)]] rad/s
- [ ] [[w]] rad/s
- [ ] [[round(w*(I1 - I2), 2)]] rad/s
Why: $I_1\omega_1 = I_2\omega_2$.

### What is the mass moment of inertia?
- [x] A measure of resistance to angular acceleration, depending on mass distribution
- [ ] The total mass
- [ ] The torque needed to move a body
- [ ] The radius of a body
Why: I = ∫r² dm.

### What is the parallel-axis theorem?
- [x] I about any axis = I about a parallel axis through G + md²
- [ ] I is the same about every axis
- [ ] I = mr² always
- [ ] I doubles at the end of a rod
Why: Moving the axis away from G always increases I.

### What is the radius of gyration?
- [x] The distance k such that I = mk²
- [ ] The radius of the body
- [ ] The distance to the centre of mass
- [ ] The radius of curvature
Why: A single equivalent distance.

### What is Newton's second law for rotation about G?
- [x] ΣM_G = I_G α
- [ ] ΣF = Iα
- [ ] ΣM = ma
- [ ] M = I/α
Why: Moment plays the role of force.

### Why does a solid cylinder roll down a slope slower than a frictionless block slides?
- [x] Some energy goes into rotation
- [ ] It is heavier
- [ ] Friction removes energy
- [ ] Gravity is weaker on cylinders
Why: a = ⅔ g sin θ.

### What is rotational power?
- [x] Moment × angular velocity
- [ ] Force × distance
- [ ] I × α
- [ ] Mass × ω
Why: P = Mω.

### When is angular momentum conserved?
- [x] When no external moment acts
- [ ] Always
- [ ] Only for rings
- [ ] When the body is stationary
Why: ΣM = dH/dt.

### What is the kinetic energy of a body in plane motion?
- [x] ½mv_G² + ½I_Gω²
- [ ] ½mv² only
- [ ] ½Iω² only
- [ ] mv²
Why: Translation plus rotation about G.

### Why do biomechanists use segment tables?
- [x] To estimate each body segment's mass, centre of mass and moment of inertia
- [ ] To measure heart rate
- [ ] To count steps
- [ ] To choose shoe sizes
Why: Needed to compute joint moments.

### Which shape's I is mL²/12?
- [x] A thin rod about its centre
- [ ] A disc
- [ ] A sphere
- [ ] A ring
Why: About its end it is mL²/3.
