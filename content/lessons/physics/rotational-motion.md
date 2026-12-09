---
title: Rotational motion
word: moment of inertia
week: 5
topic: Rotational motion
tier: full
minutes: 5
majors: ie
---
## Core idea

Motors, flywheels, gears, pulleys and turbines all spin. Rotation has its own versions of the quantities you know from straight-line motion: angle instead of position, **angular velocity** instead of velocity, **torque** instead of force, and **moment of inertia** instead of mass. Every formula from Newton's laws has a rotating twin.

## Angular quantities

- **Angular velocity** $\omega$ in rad/s. One turn is $2\pi$ rad, so a motor at $n$ revolutions per minute (rpm) turns at $\omega = \dfrac{2\pi n}{60}$.
- A point at radius $r$ moves at speed $v = \omega r$: the rim of a wheel moves faster than its hub.
- **Angular acceleration** $\alpha$ in rad/s².

## Moment of inertia

The **moment of inertia** $I$ says how hard an object is to spin up. It depends on the mass **and on how far the mass is from the axis**:

$$I = \sum m r^2$$

Two masses $m$ at radius $r$ give $I = 2mr^2$. Mass far from the axis counts much more, because of the square. That is why a flywheel puts its mass in a heavy rim. A solid disc has $I = \tfrac{1}{2}MR^2$; a thin ring has $I = MR^2$.

## Newton's second law for rotation

$$\tau = I\alpha$$

A torque gives an angular acceleration, just as a force gives an acceleration. A spinning object also stores **rotational kinetic energy** $E = \tfrac{1}{2} I \omega^2$; flywheels use this to smooth the output of engines and presses.

## Angular momentum

**Angular momentum** is $L = I\omega$. With no outside torque it stays constant: $I_1\omega_1 = I_2\omega_2$. If the mass moves inward ($I$ drops), the spin speeds up, like a skater pulling in their arms.

## Gears and pulleys

Two meshed gears have the same speed at the teeth, so $\omega_1 r_1 = \omega_2 r_2$. Since the teeth are the same size, the radius is proportional to the number of teeth $N$:

$$n_2 = n_1 \frac{N_1}{N_2}$$

A small gear driving a large one slows the output down and **multiplies the torque** by the same ratio (ignoring losses). Belts and pulleys work the same way with the pulley radii.

## Worked example

A motor at 1500 rpm turns $\omega = 2\pi \cdot 1500 / 60 \approx 157$ rad/s. Its 15-tooth gear drives a 45-tooth gear, which turns at $1500 \cdot 15/45 = 500$ rpm, with three times the torque.

## Recap

- $\omega = 2\pi n/60$ from rpm; $v = \omega r$.
- $I = \sum mr^2$: mass far from the axis counts most.
- $\tau = I\alpha$; $E = \tfrac{1}{2}I\omega^2$; $L = I\omega$ is conserved without outside torque.
- Gears: $n_2 = n_1 N_1/N_2$; slower output means more torque.

## Check yourself

### A small gear drives a larger one. What happens to the output?
- [ ] Faster, with less torque
- [x] Slower, with more torque
- [ ] The same speed and torque
Why: The large gear turns fewer times, and the torque is multiplied by the same ratio.

### Which flywheel is harder to spin up, if both have the same mass?
- [x] One with the mass in its rim
- [ ] One with the mass near the axle
- [ ] They are the same
Why: $I = \sum mr^2$ grows with the square of the distance from the axis.

### A spinning platform's mass moves inward. What happens to its spin?
- [ ] It slows down
- [x] It speeds up
- [ ] It stays the same
Why: $L = I\omega$ is constant; a smaller $I$ means a larger $\omega$.

## Final test

### A motor turns at $[[n]]$ rpm. What is its angular velocity?
Given: n = one of 60, 120, 300, 600, 1200, 1500, 3000
- [x] $[[round(2*pi*n/60, 1)]]$ rad/s
- [ ] $[[round(n/60, 1)]]$ rad/s
- [ ] $[[round(2*pi*n)]]$ rad/s
- [ ] $[[round(n/(2*pi), 1)]]$ rad/s
Why: $\omega = \dfrac{2\pi n}{60} = \dfrac{2\pi \times [[n]]}{60} \approx [[round(2*pi*n/60, 1)]]$ rad/s. $[[round(n/60, 1)]]$ is revolutions per second.

### Two $[[m]]$ kg masses sit $[[r]]$ m from an axis, on opposite sides. What is their moment of inertia (the rod is light)?
Given: m = 1..5; r = one of 0.5, 1.5, 2, 3
- [x] $[[2*m*r^2]]$ kg·m²
- [ ] $[[m*r^2]]$ kg·m²
- [ ] $[[4*m*r^2]]$ kg·m²
- [ ] $[[m*r^2/2]]$ kg·m²
Why: $I = \sum mr^2 = 2 \times [[m]] \times [[r]]^2 = [[2*m*r^2]]$ kg·m².

