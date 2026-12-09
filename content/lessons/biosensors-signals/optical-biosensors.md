---
title: Optical biosensors
word: photoplethysmography
week: 11
topic: Optical biosensors
tier: full
minutes: 7
---
## Core idea

Light interacts with tissue and molecules in measurable ways: it is absorbed, scattered and re-emitted. Optical sensors use this to measure pulse, oxygen saturation and chemical concentrations without breaking the skin. Every smartwatch heart-rate sensor and hospital pulse oximeter is an optical biosensor.

## Absorption: the Beer–Lambert law

Light passing through an absorbing medium is attenuated exponentially:
$$I = I_0\,10^{-\varepsilon c l}, \qquad A = \log_{10}\frac{I_0}{I} = \varepsilon c l$$
**Absorbance** A is proportional to the absorber's concentration c, path length l and its molar absorptivity ε (which depends on wavelength). Transmittance T = I/I₀; A = −log₁₀ T. This underlies lab spectrophotometers, ELISA readers and oximetry.

## Photoplethysmography (PPG)

An LED shines into tissue (finger, wrist, ear); a **photodiode** measures transmitted or reflected light. With each heartbeat, arterial blood volume rises and absorbs more light, giving a pulsatile **AC** component on a large steady **DC** component (tissue, venous blood). The PPG waveform gives heart rate, rhythm (atrial fibrillation screening), and with more analysis respiratory rate and vascular stiffness.

Green light (~530 nm) is used in wrist wearables (strong absorption, less motion artefact); red and infrared go deeper and are used for oximetry. Motion is the main source of error in wearables.

## Pulse oximetry

Oxygenated haemoglobin (HbO₂) and deoxygenated haemoglobin (Hb) absorb red (~660 nm) and infrared (~940 nm) light differently: Hb absorbs more red; HbO₂ absorbs more infrared. The oximeter computes the **ratio of ratios**:
$$R = \frac{AC_{red}/DC_{red}}{AC_{IR}/DC_{IR}}$$
and converts it to **SpO₂** with an empirical calibration curve, roughly SpO₂ ≈ 110 − 25R. Normal SpO₂ is 95–100 %.

Limits: poor perfusion, motion, nail polish, carbon monoxide (COHb looks like HbO₂ to two wavelengths, so SpO₂ reads falsely high), and reduced accuracy on darker skin with some devices, now a regulatory concern.

## Fluorescence

A **fluorophore** absorbs light at one wavelength and emits at a longer one (the **Stokes shift**). Filters separate the emission from the excitation, so very low concentrations can be detected. Uses: fluorescent labels in qPCR and immunoassays, oxygen-sensing films (oxygen **quenches** fluorescence), fluorescence imaging in surgery (indocyanine green).

## Example

A sample transmits 25 % of light: A = −log₁₀ 0.25 ≈ 0.60. With ε = 6000 L/(mol·cm) and l = 1 cm, c = 0.60/6000 = 1.0 × 10⁻⁴ M.

## Recap

- Beer–Lambert: A = εcl = −log₁₀ T.
- PPG: pulsatile AC on DC; green in wearables; motion is the enemy.
- Pulse oximetry: red/IR ratio of ratios → SpO₂; know its limits.
- Fluorescence: Stokes shift, labels, quenching.

## Check yourself

### What does a PPG signal reflect?
- [x] Changes in blood volume with each heartbeat
- [ ] The heart's electrical activity
- [ ] Skin temperature
Why: More blood absorbs more light.

### Why does carbon monoxide poisoning fool a pulse oximeter?
- [x] Carboxyhaemoglobin absorbs like oxyhaemoglobin at the two wavelengths
- [ ] CO blocks the LED
- [ ] CO cools the finger
Why: SpO₂ reads falsely high.

## Final test

### A sample transmits [[T]] % of the incident light. What is its absorbance?
Given: T = one of 1, 5, 10, 20, 25, 50, 80, 90
- [x] [[round(-log10(T/100), 3)]]
- [ ] [[round(T/100, 2)]]
- [ ] [[round(log10(T), 3)]]
- [ ] [[round(1 - T/100, 2)]]
Why: $A = -\log_{10}([[T/100]]) \approx [[round(-log10(T/100), 3)]]$.

### Absorbance [[A]], ε = [[e]] L/(mol·cm), path [[l]] cm. What is the concentration?
Given: A = one of 0.1, 0.2, 0.3, 0.5, 0.8, 1; e = one of 1000, 5000, 6220, 10000; l = one of 0.5, 2
- [x] [[round(A/(e*l)*1000000, 3)]] µM
- [ ] [[round(A*e*l, 1)]] µM
- [ ] [[round(A*l/e*1000000, 3)]] µM
- [ ] [[round(e*l/A, 0)]] µM
Why: $c = A/(\varepsilon l) = [[A]]/([[e]] \times [[l]])$ M ≈ [[round(A/(e*l)*1000000, 3)]] µM.

