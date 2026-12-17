---
title: Neural stimulation
word: deep brain stimulation
week: 11
topic: Neural stimulation
tier: full
minutes: 9
---
## Core idea

Stimulation "writes" to the nervous system: an external field depolarises neurons enough to fire them, or changes how excitable they are. The main tools are electrical pulses through implanted electrodes (**deep brain stimulation**, spinal cord and vagus nerve stimulators), magnetic pulses through the skull (**TMS**), and weak currents on the scalp (**tDCS**). Safe design keeps charge and heat within limits.

## Electrical stimulation basics

- A pulse delivers charge Q = I × pulse width. Neurons near **cathodic** (negative) electrodes are depolarised most easily.
- **Strength–duration curve**: threshold current I_th = I_rh · (1 + t_ch/PW), where I_rh is the **rheobase** (threshold for very long pulses) and t_ch the **chronaxie** (the pulse width at which threshold is twice the rheobase). Axons have short chronaxies (~0.1–0.3 ms), so they're excited before cell bodies.
- Pulses are **charge-balanced** and **biphasic** (a cathodic phase followed by an equal anodic phase) so no net charge is left that would cause electrochemical damage.
- Safety: charge density per phase must stay below limits (Shannon's criterion; for clinical DBS often < 30 µC/cm² per phase).

## Deep brain stimulation (DBS)

Electrodes in deep nuclei (subthalamic nucleus or globus pallidus for Parkinson's; also for tremor, dystonia, OCD and epilepsy), driven by a pulse generator in the chest. Typical settings: 1–4 V or mA, 60–120 µs, 130–185 Hz. High-frequency stimulation reduces tremor and rigidity, probably by overriding abnormal beta-band rhythms. **Adaptive (closed-loop) DBS** senses beta power and stimulates only when it is high, saving battery and reducing side effects.

## Other stimulation

- **Spinal cord stimulation**: for chronic pain, and (with targeted patterns) to help some people with spinal injury walk.
- **Vagus nerve stimulation**: epilepsy and depression.
- **TMS**: a coil produces a brief strong magnetic field (~1–2 T) that induces currents in the cortex (Faraday's law) and can fire neurons; repetitive TMS treats depression. Focal (cm scale), no surgery.
- **tDCS**: 1–2 mA constant current through scalp pads for 10–30 min; doesn't fire neurons but slightly shifts excitability (anodal up, cathodal down). Effects are modest and debated.
- **Optogenetics** (research): genetically added light-sensitive channels let light switch specific cell types on or off.

## Battery life

Average current = pulse amplitude × pulse width × frequency (per phase) plus electronics. Battery life = capacity / average current.

## Example

DBS at 3 mA, 90 µs, 130 Hz: charge per phase = 3 mA × 90 µs = 0.27 µC; on an electrode of 0.06 cm² that is 4.5 µC/cm². Average stimulation current = 3 mA × 90×10⁻⁶ s × 130 Hz ≈ 35 µA.

## Recap

- Q = I × PW; biphasic, charge-balanced pulses; charge-density limits.
- Strength–duration: I_th = I_rh(1 + t_ch/PW); chronaxie, rheobase.
- DBS for Parkinson's: ~130 Hz, ~60–120 µs; adaptive DBS senses beta.
- SCS, VNS, TMS (magnetic induction), tDCS (excitability shift), optogenetics.

## Check yourself

### Why are stimulation pulses biphasic and charge-balanced?
- [x] To avoid leaving net charge that causes electrochemical tissue damage
- [ ] To make them stronger
- [ ] To save no battery at all
Why: Safety.

### How does TMS stimulate the cortex?
- [x] A changing magnetic field induces currents in the brain
- [ ] Current flows through scalp electrodes into neurons
- [ ] Light activates neurons
Why: Faraday's law of induction.

## Final test

### A pulse of [[i]] mA lasts [[pw]] µs on an electrode of area [[a]] cm². What are the charge per phase and the charge density?
Given: i = one of 1, 2, 3, 4, 5; pw = one of 60, 90, 120, 200; a = one of 0.06, 0.1, 0.2
- [x] [[i*pw/1000]] µC; [[round(i*pw/1000/a, 2)]] µC/cm²
- [ ] [[i*pw]] µC; [[round(i*pw/a, 2)]] µC/cm²
- [ ] [[i*pw/1000]] µC; [[round(i*pw/1000*a, 4)]] µC/cm²
- [ ] [[round(i/pw, 4)]] µC; [[round(i/pw/a, 4)]] µC/cm²
Why: Q = [[i]] mA × [[pw]] µs = [[i*pw]] nC.

### A nerve has rheobase [[r]] mA and chronaxie [[c]] µs. What threshold current is needed for a [[pw]] µs pulse?
Given: r = one of 0.2, 0.5, 1, 1.5; c = one of 100, 200, 300; pw = one of 50, 100, 200, 500, 1000
- [x] [[round(r*(1 + c/pw), 3)]] mA
- [ ] [[round(r*(1 + pw/c), 3)]] mA
- [ ] [[round(r*c/pw, 3)]] mA
- [ ] [[r]] mA
Why: I_th = I_rh(1 + t_ch/PW).

### A stimulator delivers [[i]] mA, [[pw]]-µs pulses at [[f]] Hz. What is the average stimulation current (one phase per pulse)?
Given: i = one of 1, 2, 3, 4; pw = one of 60, 90, 120; f = one of 20, 50, 130, 185
- [x] [[round(i*1000*pw*f/1000000, 2)]] µA
- [ ] [[round(i*pw*f, 1)]] µA
- [ ] [[round(i*1000*pw/1000000, 4)]] µA
- [ ] [[round(i*1000*f/1000, 1)]] µA
Why: [[i]] mA × [[pw]]×10⁻⁶ s × [[f]] Hz.

### An implant battery holds [[cap]] mAh and the device draws an average of [[avg]] µA. How long does it last?
Given: cap = one of 1000, 1500, 2500, 4000; avg = one of 30, 50, 80, 120, 200
- [x] [[round(cap*1000/avg/24/365, 2)]] years
- [ ] [[round(cap/avg/24/365, 4)]] years
- [ ] [[round(cap*1000/avg, 0)]] years
- [ ] [[round(cap*1000/avg/24, 1)]] years
Why: [[cap*1000]] µAh ÷ [[avg]] µA = [[round(cap*1000/avg, 0)]] h.

### Adaptive DBS stimulates only when beta power is high, [[p]]% of the time. If continuous DBS draws [[i]] µA of stimulation current and electronics draw [[e]] µA, what is the new average current?
Given: p = one of 20, 30, 40, 50, 60; i = one of 40, 60, 100; e = one of 5, 10, 15
- [x] [[i*p/100 + e]] µA
- [ ] [[(i + e)*p/100]] µA
- [ ] [[i + e]] µA
- [ ] [[i*p/100]] µA
Why: The electronics run all the time.

### What is chronaxie?
- [x] The pulse width at which the threshold current is twice the rheobase
- [ ] The minimum current for very long pulses
- [ ] The pulse frequency
- [ ] The electrode area
Why: A measure of excitability timing.

### Which neural elements are excited most easily by electrical stimulation?
- [x] Axons
- [ ] Cell bodies
- [ ] Glial cells
- [ ] Blood vessels
Why: Their short chronaxie.

### What is DBS commonly used for?
- [x] Parkinson's disease, tremor and dystonia
- [ ] Hearing loss
- [ ] Broken bones
- [ ] Diabetes
Why: Electrodes in deep motor nuclei.

### What does adaptive DBS do?
- [x] Senses brain activity and stimulates only when needed
- [ ] Stimulates continuously at maximum
- [ ] Uses magnetic fields
- [ ] Records EEG only
Why: Saves battery, fewer side effects.

### What does tDCS do?
- [x] Slightly shifts neuron excitability with a weak constant current
- [ ] Fires neurons directly with strong pulses
- [ ] Records brain activity
- [ ] Uses light
Why: Anodal up, cathodal down.

### What is optogenetics?
- [x] Using light to control neurons that have been given light-sensitive channels
- [ ] Measuring eye movements
- [ ] A type of EEG
- [ ] Laser surgery
Why: Cell-type-specific control, mostly in research.

### What is vagus nerve stimulation used for?
- [x] Epilepsy and depression
- [ ] Parkinson's tremor
- [ ] Hearing loss
- [ ] Broken bones
Why: Electrodes on the vagus nerve in the neck.

### Why must charge density be limited?
- [x] High charge density damages tissue and electrodes
- [ ] It makes stimulation painless
- [ ] It saves battery only
- [ ] It improves EEG
Why: Electrochemical reactions at the electrode.

### What frequency is typical for DBS in Parkinson's disease?
- [x] About 130–185 Hz
- [ ] About 1 Hz
- [ ] About 10 kHz
- [ ] About 50 Hz only
Why: High-frequency stimulation.

### What can spinal cord stimulation treat?
- [x] Chronic pain, and help some people with spinal injury walk
- [ ] Hearing loss
- [ ] Blindness
- [ ] Diabetes
Why: Pulses to the dorsal spinal cord.
