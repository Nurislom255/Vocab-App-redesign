---
title: Integrate-and-fire models and neural coding
word: neural coding
week: 4
topic: Simplified neuron models
tier: full
minutes: 9
---
## Core idea

The Hodgkin–Huxley model is accurate but slow to simulate. For networks of thousands of neurons we keep only what matters for timing: the membrane **integrates** input current like a leaky capacitor, and when it reaches a threshold it **fires** a spike and resets. This is the **leaky integrate-and-fire (LIF)** model. With it we can ask how neurons **code** information in spikes.

## The LIF model

τ_m · dV/dt = −(V − E_L) + R·I

- τ_m = R·C, the membrane time constant (typically 10–20 ms).
- When V reaches V_th, record a spike and set V = V_reset (often plus a short refractory period).
- With constant input, V approaches the steady value E_L + R·I. If that stays below V_th, the neuron never fires: the **rheobase** current is I_th = (V_th − E_L)/R.
- Above it, the time to fire from reset is T = τ_m · ln[(R·I + E_L − V_reset) / (R·I + E_L − V_th)], and the firing rate f = 1 / (T + t_ref).

The **f–I curve** (firing rate against input current) rises from zero at the rheobase and levels off because of the refractory period.

## Neural coding

- **Rate coding**: information in the number of spikes per second. Muscles and many sensory neurons use it.
- **Temporal coding**: information in precise spike times, e.g. sound localisation from microsecond time differences.
- **Population coding**: many neurons with different **tuning curves** each vote; e.g. motor cortex neurons each prefer one movement direction, and the **population vector** (sum of preferred directions weighted by firing rates) points in the actual direction.

## Spike trains as data

Spikes are often modelled as a **Poisson process**: in a small window Δt the probability of a spike is r·Δt, independent of the past. Then the count in a window T has mean rT and variance rT (Fano factor = variance/mean = 1). Real neurons often deviate; the **coefficient of variation** of inter-spike intervals (CV = SD/mean) is 1 for Poisson, near 0 for clock-like firing.

## Example

τ_m = 10 ms, E_L = V_reset = −70 mV, V_th = −54 mV, R = 10 MΩ, I = 2 nA: R·I = 20 mV, so steady V would be −50 mV (above threshold). T = 10 · ln(20 / 4) ≈ 16.1 ms; with 2 ms refractory, f ≈ 55 Hz.

## Recap

- LIF: τ dV/dt = −(V − E_L) + RI; threshold → spike → reset.
- Rheobase: RI must exceed V_th − E_L.
- T = τ ln[(RI + E_L − V_reset)/(RI + E_L − V_th)]; f = 1/(T + t_ref).
- Rate, temporal and population codes; tuning curves.
- Poisson spikes: Fano factor 1, ISI CV 1.

## Check yourself

### What happens in an LIF model when V reaches threshold?
- [x] A spike is recorded and V is reset
- [ ] V keeps rising forever
- [ ] The time constant changes
Why: The spike shape itself isn't modelled.

### What is a population vector?
- [x] The sum of neurons' preferred directions weighted by their firing rates
- [ ] One neuron's spike train
- [ ] An EEG electrode layout
Why: It estimates the movement direction.

## Final test

### An LIF neuron has R = [[r]] MΩ, E_L = −70 mV and V_th = [[vt]] mV. What is the smallest constant current that makes it fire?
Given: r = one of 5, 10, 20, 50, 100; vt = one of -55, -54, -50, -45
- [x] [[round((vt + 70)/r, 3)]] nA
- [ ] [[round((vt + 70)*r, 1)]] nA
- [ ] [[round(r/(vt + 70), 3)]] nA
- [ ] [[round(abs(vt)/r, 3)]] nA
Why: R·I must reach V_th − E_L = [[vt + 70]] mV; mV/MΩ = nA.

### τ_m = [[tau]] ms, E_L = V_reset = −70 mV, V_th = −54 mV, and R·I = [[ri]] mV. How long does the neuron take to fire from reset?
Given: tau = one of 10, 15, 20; ri = one of 18, 20, 25, 30, 40
- [x] [[round(tau*ln(ri/(ri - 16)), 2)]] ms
- [ ] [[round(tau*ln((ri - 16)/ri), 2)]] ms
- [ ] [[round(tau*ri/16, 2)]] ms
- [ ] [[round(tau/ri*16, 2)]] ms
Why: T = τ ln[RI / (RI − 16)].

