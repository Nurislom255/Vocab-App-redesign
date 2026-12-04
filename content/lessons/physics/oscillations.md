---
title: Oscillations
word: simple harmonic motion
week: 6
topic: Oscillations
tier: full
minutes: 5
weeks: cs=3
---
## Core idea

A mass on a spring, a pendulum, a vibrating machine part, a heartbeat signal: all repeat in time. The simplest repeating motion is **simple harmonic motion** (SHM). It happens whenever the restoring force is proportional to the displacement, like a spring's $F = -kx$.

## Simple harmonic motion

The position follows a cosine wave:

$$x(t) = A\cos(\omega t)$$

- **Amplitude** $A$: the largest displacement.
- **Angular frequency** $\omega$, in rad/s. For a mass $m$ on a spring of stiffness $k$: $\omega = \sqrt{\dfrac{k}{m}}$.
- **Period** $T = \dfrac{2\pi}{\omega}$: the time for one full cycle. **Frequency** $f = \dfrac{1}{T}$, in hertz (Hz, cycles per second).

So a stiffer spring oscillates faster, a heavier mass slower. The period does **not** depend on the amplitude.

A **pendulum** of length $L$ (small swings) has $T = 2\pi\sqrt{\dfrac{L}{g}}$: only the length matters, not the mass.

## Worked example

A 2 kg mass on a spring with $k = 50$ N/m: $\omega = \sqrt{50/2} = 5$ rad/s, $T = \dfrac{2\pi}{5} \approx 1.26$ s, $f \approx 0.80$ Hz.

## Damping and resonance

Real oscillations lose energy to friction and air: **damping** makes the amplitude shrink over time. A car's shock absorbers are strong damping on purpose.

If you push an oscillator periodically, it responds most when your pushing frequency matches its **natural frequency**: **resonance**. A child's swing pushed at the right moment goes higher each time; a machine running at a structure's natural frequency can shake it apart.

## Signals and Fourier analysis

Any repeating signal can be written as a sum of sines and cosines with different frequencies. **Fourier analysis** finds which frequencies are present and how strong each is. The labs do this with the discrete Fourier transform (`numpy.fft`), for example to find the main frequency of a measured vibration. To capture a frequency $f$ correctly you must sample more than $2f$ times per second.

```python
import numpy as np
t = np.linspace(0, 1, 1000, endpoint=False)          # 1 s, 1000 samples
signal = np.sin(2*np.pi*5*t) + 0.5*np.sin(2*np.pi*40*t)
spectrum = np.abs(np.fft.rfft(signal))
print(np.argsort(spectrum)[-2:])                      # [40  5]: the two frequencies
```

## Recap

- SHM: $x = A\cos(\omega t)$; spring $\omega = \sqrt{k/m}$; $T = 2\pi/\omega$; $f = 1/T$.
- Pendulum: $T = 2\pi\sqrt{L/g}$.
- Damping shrinks the amplitude; resonance is a big response at the natural frequency.
- Fourier analysis splits a signal into frequencies.

## Check yourself

### A mass on a spring has $\omega = 5$ rad/s. What is its period?
- [ ] $5$ s
- [x] $\dfrac{2\pi}{5}$ s
- [ ] $10\pi$ s
Why: $T = \dfrac{2\pi}{\omega}$.

### You double the amplitude of a spring's oscillation. What happens to the period?
- [x] It stays the same
- [ ] It doubles
- [ ] It halves
Why: In SHM the period depends only on $k$ and $m$, not on the amplitude.

### What is resonance?
- [ ] The oscillation dying out
- [x] A large response when the driving frequency matches the natural frequency
- [ ] Two springs in a row
Why: Pushes in step with the natural motion keep adding energy.

## Final test

### A $[[m]]$ kg mass hangs on a spring with $k = [[k]]$ N/m. What is its angular frequency?
Given: m = 1..5; w = 2..10; k = m*w^2
- [x] $[[w]]$ rad/s
- [ ] $[[w^2]]$ rad/s
- [ ] $[[round(sqrt(m/k), 3)]]$ rad/s
- [ ] $[[k*m]]$ rad/s
Why: $\omega = \sqrt{k/m} = \sqrt{[[k]] / [[m]]} = \sqrt{[[w^2]]} = [[w]]$ rad/s.

### An oscillator has a period of $[[T]]$ s. What is its frequency?
Given: T = one of 0.1, 0.2, 0.25, 0.5, 2, 4, 5
- [x] $[[1/T]]$ Hz
- [ ] $[[T]]$ Hz
- [ ] $[[round(2*pi/T, 2)]]$ Hz
- [ ] $[[2*T]]$ Hz
Why: $f = \dfrac{1}{T} = \dfrac{1}{[[T]]} = [[1/T]]$ Hz.

