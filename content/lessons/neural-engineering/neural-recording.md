---
title: Recording neural activity
word: spike sorting
week: 6
topic: Recording techniques
tier: full
minutes: 9
---
## Core idea

To read the nervous system we place **electrodes** near neurons and record voltages. Inside a cell we see the full action potential; outside we see small spikes from several nearby neurons mixed with noise and slower field potentials. Signal processing then **detects** spikes and **sorts** them by which neuron produced them.

## Electrodes

- **Intracellular / patch clamp**: a glass pipette sealed to one cell; records the membrane potential (tens of mV). Precise, but only one cell for a short time.
- **Extracellular microelectrodes**: metal wires or silicon shanks with recording sites. **Utah arrays** (100 needles on a 4 × 4 mm grid) and **Neuropixels probes** (about 1000 sites along one shank) record hundreds of neurons.
- **ECoG**: flat electrode grids on the brain surface; **EEG**: on the scalp (week 7).

Smaller electrodes isolate single neurons better but have higher **impedance** (typically 0.1–1 MΩ at 1 kHz), which adds thermal noise: v_noise = √(4kTRB). Coatings like platinum black or PEDOT lower impedance.

## The extracellular signal

- **Spikes**: 50–500 µV, about 1 ms long, energy at 300 Hz–5 kHz.
- **Local field potential (LFP)**: summed synaptic currents, below about 300 Hz, up to a few mV.
- So the raw signal is **band-pass filtered**: 300–5000 Hz for spikes, < 300 Hz for LFP. Sampling must be at least twice the highest frequency (**Nyquist**); 20–30 kHz is typical.
- Amplitude falls quickly with distance; beyond about 100–150 µm a neuron's spikes sink into the noise.

## Spike detection and sorting

1. **Detect**: mark a spike when the filtered signal crosses a threshold, often −4 to −5 × σ, where the noise level σ is estimated robustly as median(|x|) / 0.6745.
2. **Extract** a short waveform (~1.5 ms) around each crossing.
3. **Features**: peak amplitude, width, or the first few **principal components (PCA)**.
4. **Cluster** the features (k-means, Gaussian mixtures); each cluster is a putative neuron ("unit").
5. **Check quality**: a true single unit has almost no inter-spike intervals shorter than its refractory period (~2 ms).

Multi-unit activity (threshold crossings without sorting) is often enough for brain–computer interfaces (week 10).

## Chronic recording problems

Over weeks to months, tissue reacts to the implant (glial scarring), neurons near it die or move away, and signals degrade. Softer, thinner probes reduce this.

## Example

A 1 MΩ electrode at 310 K with 5 kHz bandwidth: v = √(4 × 1.38×10⁻²³ × 310 × 10⁶ × 5000) ≈ 9.3 µV rms. A 60 µV spike gives an SNR of about 6.

## Recap

- Intracellular (patch) vs extracellular (arrays, Neuropixels), ECoG, EEG.
- Spikes 300–5000 Hz, 50–500 µV; LFP < 300 Hz.
- Thermal noise √(4kTRB); lower impedance, lower noise.
- Detect (threshold ≈ 4–5σ, σ = median|x|/0.6745), extract, PCA, cluster, check ISIs.

## Check yourself

### Which frequency band is used to see spikes?
- [x] About 300–5000 Hz
- [ ] Below 300 Hz
- [ ] Below 1 Hz
Why: The LFP lives below 300 Hz.

### Why check inter-spike intervals after sorting?
- [x] A single neuron can't fire twice within its refractory period
- [ ] To find the LFP
- [ ] To set the filter
Why: Short ISIs suggest a cluster mixes neurons.

## Final test

### An electrode of [[r]] kΩ at 310 K is recorded with a [[b]] kHz bandwidth. What is its thermal noise (k = 1.38 × 10⁻²³ J/K)?
Given: r = one of 100, 200, 500, 1000, 2000; b = one of 3, 5, 7.5, 10
- [x] [[round(sqrt(0.017112*r*b), 2)]] µV
- [ ] [[round(0.017112*r*b, 2)]] µV
- [ ] [[round(sqrt(0.0020424*r*b), 2)]] µV
- [ ] [[round(2*sqrt(0.017112*r*b), 2)]] µV
Why: v = √(4 × 1.38×10⁻²³ × 310 × [[r*1000]] Ω × [[b*1000]] Hz). Using 37 instead of 310 K is the classic slip.

