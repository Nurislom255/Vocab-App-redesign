---
title: Linear measurement
word: vernier
week: 4
topic: Linear measurement
tier: full
minutes: 8
---
## Core idea

Most inspection is measuring lengths: diameters, thicknesses, depths, steps. Hand instruments cover the range from about 0.5 mm resolution (steel rule) down to 1 µm (micrometers, dial indicators), and **gauge blocks** provide the reference lengths they're checked against. Choosing an instrument means matching its resolution and uncertainty to the tolerance: a common rule is that the instrument should be **10 times** finer than the tolerance (at least 4 times).

## Steel rule

Resolution 0.5–1 mm. Use the end face or a known graduation; read straight on to avoid parallax.

## Vernier caliper

Measures outside, inside, depth and step. A sliding **vernier scale** subdivides the main scale. **Least count** = smallest main-scale division ÷ number of vernier divisions. Common: 1 mm main scale with 50 vernier divisions → 0.02 mm. Reading = main scale reading (before the vernier zero) + (aligned vernier line × least count). Digital and dial calipers read 0.01 mm. Calipers break Abbe's principle (week 2), so they're less accurate than micrometers.

## Micrometer

A precision screw with 0.5 mm pitch; the **thimble** has 50 divisions, so one division = 0.5/50 = **0.01 mm**. Reading = sleeve reading (whole and half millimetres) + thimble division × 0.01 mm. A vernier on the sleeve gives 0.001 mm. The **ratchet** stop applies the same measuring force every time. Typical ranges: 0–25, 25–50 mm, etc.; check zero with the setting standard.

## Dial indicators

Measure small displacements (runout, flatness, height differences) by **comparison**: zero on a reference, then read the deviation. Resolution 0.01 or 0.001 mm. Test (lever) indicators reach awkward places; keep the stylus perpendicular to the surface to avoid cosine error.

## Gauge blocks

Hardened steel or ceramic blocks with two flat, parallel faces, manufactured to sub-micrometre accuracy, in grades (K, 0, 1, 2: K and 0 for calibration, 2 for workshop). They **wring** together (stick by molecular attraction when slid together) to build any length. Build a stack with the fewest blocks, eliminating the smallest decimal place first.

## Example

Build 41.237 mm from a metric 87-block set: 1.007 (clears 0.007) → 40.23 left; 1.23 → 39.0 left; 9 → 30; 30. Stack: 1.007 + 1.23 + 9 + 30 = 41.237 mm (4 blocks).

## Recap

- Rule of 10 (at least 4) between tolerance and instrument.
- Vernier: least count = main division/vernier divisions (0.02 mm).
- Micrometer: 0.5 mm pitch, 50 divisions → 0.01 mm; ratchet for constant force.
- Dial indicators compare against a reference; avoid cosine error.
- Gauge blocks: grades; wringing; fewest blocks, smallest decimal first.

## Check yourself

### A micrometer has a 0.5 mm pitch and 50 thimble divisions. What is one division?
- [x] 0.01 mm
- [ ] 0.02 mm
- [ ] 0.05 mm
Why: 0.5/50.

### What does the ratchet stop on a micrometer do?
- [x] Applies the same measuring force every time
- [ ] Locks the spindle
- [ ] Sets zero
Why: Consistent force means consistent readings.

## Final test

### A vernier has a main-scale division of [[m]] mm and [[n]] vernier divisions. What is its least count?
Given: m = one of 0.5, 1, 2; n = one of 10, 20, 25, 40, 50
- [x] [[m/n]] mm
- [ ] [[m*n]] mm
- [ ] [[round(n/m, 2)]] mm
- [ ] [[round(m/(n - 1), 4)]] mm
Why: Least count = [[m]]/[[n]].

### A 0.02 mm vernier caliper shows [[mm]] mm on the main scale and vernier line [[v]] aligned. What is the reading?
Given: mm = 5..150; v = 1..49
- [x] [[round(mm + v*0.02, 2)]] mm
- [ ] [[round(mm + v*0.01, 2)]] mm
- [ ] [[round(mm + v*0.2, 2)]] mm
- [ ] [[round(mm + v*0.002, 3)]] mm
Why: [[mm]] + [[v]] × 0.02.

