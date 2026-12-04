---
title: Units, vectors and motion
word: velocity
week: 1
topic: Foundations
tier: hard
minutes: 6
---
## Core idea

Physics describes the world with **quantities**: a number **and** a unit. "5" means nothing; "5 m/s" is a speed. Most of the course is about how quantities like position, velocity and acceleration change in time.

## Units and dimensions

The SI base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K). Others are built from them: speed in m/s, acceleration in m/s².

**Dimensional analysis:** both sides of a correct equation have the same units. So $x = \tfrac12 a t^2$ is possible (m/s² · s² = m), but $x = a t$ is wrong (it gives m/s, a speed, not a length). It catches many mistakes before any number is computed.

Converting: $1\ \text{km/h} = \dfrac{1000\ \text{m}}{3600\ \text{s}} = \dfrac{1}{3.6}\ \text{m/s}$, so $72\ \text{km/h} = 20\ \text{m/s}$.

## Vectors

A **vector** has a size (magnitude) and a direction: displacement, velocity, force. A **scalar** has only a size: mass, time, temperature. In 2D a vector splits into components $(A_x, A_y)$:

$$A_x = A\cos\theta,\quad A_y = A\sin\theta,\qquad A = \sqrt{A_x^2 + A_y^2}$$

Example: walking 3 m east and 4 m north puts you $\sqrt{9 + 16} = 5$ m from the start.

## Kinematics with constant acceleration

**Velocity** $v$ is the rate of change of position; **acceleration** $a$ is the rate of change of velocity. With constant $a$, starting at speed $v_0$:

$$v = v_0 + at \qquad x = v_0 t + \tfrac12 a t^2 \qquad v^2 = v_0^2 + 2ax$$

Near Earth's surface a falling object has $a = g = 9.8\ \text{m/s}^2$ (ignoring air). In 2D, the $x$ and $y$ motions are independent: a thrown ball keeps its horizontal speed while gravity changes only its vertical speed.

## Worked example

A car at $20$ m/s brakes at $4\ \text{m/s}^2$. How far does it go before stopping?

Use $v^2 = v_0^2 + 2ax$ with $v = 0$ and $a = -4$: $0 = 400 - 8x$, so $x = 50$ m. Time: $0 = 20 - 4t$ gives $t = 5$ s.

## Discretisation and numerical error

A computer can't follow time continuously, so it takes small steps $dt$: $v \leftarrow v + a\,dt$, $x \leftarrow x + v\,dt$ (the Euler method, more next week). Each step makes a small error. A smaller $dt$ gives a smaller error but needs more steps.

```python
dt, v, x = 0.01, 0.0, 0.0
for _ in range(300):          # 3 seconds of free fall
    v += 9.8 * dt
    x += v * dt
print(round(x, 2))            # 44.25; exact: 0.5*9.8*3**2 = 44.1
```

## Recap

- A quantity is a number with a unit; check equations with dimensional analysis.
- Vectors have components: $A = \sqrt{A_x^2 + A_y^2}$.
- Constant $a$: $v = v_0 + at$, $x = v_0 t + \tfrac12 at^2$, $v^2 = v_0^2 + 2ax$.
- Simulations step in time; smaller steps, smaller error.

## Check yourself

### What is $72$ km/h in m/s?
- [ ] $7.2$ m/s
- [x] $20$ m/s
- [ ] $259.2$ m/s
Why: Divide by $3.6$: $72 / 3.6 = 20$.

### A car at $20$ m/s brakes at $4\ \text{m/s}^2$. How far does it go before stopping?
- [ ] $5$ m
- [ ] $80$ m
- [x] $50$ m
Why: $0 = 20^2 - 2 \cdot 4 \cdot x$ gives $x = 50$ m.

### Which equation fails dimensional analysis?
- [x] $x = at$
- [ ] $v = at$
- [ ] $x = \tfrac12 a t^2$
Why: $at$ has units m/s², times s, which is m/s: a speed, not a distance.

## Final test

### A cyclist starts at $[[v0]]$ m/s and speeds up at $[[a]]\ \text{m/s}^2$. What is the speed after $[[t]]$ s?
Given: v0 = 0..10; a = 1..4; t = 2..8
Require: v0 != a*t
- [x] $[[v0 + a*t]]$ m/s
- [ ] $[[a*t]]$ m/s
- [ ] $[[v0 + a*t^2/2]]$ m/s
- [ ] $[[v0*t + a]]$ m/s
Why: $v = v_0 + at = [[v0]] + [[a]] \cdot [[t]] = [[v0 + a*t]]$ m/s.

