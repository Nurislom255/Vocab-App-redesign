---
title: Forces and Newton's laws
word: Newton's second law
week: 2
topic: Forces and Newton's laws
tier: hard
minutes: 6
weeks: cs=2
---
## Core idea

**Newton's second law** says that the **net force** on an object equals its mass times its **acceleration**:

$$\vec{F}_{\text{net}} = m\,\vec{a}$$

A force does not keep things moving; it *changes* how they move. Push harder and the velocity changes faster. Push the same on something heavier and the velocity changes more slowly.

## Key terms

- **Net force** $\vec{F}_{\text{net}}$: the vector sum of *all* forces on the object, in newtons (N). Forces that cancel out add nothing.
- **Mass** $m$: how much the object resists changes in motion, in kg.
- **Acceleration** $\vec{a}$: the rate of change of velocity, in m/s². It points the same way as the net force.

One newton is the force that gives 1 kg an acceleration of 1 m/s², so $1\ \text{N} = 1\ \text{kg·m/s}^2$.

## Newton's three laws

1. **First law:** with zero net force, an object keeps its velocity (stays at rest, or moves in a straight line at constant speed).
2. **Second law:** $\vec{F}_{\text{net}} = m\vec{a}$.
3. **Third law:** if A pushes on B, B pushes back on A with an equal force in the opposite direction. The two forces act on *different* objects, so they never cancel each other.

## Weight, normal force and friction

Draw a **free-body diagram**: the object as a dot, with an arrow for every force on it. The usual ones:

- **Weight** $W = mg$, straight down, with $g = 9.8\ \text{m/s}^2$.
- **Normal force** $N$ from a surface, perpendicular to it. On a flat floor with no vertical push, $N = mg$.
- **Friction** $f$ along the surface, against the sliding. For a sliding object $f = \mu N$, where $\mu$ (the coefficient of friction) depends on the two surfaces.

Example: a 10 kg box slides on a floor with $\mu = 0.3$: $f = 0.3 \cdot 10 \cdot 9.8 = 29.4$ N.

## Worked example

A 1200 kg car's engine pushes forward with 3000 N, and air drag and friction push back with 600 N. What is its acceleration?

$$F_{\text{net}} = 3000 - 600 = 2400\ \text{N}, \qquad a = \frac{F_{\text{net}}}{m} = \frac{2400}{1200} = 2\ \text{m/s}^2$$

Note the first step: always add up the forces *before* dividing by mass.

## In code

The law gives acceleration; a simulation turns that into motion step by step. This is **Euler integration**, used throughout the course:

```python
m, dt = 1200.0, 0.1          # mass (kg), time step (s)
v, x = 0.0, 0.0              # velocity (m/s), position (m)
for step in range(50):       # simulate 5 seconds
    F_net = 3000 - 600
    a = F_net / m            # Newton's second law
    v = v + a * dt           # velocity changes by a·dt
    x = x + v * dt           # position changes by v·dt
print(round(v, 2), "m/s")    # 10.0 m/s after 5 s
```

## Recap

- $\vec{F}_{\text{net}} = m\vec{a}$: net force causes acceleration.
- Use the *net* force: add all forces as vectors first.
- Acceleration points in the direction of the net force.
- In a simulation: force, then acceleration, then velocity, then position.
- Weight $mg$; on a flat floor $N = mg$; sliding friction $f = \mu N$.

## Check yourself

### A 4 kg box is pulled with 20 N while friction resists with 8 N. What is its acceleration?
- [ ] $5\ \text{m/s}^2$
- [x] $3\ \text{m/s}^2$
- [ ] $7\ \text{m/s}^2$
- [ ] $12\ \text{m/s}^2$
Why: The net force is $20 - 8 = 12$ N, and $a = 12 / 4 = 3$ m/s². The answer 5 forgets friction; 7 adds the forces instead of subtracting.

### A spacecraft far from any planet moves at a steady 8 km/s with its engines off. What is the net force on it?
- [ ] Forward, to keep it moving
- [x] Zero
- [ ] Backward, to slow it down
Why: Constant velocity means zero acceleration, so $F_{\text{net}} = m \cdot 0 = 0$. No force is needed to keep moving, only to change motion.