### A micrometer sleeve shows [[w]][[if(h == 1, ".5", "")]] mm and the thimble reads [[t]] divisions. What is the reading?
Given: w = 0..24; h = 0..1; t = 1..49
- [x] [[round(w + 0.5*h + t*0.01, 2)]] mm
- [ ] [[round(w + t*0.01 + 0.5*(1 - h), 2)]] mm
- [ ] [[round(w + 0.5*h + t*0.02, 2)]] mm
- [ ] [[round(w + 0.5*h + t*0.001, 3)]] mm
Why: Sleeve [[w + 0.5*h]] mm + [[t]] × 0.01 mm.

### A tolerance is ±[[t]] mm. Using the 10:1 rule, what is the coarsest resolution the instrument may have?
Given: t = one of 0.01, 0.02, 0.05, 0.1, 0.25
- [x] [[round(2*t/10, 4)]] mm
- [ ] [[t/10]] mm
- [ ] [[2*t]] mm
- [ ] [[round(2*t/4, 3)]] mm
Why: The total tolerance band is [[2*t]] mm; one tenth of it.

### A dial indicator stylus is tilted [[th]]° from the direction of movement. It reads [[r]] mm. What is the true displacement (reading × cos θ)?
Given: th = one of 10, 15, 20, 30; r = one of 0.05, 0.1, 0.2, 0.5
- [x] [[round(r*cos(th*pi/180), 4)]] mm
- [ ] [[round(r/cos(th*pi/180), 4)]] mm
- [ ] [[r]] mm
- [ ] [[round(r*sin(th*pi/180), 4)]] mm
Why: Cosine error: true = reading × cos θ.

### What is the typical resolution of a digital caliper?
- [x] 0.01 mm
- [ ] 1 mm
- [ ] 0.001 mm
- [ ] 0.5 mm
Why: Micrometers can reach 0.001 mm.

### What does wringing gauge blocks mean?
- [x] Sliding them together so they stick by molecular attraction
- [ ] Twisting them apart
- [ ] Cleaning them with oil
- [ ] Heating them to expand
Why: Builds stacks with negligible gaps.

### Which gauge block grade is for workshop use?
- [x] Grade 2
- [ ] Grade K
- [ ] Grade 0
- [ ] Grade 00
Why: K and 0 are for calibration.

### Why is a micrometer more accurate than a caliper?
- [x] It obeys Abbe's principle and uses a fine screw
- [ ] It has more digits
- [ ] It's bigger
- [ ] It's newer
Why: Scale in line with the measurement.

### How are dial indicators normally used?
- [x] As comparators: zero on a reference, then read deviations
- [ ] To measure absolute lengths directly
- [ ] To measure angles
- [ ] To measure roughness
Why: Small displacements.

### When building a gauge block stack, which digit do you eliminate first?
- [x] The smallest decimal place
- [ ] The largest whole number
- [ ] Any digit
- [ ] The middle digit
Why: Gives the fewest blocks.

### What can a vernier caliper measure?
- [x] Outside, inside, depth and step dimensions
- [ ] Only outside diameters
- [ ] Only depths
- [ ] Surface roughness
Why: Several jaws and a depth rod.

### What is the 10:1 rule?
- [x] The instrument's resolution should be about one tenth of the tolerance
- [ ] Take ten readings
- [ ] Measure ten parts
- [ ] Use ten gauge blocks
Why: Keeps measurement error small.

### Why check a micrometer's zero before use?
- [x] To detect and correct zero error
- [ ] To warm it up
- [ ] To lubricate it
- [ ] It's not needed
Why: A systematic error.

### What is the pitch of a standard metric micrometer screw?
- [x] 0.5 mm
- [ ] 1 mm
- [ ] 0.1 mm
- [ ] 2 mm
Why: One turn moves the spindle 0.5 mm.
