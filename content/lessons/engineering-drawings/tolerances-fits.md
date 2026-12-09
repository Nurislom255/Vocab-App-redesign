---
title: Tolerances and fits
word: tolerance
week: 11
topic: Tolerances and fits
tier: full
minutes: 7
---
## Core idea

No part is made exactly to size. A **tolerance** says how much a size may vary and still work. When two parts go together, the tolerances on the hole and the shaft decide the **fit**: whether they slide, locate, or are pressed together.

## Limits and tolerance

- **Nominal (basic) size**: the size named, e.g. 25 mm.
- **Upper and lower limits**: the largest and smallest acceptable sizes.
- **Tolerance** = upper limit − lower limit.

Ways to write it: `25 ±0.05` (bilateral), `25 +0.1/−0` (unilateral), or limits `25.05 / 24.95`.

## Fits

For a hole and shaft:

- **Clearance fit**: always a gap. Smallest hole > largest shaft.
- **Interference fit**: always overlap; parts are pressed or shrunk together. Largest hole < smallest shaft.
- **Transition fit**: may give a small gap or a small interference depending on the actual sizes.

**Maximum clearance** = largest hole − smallest shaft. **Minimum clearance** = smallest hole − largest shaft (negative means interference).

## ISO system

ISO 286 codes a tolerance with a letter (position: capital for holes, lower case for shafts) and a number (grade: bigger means wider). **H7/g6** is a precise sliding fit, **H7/k6** a transition fit, **H7/p6** an interference fit. In the **hole-basis system** the hole is always H (lower limit = nominal) and the shaft letter changes.

## Surface finish

Roughness is given as **Ra** in µm with the tick symbol √ on the surface: Ra 3.2 for normal machining, Ra 0.8 for bearing seats, Ra 0.4 or less for seals.

## Introduction to GD&T

**Geometric dimensioning and tolerancing** controls form and position, not just size, using a **feature control frame**: a symbol (⏤ straightness, ⏥ flatness, ○ circularity, ⌖ position, ⊥ perpendicularity, ∥ parallelism), the tolerance value, and **datum** letters it is measured from.

## Example

Hole ⌀20 +0.021/0 (20.000–20.021). Shaft ⌀20 −0.007/−0.020 (19.980–19.993). Smallest hole − largest shaft = 20.000 − 19.993 = 0.007 mm > 0, so it is a clearance fit; maximum clearance = 20.021 − 19.980 = 0.041 mm.

## Recap

- Tolerance = upper − lower limit.
- Clearance, transition, interference fits.
- Max clearance = largest hole − smallest shaft; min = smallest hole − largest shaft.
- ISO codes like H7/g6; Ra for roughness; GD&T for form and position.

## Check yourself

### A size is 40 ±0.1. What is the tolerance?
- [x] 0.2 mm
- [ ] 0.1 mm
- [ ] 40.1 mm
Why: 40.1 − 39.9 = 0.2.

### In an interference fit:
- [ ] There is always a gap
- [x] The shaft is always larger than the hole
- [ ] It may be either
Why: The parts must be pressed together.

## Final test

### A size is [[n]] ±[[t]] mm. What are the limits and the tolerance?
Given: n = 10..100 step 5; t = one of 0.01, 0.02, 0.05, 0.1, 0.2
- [x] [[n - t]] to [[n + t]], tolerance [[2*t]]
- [ ] [[n - t]] to [[n + t]], tolerance [[t]]
- [ ] [[n]] to [[n + t]], tolerance [[t]]
- [ ] [[n - 2*t]] to [[n + 2*t]], tolerance [[4*t]]
Why: Upper − lower = $2 \times [[t]] = [[2*t]]$ mm.

### Hole [[h1]]–[[h2]], shaft [[s1]]–[[s2]] (mm). What is the maximum clearance?
Given: n = 20..60 step 10; a = 0..5; b = 10..30; c = 5..15; d = 20..40; h1 = n + a/1000; h2 = n + b/1000; s1 = n - d/1000; s2 = n - c/1000
Require: d > c
- [x] [[round(h2 - s1, 3)]] mm
- [ ] [[round(h1 - s2, 3)]] mm
- [ ] [[round(h2 - s2, 3)]] mm
- [ ] [[round(h1 - s1, 3)]] mm
Why: Largest hole − smallest shaft = [[h2]] − [[s1]] = [[round(h2 - s1, 3)]].