### The same net force acts on a 2 kg cart and a 6 kg cart. How do their accelerations compare?
- [ ] They are equal
- [ ] The 6 kg cart's is 3 times larger
- [x] The 2 kg cart's is 3 times larger
Why: $a = F/m$, so with the same $F$, a mass 3 times smaller gets an acceleration 3 times larger.

## Final test

### A net force of [[F]] N acts on a [[m]] kg object. What is its acceleration?
Given: m = 2..10; a = 2..8; F = m*a
Require: m != a
- [x] $[[a]]\ \text{m/s}^2$
- [ ] $[[F*m]]\ \text{m/s}^2$
- [ ] $[[F-m]]\ \text{m/s}^2$
- [ ] $[[round(m/F, 2)]]\ \text{m/s}^2$
Why: $a = F/m = [[F]]/[[m]] = [[a]]$ m/s². Multiplying gives $[[F*m]]$, which doesn't even have the right units.

### What net force gives a [[m]] kg car an acceleration of $[[a]]\ \text{m/s}^2$?
Given: m = 800..2000 step 100; a = 2..5
- [x] $[[m*a]]$ N
- [ ] $[[round(m/a)]]$ N
- [ ] $[[m+a]]$ N
- [ ] $[[m]]$ N
Why: $F = ma = [[m]] \times [[a]] = [[m*a]]$ N.

### Two people push a [[m]] kg crate: one with [[F1]] N to the right, one with [[F2]] N to the left. What is the acceleration?
Given: m = 10..50 step 10; a = 1..4; F2 = 20..80 step 10; F1 = F2 + m*a
- [x] $[[a]]\ \text{m/s}^2$ to the right
- [ ] $[[(F1+F2)/m]]\ \text{m/s}^2$ to the right
- [ ] $[[a]]\ \text{m/s}^2$ to the left
- [ ] $[[round(F1/m, 2)]]\ \text{m/s}^2$ to the right
Why: Net force $= [[F1]] - [[F2]] = [[F1-F2]]$ N to the right, so $a = [[F1-F2]]/[[m]] = [[a]]$ m/s² to the right. Adding the forces treats them as if they pointed the same way.

### A box slides at constant velocity while you push it with [[P]] N. What is the friction force?
Given: P = 10..90 step 5
- [x] [[P]] N, opposite to your push
- [ ] 0 N
- [ ] [[2*P]] N, opposite to your push
- [ ] [[P/2]] N, opposite to your push
Why: Constant velocity means $a = 0$, so the net force is zero: friction exactly balances your [[P]] N push.

### The same net force acts on a body whose mass is multiplied by [[k]]. What happens to its acceleration?
Given: k = 2..5
- [x] It becomes [[k]] times smaller
- [ ] It becomes [[k]] times larger
- [ ] It stays the same
- [ ] It becomes [[k^2]] times smaller
Why: $a = F/m$. With the same $F$, a mass [[k]] times larger gives an acceleration [[k]] times smaller.

### A [[m]] kg object starts at rest under a net force of [[F]] N. Using Euler steps with `dt = [[dt]]`, what is `v` after [[n]] steps?
Given: m = 2..5; a = 1..4; F = m*a; dt = one of 0.1, 0.5, 0.25; n = 2..5
Require: m != n
- [x] $[[a*dt*n]]$ m/s
- [ ] $[[a*n]]$ m/s
- [ ] $[[F*dt*n]]$ m/s
- [ ] $[[a*dt]]$ m/s
Why: $a = [[F]]/[[m]] = [[a]]$ m/s². Each step adds $a \cdot dt = [[a*dt]]$ m/s, so after [[n]] steps $v = [[a*dt*n]]$ m/s.

### What is the weight of a $[[m]]$ kg object ($g = 9.8\ \text{m/s}^2$)?
Given: m = 2..90
- [x] $[[9.8*m]]$ N
- [ ] $[[m]]$ N
- [ ] $[[round(m/9.8, 2)]]$ N
- [ ] $[[m + 9.8]]$ N
Why: $W = mg = [[m]] \cdot 9.8 = [[9.8*m]]$ N. Mass ($[[m]]$ kg) and weight (a force, in N) are different things.

