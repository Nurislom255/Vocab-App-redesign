---
title: Statistical mechanics, noise and Monte Carlo
word: Monte Carlo method
week: 14
topic: Statistical mechanics, noise and Monte Carlo methods
tier: full
minutes: 5
majors: cs
---
## Core idea

A gas, a chip or a resistor contains so many particles that following each one is hopeless. **Statistical mechanics** uses probability instead: it counts the ways a system can be arranged and asks which outcomes are most likely. The same thinking explains the random **thermal noise** in every circuit and the **Monte Carlo method**, which computes answers using random numbers.

## Microstates and macrostates

Toss $N$ coins. A **microstate** is one exact result (H T T H …); there are $2^N$. A **macrostate** is a summary, such as "3 heads"; there are $N + 1$ of them. The number of microstates in a macrostate is its **multiplicity** $\Omega$. For 6 coins, "3 heads" has $\Omega = 20$ but "6 heads" has only 1, so a half-and-half result is far more likely. For the $10^{23}$ particles of a real object, the most likely macrostate wins so overwhelmingly that it is all we ever see.

**Entropy** measures this: $S = k_B \ln \Omega$, with Boltzmann's constant $k_B = 1.38 \times 10^{-23}$ J/K. Systems drift toward macrostates with more microstates: the second law of thermodynamics.

## The Boltzmann factor

At temperature $T$, a state with energy $E$ higher than another is less likely by the **Boltzmann factor**

$$\frac{P_2}{P_1} = e^{-\Delta E / k_B T}$$

At room temperature $k_BT \approx 0.0259$ eV. A state $5\,k_BT$ higher is $e^{-5} \approx 0.7$ % as likely. This factor sets how many electrons cross a band gap and how leakage grows with temperature.

## Thermal noise

The random motion of electrons makes a tiny fluctuating voltage across every resistor: **Johnson–Nyquist noise**, with RMS value

$$v_{rms} = \sqrt{4 k_B T R\, \Delta f}$$

where $\Delta f$ is the bandwidth. More resistance, more bandwidth or higher temperature give more noise. At 300 K, $4k_BT \approx 1.66 \times 10^{-20}$ J; a 1 kΩ resistor over 1 MHz gives about 4 µV. It limits how small a signal a sensor can detect.

## Monte Carlo methods

A **Monte Carlo** method estimates a quantity by random sampling. To estimate $\pi$: pick $N$ random points in a unit square; the fraction inside the quarter circle of radius 1 approaches $\pi/4$, so $\pi \approx 4M/N$, where $M$ points landed inside.

```python
import random
N = 100_000
M = sum(1 for _ in range(N) if random.random()**2 + random.random()**2 < 1)
print(4 * M / N)        # about 3.14
```

The error shrinks like $1/\sqrt{N}$: to make it 10 times smaller you need 100 times more samples. It is used to simulate particles and estimate chip yields.

## Worked example

A sensor amplifier sees a 10 kΩ source over a 100 kHz bandwidth at room temperature. Its noise floor is $\sqrt{1.66 \times 10^{-20} \cdot 10^4 \cdot 10^5} \approx 4.1$ µV, so a 1 µV signal would be lost in the noise unless the bandwidth is cut. Cutting the bandwidth to 1 kHz lowers the noise by $\sqrt{100} = 10$, to about 0.4 µV.

## Recap

- $N$ coins: $2^N$ microstates, $N + 1$ macrostates; multiplicity $\Omega$; entropy $S = k_B\ln\Omega$.
- Boltzmann factor $e^{-\Delta E/k_BT}$; $k_BT \approx 0.0259$ eV at room temperature.
- Johnson noise $v_{rms} = \sqrt{4k_BTR\Delta f}$.
- Monte Carlo: $\pi \approx 4M/N$; error $\propto 1/\sqrt{N}$.

## Check yourself

### How many macrostates (numbers of heads) are there for 10 coins?
- [ ] 10
- [x] 11
- [ ] 1024
Why: From 0 heads up to 10 heads.

### Which way do systems tend to move?
- [x] Toward macrostates with more microstates (higher entropy)
- [ ] Toward the single most ordered state
- [ ] They stay where they start
Why: Those macrostates are overwhelmingly more likely.

### What happens to a Monte Carlo estimate's error when you use more samples?
- [ ] It grows
- [x] It shrinks, like $1/\sqrt{N}$
- [ ] It stays the same
Why: Random errors average out, but only slowly.

## Final test

### How many microstates are there for $[[N]]$ coins?
Given: N = 5..12
- [x] $[[2^N]]$
- [ ] $[[N^2]]$
- [ ] $[[2*N]]$
- [ ] $[[N + 1]]$
Why: Each coin has 2 outcomes: $2^{[[N]]} = [[2^N]]$. $[[N + 1]]$ is the number of macrostates.

