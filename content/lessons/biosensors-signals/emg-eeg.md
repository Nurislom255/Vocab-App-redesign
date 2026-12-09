---
title: EMG and EEG
word: electroencephalogram
week: 8
topic: EMG and EEG
tier: full
minutes: 7
---
## Core idea

Beyond the heart, two other electrical signals matter most: the **electromyogram** (EMG) from muscles and the **electroencephalogram** (EEG) from the brain. EMG controls prosthetic hands and diagnoses nerve and muscle disease; EEG diagnoses epilepsy, monitors anaesthesia and sleep, and drives brain–computer interfaces.

## EMG

A **motor unit** is one motor neuron plus the muscle fibres it controls. Each firing produces a **motor unit action potential**; the EMG is the sum of many. Stronger contraction → more motor units recruited and higher firing rates → larger EMG.

- **Surface EMG** (skin electrodes): 0.05–5 mV, 10–500 Hz; non-invasive; for prosthetic control, ergonomics, rehabilitation.
- **Needle EMG**: single motor units; clinical diagnosis.

Processing: band-pass (20–450 Hz) → **rectify** (absolute value) → **smooth** (low-pass ~2–6 Hz or moving RMS) → **envelope**, proportional to muscle effort. A myoelectric prosthesis opens or closes the hand when the envelope from forearm muscles crosses a threshold.

**Fatigue** shifts EMG power to lower frequencies: the **median frequency** falls.

**Nerve conduction velocity** (NCV): stimulate a nerve at two points; v = distance ÷ difference in latency. Normal arm motor nerves ≈ 50–60 m/s; slower suggests demyelination; carpal tunnel syndrome slows conduction across the wrist.

## EEG

Electrodes on the scalp (**10–20 system**: positions at 10 % and 20 % of skull distances, named Fp, F, C, P, O, T plus numbers; odd left, even right, z midline). Signals are 10–100 µV, summed from synchronised activity of cortical neurons.

| Band | Frequency | Associated with |
|---|---|---|
| **Delta** | 0.5–4 Hz | deep sleep |
| **Theta** | 4–8 Hz | drowsiness, light sleep |
| **Alpha** | 8–13 Hz | relaxed, eyes closed (occipital) |
| **Beta** | 13–30 Hz | alert, active thinking |
| **Gamma** | > 30 Hz | complex processing |

Clinical uses: **epilepsy** (spikes and sharp waves, seizure patterns), **sleep staging** (polysomnography), depth of anaesthesia (e.g. bispectral index), brain death assessment.

EEG is easily contaminated: eye blinks (EOG, large, frontal), muscle (EMG from jaw and scalp), mains, electrode pops. Impedances under ~5–10 kΩ help.

**Event-related potentials** (e.g. P300, a positive wave ~300 ms after a rare stimulus) are extracted by averaging and used in brain–computer interfaces.

## Example

Surface EMG from the biceps: raw signal 1 mV peak; after rectification and 4 Hz smoothing, the envelope rises from 0.05 mV at rest to 0.4 mV when lifting 5 kg. A prosthesis threshold at 0.2 mV switches the motor.

## Recap

- EMG: motor units; band-pass, rectify, smooth → envelope; median frequency falls with fatigue.
- NCV = distance / latency difference.
- EEG: 10–20 system; delta, theta, alpha, beta, gamma.
- Uses: prostheses, epilepsy, sleep, anaesthesia, BCIs; watch for artefacts.

## Check yourself

### Which EEG band dominates when relaxed with eyes closed?
- [ ] Delta
- [x] Alpha
- [ ] Beta
Why: 8–13 Hz over the occipital area.

### What is a motor unit?
- [x] One motor neuron and the muscle fibres it controls
- [ ] A single muscle fibre
- [ ] A whole muscle
Why: The basic unit of EMG.

## Final test

### Which EEG band is a [[f]] Hz rhythm in?
Given: j = 0..9; f = pick(j, 1, 2.5, 5, 7, 9, 11, 15, 22, 28, 40)
- [x] [[if(f < 4, "Delta", if(f < 8, "Theta", if(f < 13, "Alpha", if(f < 30, "Beta", "Gamma"))))]]
- [ ] [[if(f < 4, "Theta", if(f < 8, "Alpha", if(f < 13, "Beta", if(f < 30, "Gamma", "Delta"))))]]
- [ ] [[if(f < 4, "Alpha", if(f < 8, "Delta", if(f < 13, "Theta", if(f < 30, "Alpha", "Beta"))))]]
Why: Delta < 4, theta 4–8, alpha 8–13, beta 13–30, gamma > 30 Hz.