### An object starts from rest with acceleration $[[a]]\ \text{m/s}^2$. How far does it go in $[[t]]$ s?
Given: a = 2..8 step 2; t = 2..9
- [x] $[[a*t^2/2]]$ m
- [ ] $[[a*t^2]]$ m
- [ ] $[[a*t]]$ m
- [ ] $[[a*t/2]]$ m
Why: From rest, $x = \tfrac12 a t^2 = \tfrac12 \cdot [[a]] \cdot [[t^2]] = [[a*t^2/2]]$ m.

### A car at $[[v0]]$ m/s brakes at $[[a]]\ \text{m/s}^2$. How far does it travel before it stops?
Given: a = 2..8 step 2; k = 2..6; v0 = a*k
- [x] $[[v0^2/(2*a)]]$ m
- [ ] $[[v0^2/a]]$ m
- [ ] $[[v0/a]]$ m
- [ ] $[[v0*a]]$ m
Why: $v^2 = v_0^2 + 2ax$ with $v = 0$: $x = \dfrac{v_0^2}{2a} = \dfrac{[[v0^2]]}{[[2*a]]} = [[v0^2/(2*a)]]$ m.

### A displacement has components $[[x]]$ m east and $[[y]]$ m north. How far is it from the start?
Given: t = 0..3; k = 1..4; x = k*pick(t, 3, 4, 5, 12); y = k*pick(t, 4, 3, 12, 5)
- [x] $[[sqrt(x^2 + y^2)]]$ m
- [ ] $[[x + y]]$ m
- [ ] $[[abs(x - y)]]$ m
- [ ] $[[x^2 + y^2]]$ m
Why: $\sqrt{[[x]]^2 + [[y]]^2} = \sqrt{[[x^2 + y^2]]} = [[sqrt(x^2 + y^2)]]$ m. Adding the components would only be right if both pointed the same way.

### What is $[[k*18]]$ km/h in m/s?
Given: k = 1..8
- [x] $[[k*5]]$ m/s
- [ ] $[[round(k*18*3.6, 1)]]$ m/s
- [ ] $[[k*18/10]]$ m/s
- [ ] $[[k*18*1000]]$ m/s
Why: $1$ km/h $= \tfrac{1000}{3600}$ m/s $= \tfrac{1}{3.6}$ m/s, so $[[k*18]] / 3.6 = [[k*5]]$ m/s.

### A stone is dropped from rest. Ignoring air, how fast is it falling after $[[t]]$ s ($g = 9.8\ \text{m/s}^2$)?
Given: t = 2..9
- [x] $[[9.8*t]]$ m/s
- [ ] $[[4.9*t^2]]$ m/s
- [ ] $9.8$ m/s
- [ ] $[[round(9.8/t, 2)]]$ m/s
Why: $v = v_0 + gt = 0 + 9.8 \cdot [[t]] = [[9.8*t]]$ m/s. $[[4.9*t^2]]$ is how far it has fallen, in metres.

### What is a vector?
- [ ] A number with no unit
- [x] A quantity with a magnitude and a direction
- [ ] Any quantity measured in metres
- [ ] A very large number
Why: Displacement, velocity and force are vectors; mass and time are scalars.

### Which of these is a scalar?
- [ ] Velocity
- [ ] Force
- [x] Mass
- [ ] Displacement
Why: Mass has a size but no direction.

### What does dimensional analysis check?
- [x] That both sides of an equation have the same units
- [ ] That the numbers are correct
- [ ] That every quantity is a vector
- [ ] That the answer is positive
Why: An equation with mismatched units can't be right, whatever the numbers.

### What is acceleration?
- [ ] The rate of change of position
- [x] The rate of change of velocity
- [ ] Speed in km/h
- [ ] Distance divided by mass
Why: Velocity is how position changes; acceleration is how velocity changes, in m/s².

### A ball is thrown horizontally. Ignoring air, what happens to its horizontal speed?
- [x] It stays the same
- [ ] It grows by $9.8$ m/s each second
- [ ] It drops to zero
- [ ] It doubles
Why: Gravity acts vertically; the $x$ and $y$ motions are independent.

### In a simulation, what happens when you make the time step $dt$ smaller?
- [ ] The error gets bigger
- [x] The error gets smaller, but more steps are needed
- [ ] Nothing changes
- [ ] The simulation runs backwards
Why: Each Euler step assumes things stay constant over $dt$; shorter steps make that closer to true.

### How do you find a vector's magnitude from its components?
- [ ] $A_x + A_y$
- [x] $\sqrt{A_x^2 + A_y^2}$
- [ ] $A_x \cdot A_y$
- [ ] $\dfrac{A_y}{A_x}$
Why: The components are the two sides of a right triangle; Pythagoras gives the length.

### Which of these is the SI unit of mass?
- [ ] Gram
- [x] Kilogram
- [ ] Newton
- [ ] Pound
Why: The SI base units are the metre, kilogram, second, ampere and kelvin. The newton is a unit of force.
