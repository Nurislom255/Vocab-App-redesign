---
title: The Hodgkin–Huxley model
word: gating variable
week: 3
topic: Action potentials
tier: hard
minutes: 11
---
## Core idea

In 1952 Hodgkin and Huxley measured currents in the squid giant axon and wrote equations that reproduce the action potential. Their model treats the membrane as the circuit from week 2 (a capacitor plus Na⁺, K⁺ and leak conductances) where the Na⁺ and K⁺ conductances **change with voltage and time** through **gating variables**. It remains the reference model of neuron excitability and won them a Nobel Prize.

## The current equation

C · dV/dt = I_ext − g_Na·m³h·(V − E_Na) − g_K·n⁴·(V − E_K) − g_L·(V − E_L)

- C ≈ 1 µF/cm²; maximum conductances g_Na = 120, g_K = 36, g_L = 0.3 mS/cm².
- E_Na ≈ +50 mV, E_K ≈ −77 mV, E_L ≈ −54 mV (squid values).
- **m**: sodium activation (fast, opens with depolarisation). **h**: sodium inactivation (slow, closes with depolarisation). **n**: potassium activation (slow, opens with depolarisation). Each lies between 0 and 1.

## Gating dynamics

Each gate x (m, h or n) follows dx/dt = (x∞(V) − x) / τx(V): it relaxes towards a voltage-dependent steady value x∞ with time constant τx. Equivalently, dx/dt = αx(1 − x) − βx·x, with opening rate α and closing rate β; then x∞ = α/(α + β) and τ = 1/(α + β).

## How a spike unfolds

1. A stimulus depolarises V. **m** responds in a fraction of a millisecond, so g_Na shoots up and Na⁺ rushes in: positive feedback drives V towards E_Na.
2. More slowly, **h** falls (Na⁺ channels inactivate) and **n** rises (K⁺ channels open).
3. K⁺ current pulls V back down and below rest (undershoot), because n is still high.
4. Until h recovers and n falls, another spike is hard to trigger: the **refractory period**.

The model also explains the **threshold**, all-or-nothing firing, and repetitive firing under a steady current.

## Simulating it

The equations have no closed-form solution, so they are integrated numerically. The simplest method is **forward Euler**: V(t + Δt) = V(t) + Δt · dV/dt, and the same for m, h, n. A time step of about 0.01–0.025 ms is needed because m is very fast; too large a step makes the simulation blow up. In Python this is a loop of a few lines over NumPy arrays; tools like NEURON and Brian2 do it for whole cells and networks.

## Example

At rest V = −65 mV, n ≈ 0.32, so g_K·n⁴ = 36 × 0.32⁴ ≈ 0.38 mS/cm². The K⁺ current density = 0.38 × (−65 − (−77)) ≈ 4.5 µA/cm², outward.

## Recap

- C dV/dt = I_ext − I_Na − I_K − I_L, with I_Na = g_Na m³h(V − E_Na), I_K = g_K n⁴(V − E_K).
- m fast activation, h slow inactivation, n slow K⁺ activation.
- dx/dt = (x∞ − x)/τ; x∞ = α/(α + β); τ = 1/(α + β).
- Spike: m up (Na⁺ in) → h down, n up (K⁺ out) → undershoot → refractory.
- Simulate with small time steps (Euler).

## Check yourself

### Which gating variable inactivates sodium channels?
- [x] h
- [ ] m
- [ ] n
Why: h falls with depolarisation, slowly.

### Why must the Euler time step be small?
- [x] The m gate changes very fast, and large steps make the simulation unstable
- [ ] Python is slow
- [ ] The membrane has no capacitance
Why: About 0.01–0.025 ms.

## Final test

### A gate has opening rate α = [[a]] /ms and closing rate β = [[b]] /ms. What are its steady value x∞ and time constant τ?
Given: a = one of 0.05, 0.1, 0.5, 1, 2, 4; b = one of 0.1, 0.2, 0.5, 1, 3
- [x] x∞ = [[round(a/(a + b), 3)]], τ = [[round(1/(a + b), 3)]] ms
- [ ] x∞ = [[round(b/(a + b), 3)]], τ = [[round(1/(a + b), 3)]] ms
- [ ] x∞ = [[round(a/(a + b), 3)]], τ = [[round(a + b, 3)]] ms
- [ ] x∞ = [[round(a/b, 3)]], τ = [[round(1/a, 3)]] ms
Why: x∞ = α/(α+β); τ = 1/(α+β).

### With g_K = 36 mS/cm² and n = [[n]], what is the potassium conductance?
Given: n = one of 0.3, 0.32, 0.4, 0.5, 0.6, 0.7, 0.8
- [x] [[round(36*n^4, 3)]] mS/cm²
- [ ] [[round(36*n, 2)]] mS/cm²
- [ ] [[round(36*n^3, 3)]] mS/cm²
- [ ] [[round(36*n^2, 3)]] mS/cm²
Why: g_K·n⁴ = 36 × [[n]]⁴.