### A wheel has $I = [[I]]$ kg·m². What torque gives it an angular acceleration of $[[a]]$ rad/s²?
Given: I = 2..20; a = 2..10
Require: I != a
- [x] $[[I*a]]$ N·m
- [ ] $[[round(I/a, 2)]]$ N·m
- [ ] $[[round(a/I, 2)]]$ N·m
- [ ] $[[I + a]]$ N·m
Why: $\tau = I\alpha = [[I]] \times [[a]] = [[I*a]]$ N·m.

### A flywheel with $I = [[I]]$ kg·m² spins at $[[w]]$ rad/s. How much kinetic energy does it store?
Given: I = 1..10; w = 3..20
- [x] $[[I*w^2/2]]$ J
- [ ] $[[I*w^2]]$ J
- [ ] $[[I*w/2]]$ J
- [ ] $[[I*w]]$ J
Why: $E = \tfrac{1}{2}I\omega^2 = \tfrac{1}{2} \times [[I]] \times [[w]]^2 = [[I*w^2/2]]$ J.

### A $[[N1]]$-tooth gear at $[[n1]]$ rpm drives a $[[N2]]$-tooth gear. How fast does the second gear turn?
Given: N1 = 10..40 step 5; N2 = 20..80 step 10; n1 = one of 600, 900, 1200, 1500
Require: N1 != N2
- [x] $[[round(n1*N1/N2, 1)]]$ rpm
- [ ] $[[round(n1*N2/N1, 1)]]$ rpm
- [ ] $[[n1]]$ rpm
- [ ] $[[round(n1*sqrt(N1/N2), 1)]]$ rpm
Why: The teeth move at the same speed: $n_2 = n_1 \dfrac{N_1}{N_2} = [[n1]] \times \dfrac{[[N1]]}{[[N2]]} \approx [[round(n1*N1/N2, 1)]]$ rpm.

### A platform with $I = [[I1]]$ kg·m² spins freely at $[[w1]]$ rad/s. A load slides so that $I$ becomes $[[I2]]$ kg·m². What is the new angular velocity?
Given: I1 = 2..8; I2 = 2..8; w1 = 2..10
Require: I1 != I2
- [x] $[[round(I1*w1/I2, 2)]]$ rad/s
- [ ] $[[round(I2*w1/I1, 2)]]$ rad/s
- [ ] $[[w1]]$ rad/s
- [ ] $[[round(w1*sqrt(I1/I2), 2)]]$ rad/s
Why: No outside torque, so $I_1\omega_1 = I_2\omega_2$: $\omega_2 = \dfrac{[[I1]] \times [[w1]]}{[[I2]]} \approx [[round(I1*w1/I2, 2)]]$ rad/s.

### What is the rotating twin of mass?
- [ ] Torque
- [x] Moment of inertia
- [ ] Angular velocity
- [ ] Angular momentum
Why: Mass resists acceleration; moment of inertia resists angular acceleration.

### What is Newton's second law for rotation?
- [x] $\tau = I\alpha$
- [ ] $F = ma$ only
- [ ] $\tau = I\omega$
- [ ] $L = \tau\alpha$
Why: Torque gives angular acceleration in proportion to the moment of inertia.

### How fast does a point at radius $r$ on a wheel move?
- [ ] $v = \omega / r$
- [x] $v = \omega r$
- [ ] $v = \omega$
- [ ] $v = r$
Why: Points further out travel a longer circle in the same time.

### When is angular momentum conserved?
- [x] When no outside torque acts
- [ ] Only when the object is at rest
- [ ] When the speed is constant
- [ ] Always, whatever acts on it
Why: Like momentum and force, angular momentum changes only through torque.

### Which has the larger moment of inertia, for the same mass and radius?
- [ ] A solid disc
- [x] A thin ring
- [ ] They are equal
- [ ] It depends on the speed
Why: A ring has all its mass at the rim: $MR^2$, versus $\tfrac{1}{2}MR^2$ for a disc.

### What is a flywheel used for?
- [ ] To make an engine lighter
- [x] To store rotational energy and smooth out changes in speed
- [ ] To stop rotation quickly
- [ ] To change the direction of a force
Why: Its large $I$ stores $\tfrac{1}{2}I\omega^2$ and resists sudden changes in $\omega$.

### In an ideal gear pair, what happens to the torque when the speed is reduced by a factor of 3?
- [ ] It is divided by 3
- [x] It is multiplied by 3
- [ ] It stays the same
- [ ] It is multiplied by 9
Why: Power $= \tau\omega$ is passed on (no losses), so a third of the speed means three times the torque.

### How many radians are in one full turn?
- [ ] $\pi$
- [x] $2\pi$
- [ ] $360$
- [ ] $1$
Why: A full circle is $2\pi$ radians (360°), which gives $\omega = 2\pi n/60$ from rpm.
