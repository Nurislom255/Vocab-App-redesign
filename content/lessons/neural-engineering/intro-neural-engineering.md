---
title: What is neural engineering?
word: neural interface
week: 1
topic: Introduction to neural engineering
tier: full
minutes: 7
---
## Core idea

Neural engineering uses engineering tools (circuits, signal processing, modelling, materials) to **measure**, **model**, **repair** and **interface with** the nervous system. It sits between neuroscience, electrical engineering, computer science and medicine. Its products include cochlear implants, deep brain stimulators and brain–computer interfaces.

## Three kinds of work

- **Reading** the nervous system: recording electrical activity (EEG on the scalp, electrodes in the brain) and **decoding** what it means.
- **Writing** to it: **stimulating** neurons with current, magnetic fields or light to restore or change function.
- **Modelling** it: equations and simulations of neurons and networks, to understand them and to design devices.

A **neural interface** is any device that does reading, writing or both. A **closed-loop** device reads, decides and writes automatically, like a thermostat for the brain.

## A short history

- 1780s: Galvani makes frog legs twitch with electricity: nerves are electrical.
- 1920s: Berger records the first human **EEG**.
- 1952: **Hodgkin and Huxley** model the action potential with equations (week 3).
- 1957–1980s: the first cochlear implants; today over a million people use one.
- 1990s–2000s: **deep brain stimulation** for Parkinson's disease; the first people control computer cursors with implanted electrode arrays.

## The scale problem

The human brain has about **86 billion neurons**, each with thousands of synapses. Even the best implanted arrays record from a few hundred to a few thousand neurons. Engineers therefore work with tiny samples and rely on the fact that neighbouring neurons often carry related information.

## Constraints

Neural devices must be **biocompatible** (the body walls off foreign materials, see Anatomy week 14), use little power (heat damages tissue: implants are usually limited to about 1–2 °C of warming), last for years, and be safe to stimulate without damaging tissue. They also raise ethical questions about privacy and identity (week 14).

## Example

An array with 96 electrodes samples each at 30 kHz with 16-bit resolution: 96 × 30 000 × 16 = 46 Mbit/s of raw data, too much for a small wireless implant. This is why implants often detect spikes on the chip and send only spike times.

## Recap

- Neural engineering reads, writes and models the nervous system.
- Neural interface = recording and/or stimulating device; closed loop = automatic.
- Milestones: Galvani, Berger (EEG), Hodgkin–Huxley, cochlear implants, DBS, BCIs.
- ~86 billion neurons; devices see only a tiny sample.
- Constraints: biocompatibility, power and heat, longevity, safety, ethics.

## Check yourself

### What does a closed-loop neural device do?
- [x] Records activity, decides and stimulates automatically
- [ ] Only records
- [ ] Only stimulates on a fixed schedule
Why: Like a thermostat for the nervous system.

### Who first recorded the human EEG?
- [x] Hans Berger
- [ ] Luigi Galvani
- [ ] Hodgkin and Huxley
Why: In the 1920s.

## Final test

### An implant records [[n]] channels at [[f]] kHz with [[b]] bits per sample. What is the raw data rate?
Given: n = one of 16, 32, 64, 96, 128, 256; f = one of 20, 25, 30; b = one of 10, 12, 16
- [x] [[round(n*f*1000*b/1000000, 2)]] Mbit/s
- [ ] [[round(n*f*b/1000000, 4)]] Mbit/s
- [ ] [[round(n*f*1000/1000000, 3)]] Mbit/s
- [ ] [[round(n*f*1000*b/8000000, 2)]] Mbit/s
Why: channels × samples/s × bits = [[n*f*1000*b]] bit/s.

### An array records from [[k]] neurons. How many such arrays would it take to cover all 86 billion neurons of the brain?
Given: k = one of 100, 200, 500, 1000, 4000
- [x] [[86000/k]] million
- [ ] [[86/k]] million
- [ ] [[k*86]] million
- [ ] [[86000*k]] million
Why: 86 000 million ÷ [[k]].

