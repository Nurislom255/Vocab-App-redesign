---
title: Measurement errors
word: accuracy
week: 2
topic: Measurement errors
tier: full
minutes: 8
---
## Core idea

No measurement is perfect. The **error** is the difference between the measured value and the true value, which we never know exactly. Errors come in two kinds: **systematic** errors shift every reading the same way and can often be corrected; **random** errors scatter readings unpredictably and can only be reduced by averaging. Good practice is to understand where each comes from.

## Key terms

- **Accuracy**: closeness of the mean of many readings to the true value (small systematic error, or **bias**).
- **Precision**: closeness of repeated readings to each other (small random scatter, measured by standard deviation s).
- **Resolution**: the smallest change the instrument displays (0.01 mm on a typical digital caliper).
- **Repeatability**: same operator, instrument, conditions; **reproducibility**: different operators or conditions.
A precise instrument can be inaccurate (tight cluster, off target), and vice versa.

## Systematic errors

- **Calibration/zero error**: the instrument reads 0.02 mm with jaws closed.
- **Thermal**: part or instrument not at 20 °C (week 1).
- **Cosine error**: measuring along a line tilted by angle θ to the true direction: measured = L/cos θ (or L·cos θ, depending on setup); error ≈ L·θ²/2 for small θ.
- **Abbe error**: the scale is offset by distance h from the measured line, and a small tilt θ of the moving jaw gives error ≈ h·tan θ. **Abbe's principle**: put the scale in line with the measurement (micrometers obey it; calipers don't).
- **Elastic deformation** from measuring force; **parallax** from reading a scale at an angle.

## Random errors

Vibration, small temperature changes, operator technique, electrical noise. With n readings: mean x̄ and standard deviation s; the scatter of the mean is s/√n. Outliers (gross errors, e.g. misread scales) should be investigated, not silently averaged.

## Example

Ten readings of a 25.000 mm gauge block: mean 25.012 mm, s = 0.004 mm. Bias = +0.012 mm (poor accuracy), scatter 0.004 mm (good precision). Subtract the bias after calibration; average to reduce random error to 0.004/√10 = 0.0013 mm.

## Recap

- Error = measured − true; systematic (bias) vs random (scatter).
- Accuracy ≠ precision ≠ resolution; repeatability vs reproducibility.
- Systematic: zero, thermal, cosine, Abbe (h tan θ), deformation, parallax.
- Random: average n readings → s/√n.

## Check yourself

### A tight cluster of readings far from the true value shows:
- [x] High precision, low accuracy
- [ ] High accuracy, low precision
- [ ] High accuracy and precision
Why: Small scatter, large bias.

### Why do micrometers have less Abbe error than calipers?
- [x] Their scale is in line with the measured dimension
- [ ] They are more expensive
- [ ] They use digital displays
Why: Abbe's principle.

## Final test

### Readings of a [[t]] mm reference are [[a]], [[b]], [[c]] and [[d]] µm above nominal. What are the bias and the mean?
Given: t = one of 10, 25, 50, 100; a = -3..9; b = -3..9; c = -3..9; d = -3..9
- [x] Bias [[(a + b + c + d)/4]] µm; mean [[round(t + (a + b + c + d)/4/1000, 5)]] mm
- [ ] Bias [[max(a, b, c, d) - min(a, b, c, d)]] µm; mean [[round(t + (a + b + c + d)/4/1000, 5)]] mm
- [ ] Bias [[a + b + c + d]] µm; mean [[round(t + (a + b + c + d)/1000, 4)]] mm
- [ ] Bias 0 µm; mean [[t]] mm
Why: Bias = mean deviation from the reference.

### A caliper's scale is [[h]] mm from the measured line, and the moving jaw tilts by [[th]]°. What is the Abbe error?
Given: h = one of 20, 30, 40, 50; th = one of 0.01, 0.02, 0.05, 0.1
- [x] [[round(h*tan(th*pi/180)*1000, 2)]] µm
- [ ] [[round(h*th*1000, 1)]] µm
- [ ] [[round(h*(1 - cos(th*pi/180))*1000, 4)]] µm
- [ ] [[round(h*tan(th*pi/180), 4)]] µm
Why: Error ≈ h tan θ.