### A nerve is stimulated at two points [[d]] mm apart; latencies are [[l1]] and [[l2]] ms. What is the conduction velocity?
Given: d = 150..300 step 10; l1 = one of 3, 3.5, 4; dl = one of 2.5, 3, 4, 5, 6; l2 = l1 + dl
- [x] [[round(d/dl, 1)]] m/s
- [ ] [[round(d/l2, 1)]] m/s
- [ ] [[round(d*dl, 0)]] m/s
- [ ] [[round(d/dl/10, 2)]] m/s
Why: $[[d]] \text{ mm} / [[dl]] \text{ ms} = [[round(d/dl, 1)]]$ m/s (mm/ms = m/s).

### EMG median frequency drops from [[a]] Hz to [[b]] Hz during a task. By what percentage did it fall?
Given: a = 80..120 step 5; b = 50..75 step 5
- [x] [[round(100*(a - b)/a, 1)]] %
- [ ] [[a - b]] %
- [ ] [[round(100*(a - b)/b, 1)]] %
- [ ] [[round(100*b/a, 1)]] %
Why: $([[a]] - [[b]])/[[a]] \approx [[round(100*(a - b)/a, 1)]]$ %, a sign of fatigue.

### An EMG is rectified. Samples [[a]], [[b]], [[c]], [[d]] mV become what? What is their mean?
Given: a = -5..5; b = -5..5; c = -5..5; d = -5..5
Require: a < 0 or b < 0 or c < 0 or d < 0
- [x] [[abs(a)]], [[abs(b)]], [[abs(c)]], [[abs(d)]]; mean [[(abs(a) + abs(b) + abs(c) + abs(d))/4]]
- [ ] [[a]], [[b]], [[c]], [[d]]; mean [[(a + b + c + d)/4]]
- [ ] [[max(a, 0)]], [[max(b, 0)]], [[max(c, 0)]], [[max(d, 0)]]; mean [[(max(a, 0) + max(b, 0) + max(c, 0) + max(d, 0))/4]]
Why: Full-wave rectification takes the absolute value.

### A prosthesis opens when the EMG envelope exceeds [[t]] mV. The envelope is [[e]] mV. Does it open?
Given: i = 1..8; k = 1..8; t = i/20; e = k/20
Require: i != k
- [x] [[if(e > t, "Yes", "No")]]
- [ ] [[if(e > t, "No", "Yes")]]
- [ ] Only if the patient's heart rate is above 100
Why: [[e]] is [[if(e > t, "above", "below")]] the [[t]] mV threshold.

### Which electrode position is over the left occipital lobe in the 10–20 system?
- [x] O1
- [ ] O2
- [ ] Fp1
- [ ] Cz
Why: O = occipital, odd = left.

### What does a larger surface EMG amplitude usually mean?
- [x] More motor units recruited and firing faster: stronger contraction
- [ ] Muscle fatigue
- [ ] A broken electrode
- [ ] Lower force
Why: The EMG sums motor unit activity.

### What are the steps to an EMG envelope?
- [x] Band-pass, rectify, smooth
- [ ] Notch, square, differentiate
- [ ] Sample, delete, repeat
- [ ] Average many trials
Why: The envelope tracks effort.

### What is the 10–20 system?
- [x] A standard way to place EEG electrodes at 10 % and 20 % of skull distances
- [ ] An ECG lead system
- [ ] A filter design
- [ ] A sampling rule
Why: Comparable recordings everywhere.

### Which EEG band is associated with deep sleep?
- [x] Delta
- [ ] Beta
- [ ] Alpha
- [ ] Gamma
Why: Slow, large waves.

### Which artefact is large and frontal on an EEG?
- [x] Eye blinks (EOG)
- [ ] ECG
- [ ] Mains
- [ ] Alpha rhythm
Why: The eyes are close to frontal electrodes.

### What is an event-related potential?
- [x] A small brain response time-locked to a stimulus, revealed by averaging
- [ ] A seizure
- [ ] A heartbeat
- [ ] Mains noise
Why: The P300 is an example.

### What does slow nerve conduction suggest?
- [x] Demyelination or nerve compression
- [ ] Normal function
- [ ] Muscle growth
- [ ] High fitness
Why: Myelin speeds conduction.

### What is EEG used for clinically?
- [x] Epilepsy diagnosis, sleep studies and anaesthesia monitoring
- [ ] Measuring blood glucose
- [ ] Measuring blood pressure
- [ ] Bone density
Why: It shows brain electrical activity.

### Why is EEG harder to record than ECG?
- [x] It is about 10–100 times smaller and easily contaminated
- [ ] It is larger
- [ ] It has no frequency content
- [ ] It needs no electrodes
Why: Microvolts through skull and scalp.