### Hole [[h1]]–[[h2]], shaft [[s1]]–[[s2]] (mm). What kind of fit is it?
Given: n = 20..50 step 10; t = 0..2; h1 = n; h2 = n + 0.021; s1 = n + pick(t, -0.020, -0.005, 0.022); s2 = n + pick(t, -0.007, 0.010, 0.035)
- [x] [[pick(t, "Clearance", "Transition", "Interference")]]
- [ ] [[pick(t, "Interference", "Clearance", "Transition")]]
- [ ] [[pick(t, "Transition", "Interference", "Clearance")]]
Why: Smallest hole − largest shaft = [[round(h1 - s2, 3)]]; largest hole − smallest shaft = [[round(h2 - s1, 3)]]. [[pick(t, "Both positive: always a gap", "One positive, one negative: either", "Both negative: always overlap")]].

### A shaft is ⌀[[n]] with limits [[n]] [[pick(t, "−0.007/−0.020", "+0.015/+0.002", "+0.042/+0.026")]]. What is its tolerance?
Given: n = 10..80 step 5; t = 0..2
- [x] [[pick(t, 0.013, 0.013, 0.016)]] mm
- [ ] [[pick(t, 0.027, 0.017, 0.068)]] mm
- [ ] [[pick(t, 0.007, 0.002, 0.026)]] mm
Why: Upper deviation − lower deviation = [[pick(t, "−0.007 − (−0.020)", "0.015 − 0.002", "0.042 − 0.026")]] = [[pick(t, 0.013, 0.013, 0.016)]] mm.

### Which fit does [[pick(t, "H7/g6", "H7/k6", "H7/p6", "H7/h6", "H7/s6", "H7/f7")]] give?
Given: t = 0..5
- [x] [[pick(t, "Clearance", "Transition", "Interference", "Clearance", "Interference", "Clearance")]]
- [ ] [[pick(t, "Interference", "Clearance", "Transition", "Interference", "Clearance", "Transition")]]
- [ ] [[pick(t, "Transition", "Interference", "Clearance", "Transition", "Transition", "Interference")]]
Why: Shaft letters early in the alphabet (f, g, h) give clearance; k is transition; p and s interfere.

### What is the nominal size?
- [x] The named size the limits are based on
- [ ] The largest allowed size
- [ ] The measured size
- [ ] The tolerance
Why: For example 25 in 25 ±0.05.

### What is a transition fit?
- [ ] Always a gap
- [ ] Always an overlap
- [x] May give a small gap or a small interference
- [ ] No fit at all
Why: It depends on the actual sizes.

### In ISO codes, what does a capital letter refer to?
- [x] A hole
- [ ] A shaft
- [ ] Surface finish
- [ ] The grade
Why: Lower case is for shafts.

### What does a larger IT grade number mean?
- [ ] Tighter tolerance
- [x] Wider tolerance
- [ ] A hole
- [ ] Interference
Why: IT7 is wider than IT6.

### In the hole-basis system:
- [x] The hole is H, and fits are made by choosing the shaft
- [ ] The shaft is h, and the hole changes
- [ ] Both always change
- [ ] Tolerances aren't used
Why: Standard reamers and drills make H holes.

### What does Ra measure?
- [ ] Hardness
- [x] Average surface roughness in µm
- [ ] Radius
- [ ] Roundness
Why: Smaller Ra means smoother.

### What does GD&T control beyond size?
- [x] Form, orientation and position of features
- [ ] Only colour
- [ ] Only weight
- [ ] Nothing more
Why: Flatness, perpendicularity, position…

### What is a feature control frame?
- [ ] The title block
- [x] A box with a geometric symbol, tolerance and datum letters
- [ ] The border of the sheet
- [ ] A hatching pattern
Why: It states a GD&T requirement.

### Why not make every tolerance as tight as possible?
- [x] Tight tolerances cost much more to make and inspect
- [ ] Tight tolerances are illegal
- [ ] They make parts weaker
- [ ] CAD can't draw them
Why: Use the widest tolerance that still works.

### What is minimum clearance?
- [x] Smallest hole minus largest shaft
- [ ] Largest hole minus smallest shaft
- [ ] Nominal minus tolerance
- [ ] Always zero
Why: Negative means interference.