### How many microstates of 6 coins have exactly $[[k]]$ heads?
Given: k = 1..5
- [x] $[[pick(k, 1, 6, 15, 20, 15, 6, 1)]]$
- [ ] $64$
- [ ] $[[k*(6 - k)]]$
- [ ] $[[2^k]]$
Why: Choose which $[[k]]$ of the 6 coins are heads: $\binom{6}{[[k]]} = [[pick(k, 1, 6, 15, 20, 15, 6, 1)]]$. 64 is the total of all microstates.

### $[[N]]$ fair coins are tossed. What is the probability that all of them land heads?
Given: N = 3..8
- [x] $[[round(100/2^N, 3)]]$ %
- [ ] $[[round(100/N, 2)]]$ %
- [ ] $50$ %
- [ ] $[[round(100/(N + 1), 2)]]$ %
Why: Only 1 of the $2^{[[N]]} = [[2^N]]$ microstates is all heads: $1/[[2^N]] \approx [[round(100/2^N, 3)]]$ %.

### A state lies $[[n]]\,k_BT$ above another. How likely is it compared with the lower one?
Given: n = 1..5
- [x] $[[round(exp(-n), 4)]]$ times as likely
- [ ] $[[round(exp(n), 2)]]$ times as likely
- [ ] $[[round(exp(-n/2), 4)]]$ times as likely
- [ ] $[[round(1 - exp(-n), 4)]]$ times as likely
Why: The Boltzmann factor is $e^{-\Delta E/k_BT} = e^{-[[n]]} \approx [[round(exp(-n), 4)]]$.

### What is the thermal noise of a $[[R]]$ kΩ resistor at 300 K over a bandwidth of $[[f]]$ kHz ($4k_BT \approx 1.66 \times 10^{-20}$ J)?
Given: R = one of 1, 10, 100; f = one of 1, 10, 100, 1000
- [x] $[[round(sqrt(0.0166*R*f), 2)]]$ µV
- [ ] $[[round(sqrt(0.0166*R*f)/2, 2)]]$ µV
- [ ] $[[round(sqrt(0.0166*R*f)*2, 2)]]$ µV
- [ ] $[[round(sqrt(0.0166*R*f)/sqrt(1000), 4)]]$ µV
Why: $v_{rms} = \sqrt{1.66 \times 10^{-20} \times [[R]] \times 10^3 \times [[f]] \times 10^3} \approx [[round(sqrt(0.0166*R*f), 2)]]$ µV.

### A Monte Carlo run puts $[[N]]$ random points in the unit square, and $[[M]]$ land inside the quarter circle. What is the estimate of $\pi$?
Given: N = one of 100, 200, 400, 1000; j = 76..81; M = N*j/100
- [x] $[[4*M/N]]$
- [ ] $[[M/N]]$
- [ ] $[[2*M/N]]$
- [ ] $[[round(4*N/M, 3)]]$
Why: $\dfrac{M}{N} \approx \dfrac{\pi}{4}$, so $\pi \approx 4 \times \dfrac{[[M]]}{[[N]]} = [[4*M/N]]$.

### A Monte Carlo estimate uses $[[k^2]]$ times more samples. How does its typical error change?
Given: k = 3..10
- [x] It becomes $[[k]]$ times smaller
- [ ] It becomes $[[k^2]]$ times smaller
- [ ] It becomes $[[2*k]]$ times smaller
- [ ] It stays the same
Why: The error goes like $1/\sqrt{N}$: $\sqrt{[[k^2]]} = [[k]]$.

### What is a microstate?
- [x] One exact arrangement of every part of the system
- [ ] A summary like "3 heads"
- [ ] A very small system
- [ ] The state with the lowest energy
Why: A macrostate groups many microstates under one summary.

### What does entropy measure?
- [ ] Temperature
- [x] The number of microstates of a macrostate, on a log scale
- [ ] The total energy
- [ ] The speed of particles
Why: $S = k_B\ln\Omega$.

### About what is $k_BT$ at room temperature?
- [ ] 1 eV
- [x] 0.026 eV
- [ ] 1.12 eV
- [ ] 300 eV
Why: $1.38 \times 10^{-23} \times 300$ J $\approx 0.0259$ eV.

### What causes Johnson–Nyquist noise?
- [x] The random thermal motion of electrons in a resistor
- [ ] Bad soldering
- [ ] Radio interference
- [ ] The resistor's colour bands
Why: It exists in every resistor above absolute zero.

### How can you reduce thermal noise in a measurement?
- [ ] Increase the resistance
- [x] Lower the bandwidth, the resistance or the temperature
- [ ] Increase the temperature
- [ ] Use a longer wire
Why: $v_{rms} = \sqrt{4k_BTR\Delta f}$.

### What does a Monte Carlo method use to compute an answer?
- [ ] An exact formula
- [x] Many random samples
- [ ] A lookup table
- [ ] One very careful measurement
Why: Averages over random samples converge to the true value.

### Why is a half-heads result most likely when tossing many coins?
- [ ] Coins prefer it
- [x] It has by far the most microstates
- [ ] Heads and tails alternate
- [ ] It has the lowest energy
Why: Every microstate is equally likely, so the macrostate with the most of them wins.
