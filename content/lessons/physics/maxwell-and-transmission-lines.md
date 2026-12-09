---
title: Maxwell's equations and transmission lines
word: electromagnetic wave
week: 8
topic: Maxwell's equations and transmission lines
tier: hard
minutes: 6
majors: cs
---
## Core idea

Electric and magnetic fields are two sides of one thing. Four equations, **Maxwell's equations**, describe all of electricity, magnetism and light. Their most surprising prediction is that a changing electric field makes a magnetic field and a changing magnetic field makes an electric field, so the two can keep each other going and travel through space as an **electromagnetic wave**. In fast digital circuits, signals on wires behave like such waves, and wires must be treated as **transmission lines**.

## Maxwell's equations in words

1. **Gauss's law**: electric field lines start on positive charges and end on negative ones. The field flowing out of a closed surface is proportional to the charge inside.
2. **Gauss's law for magnetism**: there are no magnetic charges ("monopoles"). Magnetic field lines always close on themselves.
3. **Faraday's law**: a changing magnetic field makes a circulating electric field. This is induction, which drives transformers and generators.
4. **Ampère–Maxwell law**: a current **or a changing electric field** makes a circulating magnetic field. Maxwell added the second part, and it is what makes waves possible.

## Electromagnetic waves

Combining the laws gives waves whose speed in vacuum is

$$c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} \approx 3 \times 10^8\ \text{m/s}$$

the measured speed of light: light **is** an electromagnetic wave. Radio, Wi-Fi, microwaves, visible light and X-rays differ only in frequency. Like every wave, $c = f\lambda$: Wi-Fi at 2.4 GHz has $\lambda = 3 \times 10^8 / 2.4 \times 10^9 = 12.5$ cm.

In a material with relative permittivity $\varepsilon_r$ the waves are slower: $v = c/\sqrt{\varepsilon_r}$. Circuit-board material (FR-4) has $\varepsilon_r \approx 4$, so signals on a board travel at about half the speed of light, roughly 15 cm per nanosecond.

## Transmission lines

A pair of conductors (a coaxial cable, a twisted pair, a trace above a ground plane) guides a wave. When the wire is short compared with the distance a signal edge travels during its rise time, you can treat it as an ordinary wire. When it is longer, as on fast boards and cables, it is a **transmission line**: the signal needs time $t = \ell / v$ to reach the end, and it can **reflect** there.

Every line has a **characteristic impedance** $Z_0$, set by its geometry and material: commonly 50 Ω for boards and RF, 75 Ω for video cable, about 100 Ω for twisted pairs. A wave reaching a load $Z_L$ reflects with the **reflection coefficient**

$$\Gamma = \frac{Z_L - Z_0}{Z_L + Z_0}$$

and the reflected voltage is $\Gamma$ times the incoming one.

- **Matched** load, $Z_L = Z_0$: $\Gamma = 0$, no reflection. This is the goal ("termination").
- **Open** end, $Z_L = \infty$: $\Gamma = +1$, the wave reflects with the same sign.
- **Shorted** end, $Z_L = 0$: $\Gamma = -1$, it reflects inverted.

Reflections bounce back and forth and add to the signal, causing "ringing" and wrong logic levels. That is why fast buses like USB, HDMI and PCIe use controlled-impedance traces and terminations.

## Worked example

A 50 Ω line ends in a 150 Ω load: $\Gamma = (150 - 50)/(150 + 50) = 0.5$. A 2 V step arriving there sends a 1 V reflection back, and the load briefly sees $2 + 1 = 3$ V.

## Recap

- Maxwell: charges make E fields; no magnetic monopoles; changing B makes E; currents and changing E make B.
- EM waves travel at $c = 1/\sqrt{\mu_0\varepsilon_0}$; $c = f\lambda$; in a material $v = c/\sqrt{\varepsilon_r}$.
- Long wires are transmission lines with delay $\ell/v$ and impedance $Z_0$.
- $\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$: matched 0, open $+1$, short $-1$.

## Check yourself