### A [[l]] mm length is measured along a line tilted [[th]]° from the true direction (measured = L/cos θ). What is the cosine error?
Given: l = one of 50, 100, 200, 500; th = one of 0.5, 1, 2, 3
- [x] [[round(l*(1/cos(th*pi/180) - 1)*1000, 2)]] µm
- [ ] [[round(l*tan(th*pi/180)*1000, 1)]] µm
- [ ] [[round(l*th/100*1000, 1)]] µm
- [ ] [[round(l*sin(th*pi/180)*1000, 1)]] µm
Why: L/cos θ − L.

### Readings have standard deviation [[s]] µm. How many readings must be averaged to bring the standard deviation of the mean below [[t]] µm?
Given: s = one of 2, 3, 4, 5, 8; t = one of 0.5, 1, 1.5, 2
Require: s > t
- [x] [[ceil((s/t)^2)]]
- [ ] [[ceil(s/t)]]
- [ ] [[ceil(s*t)]]
- [ ] [[ceil((s/t)^2) * 2]]
Why: s/√n ≤ [[t]] → n ≥ ([[s]]/[[t]])².

### A digital caliper reads [[z]] mm with the jaws closed. A part then reads [[r]] mm. What is the corrected value?
Given: z = one of -0.02, -0.01, 0.01, 0.02, 0.03; r = one of 12.34, 25.08, 40.5, 63.27
- [x] [[round(r - z, 2)]] mm
- [ ] [[round(r + z, 2)]] mm
- [ ] [[r]] mm
- [ ] [[round(r*(1 - z), 3)]] mm
Why: Subtract the zero error.

### What is accuracy?
- [x] How close the average measurement is to the true value
- [ ] How close readings are to each other
- [ ] The smallest displayed step
- [ ] The instrument's range
Why: Small bias.

### What is precision?
- [x] How close repeated readings are to each other
- [ ] How close readings are to the true value
- [ ] The number of decimal places shown
- [ ] The cost of an instrument
Why: Small scatter.

### What is resolution?
- [x] The smallest change the instrument can display
- [ ] Its accuracy
- [ ] The total range
- [ ] Its precision
Why: e.g. 0.01 mm.

### What is a systematic error?
- [x] An error that shifts every reading the same way
- [ ] A random scatter
- [ ] A one-off blunder
- [ ] An error that averages to zero
Why: It can be corrected once known.

### How can random errors be reduced?
- [x] By averaging repeated readings
- [ ] By calibration alone
- [ ] By using a bigger part
- [ ] They can't be
Why: s/√n.

### What is parallax error?
- [x] Misreading a scale by viewing it at an angle
- [ ] Thermal expansion
- [ ] A zero error
- [ ] Vibration
Why: Look straight on.

### What is the difference between repeatability and reproducibility?
- [x] Repeatability is same conditions; reproducibility varies operators or conditions
- [ ] They're the same
- [ ] Repeatability uses different instruments
- [ ] Reproducibility is one reading
Why: Both are parts of precision.

### Why investigate outliers instead of averaging them?
- [x] They may be blunders that would distort the result
- [ ] They're always correct
- [ ] Averaging is forbidden
- [ ] To increase resolution
Why: Gross errors need a cause.

### What is Abbe's principle?
- [x] The measuring scale should be in line with the dimension being measured
- [ ] Measure at 20 °C
- [ ] Average ten readings
- [ ] Use the finest resolution
Why: Avoids tilt-induced errors.

### Can an instrument with high resolution still be inaccurate?
- [x] Yes, if it has a systematic error
- [ ] No, resolution guarantees accuracy
- [ ] Only if it's analogue
- [ ] Only if it's digital
Why: Many digits don't mean correct digits.
