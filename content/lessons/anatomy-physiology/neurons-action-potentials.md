---
title: Neurons and action potentials
word: action potential
week: 5
topic: Nervous system I
tier: full
minutes: 9
---
## Core idea

Neurons carry information as brief electrical pulses called **action potentials**. Each pulse is all-or-nothing: it either fires at full size or not at all. Information is coded in **how often** neurons fire and **which** neurons fire. Between neurons, signals cross **synapses** as chemicals.

## The neuron

- **Dendrites** receive inputs; the **cell body (soma)** adds them up; the **axon** carries the output, sometimes over a metre; **axon terminals** pass it on.
- Many axons are wrapped in **myelin**, a fatty insulator with gaps called **nodes of Ranvier**.

## Resting potential

Inside, a neuron sits at about **−70 mV** relative to outside. The **sodium–potassium pump** keeps Na⁺ high outside and K⁺ high inside, and the resting membrane leaks mostly K⁺, which makes the inside negative.

## The action potential

1. Inputs push the membrane up to **threshold** (about −55 mV).
2. **Depolarisation**: voltage-gated Na⁺ channels open; Na⁺ rushes in; the voltage shoots to about +30 mV.
3. **Repolarisation**: Na⁺ channels close, K⁺ channels open; K⁺ flows out; the voltage falls.
4. **Hyperpolarisation**: it briefly dips below −70 mV, then recovers.
5. **Refractory period** (≈1–2 ms): another spike can't start at once, which limits the firing rate and makes pulses travel one way.

## Conduction speed

- Thicker axons conduct faster.
- In myelinated axons the spike jumps from node to node (**saltatory conduction**): up to about 100 m/s, versus about 1 m/s in thin unmyelinated fibres. Multiple sclerosis damages myelin and slows or blocks conduction.

## Synapses

The spike reaches the terminal; Ca²⁺ enters; vesicles release a **neurotransmitter** into the gap. It binds receptors on the next cell: **excitatory** synapses (e.g. glutamate) push it towards threshold, **inhibitory** ones (e.g. GABA) away from it. The soma sums all inputs.

## Example

A nerve impulse from the foot to the spinal cord travels about 1 m. At 50 m/s it takes 20 ms; in a thin unmyelinated pain fibre at 1 m/s, a full second. This is why you feel the sharp first pain before the dull second pain.

## Recap

- Dendrites → soma → axon → terminals; myelin with nodes.
- Resting −70 mV; threshold −55 mV; peak +30 mV.
- Na⁺ in (depolarise), K⁺ out (repolarise), refractory period.
- Myelin + thick axons = fast saltatory conduction.
- Synapse: Ca²⁺ triggers neurotransmitter release; excitatory or inhibitory.

## Check yourself

### Which ion rushes in during depolarisation?
- [x] Na⁺
- [ ] K⁺
- [ ] Cl⁻
Why: Voltage-gated sodium channels open.

### What does myelin do?
- [x] Speeds conduction by letting the spike jump between nodes
- [ ] Generates action potentials
- [ ] Releases neurotransmitters
Why: Saltatory conduction.

## Final test

### A nerve impulse travels [[d]] cm at [[v]] m/s. How long does it take?
Given: d = one of 20, 50, 80, 100, 150; v = one of 1, 2, 10, 50, 80
- [x] [[round(d/100/v*1000, 2)]] ms
- [ ] [[round(d/v, 2)]] ms
- [ ] [[round(d*v, 0)]] ms
- [ ] [[round(v/(d/100), 2)]] ms
Why: t = distance / speed = [[d/100]] m ÷ [[v]] m/s.

### The resting potential is [[r]] mV and threshold is [[t]] mV. How far must the membrane depolarise to fire?
Given: r = one of -80, -75, -70, -65; t = one of -60, -55, -50
- [x] [[t - r]] mV
- [ ] [[r + t]] mV
- [ ] [[r]] mV
- [ ] [[abs(t)]] mV
Why: From [[r]] to [[t]] mV.

### The refractory period is [[p]] ms. What is the highest possible firing rate?
Given: p = one of 1, 1.5, 2, 2.5, 4, 5
- [x] [[round(1000/p, 1)]] spikes per second
- [ ] [[p]] spikes per second
- [ ] [[round(1/p, 3)]] spikes per second
- [ ] [[round(100/p, 1)]] spikes per second
Why: At most one spike per [[p]] ms.

### An action potential goes from [[r]] mV to a peak of [[pk]] mV. What is its total swing?
Given: r = one of -75, -70, -65; pk = one of 20, 30, 40
- [x] [[pk - r]] mV
- [ ] [[pk + r]] mV
- [ ] [[pk]] mV
- [ ] [[abs(r)]] mV
Why: From [[r]] up to +[[pk]].

### Which phase of the action potential [[pick(t, "is caused by Na⁺ flowing in", "is caused by K⁺ flowing out", "dips below the resting potential", "stops a new spike from starting at once")]]?
Given: t = 0..3
- [x] [[pick(t, "Depolarisation", "Repolarisation", "Hyperpolarisation", "Refractory period")]]
- [ ] [[pick(t, "Repolarisation", "Hyperpolarisation", "Refractory period", "Depolarisation")]]
- [ ] [[pick(t, "Hyperpolarisation", "Depolarisation", "Depolarisation", "Repolarisation")]]
Why: The phases follow the ion flows.

### What does "all-or-nothing" mean for action potentials?
- [x] A spike either fires at full size or not at all
- [ ] Every neuron fires at once
- [ ] Spikes get bigger with stronger stimuli
- [ ] Neurons can't rest
Why: Strength is coded by firing rate.

### Which part of a neuron receives inputs?
- [x] Dendrites
- [ ] Axon
- [ ] Myelin
- [ ] Axon terminals
Why: They carry signals towards the soma.

### What keeps Na⁺ high outside and K⁺ high inside?
- [x] The sodium–potassium pump
- [ ] Myelin
- [ ] Neurotransmitters
- [ ] Calcium channels
Why: It uses ATP.

### What triggers neurotransmitter release at a synapse?
- [x] Calcium entering the axon terminal
- [ ] Potassium leaving the soma
- [ ] Myelin breaking down
- [ ] The refractory period
Why: Ca²⁺ makes vesicles fuse with the membrane.

### What does an inhibitory synapse do?
- [x] Moves the next neuron away from threshold
- [ ] Makes it fire immediately
- [ ] Destroys the next neuron
- [ ] Speeds conduction
Why: e.g. GABA.

### What is saltatory conduction?
- [x] The spike jumping from node to node along a myelinated axon
- [ ] Conduction in unmyelinated fibres
- [ ] Chemical signalling at synapses
- [ ] Muscle contraction
Why: Much faster than continuous conduction.

### What disease damages myelin?
- [x] Multiple sclerosis
- [ ] Diabetes
- [ ] Osteoporosis
- [ ] Asthma
Why: Conduction slows or fails.

### How is stimulus strength coded by a neuron?
- [x] By its firing rate
- [ ] By the height of each spike
- [ ] By the speed of the axon
- [ ] By the resting potential
Why: Spikes are all the same size.

### Why do action potentials travel one way along an axon?
- [x] The membrane just behind the spike is refractory
- [ ] Myelin blocks backward flow
- [ ] Dendrites push them
- [ ] The soma pulls them
Why: It can't fire again immediately.

### Which axons conduct fastest?
- [x] Thick, myelinated axons
- [ ] Thin, unmyelinated axons
- [ ] Short axons only
- [ ] All conduct at the same speed
Why: Up to about 100 m/s.