### An oscillator has $\omega = [[w]]$ rad/s. What is its period?
Given: w = 2..12
- [x] $[[round(2*pi/w, 3)]]$ s
- [ ] $[[round(w/(2*pi), 3)]]$ s
- [ ] $[[round(1/w, 3)]]$ s
- [ ] $[[round(2*pi*w, 3)]]$ s
Why: $T = \dfrac{2\pi}{\omega} = \dfrac{2\pi}{[[w]]} \approx [[round(2*pi/w, 3)]]$ s.

### The mass on a spring is multiplied by $[[k^2]]$. What happens to the period?
Given: k = 2..6
- [x] It becomes $[[k]]$ times longer
- [ ] It becomes $[[k^2]]$ times longer
- [ ] It becomes $[[k]]$ times shorter
- [ ] It stays the same
Why: $T = 2\pi\sqrt{m/k}$, so $T$ grows like $\sqrt{m}$: $\sqrt{[[k^2]]} = [[k]]$.

### A pendulum is $[[L]]$ m long. What is its period ($g = 9.8\ \text{m/s}^2$)?
Given: L = one of 0.5, 1, 1.5, 2, 2.5, 3
- [x] $[[round(2*pi*sqrt(L/9.8), 2)]]$ s
- [ ] $[[round(2*pi*sqrt(9.8/L), 2)]]$ s
- [ ] $[[round(2*pi*L/9.8, 2)]]$ s
- [ ] $[[round(sqrt(L/9.8), 2)]]$ s
Why: $T = 2\pi\sqrt{L/g} = 2\pi\sqrt{[[L]] / 9.8} \approx [[round(2*pi*sqrt(L/9.8), 2)]]$ s.

### $x(t) = [[A]]\cos([[w]]t)$ in cm. What are the amplitude and the angular frequency?
Given: A = 2..15; w = 2..12
Require: A != w
- [x] $[[A]]$ cm and $[[w]]$ rad/s
- [ ] $[[w]]$ cm and $[[A]]$ rad/s
- [ ] $[[2*A]]$ cm and $[[w]]$ rad/s
- [ ] $[[A]]$ cm and $[[round(2*pi/w, 2)]]$ rad/s
Why: In $x = A\cos(\omega t)$ the number in front is the amplitude and the number times $t$ is $\omega$.

### What causes simple harmonic motion?
- [x] A restoring force proportional to the displacement
- [ ] A constant force
- [ ] No force at all
- [ ] Friction
Why: $F = -kx$ always pulls back toward the middle, harder the further away: that gives a cosine motion.

### What is the amplitude of an oscillation?
- [ ] The time for one cycle
- [x] The largest displacement from the middle
- [ ] The number of cycles per second
- [ ] The spring's stiffness
Why: The motion swings between $+A$ and $-A$.

### How are period and frequency related?
- [x] $f = \dfrac{1}{T}$
- [ ] $f = T$
- [ ] $f = 2\pi T$
- [ ] $f = T^2$
Why: If one cycle takes $T$ seconds, there are $1/T$ cycles per second.

### What does damping do?
- [ ] Makes the period longer forever
- [x] Makes the amplitude shrink as energy is lost
- [ ] Adds energy each cycle
- [ ] Doubles the frequency
Why: Friction and air resistance take energy out of the oscillation.

### What does a pendulum's period depend on (for small swings)?
- [ ] Its mass
- [x] Its length and $g$
- [ ] Its amplitude
- [ ] Its colour
Why: $T = 2\pi\sqrt{L/g}$; mass and amplitude don't appear.

### What does Fourier analysis do with a signal?
- [x] Splits it into sines and cosines of different frequencies
- [ ] Makes it louder
- [ ] Removes all oscillation
- [ ] Measures its mass
Why: It shows which frequencies are present and how strong each one is.

### A spring is made stiffer (larger $k$). What happens to the frequency?
- [x] It goes up
- [ ] It goes down
- [ ] It stays the same
- [ ] It becomes zero
Why: $\omega = \sqrt{k/m}$ grows with $k$: a stiffer spring pulls back harder and oscillates faster.

### To capture a signal of frequency $f$ correctly, how often must you sample it?
- [ ] Once per second
- [ ] Exactly $f$ times per second
- [x] More than $2f$ times per second
- [ ] It doesn't matter
Why: With fewer samples the wave can't be told apart from a slower one; you need more than two samples per cycle.