### Which part of Maxwell's equations makes electromagnetic waves possible?
- [ ] That there are no magnetic monopoles
- [x] A changing electric field makes a magnetic field (Maxwell's addition)
- [ ] That charges make electric fields
Why: With it, changing E and B fields keep making each other and travel as a wave.

### What is the reflection coefficient of a matched load?
- [x] $0$
- [ ] $+1$
- [ ] $-1$
Why: $Z_L = Z_0$ makes the top of $\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$ zero.

### On a circuit board with $\varepsilon_r = 4$, how fast do signals travel?
- [ ] At $c$
- [x] At about $c/2$
- [ ] At about $c/4$
Why: $v = c/\sqrt{\varepsilon_r} = c/2$.

## Final test

### A radio signal has a frequency of $[[f]]$ MHz. What is its wavelength in vacuum?
Given: f = one of 100, 150, 300, 600, 1500, 2400, 3000
- [x] $[[round(300/f, 4)]]$ m
- [ ] $[[round(f/300, 4)]]$ m
- [ ] $[[round(30/f, 4)]]$ m
- [ ] $[[round(3000/f, 4)]]$ m
Why: $\lambda = \dfrac{c}{f} = \dfrac{3 \times 10^8}{[[f]] \times 10^6} \approx [[round(300/f, 4)]]$ m.

### A cable's insulation has $\varepsilon_r = [[e]]$. How fast does a signal travel along it?
Given: e = one of 2.25, 4, 9, 16
- [x] $[[3/sqrt(e)]] \times 10^8$ m/s
- [ ] $[[round(3/e, 3)]] \times 10^8$ m/s
- [ ] $[[3*sqrt(e)]] \times 10^8$ m/s
- [ ] $3 \times 10^8$ m/s
Why: $v = \dfrac{c}{\sqrt{\varepsilon_r}} = \dfrac{3 \times 10^8}{\sqrt{[[e]]}} = [[3/sqrt(e)]] \times 10^8$ m/s.

### A signal runs along a $[[L]]$ cm trace with $\varepsilon_r = [[e]]$. How long does it take to reach the end?
Given: L = 10..60 step 10; e = one of 4, 9
- [x] $[[round(L*sqrt(e)/30, 3)]]$ ns
- [ ] $[[round(L/30, 3)]]$ ns
- [ ] $[[round(L*e/30, 3)]]$ ns
- [ ] $[[round(L/(30*sqrt(e)), 3)]]$ ns
Why: $v = \dfrac{30\ \text{cm/ns}}{\sqrt{[[e]]}} = [[30/sqrt(e)]]$ cm/ns, so $t = \dfrac{[[L]]}{[[30/sqrt(e)]]} \approx [[round(L*sqrt(e)/30, 3)]]$ ns.

### A 50 Ω line ends in a $[[Z]]$ Ω load. What is the reflection coefficient?
Given: Z = one of 25, 75, 100, 150, 200, 300
- [x] $[[round((Z - 50)/(Z + 50), 3)]]$
- [ ] $[[round((50 - Z)/(Z + 50), 3)]]$
- [ ] $[[round((Z - 50)/50, 3)]]$
- [ ] $0$
Why: $\Gamma = \dfrac{Z_L - Z_0}{Z_L + Z_0} = \dfrac{[[Z]] - 50}{[[Z]] + 50} \approx [[round((Z - 50)/(Z + 50), 3)]]$.

### Visible light has a wavelength of $[[L]]$ nm. What is its frequency?
Given: L = one of 400, 480, 500, 600, 750
- [x] $[[round(3000/L, 3)]] \times 10^{14}$ Hz
- [ ] $[[round(L/3000, 4)]] \times 10^{14}$ Hz
- [ ] $[[round(300/L, 4)]] \times 10^{14}$ Hz
- [ ] $[[round(30000/L, 2)]] \times 10^{14}$ Hz
Why: $f = \dfrac{c}{\lambda} = \dfrac{3 \times 10^8}{[[L]] \times 10^{-9}} \approx [[round(3000/L, 3)]] \times 10^{14}$ Hz.

### A $[[V]]$ V step travels down a 50 Ω line whose far end is [[pick(t, "open", "shorted", "a 50 Ω resistor", "a 150 Ω resistor")]]. What voltage is reflected back?
Given: V = one of 1, 2, 3.3, 5; t = 0..3
- [x] $[[pick(t, V, -V, 0, V/2)]]$ V
- [ ] $[[pick(t, -V, V, V, -V/2)]]$ V
- [ ] $[[pick(t, 0, 0, V/2, V)]]$ V
- [ ] $[[pick(t, 2*V, 2*V, -V, 0)]]$ V
Why: $\Gamma = [[pick(t, "+1", "-1", "0", "(150 - 50)/(150 + 50) = 0.5")]]$, so the reflection is $\Gamma \times [[V]] = [[pick(t, V, -V, 0, V/2)]]$ V.

### What does Gauss's law for magnetism say?
- [ ] Magnetic fields come from magnetic charges
- [x] There are no magnetic monopoles; field lines always close
- [ ] Magnets attract iron
- [ ] Changing fields make currents
Why: Every magnet has both poles; the field leaving a closed surface is always zero.

### What does Faraday's law describe?
- [x] A changing magnetic field makes an electric field (induction)
- [ ] Charges attract each other
- [ ] Currents make magnetic fields
- [ ] Light is a particle
Why: It is how transformers and generators work.

### What showed that light is an electromagnetic wave?
- [ ] Light can be reflected
- [x] The predicted wave speed $1/\sqrt{\mu_0\varepsilon_0}$ equals the measured speed of light
- [ ] Light is bright
- [ ] Light needs air to travel
Why: Maxwell's equations predicted waves with exactly that speed.

### What is the reflection coefficient at an open end?
- [ ] $0$
- [x] $+1$
- [ ] $-1$
- [ ] $0.5$
Why: $Z_L \to \infty$ makes $\Gamma \to 1$: the wave reflects with the same sign.

### When should a wire be treated as a transmission line?
- [ ] Always, even for slow signals
- [x] When it is long compared with the distance a signal edge travels during its rise time
- [ ] Only when it carries DC
- [ ] Only for power lines
Why: Then the delay and reflections matter for the shape of the signal.

### Why do fast buses use terminated, controlled-impedance lines?
- [ ] To save copper
- [x] To avoid reflections that cause ringing and wrong logic levels
- [ ] To make signals slower
- [ ] To increase the voltage
Why: A matched load absorbs the wave instead of reflecting it.

### What sets a transmission line's characteristic impedance?
- [ ] Its length
- [x] Its geometry and insulating material
- [ ] The voltage applied
- [ ] The load at its end
Why: $Z_0$ is a property of the line itself, which is why a 50 Ω cable is 50 Ω at any length.

### How do radio waves and X-rays differ?
- [ ] One is electric, the other magnetic
- [x] Only in frequency (and wavelength)
- [ ] X-rays are not electromagnetic
- [ ] Radio waves are slower in vacuum
Why: All electromagnetic waves travel at $c$ in vacuum; they form one spectrum.
