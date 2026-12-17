---
title: Motor neuroprosthetics
word: targeted muscle reinnervation
week: 13
topic: Motor neuroprosthetics
tier: full
minutes: 9
---
## Core idea

Motor neuroprostheses restore movement. They either **control an artificial limb** from the user's own neural or muscle signals, or **reactivate paralysed muscles** by stimulating nerves and the spinal cord. The best systems close the loop with sensory feedback.

## Myoelectric prostheses

After an amputation, the remaining muscles still contract when the person tries to move the missing hand. Surface **EMG** electrodes (Anatomy week 4) in the socket pick this up.

- **Direct control**: two electrodes on an antagonist pair; e.g. flexor EMG closes the hand, extensor opens it. Switching between functions (hand, wrist) needs a co-contraction "switch", which is slow.
- **Proportional control**: speed or force scales with EMG amplitude (the **envelope**: rectify and low-pass, or RMS over 100–250 ms windows).
- **Pattern recognition**: features (mean absolute value, zero crossings, waveform length) from 6–8 channels are classified (LDA, week 9) into 6–10 movements. More intuitive, but sensitive to electrode shift, sweat and arm position.
- Control delays should stay below about 100–300 ms to feel responsive.

**Targeted muscle reinnervation (TMR)**: surgeons reroute the nerves that served the hand to spare muscles (e.g. in the chest after shoulder amputation). Those muscles then produce EMG for hand commands, giving more independent control sites. **Osseointegration** (an implant fixed to the bone) and **implanted EMG sensors** further improve signals.

## Restoring movement to paralysed limbs

- **Functional electrical stimulation (FES)**: surface or implanted electrodes stimulate nerves to make paralysed muscles contract, for grasping, standing, cycling or foot drop. Artificially recruited muscle fatigues quickly because large motor units are recruited first (the reverse of natural order).
- **Epidural spinal cord stimulation** below an injury, timed to walking intention, has helped some people with incomplete or even complete injury step with support.
- **Brain–spine interfaces**: decode leg-movement intention from motor cortex (week 10) and trigger spinal stimulation: a "digital bridge" across the injury.
- **BCI-controlled FES**: intracortical decoding drives stimulation of the person's own arm muscles.

## Sensory feedback

Without feedback users must watch the prosthesis. Vibration on the skin, or nerve and cortical stimulation (week 12), can signal grip force and contact, improving fine control and the feeling that the limb is part of the body (**embodiment**).

## Example

An EMG envelope ranges from 20 µV at rest to 420 µV at maximum effort. With a 60 µV threshold for movement and proportional control, a reading of 240 µV gives (240 − 60)/(420 − 60) = 50% of maximum grip speed.

## Recap

- Myoelectric control: direct (two sites), proportional (EMG envelope), pattern recognition (features + LDA).
- TMR reroutes nerves to new muscles for more control sites.
- FES activates paralysed muscles; fatigues fast.
- Spinal stimulation, brain–spine interfaces and BCI-driven FES.
- Sensory feedback improves control and embodiment.

## Check yourself

### What does targeted muscle reinnervation do?
- [x] Reroutes nerves from the lost limb to spare muscles to create new EMG control sites
- [ ] Removes damaged muscles
- [ ] Stimulates the spinal cord
Why: More intuitive control signals.

### Why does FES fatigue muscles quickly?
- [x] It recruits large, fatigable motor units first, the reverse of natural order
- [ ] It uses too little current
- [ ] Muscles can't respond to electricity
Why: Larger axons have lower thresholds to external stimulation.

## Final test

### An EMG envelope reads [[x]] µV. Control starts at [[lo]] µV and maximum is [[hi]] µV. With proportional control, what percentage of maximum speed is commanded?
Given: x = one of 50, 100, 150, 200, 300, 400; lo = one of 40, 60, 80; hi = one of 400, 500
- [x] [[round(max(0, min(1, (x - lo)/(hi - lo)))*100, 1)]]%
- [ ] [[round(x/hi*100, 1)]]%
- [ ] [[round((x - lo)/hi*100, 1)]]%
- [ ] [[round(lo/x*100, 1)]]%
Why: (x − threshold)/(max − threshold), clipped to 0–100%.

### An EMG window has samples [[a]], [[b]], [[c]], [[d]] µV. What is its mean absolute value (MAV)?
Given: a = one of -40, -20, 10, 30; b = one of -50, 25, 60; c = one of -30, 15, 45; d = one of -10, 20, 70
- [x] [[(abs(a) + abs(b) + abs(c) + abs(d))/4]] µV
- [ ] [[(a + b + c + d)/4]] µV
- [ ] [[abs(a) + abs(b) + abs(c) + abs(d)]] µV
- [ ] [[max(abs(a), abs(b), abs(c), abs(d))]] µV
Why: Average of absolute values.