### A neuron takes [[t]] ms to reach threshold after each reset and has a [[r]] ms refractory period. What is its firing rate?
Given: t = one of 5, 8, 10, 16, 20, 40; r = one of 1, 2, 3
- [x] [[round(1000/(t + r), 1)]] Hz
- [ ] [[round(1000/t, 1)]] Hz
- [ ] [[round(1000/(t - r), 1)]] Hz
- [ ] [[t + r]] Hz
Why: f = 1/(T + t_ref).

### A Poisson neuron fires at [[r]] Hz. What are the mean and variance of its spike count in [[t]] ms?
Given: r = one of 5, 10, 20, 40, 50; t = one of 100, 200, 500, 1000
- [x] Mean [[r*t/1000]], variance [[r*t/1000]]
- [ ] Mean [[r*t/1000]], variance [[(r*t/1000)^2]]
- [ ] Mean [[r*t]], variance [[r*t]]
- [ ] Mean [[r]], variance [[round(sqrt(r), 2)]]
Why: For Poisson, mean = variance = r·T.

### Inter-spike intervals have mean [[m]] ms and SD [[s]] ms. What is the CV, and is the firing closer to Poisson-like or regular?
Given: m = one of 20, 25, 40, 50, 100; s = one of 2, 5, 20, 40, 50, 90
- [x] [[round(s/m, 3)]]; [[if(s/m > 0.5, "Poisson-like (irregular)", "regular")]]
- [ ] [[round(s/m, 3)]]; [[if(s/m > 0.5, "regular", "Poisson-like (irregular)")]]
- [ ] [[round(m/s, 3)]]; [[if(s/m > 0.5, "Poisson-like (irregular)", "regular")]]
- [ ] [[round(s*m, 1)]]; [[if(s/m > 0.5, "Poisson-like (irregular)", "regular")]]
Why: CV = SD/mean; Poisson gives 1, clock-like firing near 0.

### What does τ_m = RC describe?
- [x] How quickly the membrane voltage relaxes towards its steady value
- [ ] The spike height
- [ ] The refractory period
- [ ] The threshold
Why: The leaky capacitor's time constant.

### Why does the f–I curve level off at high currents?
- [x] The refractory period limits the maximum rate
- [ ] The threshold rises to infinity
- [ ] The resistance drops to zero
- [ ] Neurons stop integrating
Why: f ≤ 1/t_ref.

### Why use LIF instead of Hodgkin–Huxley?
- [x] It is much cheaper to simulate for large networks
- [ ] It is more accurate
- [ ] It models ion channels in detail
- [ ] It needs smaller time steps
Why: Only spike timing is kept.

### What is rate coding?
- [x] Information carried by the number of spikes per second
- [ ] Information in the exact spike shape
- [ ] Information in EEG power
- [ ] Information in neurotransmitter type
Why: The most common assumption.

### Give an example of temporal coding.
- [x] Locating a sound from tiny differences in arrival time at the two ears
- [ ] Muscle force from firing rate
- [ ] Brightness from rod activity
- [ ] Hormone levels
Why: Timing at microsecond precision.

### What is a tuning curve?
- [x] A neuron's firing rate as a function of a stimulus or movement feature
- [ ] The f–I curve only
- [ ] An EEG filter
- [ ] A spike waveform
Why: e.g. preferred direction.

### What is the Fano factor of a Poisson spike count?
- [x] 1
- [ ] 0
- [ ] 2
- [ ] It depends on the rate
Why: Variance equals mean.

### What is the rheobase?
- [x] The smallest constant current that makes the neuron fire
- [ ] The resting potential
- [ ] The maximum firing rate
- [ ] The refractory period
Why: Below it V never reaches threshold.

### What does the LIF model leave out?
- [x] The detailed shape of the spike and ion channel dynamics
- [ ] The membrane capacitance
- [ ] The threshold
- [ ] Input current
Why: It only marks spike times.

### What happens to an LIF neuron whose input keeps E_L + R·I below threshold?
- [x] It never fires; V settles below threshold
- [ ] It fires slowly
- [ ] It fires at its maximum rate
- [ ] It resets continuously
Why: The steady voltage is E_L + RI.
