---
title: Synapses and small networks
word: synaptic weight
week: 5
topic: Synapses and networks
tier: full
minutes: 9
---
## Core idea

Neurons compute together. Each **synapse** turns a presynaptic spike into a small current in the next neuron; its strength is the **synaptic weight**. Networks of neurons with excitatory and inhibitory connections produce rhythms, memories and decisions, and learning changes the weights (**plasticity**).

## Modelling a synapse

A presynaptic spike opens receptor channels, giving a **conductance** that rises fast and decays with time constant τ_s:

g_syn(t) = g_max · e^(−t/τ_s) (for t ≥ 0 after the spike), I_syn = g_syn · (V − E_syn)

- **Excitatory** (AMPA, glutamate): E_syn ≈ 0 mV, τ_s ≈ 2–5 ms. Current depolarises the cell.
- **Inhibitory** (GABA_A): E_syn ≈ −70 to −80 mV, τ_s ≈ 5–10 ms. Current pulls V down or holds it.
- **NMDA** receptors are slow (~100 ms) and pass current only when the cell is already depolarised, which makes them coincidence detectors important for learning.

The resulting voltage bump is the **postsynaptic potential** (EPSP or IPSP), typically 0.1–1 mV. A cortical neuron may need tens of near-simultaneous EPSPs to fire.

## Summation

- **Temporal**: spikes arriving close together at one synapse add before the bump decays.
- **Spatial**: inputs at different synapses add at the soma.

## Small networks

- **Feed-forward**: A → B → C; each stage can filter or amplify.
- **Recurrent excitation**: neurons excite each other and can sustain activity after the input stops (a basis of **working memory**).
- **Excitatory–inhibitory loops**: E cells drive I cells, which suppress E cells: this produces **oscillations** like the gamma rhythm (30–80 Hz) seen in EEG.
- **Lateral inhibition**: neighbours suppress each other, sharpening contrasts (as in the retina).

## Plasticity

**Hebb's rule**: "cells that fire together wire together": Δw = η · x_pre · y_post. Pure Hebbian growth is unstable, so models add normalisation or decay. **Spike-timing-dependent plasticity (STDP)**: if the presynaptic spike comes a few ms **before** the postsynaptic one, the synapse strengthens (LTP); if after, it weakens (LTD).

## Simulating a network

Combine LIF neurons (week 4) with exponential synapses: each step, update every neuron's V, add the synaptic currents from spikes in the last step, and record spikes. Brian2 and NEST handle networks of up to millions of neurons.

## Example

g_max = 2 nS, τ_s = 5 ms, V = −65 mV, E_syn = 0 mV. At 5 ms after the spike, g = 2·e⁻¹ ≈ 0.74 nS, and I = 0.74 × (−65 − 0) ≈ −48 pA (inward, depolarising).

## Recap

- g_syn = g_max e^(−t/τ); I = g(V − E_syn); E ≈ 0 excitatory, ≈ −75 mV inhibitory.
- EPSPs are small; temporal and spatial summation.
- Recurrent excitation (memory), E–I loops (oscillations), lateral inhibition (contrast).
- Hebb: Δw = η·x·y; STDP: pre-before-post strengthens.

## Check yourself

### In STDP, what happens if the presynaptic spike comes just before the postsynaptic one?
- [x] The synapse strengthens
- [ ] The synapse weakens
- [ ] Nothing changes
Why: Long-term potentiation.

### What is the reversal potential of a typical excitatory synapse?
- [x] About 0 mV
- [ ] About −75 mV
- [ ] About +50 mV
Why: AMPA channels pass Na⁺ and K⁺.

## Final test

### A synapse has g_max = [[g]] nS and τ_s = [[tau]] ms. What is the conductance [[t]] ms after a spike?
Given: g = one of 0.5, 1, 2, 5; tau = one of 2, 5, 10; t = one of 1, 2, 5, 10
- [x] [[round(g*exp(-t/tau), 3)]] nS
- [ ] [[round(g*exp(-tau/t), 3)]] nS
- [ ] [[round(g*(1 - exp(-t/tau)), 3)]] nS
- [ ] [[round(g*t/tau, 3)]] nS
Why: g·e^(−[[t]]/[[tau]]).