### An EMG window has samples [[a]], [[b]], [[c]], [[d]] µV. What is its RMS value?
Given: a = one of -40, -20, 10, 30; b = one of -50, 25, 60; c = one of -30, 15, 45; d = one of -10, 20, 70
- [x] [[round(sqrt((a^2 + b^2 + c^2 + d^2)/4), 2)]] µV
- [ ] [[round((a^2 + b^2 + c^2 + d^2)/4, 1)]] µV
- [ ] [[round(sqrt(a^2 + b^2 + c^2 + d^2), 2)]] µV
- [ ] [[round(abs(a + b + c + d)/4, 2)]] µV
Why: √(mean of squares).

### A prosthesis has [[w]] ms analysis windows, [[p]] ms processing and [[m]] ms motor response. What is the total control delay, and is it under 300 ms?
Given: w = one of 100, 150, 200, 250; p = one of 10, 20, 50; m = one of 30, 60, 100
- [x] [[w + p + m]] ms; [[if(w + p + m < 300, "yes", "no")]]
- [ ] [[w + p + m]] ms; [[if(w + p + m < 300, "no", "yes")]]
- [ ] [[p + m]] ms; [[if(p + m < 300, "yes", "no")]]
- [ ] [[max(w, p, m)]] ms; [[if(w + p + m < 300, "yes", "no")]]
Why: Delays add.

### A pattern-recognition prosthesis classifies [[k]] movements. It is right on [[c]] of [[n]] test windows. What is its accuracy, and how many times better than chance is it?
Given: k = one of 4, 6, 8, 10; c = one of 180, 240, 270, 285; n = one of 300
- [x] [[round(c/n*100, 1)]]%; [[round(c/n*k, 2)]] times
- [ ] [[round(c/n*100, 1)]]%; [[round(c/n*2, 2)]] times
- [ ] [[round(n/c*100, 1)]]%; [[round(c/n*k, 2)]] times
- [ ] [[round(c/n*100, 1)]]%; [[k]] times
Why: Chance = 1/[[k]].

### What is a myoelectric prosthesis?
- [x] An artificial limb controlled by EMG from the user's remaining muscles
- [ ] A limb moved by body-powered cables only
- [ ] A cochlear implant
- [ ] A spinal stimulator
Why: Surface electrodes in the socket.

### What is proportional control?
- [x] Speed or force scales with the strength of the EMG
- [ ] On/off switching only
- [ ] Control by voice
- [ ] Control from the EEG
Why: More natural than on/off.

### Why can pattern-recognition control become unreliable?
- [x] Electrode shift, sweat and arm position change the EMG patterns
- [ ] It uses too few movements
- [ ] It needs surgery
- [ ] LDA can't classify EMG
Why: The classifier sees different features.

### What is functional electrical stimulation?
- [x] Stimulating nerves to make paralysed muscles contract usefully
- [ ] Recording EMG
- [ ] Stimulating the cochlea
- [ ] Magnetic brain stimulation
Why: For grasping, standing, cycling.

### What does a brain–spine interface do?
- [x] Decodes movement intention from the brain and triggers spinal stimulation below an injury
- [ ] Replaces the spinal cord with a wire
- [ ] Records EMG
- [ ] Stimulates the cochlea
Why: A digital bridge across the injury.

### What is embodiment?
- [x] The feeling that a prosthesis is part of one's own body
- [ ] The prosthesis socket
- [ ] A control algorithm
- [ ] Muscle fatigue
Why: Improved by sensory feedback.

### What is osseointegration?
- [x] Fixing a prosthesis to an implant anchored in the bone
- [ ] Rerouting nerves
- [ ] Stimulating muscles
- [ ] A type of EMG feature
Why: Removes the socket and improves stability.

### Why is direct two-site control slow for multiple functions?
- [x] The user must switch modes, e.g. with a co-contraction
- [ ] It has no electrodes
- [ ] It uses EEG
- [ ] It needs a computer
Why: One pair of signals controls one function at a time.

### What is foot drop and how can FES help?
- [x] Inability to lift the foot; stimulating the peroneal nerve lifts it during walking
- [ ] A broken foot; FES heals it
- [ ] A spinal reflex; FES stops it
- [ ] A hearing problem
Why: Common after stroke.

### What features are typical in EMG pattern recognition?
- [x] Mean absolute value, zero crossings and waveform length
- [ ] Spike sorting clusters
- [ ] EEG band power only
- [ ] Phosphenes
Why: Simple time-domain features.
