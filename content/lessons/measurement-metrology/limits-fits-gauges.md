---
title: Limits, fits and gauges
word: clearance fit
week: 5
topic: Limits, fits and gauges
tier: full
minutes: 9
---
## Core idea

No part can be made to an exact size, so drawings give **limits**: the largest and smallest acceptable sizes. When a shaft goes into a hole, the limits of both decide how they fit: always loose, always tight, or either. The **ISO system of limits and fits** (ISO 286) standardises this with letter-and-number codes like **H7/g6**, and **limit gauges** check parts quickly on the shop floor.

## Terms

- **Basic (nominal) size**: e.g. Ø25.
- **Upper and lower limits**; **tolerance** = upper − lower.
- **Deviations**: upper and lower limits minus the basic size (e.g. +0.021 / 0).
- **Fundamental deviation**: the deviation nearest the basic size; set by the **letter** (capital for holes, lower case for shafts).
- **IT grade** (the number): the tolerance width. Smaller number = tighter: IT6 ≈ 13 µm and IT7 ≈ 21 µm at Ø25. Grinding reaches IT5–7; turning IT7–11.

## Hole basis

Most fits use the **hole-basis** system: the hole is H (lower deviation 0), and the shaft letter sets the fit. Holes are harder to make to odd sizes (they need fixed-size reamers and gauges), so it's cheaper to vary the shaft.

## Fit types

For hole limits H_max, H_min and shaft limits S_max, S_min:
- **Clearance fit**: always a gap. Max clearance = H_max − S_min; min clearance = H_min − S_max > 0. Examples: H7/g6 (sliding), H7/f7 (running), H11/c11 (loose).
- **Interference fit**: always tight. Max interference = S_max − H_min; min interference = S_min − H_max > 0. Examples: H7/p6 (press fit), H7/s6.
- **Transition fit**: may be either. H7/k6, H7/n6 (location fits, light press by hand or mallet).

At Ø25: H7 = +0.021/0; g6 = −0.007/−0.020; k6 = +0.015/+0.002; p6 = +0.035/+0.022.

## Limit gauges

