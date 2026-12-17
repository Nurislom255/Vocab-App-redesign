---
title: Neural decoding
word: decoder
week: 9
topic: Neural decoding
tier: full
minutes: 9
---
## Core idea

**Decoding** means estimating what a person sees, intends or does from recorded neural activity. It is a machine-learning problem: turn raw signals into **features**, train a **classifier** (for discrete choices) or a **regression** model (for continuous values such as hand velocity), and test it honestly on data it has not seen.

## Features

- **Spikes**: firing rates per neuron in time bins (e.g. 20–100 ms).
- **LFP / ECoG / EEG**: power in frequency bands (e.g. mu and beta), computed with FFT or band-pass filters; **common spatial patterns (CSP)** find channel combinations that best separate two classes.
- **ERPs**: amplitudes at chosen times after a stimulus.

Too many features for too few trials causes **overfitting**; reduce with PCA or feature selection, or **regularise** the model.

## Classifiers

- **Linear discriminant analysis (LDA)**: finds the direction that best separates class means relative to their spread; fast and robust, the workhorse of EEG BCIs.
- **Support vector machines**, logistic regression, and neural networks for larger datasets.
- **Naive Bayes with Poisson spike counts**: choose the class that makes the observed counts most likely.

## Continuous decoding

- **Population vector** (week 4).
- **Linear (Wiener) filter**: velocity = weighted sum of recent firing rates, fitted by least squares.
- **Kalman filter**: combines a model of how movement evolves (smoothness) with a model of how neurons encode it; the standard for cursor control in implanted BCIs.

## Evaluating a decoder

- Split data into training and test sets, or use **k-fold cross-validation**. Never tune on the test set.
- **Accuracy** for classification; chance level is 1/(number of classes) for balanced classes.
- **R²** or correlation for continuous decoding.
- **Information transfer rate (ITR)** in bits per selection for N choices with accuracy P:
  B = log₂N + P·log₂P + (1 − P)·log₂[(1 − P)/(N − 1)]; bits/min = B × selections per minute.

## Example

A 4-class decoder with 80% accuracy: B = 2 + 0.8·log₂0.8 + 0.2·log₂(0.2/3) ≈ 2 − 0.258 − 0.781 = 0.96 bits per selection. At 10 selections a minute, about 9.6 bits/min.

## Recap

- Features: firing rates, band power, CSP, ERP amplitudes; beware overfitting.
- Classifiers: LDA, SVM, logistic regression, Poisson naive Bayes.
- Continuous: population vector, Wiener filter, Kalman filter.
- Evaluate with held-out data or cross-validation; chance = 1/N; ITR in bits/min.

## Check yourself

### What is chance accuracy for a balanced 4-class decoder?
- [x] 25%
- [ ] 50%
- [ ] 4%
Why: 1/N.

### Which decoder is the standard for continuous cursor control from implanted arrays?
- [x] The Kalman filter
- [ ] k-means
- [ ] A notch filter
Why: It adds a model of smooth movement.

## Final test

### A decoder has N = [[n]] classes and accuracy P = [[p]]. How many bits per selection does it transfer?
Given: n = one of 2, 4, 6, 8; p = one of 0.7, 0.8, 0.9, 0.95
Require: p > 1/n
- [x] [[round(log10(n)/log10(2) + p*log10(p)/log10(2) + (1 - p)*log10((1 - p)/(n - 1))/log10(2), 3)]]
- [ ] [[round(log10(n)/log10(2), 3)]]
- [ ] [[round(p*log10(n)/log10(2), 3)]]
- [ ] [[round(log10(n)/log10(2) - p*log10(p)/log10(2), 3)]]
Why: B = log₂N + P log₂P + (1−P) log₂[(1−P)/(N−1)].

### A BCI gives [[b]] bits per selection at [[s]] selections per minute. What is the ITR?
Given: b = one of 0.5, 0.8, 1.2, 1.5, 2.5; s = one of 4, 6, 10, 12, 20
- [x] [[b*s]] bits/min
- [ ] [[round(b/s, 3)]] bits/min
- [ ] [[round(b*s/60, 3)]] bits/min
- [ ] [[b + s]] bits/min
Why: bits × selections per minute.

