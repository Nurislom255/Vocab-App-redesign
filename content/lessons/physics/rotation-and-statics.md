---
title: Torque and static equilibrium
word: torque
week: 4
topic: Rotation and statics
tier: hard
minutes: 6
majors: be, ie
---
## Core idea

A force can push something along, but it can also **turn** it. Opening a door, tightening a bolt, lifting a cup with your forearm, a crane holding a load: all are about turning effects. The turning effect of a force is its **torque**. A structure (or a body) that stays still must have no net force **and** no net torque. That is **static equilibrium**, the basis of statics.

## Torque

The torque of a force $F$ about a pivot is

$$\tau = r F \sin\theta$$

- $r$ is the distance from the pivot to where the force acts (the **lever arm** when the force is perpendicular).
- $\theta$ is the angle between the arm and the force. A perpendicular force ($\theta = 90°$, $\sin\theta = 1$) gives the largest torque, $\tau = rF$. A force pointing straight at the pivot ($\theta = 0$) gives no torque at all.
- Units: newton-metres (N·m).

Torque has a direction: it turns things **counterclockwise** (usually counted positive) or **clockwise** (negative). That is why a door handle is far from the hinges: the same push gives more torque with a larger $r$.

## Static equilibrium

An object stays at rest when both of these hold:

1. **Forces balance**: $\sum F = 0$ (up equals down, left equals right).
2. **Torques balance**: $\sum \tau = 0$ about **any** point.

You can choose the pivot point freely. A good choice is a point where an unknown force acts: that force then has no torque and drops out of the equation.

**A seesaw.** Masses $m_1$ and $m_2$ sit at distances $d_1$ and $d_2$ on opposite sides of the pivot. It balances when the clockwise and counterclockwise torques are equal: $m_1 g\, d_1 = m_2 g\, d_2$, so $d_2 = \dfrac{m_1 d_1}{m_2}$. The heavier person sits closer.

**A beam on two supports.** A load $W$ hangs at distance $a$ from the left end of a beam of length $L$. Taking torques about the left support, the right support pushes up with $R = \dfrac{W a}{L}$; the left one takes the rest, $W - R$. A load in the middle is shared equally.

## Levers in the body and in machines

Your forearm is a lever with the pivot at the elbow. The biceps attaches only about 4–5 cm from the elbow, but a cup in your hand is about 30–35 cm away. For equilibrium the muscle force $F_m$ must satisfy $F_m d = W D$, so the muscle pulls with $F_m = W\dfrac{D}{d}$: seven or eight times the weight it holds. The same idea sizes the hydraulic arm of an excavator or the counterweight of a tower crane.

## Centre of mass

Gravity acts on every part of an object, but for torque you can treat the whole weight as acting at one point: the **centre of mass** (centre of gravity). For masses along a line,

$$x_{cm} = \frac{m_1 x_1 + m_2 x_2 + \dots}{m_1 + m_2 + \dots}$$

An object resting on a base is stable while its centre of mass is above the base. Leaning a forklift's load too far forward moves the centre of mass past the front wheels and it tips.

## Worked example

A 60 N load hangs 1.5 m from the left end of a 4 m beam resting on supports at both ends. Torques about the left end: $R \cdot 4 = 60 \cdot 1.5$, so the right support gives $R = 22.5$ N and the left support gives $60 - 22.5 = 37.5$ N. The left support is closer to the load, so it carries more.

## Recap

- Torque $\tau = rF\sin\theta$; largest when the force is perpendicular, zero when it points at the pivot.
- Equilibrium: $\sum F = 0$ and $\sum \tau = 0$; pick the pivot where an unknown force acts.
- Seesaw: $m_1 d_1 = m_2 d_2$. Beam: $R = Wa/L$.
- Levers in the body trade force for distance: muscles pull many times the load.
- Centre of mass: the mass-weighted average position; stable while it is above the base.

## Check yourself

### You push a door at its handle, perpendicular to it. Then you push equally hard halfway to the hinges. What happens to the torque?
- [ ] It doubles
- [x] It halves
- [ ] It stays the same
Why: $\tau = rF$; halving $r$ halves the torque.

### What two conditions must hold for an object to stay at rest?
- [x] Net force zero and net torque zero
- [ ] Net force zero only
- [ ] Net torque zero only
Why: Balanced forces stop it moving off; balanced torques stop it turning.

### Two equal masses sit 1 m and 2 m from the left end of a light rod. Where is their centre of mass?
- [ ] 1 m
- [x] 1.5 m
- [ ] 2 m
Why: Equal masses: the centre of mass is halfway between them.

## Final test

### A $[[F]]$ N force acts perpendicular to a spanner $[[r]]$ m from the bolt. What torque does it give?
Given: F = 10..100 step 5; r = one of 0.2, 0.25, 0.4, 0.5, 2
- [x] $[[F*r]]$ N·m
- [ ] $[[round(F/r, 2)]]$ N·m
- [ ] $[[F + r]]$ N·m
- [ ] $[[F*r/2]]$ N·m
Why: Perpendicular force: $\tau = rF = [[r]] \times [[F]] = [[F*r]]$ N·m.

### A $[[F]]$ N force acts $[[r]]$ m from a pivot at $[[a]]°$ to the arm. What is its torque?
Given: F = 10..80 step 10; r = one of 0.5, 2, 3, 0.4; a = one of 30, 60
- [x] $[[round(F*r*sin(a*pi/180), 1)]]$ N·m
- [ ] $[[round(F*r*cos(a*pi/180), 1)]]$ N·m
- [ ] $[[F*r]]$ N·m
- [ ] $[[round(F/r, 1)]]$ N·m
Why: $\tau = rF\sin\theta = [[r]] \times [[F]] \times \sin [[a]]° \approx [[round(F*r*sin(a*pi/180), 1)]]$ N·m. Only the perpendicular part of the force turns the arm.