**Go/no-go** gauges check a size without measuring it:
- **Plug gauge** for holes: the GO end (at the hole's minimum limit) must enter; the NO-GO end (at the maximum limit) must not.
- **Ring or snap gauge** for shafts: GO at the shaft's maximum limit, NO-GO at the minimum.
- **Taylor's principle**: the GO gauge should check the full form (full length and shape); the NO-GO checks one dimension at a time.
- Gauges have their own small tolerances and wear allowance on the GO side.

## Example

Ø25 H7/g6: hole 25.000–25.021, shaft 24.980–24.993. Max clearance = 25.021 − 24.980 = 0.041 mm; min clearance = 25.000 − 24.993 = 0.007 mm: a clearance fit.

## Recap

- Limits, tolerance, deviations; letter = position, number = IT grade (width).
- Hole basis: H hole, shaft letter sets the fit.
- Clearance (H7/g6), transition (H7/k6), interference (H7/p6); compute max/min clearance or interference.
- Go/no-go plug and ring gauges; Taylor's principle.

## Check yourself

### Why is the hole-basis system preferred?
- [x] Holes need fixed-size tools and gauges, so it's cheaper to vary the shaft
- [ ] Shafts are harder to make
- [ ] It gives tighter fits
Why: Fewer reamers and plug gauges.

### Which fit type may give either clearance or interference?
- [x] Transition fit
- [ ] Clearance fit
- [ ] Interference fit
Why: e.g. H7/k6.

## Final test

### Hole: [[b]].000 to [[b]].0[[ht]] mm. Shaft: [[b]] − 0.00[[sa]] to [[b]] − 0.0[[sb]] mm. What are the maximum and minimum clearance?
Given: b = one of 20, 25, 30, 40, 50; ht = 18..30; sa = 5..9; sb = 16..30
- [x] Max [[round((ht + sb)/1000, 3)]] mm, min [[round(sa/1000, 3)]] mm
- [ ] Max [[round((ht + sa)/1000, 3)]] mm, min [[round(sb/1000, 3)]] mm
- [ ] Max [[round(ht/1000, 3)]] mm, min 0 mm
- [ ] Max [[round((ht - sb)/1000, 3)]] mm, min [[round(sa/1000, 3)]] mm
Why: Max = H_max − S_min; min = H_min − S_max.

### Hole limits 0 / +[[h]] µm; shaft limits +[[s1]] / +[[s2]] µm. What kind of fit is it?
Given: h = one of 18, 21, 25, 30; s1 = one of 2, 8, 15, 22; s2 = one of 15, 21, 28, 35, 42
Require: s2 > s1 + 5
- [x] [[if(s1 > h, "Interference", if(s2 > 0, "Transition", "Clearance"))]]
- [ ] [[if(s1 > h, "Transition", "Interference")]]
- [ ] [[if(s1 > h, "Clearance", if(s2 > 0, "Interference", "Transition"))]]
Why: Interference if the smallest shaft exceeds the largest hole; transition if they overlap.

### Hole limits 0 / +[[h]] µm; shaft limits +[[s1]] / +[[s2]] µm (an interference fit). What are the maximum and minimum interference?
Given: h = one of 13, 18, 21; s1 = one of 22, 28, 35; s2 = one of 35, 41, 48, 56
Require: s1 > h and s2 > s1
- [x] Max [[s2]] µm, min [[s1 - h]] µm
- [ ] Max [[s2 - h]] µm, min [[s1]] µm
- [ ] Max [[s2 + h]] µm, min [[s1 - h]] µm
- [ ] Max [[s2]] µm, min [[s1]] µm
Why: Max = S_max − H_min; min = S_min − H_max.

### A hole is [[b]] +0.0[[h]]/0 mm. What are the sizes of the GO and NO-GO ends of its plug gauge (ignoring gauge tolerances)?
Given: b = one of 10, 16, 20, 25, 32; h = 12..39
- [x] GO [[b]].000 mm, NO-GO [[round(b + h/1000, 3)]] mm
- [ ] GO [[round(b + h/1000, 3)]] mm, NO-GO [[b]].000 mm
- [ ] GO [[round(b - h/1000, 3)]] mm, NO-GO [[b]].000 mm
- [ ] GO [[b]].000 mm, NO-GO [[round(b + 2*h/1000, 3)]] mm
Why: GO at the minimum hole size must enter; NO-GO at the maximum must not.

### A shaft has limits [[b]] −0.00[[a]] / −0.0[[c]] mm. What are the GO and NO-GO sizes of its ring or snap gauge?
Given: b = one of 12, 20, 25, 40; a = 5..9; c = 15..30
- [x] GO [[round(b - a/1000, 3)]] mm, NO-GO [[round(b - c/1000, 3)]] mm
- [ ] GO [[round(b - c/1000, 3)]] mm, NO-GO [[round(b - a/1000, 3)]] mm
- [ ] GO [[b]] mm, NO-GO [[round(b - c/1000, 3)]] mm
- [ ] GO [[round(b + a/1000, 3)]] mm, NO-GO [[round(b + c/1000, 3)]] mm
Why: GO at the maximum shaft size must pass over; NO-GO at the minimum must not.

### What does the number in H7 mean?
- [x] The IT tolerance grade (width of the tolerance)
- [ ] The diameter
- [ ] The position of the tolerance zone
- [ ] The surface finish
Why: Smaller number = tighter.

### What does the letter in g6 mean?
- [x] The position of the shaft's tolerance zone relative to the basic size
- [ ] The tolerance width
- [ ] The material
- [ ] The gauge type
Why: Lower case for shafts.

### What is the lower deviation of an H hole?
- [x] Zero
- [ ] Always negative
- [ ] Equal to the tolerance
- [ ] Undefined
Why: The minimum hole equals the basic size.

### What is an interference fit used for?
- [x] Permanent assemblies pressed or shrunk together, like bearings in housings
- [ ] Sliding parts
- [ ] Loose running fits
- [ ] Parts that must be removed often by hand
Why: Always tight.

### What is Taylor's principle?
- [x] GO gauges check the full form; NO-GO gauges check single dimensions
- [ ] Gauges must be made of steel
- [ ] Always use ten gauges
- [ ] Holes come before shafts
Why: Catches form errors.

### Why do GO gauges get a wear allowance?
- [x] They rub against every acceptable part and wear over time
- [ ] NO-GO gauges wear more
- [ ] To make them cheaper
- [ ] They don't
Why: NO-GO rarely enters.

### What is tolerance?
- [x] The difference between the upper and lower limits
- [ ] The basic size
- [ ] The fundamental deviation
- [ ] The clearance
Why: The permitted variation.

### Which fit suits a sliding shaft in a bush?
- [x] H7/g6 (clearance)
- [ ] H7/p6 (interference)
- [ ] H7/s6
- [ ] H7/n6
Why: Small guaranteed clearance.

### What does a go/no-go gauge tell you?
- [x] Whether a part is within limits, without giving its actual size
- [ ] The exact size
- [ ] The surface roughness
- [ ] The material hardness
Why: Fast pass/fail checking.

### Which IT grade is tighter: IT6 or IT9?
- [x] IT6
- [ ] IT9
- [ ] They're the same
- [ ] It depends only on material
Why: Smaller number, narrower tolerance.