### A decoder gets [[c]] of [[n]] test trials right with [[k]] balanced classes. What is its accuracy, and how far above chance is it?
Given: c = one of 45, 60, 72, 80, 90; n = one of 100, 120; k = one of 2, 3, 4
- [x] [[round(c/n*100, 1)]]%; [[round(c/n*100 - 100/k, 1)]] points above chance
- [ ] [[round(c/n*100, 1)]]%; [[round(c/n*100 - 50, 1)]] points above chance
- [ ] [[round(n/c*100, 1)]]%; [[round(n/c*100 - 100/k, 1)]] points above chance
- [ ] [[round(c/n*100, 1)]]%; [[round(c/n*100, 1)]] points above chance
Why: Chance = 100/[[k]] = [[round(100/k, 1)]]%.

### Neuron A fires at [[a]] Hz and neuron B at [[b]] Hz. A linear decoder uses weights [[wa]] and [[wb]] (cm/s per Hz) plus an offset of [[c]] cm/s. What velocity does it predict?
Given: a = one of 5, 10, 20, 30; b = one of 0, 8, 15, 25; wa = one of 0.2, 0.5, -0.3; wb = one of 0.1, -0.4, 0.6; c = one of -2, 0, 3
- [x] [[round(wa*a + wb*b + c, 2)]] cm/s
- [ ] [[round(wa*b + wb*a + c, 2)]] cm/s
- [ ] [[round(wa*a + wb*b, 2)]] cm/s
- [ ] [[round((wa + wb)*(a + b) + c, 2)]] cm/s
Why: v = [[wa]]·[[a]] + [[wb]]·[[b]] + [[c]].

### With [[k]]-fold cross-validation on [[n]] trials, how many trials are in each test fold, and how many models are trained?
Given: k = one of 4, 5, 10; n = one of 100, 200, 400, 600
- [x] [[n/k]] trials; [[k]] models
- [ ] [[n - n/k]] trials; [[k]] models
- [ ] [[n/k]] trials; 1 model
- [ ] [[k]] trials; [[n/k]] models
Why: Each fold is tested once by a model trained on the rest.

### What is neural decoding?
- [x] Estimating intentions, perceptions or actions from neural activity
- [ ] Stimulating neurons
- [ ] Recording EEG
- [ ] Sorting spikes only
Why: A machine-learning problem.

### What does LDA find?
- [x] The direction that best separates class means relative to their spread
- [ ] Clusters without labels
- [ ] Frequency bands
- [ ] Spike times
Why: Linear discriminant analysis.

### What is overfitting?
- [x] A model that fits training data well but fails on new data
- [ ] A model that is too simple
- [ ] Too few features
- [ ] Perfect test accuracy
Why: Common with many features and few trials.

### Why must the test set never be used for tuning?
- [x] It would give an over-optimistic estimate of real performance
- [ ] It makes training slower
- [ ] It removes classes
- [ ] It's not allowed by law
Why: The test set must stay unseen.

### What do common spatial patterns (CSP) do?
- [x] Find channel combinations whose power best separates two classes
- [ ] Remove blinks
- [ ] Sort spikes
- [ ] Average ERPs
Why: Popular for motor-imagery EEG.

### What does a Kalman filter add over a plain linear filter?
- [x] A model of how the movement evolves over time
- [ ] More electrodes
- [ ] Spike sorting
- [ ] Stimulation
Why: Smoother, more accurate estimates.

### What is R² used for in decoding?
- [x] Measuring how well continuous predictions match the true values
- [ ] Classification accuracy
- [ ] Bits per minute
- [ ] Electrode impedance
Why: 1 = perfect, 0 = no better than the mean.

### What is regression decoding used for?
- [x] Continuous values such as hand velocity
- [ ] Discrete choices only
- [ ] Removing noise
- [ ] Spike detection
Why: Classification handles discrete choices.

### What features are often used from EEG for decoding?
- [x] Band power, e.g. in mu and beta bands
- [ ] Single spike waveforms
- [ ] Blood pressure
- [ ] Muscle length
Why: Imagined movement changes them.

### What does regularisation do?
- [x] Penalises complex models to reduce overfitting
- [ ] Adds more features
- [ ] Removes the test set
- [ ] Speeds up recording
Why: e.g. shrinkage LDA.