### A $[[m]]$ kg box on a flat floor is pulled with $[[P]]$ N. The coefficient of friction is $[[mu]]$ ($g = 9.8\ \text{m/s}^2$). What is its acceleration?
Given: m = 2..10; mu = one of 0.1, 0.2, 0.3, 0.4, 0.5; a = 1..5; P = m*a + mu*m*9.8
Require: abs(P/m - a) > 0.01
- [x] $[[a]]\ \text{m/s}^2$
- [ ] $[[round(P/m, 2)]]\ \text{m/s}^2$
- [ ] $[[round((P + mu*m*9.8)/m, 2)]]\ \text{m/s}^2$
- [ ] $[[round(P/m - mu, 2)]]\ \text{m/s}^2$
Why: $N = mg = [[m*9.8]]$ N, so $f = \mu N = [[mu]] \cdot [[m*9.8]] = [[mu*m*9.8]]$ N. Net force $[[P]] - [[mu*m*9.8]] = [[m*a]]$ N, and $a = [[m*a]] / [[m]] = [[a]]\ \text{m/s}^2$.

### What does Newton's second law state?
- [ ] Every action has an equal and opposite reaction
- [x] The net force on an object equals its mass times its acceleration
- [ ] An object keeps moving unless a force acts on it
- [ ] Force equals mass times velocity
Why: $\vec{F}_{\text{net}} = m\vec{a}$. The other statements are the third law, the first law, and a common mistake (velocity instead of acceleration).

### Which unit is the same as one newton?
- [ ] $\text{kg·m/s}$
- [x] $\text{kg·m/s}^2$
- [ ] $\text{kg/s}^2$
- [ ] $\text{m/s}^2$
Why: From $F = ma$: kg times m/s² gives $\text{kg·m/s}^2$, which is one newton.

### In which direction does an object accelerate?
- [ ] Always in the direction it is moving
- [x] In the direction of the net force
- [ ] Opposite to the net force
- [ ] Straight down
Why: $\vec{a} = \vec{F}_{\text{net}}/m$, so acceleration points the same way as the net force, even if the object is moving another way.

### What is the net force on an object?
- [ ] The largest force acting on it
- [x] The vector sum of all forces acting on it
- [ ] The force of gravity on it
- [ ] Its mass times its velocity
Why: Add all forces as vectors; forces that cancel add nothing. Newton's second law uses this sum.

### In Newton's second law, what does mass describe?
- [x] How strongly the object resists changes in its motion
- [ ] How fast the object moves
- [ ] The force of gravity on the object
- [ ] The object's size
Why: The larger the mass, the smaller the acceleration a given force produces. The force of gravity on it is its weight, a different quantity.

### The net force on a moving object is zero. What happens to it?
- [ ] It slows down and stops
- [x] It keeps moving at the same velocity
- [ ] It speeds up
- [ ] It changes direction
Why: $F_{\text{net}} = 0$ means $a = 0$, so the velocity doesn't change. Slowing down would need a net force opposite to the motion.

### In an Euler simulation, which line comes right after computing `a = F_net / m`?
- [x] `v = v + a * dt`
- [ ] `x = x + a * dt`
- [ ] `F_net = m * v`
- [ ] `a = a + v * dt`
Why: Acceleration changes velocity, then velocity changes position. Position is never updated directly with acceleration in this method.

### What does Newton's third law say?
- [ ] Force equals mass times acceleration
- [x] If A pushes on B, B pushes on A with an equal and opposite force
- [ ] Objects at rest stay at rest
- [ ] Friction always equals weight
Why: The pair of forces acts on two different objects, so they don't cancel each other.

### How is sliding friction found?
- [x] $f = \mu N$, where $N$ is the normal force
- [ ] $f = \mu m$
- [ ] $f = mg$
- [ ] $f = ma$
Why: Friction grows with how hard the surfaces press together ($N$) and with $\mu$, which depends on the surfaces.

### What is acceleration?
- [x] The rate of change of velocity
- [ ] The rate of change of position
- [ ] The force on an object
- [ ] The distance travelled per second
Why: Acceleration says how fast the velocity changes, in m/s². The rate of change of position is velocity.

### Why must you add up all the forces before dividing by mass?
- [ ] Because mass changes when forces act
- [x] Because the law uses the net force, and forces that cancel produce no acceleration
- [ ] Because only the largest force counts
- [ ] It doesn't matter in which order you do it
Why: $a = F_{\text{net}}/m$. Dividing one force by the mass ignores the forces pushing the other way.
