---
title: Vibrations
word: resonance
week: 7
topic: Vibrations
tier: full
minutes: 7
---
## Core idea

Anything with mass and stiffness can **vibrate**: machines, bridges, buildings, the human body (organs resonate at 4–8 Hz, which is why whole-body vibration in vehicles is regulated). If a structure is pushed at its natural frequency, the motion can grow huge: **resonance**. **Damping** limits it.

## Free undamped vibration

Mass m on a spring k: $m\ddot x + kx = 0$, so the motion is a sine wave at the **natural frequency**
$$\omega_n = \sqrt{\frac{k}{m}} \text{ rad/s}, \qquad f_n = \frac{\omega_n}{2\pi}, \qquad T = \frac{1}{f_n}$$
Stiffer → faster; heavier → slower. A simple pendulum has $\omega_n = \sqrt{g/L}$.

Static deflection shortcut: $\omega_n = \sqrt{g/\delta_{st}}$, where δ_st is how far the mass sags under its own weight.

## Damped vibration

Add a damper c: $m\ddot x + c\dot x + kx = 0$. The **damping ratio** $\zeta = \frac{c}{2\sqrt{km}}$:

- ζ < 1 **underdamped**: oscillates while decaying (most structures, ζ ≈ 0.01–0.1).
- ζ = 1 **critically damped**: returns fastest without overshoot (door closers, instrument needles).
- ζ > 1 **overdamped**: slow return, no oscillation.

Damped frequency $\omega_d = \omega_n\sqrt{1 - \zeta^2}$.

## Forced vibration and resonance

A harmonic force F₀ sin ωt produces a steady response whose amplitude depends on the **frequency ratio** r = ω/ω_n. The **magnification factor**
$$MF = \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}$$
peaks near r = 1 at about 1/(2ζ). Far above resonance (r ≫ 1), the response is small: this is how **vibration isolation** works (mount machines on soft springs so the operating frequency is well above ω_n; isolation needs r > √2).

## Numerical simulation

Rewrite as first-order equations (x' = v, v' = (F − cv − kx)/m) and step forward in time (Euler, or better Runge–Kutta, e.g. `scipy.integrate.solve_ivp`). Check against the analytical ω_n and decay.

## Example

A 200 kg machine on mounts with k = 2 × 10⁵ N/m: ω_n = √1000 ≈ 31.6 rad/s (5.0 Hz). Running at 1500 rpm (157 rad/s), r ≈ 5: transmitted force falls to about 1/(r² − 1) ≈ 4 % (undamped). Running at 300 rpm (31.4 rad/s) would sit right on resonance.

## Recap

- ω_n = √(k/m); f_n = ω_n/2π; pendulum √(g/L); √(g/δ_st).
- ζ = c / (2√(km)): under-, critically, overdamped.
- Resonance near r = 1, peak ≈ 1/(2ζ); isolation needs r > √2.
- Simulate with first-order equations and an ODE solver.

## Check yourself

### What happens to natural frequency if mass increases?
- [ ] It rises
- [x] It falls
- [ ] It doesn't change
Why: ω_n = √(k/m).

### Which damping returns fastest without overshooting?
- [ ] Underdamped
- [x] Critically damped
- [ ] Overdamped
Why: ζ = 1.

## Final test

### A [[m]] kg mass on a spring with k = [[k]] N/m. What is the natural frequency in Hz?
Given: m = one of 0.5, 1, 2, 5, 10, 50, 100; k = one of 100, 500, 1000, 5000, 20000, 100000
- [x] [[round(sqrt(k/m)/(2*pi), 3)]] Hz
- [ ] [[round(sqrt(k/m), 3)]] Hz
- [ ] [[round(k/m/(2*pi), 2)]] Hz
- [ ] [[round(sqrt(m/k)/(2*pi), 5)]] Hz
Why: $\omega_n = \sqrt{[[k]]/[[m]]} \approx [[round(sqrt(k/m), 3)]]$ rad/s; ÷ 2π.

### A pendulum is [[L]] m long. What is its period? (g = 9.81)
Given: L = one of 0.1, 0.25, 0.5, 1, 2, 5, 10
- [x] [[round(2*pi*sqrt(L/9.81), 3)]] s
- [ ] [[round(sqrt(L/9.81), 3)]] s
- [ ] [[round(2*pi*sqrt(9.81/L), 3)]] s
- [ ] [[round(2*pi*L/9.81, 3)]] s
Why: $T = 2\pi\sqrt{L/g}$.