### A synaptic conductance is [[g]] nS, the membrane is at [[v]] mV and E_syn is [[e]] mV. What is the current (positive = outward), and does it excite or inhibit?
Given: g = one of 0.5, 1, 2, 4; v = one of -70, -65, -55; e = one of 0, -80
- [x] [[g*(v - e)]] pA; [[if(e > v, "excites (depolarises)", "inhibits (hyperpolarises)")]]
- [ ] [[g*(e - v)]] pA; [[if(e > v, "excites (depolarises)", "inhibits (hyperpolarises)")]]
- [ ] [[g*(v - e)]] pA; [[if(e > v, "inhibits (hyperpolarises)", "excites (depolarises)")]]
- [ ] [[g*v]] pA; [[if(e > v, "excites (depolarises)", "inhibits (hyperpolarises)")]]
Why: I = g(V − E). It pushes V towards E_syn = [[e]] mV.

### Each EPSP is [[a]] mV and threshold is [[d]] mV above rest. Ignoring decay, how many simultaneous EPSPs are needed to fire?
Given: a = one of 0.2, 0.25, 0.5, 0.8, 1; d = one of 10, 12, 15, 20
- [x] [[ceil(d/a)]]
- [ ] [[floor(d*a)]]
- [ ] [[round(a/d, 3)]]
- [ ] [[ceil(d/a) + 10]]
Why: [[d]] ÷ [[a]], rounded up.

### Using Hebb's rule Δw = η·x·y with η = [[eta]], presynaptic rate x = [[x]] and postsynaptic rate y = [[y]] (arbitrary units), what is the weight change?
Given: eta = one of 0.001, 0.01, 0.05, 0.1; x = one of 0, 0.5, 1, 2; y = one of 0.5, 1, 3
- [x] [[eta*x*y]]
- [ ] [[eta*(x + y)]]
- [ ] [[x*y]]
- [ ] [[round(eta*x/y, 4)]]
Why: [[eta]] × [[x]] × [[y]].

### An STDP rule gives Δw = [[a]]·e^(−Δt/20) for pre-before-post. The presynaptic spike comes [[dt]] ms before the postsynaptic spike. What is Δw?
Given: a = one of 0.005, 0.01, 0.02; dt = one of 2, 5, 10, 20, 40
- [x] +[[round(a*exp(-dt/20), 5)]]
- [ ] −[[round(a*exp(-dt/20), 5)]]
- [ ] +[[round(a*exp(dt/20), 5)]]
- [ ] +[[a]]
Why: Pre before post strengthens; the effect decays with Δt.

### What is temporal summation?
- [x] Spikes arriving close in time at one synapse add up before decaying
- [ ] Inputs at different synapses adding up
- [ ] The sum of all neurons' spikes
- [ ] Learning over time
Why: Spatial summation is the other kind.

### What makes NMDA receptors coincidence detectors?
- [x] They pass current only when the presynaptic transmitter arrives and the cell is already depolarised
- [ ] They are very fast
- [ ] They are inhibitory
- [ ] They open without transmitter
Why: Important for learning.

### What can recurrent excitation do in a network?
- [x] Keep activity going after the input stops, like working memory
- [ ] Prevent all spikes
- [ ] Remove noise only
- [ ] Generate action potentials in axons
Why: Neurons keep exciting each other.

### What do excitatory–inhibitory loops often produce?
- [x] Oscillations such as gamma rhythms
- [ ] Silence
- [ ] Muscle contraction
- [ ] Hormone release
Why: E drives I, I suppresses E, repeating.

### What does lateral inhibition do?
- [x] Sharpens contrasts between neighbouring inputs
- [ ] Blurs signals
- [ ] Speeds conduction
- [ ] Stores memories
Why: e.g. edge enhancement in the retina.

### Why is pure Hebbian learning unstable?
- [x] Weights only grow, so activity can run away
- [ ] Weights only shrink
- [ ] It needs no activity
- [ ] It ignores timing
Why: Models add normalisation or decay.

### What is a synaptic weight?
- [x] The strength of the effect one neuron's spike has on another
- [ ] The mass of a neuron
- [ ] The number of synapses
- [ ] The firing rate
Why: Learning changes it.

### Which simulators handle very large spiking networks?
- [x] Brian2 and NEST
- [ ] MATLAB Simulink only
- [ ] SolidWorks
- [ ] Excel
Why: Designed for spiking networks.

### Why are EPSPs usually small?
- [x] Each synapse is weak, so many inputs must combine to fire a neuron
- [ ] Neurons have no capacitance
- [ ] They are always inhibitory
- [ ] They happen in axons
Why: Typically 0.1–1 mV.

### What is the reversal potential of a GABA_A synapse?
- [x] Around −70 to −80 mV
- [ ] About 0 mV
- [ ] About +50 mV
- [ ] About −20 mV
Why: Chloride-driven; inhibitory.