### Instead of raw data, an implant sends only spike times. [[n]] neurons each fire [[r]] spikes/s, and each spike costs [[b]] bits. What is the data rate?
Given: n = one of 64, 96, 128, 256; r = one of 5, 10, 20, 40; b = one of 16, 24, 32
- [x] [[n*r*b/1000]] kbit/s
- [ ] [[n*r*b]] kbit/s
- [ ] [[n*r/1000]] kbit/s
- [ ] [[round(n*b/r/1000, 3)]] kbit/s
Why: [[n]] × [[r]] × [[b]] = [[n*r*b]] bit/s.

### A neural implant dissipates [[p]] mW. Tissue warming of about 1 °C is allowed per [[k]] mW in this design. How much does it warm the tissue?
Given: p = one of 5, 10, 20, 40, 60; k = one of 20, 40, 50
- [x] [[round(p/k, 2)]] °C
- [ ] [[round(k/p, 2)]] °C
- [ ] [[p*k]] °C
- [ ] [[p]] °C
Why: [[p]] ÷ [[k]].

### Which kind of neural engineering work is [[pick(t, "recording EEG to detect a seizure", "a deep brain stimulator delivering current", "simulating a neuron with equations", "decoding arm movement from motor cortex spikes", "a cochlear implant activating the auditory nerve", "fitting a network model to recorded data")]]?
Given: t = 0..5
- [x] [[pick(t, "Reading", "Writing", "Modelling", "Reading", "Writing", "Modelling")]]
- [ ] [[pick(t, "Writing", "Modelling", "Reading", "Writing", "Modelling", "Reading")]]
- [ ] [[pick(t, "Modelling", "Reading", "Writing", "Modelling", "Reading", "Writing")]]
Why: Reading measures, writing stimulates, modelling simulates.

### What is a neural interface?
- [x] A device that records from and/or stimulates the nervous system
- [ ] A type of neuron
- [ ] A brain scan image
- [ ] A software library
Why: Reading, writing or both.

### What did Galvani show in the 1780s?
- [x] Electricity makes nerves and muscles respond
- [ ] The brain uses hormones only
- [ ] The first EEG
- [ ] The structure of DNA
Why: Frog legs twitched.

### What did Hodgkin and Huxley achieve?
- [x] A mathematical model of the action potential
- [ ] The first cochlear implant
- [ ] The first EEG
- [ ] Deep brain stimulation
Why: Published in 1952.

### Why must implants use little power?
- [x] Heat from electronics can damage nearby tissue
- [ ] Batteries are illegal in implants
- [ ] Neurons need darkness
- [ ] Power makes signals louder
Why: Warming is limited to about 1–2 °C.

### Why do implants often detect spikes on the chip?
- [x] Raw data rates are too high to send wirelessly
- [ ] Spikes can't be recorded otherwise
- [ ] It makes the implant bigger
- [ ] Doctors prefer raw data
Why: Sending spike times saves bandwidth and power.

### What is deep brain stimulation used for?
- [x] Treating movement disorders like Parkinson's disease
- [ ] Recording EEG
- [ ] Hearing loss
- [ ] Measuring blood flow
Why: Electrodes deep in the brain deliver pulses.

### What does biocompatibility mean for a neural implant?
- [x] It can stay in the body without harmful reactions
- [ ] It is cheap
- [ ] It works with any computer
- [ ] It is wireless
Why: The body otherwise walls it off.

### Which fields does neural engineering combine?
- [x] Neuroscience, electrical engineering, computing and medicine
- [ ] Only biology
- [ ] Only computer science
- [ ] Civil and mechanical engineering
Why: It is interdisciplinary.

### Why is decoding from a small sample of neurons possible at all?
- [x] Nearby neurons often carry related information
- [ ] Every neuron carries all information
- [ ] The brain has few neurons
- [ ] Decoding needs no data
Why: Populations are redundant.

### About how many neurons are in the human brain?
- [x] About 86 billion
- [ ] About 86 million
- [ ] About 1 million
- [ ] About 86 trillion
Why: Each with thousands of synapses.