### A pulse oximeter measures R = [[R]]. Using SpO₂ ≈ 110 − 25R, what is the SpO₂?
Given: j = 0..7; R = pick(j, 0.4, 0.5, 0.6, 0.7, 0.8, 1, 1.2, 1.4)
- [x] [[110 - 25*R]] %
- [ ] [[100 - 25*R]] %
- [ ] [[round(110*R, 1)]] %
- [ ] [[110 - 2.5*R]] %
Why: $110 - 25 \times [[R]] = [[110 - 25*R]]$ %.

### Red: AC/DC = [[ar]]/[[dr]]; infrared: AC/DC = [[ai]]/[[di]]. What is the ratio of ratios R?
Given: ar = one of 0.01, 0.02, 0.03; dr = one of 1, 2; ai = one of 0.02, 0.04, 0.05; di = one of 1.5, 2.5
- [x] [[round((ar/dr)/(ai/di), 3)]]
- [ ] [[round((ai/di)/(ar/dr), 3)]]
- [ ] [[round((ar*dr)/(ai*di), 3)]]
- [ ] [[round(ar*ai/(dr*di), 5)]]
Why: $R = ([[ar]]/[[dr]]) / ([[ai]]/[[di]]) \approx [[round((ar/dr)/(ai/di), 3)]]$.

### A fluorophore is excited at [[x]] nm with a Stokes shift of [[s]] nm. Where does it emit, and which filter passes it?
Given: x = one of 405, 488, 532, 561, 640; s = 20..100 step 10
- [x] [[x + s]] nm; a filter passing above about [[x + s/2]] nm
- [ ] [[x - s]] nm; a filter passing below [[x]] nm
- [ ] [[x]] nm; no filter needed
- [ ] [[x + 2*s]] nm; a filter passing only [[x]] nm
Why: Emission is at a longer wavelength: [[x]] + [[s]] = [[x + s]] nm.

### What does the Beer–Lambert law relate?
- [x] Absorbance to concentration, path length and absorptivity
- [ ] Voltage to current
- [ ] Temperature to resistance
- [ ] Pressure to volume
Why: A = εcl.

### Which wavelengths does a pulse oximeter use?
- [x] Red (~660 nm) and infrared (~940 nm)
- [ ] Green and blue
- [ ] Ultraviolet and X-ray
- [ ] Only white light
Why: Hb and HbO₂ absorb them differently.

### What is the normal SpO₂ range?
- [x] 95–100 %
- [ ] 50–70 %
- [ ] 80–85 %
- [ ] 100–120 %
Why: Below about 90 % needs attention.

### Why do wrist wearables often use green light?
- [x] Strong absorption by blood and less sensitivity to motion at shallow depth
- [ ] It goes deepest
- [ ] It is invisible
- [ ] It measures oxygen
Why: Good for heart rate, not SpO₂.

### What is the main source of error in wrist PPG?
- [x] Motion
- [ ] Mains interference
- [ ] Altitude
- [ ] Battery voltage
Why: Movement changes the optical path.

### What is the Stokes shift?
- [x] The difference between excitation and emission wavelengths
- [ ] A filter type
- [ ] A change in heart rate
- [ ] Doppler shift
Why: Emission is at longer wavelength.

### How does oxygen affect some fluorophores?
- [x] It quenches (reduces) their fluorescence, which can be used to measure O₂
- [ ] It increases their brightness without limit
- [ ] It has no effect
- [ ] It changes their colour to green
Why: Basis of optical oxygen sensors.

### What equity issue has been found with pulse oximeters?
- [x] Some devices overestimate SpO₂ in people with darker skin
- [ ] They don't work on children at all
- [ ] They only work in daylight
- [ ] They are too expensive everywhere
Why: Melanin absorbs light; calibration studies were unrepresentative.

### What are the AC and DC parts of a PPG?
- [x] AC: pulsatile arterial blood; DC: steady tissue and venous absorption
- [ ] AC: mains; DC: battery
- [ ] AC: ECG; DC: EEG
- [ ] AC: noise; DC: signal
Why: The ratio normalises for tissue thickness.

### What is transmittance?
- [x] The fraction of light that passes through, I/I₀
- [ ] The absorbance
- [ ] The wavelength
- [ ] The concentration
Why: A = −log₁₀ T.