### The median absolute value of a filtered recording is [[m]] µV. With a threshold of −[[k]]σ, where should the detection threshold be?
Given: m = one of 5, 6, 8, 10, 12; k = one of 3, 4, 4.5, 5
- [x] [[round(-k*m/0.6745, 1)]] µV
- [ ] [[round(-k*m, 1)]] µV
- [ ] [[round(-k*m*0.6745, 1)]] µV
- [ ] [[round(-m/0.6745, 1)]] µV
Why: σ = [[m]]/0.6745 = [[round(m/0.6745, 2)]] µV; × [[k]].

### Spikes have energy up to [[f]] kHz. What is the minimum sampling rate, and how many samples is a [[w]] ms waveform at that rate?
Given: f = one of 3, 5, 6, 7.5, 10; w = one of 1, 1.5, 2
- [x] [[2*f]] kHz; [[2*f*w]] samples
- [ ] [[f]] kHz; [[f*w]] samples
- [ ] [[2*f]] kHz; [[2*f/w]] samples
- [ ] [[4*f]] kHz; [[4*f*w]] samples
Why: Nyquist: at least 2 × [[f]] kHz.

### A sorted unit has [[n]] spikes, and [[v]] of its inter-spike intervals are shorter than 2 ms. What percentage violate the refractory period, and is it acceptable as a single unit (< 1%)?
Given: n = one of 500, 1000, 2000, 5000; v = one of 0, 2, 5, 15, 40, 80
- [x] [[round(v/n*100, 2)]]%; [[if(v/n < 0.01, "yes", "no")]]
- [ ] [[round(v/n*100, 2)]]%; [[if(v/n < 0.01, "no", "yes")]]
- [ ] [[round(n/(v + 1), 1)]]%; [[if(v/n < 0.01, "yes", "no")]]
- [ ] [[v]]%; [[if(v/n < 0.01, "yes", "no")]]
Why: [[v]] ÷ [[n]].

### A spike has amplitude [[a]] µV and the noise σ is [[s]] µV. What is the SNR?
Given: a = one of 40, 60, 80, 100, 150, 300; s = one of 5, 8, 10, 15, 20
- [x] [[round(a/s, 2)]]
- [ ] [[round(s/a, 3)]]
- [ ] [[a - s]]
- [ ] [[round(20*log10(s/a), 1)]]
Why: Amplitude ÷ noise.

### What does a patch-clamp recording measure?
- [x] The membrane potential of a single cell from inside
- [ ] Many neurons from the scalp
- [ ] Only the LFP
- [ ] Blood flow
Why: A pipette sealed to the cell.

### What is the local field potential?
- [x] The low-frequency signal from summed synaptic currents near the electrode
- [ ] A single spike
- [ ] The EEG on the scalp only
- [ ] Muscle activity
Why: Below about 300 Hz.

### What is a Neuropixels probe?
- [x] A silicon shank with about 1000 recording sites
- [ ] A scalp EEG cap
- [ ] A single glass pipette
- [ ] A stimulation electrode only
Why: Records hundreds of neurons.

### Why does lower electrode impedance help?
- [x] It reduces thermal noise
- [ ] It increases spike amplitude in the brain
- [ ] It removes the need for filtering
- [ ] It makes electrodes larger
Why: Noise ∝ √R.

### Why is PCA used in spike sorting?
- [x] To reduce waveforms to a few features that separate neurons
- [ ] To filter the LFP
- [ ] To detect threshold crossings
- [ ] To stimulate neurons
Why: Clusters form in feature space.

### Why do signals from chronic implants degrade over time?
- [x] Tissue reaction and scarring push neurons away from the electrode
- [ ] Neurons stop firing
- [ ] Filters drift
- [ ] Sampling rate falls
Why: Softer probes help.

### Why use a robust estimate of noise (median-based)?
- [x] Spikes would inflate a standard-deviation estimate
- [ ] It is faster to compute only
- [ ] Noise is always zero-median
- [ ] It removes the LFP
Why: The median ignores large outliers.

### Beyond about what distance do a neuron's spikes become hard to see?
- [x] About 100–150 µm
- [ ] About 1 cm
- [ ] About 1 µm
- [ ] About 10 cm
Why: Amplitude falls quickly with distance.

### What is multi-unit activity?
- [x] Threshold crossings from several neurons without sorting
- [ ] A sorted single neuron
- [ ] The EEG
- [ ] A stimulation pattern
Why: Often good enough for BCIs.

### What is a Utah array?
- [x] A grid of about 100 needle electrodes on a few-millimetre chip
- [ ] A scalp cap
- [ ] A single wire
- [ ] An MRI coil
Why: Used in many human BCI studies.