### m = [[m]] kg, k = [[k]] N/m, c = [[c]] N·s/m. What is ζ, and what kind of damping?
Given: m = one of 1, 2, 4, 5, 10; k = one of 100, 400, 1000, 2500; c = one of 2, 10, 20, 40, 100, 200, 400
- [x] [[round(c/(2*sqrt(k*m)), 3)]], [[if(c/(2*sqrt(k*m)) < 1, "underdamped", if(c/(2*sqrt(k*m)) > 1, "overdamped", "critically damped"))]]
- [ ] [[round(c/sqrt(k*m), 3)]], [[if(c/sqrt(k*m) < 1, "underdamped", "overdamped")]]
- [ ] [[round(c/(2*sqrt(k*m)), 3)]], [[if(c/(2*sqrt(k*m)) < 1, "overdamped", "underdamped")]]
Why: $\zeta = [[c]]/(2\sqrt{[[k]] \times [[m]]})$.

### A machine sags [[d]] mm on its mounts. What is its natural frequency? (g = 9.81)
Given: d = one of 1, 2, 5, 10, 20, 25, 50
- [x] [[round(sqrt(9.81/(d/1000))/(2*pi), 2)]] Hz
- [ ] [[round(sqrt(9.81/d)/(2*pi), 3)]] Hz
- [ ] [[round(sqrt(9.81/(d/1000)), 2)]] Hz
- [ ] [[round(9.81/(d/1000)/(2*pi), 1)]] Hz
Why: $\omega_n = \sqrt{g/\delta_{st}} = \sqrt{9.81/[[d/1000]]}$; ÷ 2π.

### Undamped system, frequency ratio r = [[r]]. What is the magnification factor?
Given: r = one of 0.2, 0.5, 0.8, 0.9, 1.2, 1.5, 2, 3, 5
- [x] [[round(1/abs(1 - r^2), 3)]]
- [ ] [[round(1/(1 + r^2), 3)]]
- [ ] [[round(r^2, 3)]]
- [ ] [[round(1/r, 3)]]
Why: $1/|1 - r^2| = 1/|1 - [[r^2]]|$.

### What is the natural frequency?
- [x] The frequency at which a system vibrates freely when disturbed
- [ ] The frequency of the driving force
- [ ] Always 50 Hz
- [ ] The damping ratio
Why: Set by mass and stiffness.

### What is resonance?
- [x] Large response when the driving frequency is near the natural frequency
- [ ] Zero vibration
- [ ] Very high damping
- [ ] A type of spring
Why: Energy builds up each cycle.

### What does damping do?
- [x] Removes energy and limits vibration amplitude
- [ ] Adds energy
- [ ] Raises the natural frequency greatly
- [ ] Causes resonance
Why: Shock absorbers, tissue, friction.

### For vibration isolation, the frequency ratio should be:
- [x] Greater than √2
- [ ] Exactly 1
- [ ] Less than 0.5
- [ ] Zero
Why: Above that, less force is transmitted.

### What is an underdamped response?
- [x] Oscillation that decays over time
- [ ] Return with no oscillation
- [ ] Growing oscillation
- [ ] No motion
Why: ζ < 1.

### Why is whole-body vibration around 4–8 Hz a concern?
- [x] Human organs resonate in that range
- [ ] It is mains frequency
- [ ] It is too fast to feel
- [ ] It doesn't affect people
Why: Drivers and machine operators are exposed.

### How do you simulate a vibrating system numerically?
- [x] Rewrite as first-order equations and step them with an ODE solver
- [ ] Use only statics
- [ ] Measure with a ruler
- [ ] It can't be simulated
Why: x' = v, v' = (F − cv − kx)/m.

### What does the damped natural frequency equal?
- [x] ω_n √(1 − ζ²)
- [ ] ω_n (1 + ζ)
- [ ] ω_n / ζ
- [ ] ω_n²
Why: Slightly below ω_n for light damping.

### Where does a critically damped response appear in practice?
- [x] Door closers and instrument needles
- [ ] Bells
- [ ] Guitar strings
- [ ] Tuning forks
Why: Fast settling without overshoot.

### What does a stiffer spring do to natural frequency?
- [x] Raises it
- [ ] Lowers it
- [ ] No effect
- [ ] Makes it zero
Why: ω_n = √(k/m).