### With g_Na = 120 mS/cm², m = [[m]] and h = [[h]], what is the sodium conductance?
Given: m = one of 0.05, 0.1, 0.5, 0.8, 0.9; h = one of 0.1, 0.3, 0.6
- [x] [[round(120*m^3*h, 4)]] mS/cm²
- [ ] [[round(120*m*h, 4)]] mS/cm²
- [ ] [[round(120*m^3, 4)]] mS/cm²
- [ ] [[round(120*m^4*h, 4)]] mS/cm²
Why: g_Na·m³h.

### A conductance of [[g]] mS/cm² carries an ion with reversal potential [[e]] mV. The membrane is at [[v]] mV. What is the current density (positive = outward)?
Given: g = one of 0.3, 1, 2, 5, 10; e = one of -77, -54, 50; v = one of -65, -40, 0, 20
- [x] [[round(g*(v - e), 2)]] µA/cm²
- [ ] [[round(g*(e - v), 2)]] µA/cm²
- [ ] [[round(g*v, 2)]] µA/cm²
- [ ] [[round((v - e)/g, 2)]] µA/cm²
Why: I = g(V − E); mS/cm² × mV = µA/cm².

### A net membrane current of [[i]] µA/cm² flows inward (C = 1 µF/cm²). Using one Euler step of [[dt]] ms, how much does V change?
Given: i = one of 2, 5, 10, 20, 50; dt = one of 0.01, 0.02, 0.025, 0.05
- [x] +[[round(i*dt, 3)]] mV
- [ ] −[[round(i*dt, 3)]] mV
- [ ] +[[round(i/dt, 1)]] mV
- [ ] +[[i]] mV
Why: dV/dt = I/C = [[i]] mV/ms; × [[dt]] ms. Inward current depolarises.

### A gate is at x = [[x]] with x∞ = [[xi]] and τ = [[tau]] ms. After one Euler step of [[dt]] ms, what is x?
Given: x = one of 0.05, 0.3, 0.6; xi = one of 0.1, 0.5, 0.9; tau = one of 0.2, 0.5, 1, 5; dt = one of 0.01, 0.05
Require: x != xi
- [x] [[round(x + dt*(xi - x)/tau, 4)]]
- [ ] [[round(x + dt*(x - xi)/tau, 4)]]
- [ ] [[round(x + (xi - x)/tau, 4)]]
- [ ] [[round(x + dt*(xi - x)*tau, 4)]]
Why: x + Δt·(x∞ − x)/τ.

### Which gating variable [[pick(t, "activates sodium channels quickly", "opens potassium channels slowly", "is raised to the 4th power", "falls during a long depolarisation and blocks sodium current", "is raised to the 3rd power")]]?
Given: t = 0..4
- [x] [[pick(t, "m", "n", "n", "h", "m")]]
- [ ] [[pick(t, "h", "m", "m", "n", "h")]]
- [ ] [[pick(t, "n", "h", "h", "m", "n")]]
Why: m³h for Na⁺, n⁴ for K⁺.

### What causes the rapid rising phase of the spike in the model?
- [x] Fast opening of m increases Na⁺ conductance in a positive feedback loop
- [ ] Opening of n
- [ ] Closing of h
- [ ] The leak current
Why: Depolarisation opens more Na⁺ channels.

### Why does the membrane undershoot below rest after a spike?
- [x] K⁺ channels (n) are still open, pulling V towards E_K
- [ ] Na⁺ channels are still open
- [ ] The capacitor discharges
- [ ] The leak current stops
Why: n closes slowly.

### Which animal's axon did Hodgkin and Huxley study?
- [x] The squid giant axon
- [ ] The frog sciatic nerve
- [ ] A human motor neuron
- [ ] A mouse cortex
Why: Its large size allowed electrodes inside.

### What does x∞(V) describe?
- [x] The value a gate would settle to if V were held constant
- [ ] The maximum conductance
- [ ] The resting potential
- [ ] The spike height
Why: The voltage-dependent steady state.

### Why does the refractory period occur in the model?
- [x] h is low (Na⁺ inactivated) and n is high until they recover
- [ ] The capacitor is full
- [ ] E_Na becomes negative
- [ ] The stimulus stops
Why: Both slow gates need time.

### What is forward Euler integration?
- [x] Stepping each variable by Δt times its current derivative
- [ ] Solving the equations exactly
- [ ] Averaging spikes
- [ ] A filtering method
Why: Simple but needs small steps.

### What does the leak conductance represent?
- [x] Small, constant ion flows not modelled separately
- [ ] The sodium current
- [ ] The pump
- [ ] Synaptic input
Why: g_L is fixed.

### Which software tools simulate detailed neurons?
- [x] NEURON and Brian2
- [ ] Excel and Word
- [ ] SolidWorks
- [ ] Photoshop
Why: Built for neural models.