### A $[[m1]]$ kg child sits $[[d1]]$ m from a seesaw's pivot. How far from the pivot, on the other side, must a $[[m2]]$ kg child sit to balance it?
Given: m1 = 20..40 step 5; d1 = one of 1, 1.2, 1.5, 2; m2 = 25..60 step 5
Require: m1 != m2 and m1*d1 != m2
- [x] $[[round(m1*d1/m2, 2)]]$ m
- [ ] $[[round(m2*d1/m1, 2)]]$ m
- [ ] $[[d1]]$ m
- [ ] $[[round(m2/(m1*d1), 2)]]$ m
Why: Balance the torques: $[[m1]]g \times [[d1]] = [[m2]]g \times d_2$, so $d_2 = \dfrac{[[m1]] \times [[d1]]}{[[m2]]} \approx [[round(m1*d1/m2, 2)]]$ m. $g$ cancels.

### A hand holds a $[[M]]$ kg mass $[[D]]$ m from the elbow. The biceps attaches $[[d]]$ m from the elbow. What force must it pull with (the forearm's own weight ignored, $g = 9.8$)?
Given: M = 2..10; D = one of 0.3, 0.35; d = one of 0.04, 0.05
- [x] $[[round(M*9.8*D/d)]]$ N
- [ ] $[[round(M*9.8, 1)]]$ N
- [ ] $[[round(M*9.8*d/D, 1)]]$ N
- [ ] $[[round(M*D/d, 1)]]$ N
Why: Torques about the elbow: $F_m \times [[d]] = [[M]] \times 9.8 \times [[D]]$, so $F_m \approx [[round(M*9.8*D/d)]]$ N, many times the weight.

### A $[[m1]]$ kg mass sits at $x = 0$ and a $[[m2]]$ kg mass at $x = [[x2]]$ m. Where is their centre of mass?
Given: m1 = 1..6; m2 = 1..6; x2 = 2..10
Require: m1 != m2
- [x] $x = [[round(m2*x2/(m1 + m2), 2)]]$ m
- [ ] $x = [[x2/2]]$ m
- [ ] $x = [[round(m1*x2/(m1 + m2), 2)]]$ m
- [ ] $x = [[x2]]$ m
Why: $x_{cm} = \dfrac{[[m1]] \cdot 0 + [[m2]] \cdot [[x2]]}{[[m1]] + [[m2]]} \approx [[round(m2*x2/(m1 + m2), 2)]]$ m, closer to the heavier mass.

### A $[[L]]$ m beam rests on supports at both ends. A $[[W]]$ N load hangs $[[a]]$ m from the left end. How hard does the right support push up (beam weight ignored)?
Given: W = 100..1000 step 100; L = 4..10; a = 1..9
Require: a < L and 2*a != L
- [x] $[[round(W*a/L, 1)]]$ N
- [ ] $[[round(W*(L - a)/L, 1)]]$ N
- [ ] $[[W]]$ N
- [ ] $[[W/2]]$ N
Why: Torques about the left end: $R \times [[L]] = [[W]] \times [[a]]$, so $R \approx [[round(W*a/L, 1)]]$ N. The left support takes the rest.

### What is torque?
- [x] The turning effect of a force about a pivot
- [ ] A force that moves an object in a straight line
- [ ] The weight of an object
- [ ] The speed of rotation
Why: $\tau = rF\sin\theta$ measures how strongly a force turns something.

### A force points straight at the pivot. What torque does it give?
- [ ] The largest possible
- [x] Zero
- [ ] Half of $rF$
- [ ] It depends on the mass
Why: $\theta = 0$, so $\sin\theta = 0$: it pulls on the pivot without turning anything.

### What is the unit of torque?
- [ ] N/m
- [x] N·m
- [ ] J/s
- [ ] kg·m/s
Why: Force times distance: newton-metres.

### Why is it smart to take torques about the point where an unknown force acts?
- [ ] That force becomes larger
- [x] That force has no torque there, so it drops out of the equation
- [ ] The torques no longer need to balance
- [ ] It is the only point where $\sum\tau = 0$
Why: Its lever arm is zero, leaving one fewer unknown.

### A beam on two supports carries a load exactly in its middle. How is the load shared?
- [x] Each support takes half
- [ ] The left support takes all of it
- [ ] The right support takes all of it
- [ ] It depends on the beam's length only
Why: By symmetry the torques balance only when both supports push equally.

### Why does the biceps pull with a force much larger than the weight in the hand?
- [ ] Muscles are weak
- [x] It attaches much closer to the elbow than the hand is, so its lever arm is short
- [ ] The weight is doubled by gravity
- [ ] The forearm has no pivot
Why: $F_m d = W D$ with $d \ll D$ means $F_m \gg W$.

### What is the centre of mass?
- [ ] The heaviest part of an object
- [x] The point where the whole weight can be treated as acting
- [ ] Always the geometric middle
- [ ] The pivot point
Why: It is the mass-weighted average position; for uneven objects it is not the geometric middle.

### When does an object resting on a base tip over?
- [ ] When it is heavy
- [x] When its centre of mass moves beyond the edge of its base
- [ ] When it is tall
- [ ] Never, if the floor is flat
Why: Then its weight gives a torque that turns it over the edge.

### Which way of counting torques is usual?
- [x] Counterclockwise positive, clockwise negative
- [ ] All torques are positive
- [ ] Clockwise only
- [ ] Torques have no direction
Why: Signs let the torques cancel in $\sum\tau = 0$.
