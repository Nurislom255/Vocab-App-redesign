---
title: Turning
word: lathe
week: 8
topic: Turning
tier: short
minutes: 7
---
## Core idea

**Turning** rotates the workpiece on a **lathe** while a single-point tool moves along it, producing cylinders, faces, tapers, grooves and threads. Three parameters define the cut: **cutting speed** v, **feed** f and **depth of cut** d. From them come spindle speed, cutting time, material removal rate and surface finish.

## Operations

Straight turning, **facing** (across the end), taper and contour turning, **grooving** and **parting off**, **threading**, **boring** (enlarging a hole), drilling and reaming on the axis. Work is held in a **chuck** (3-jaw self-centring, 4-jaw independent), a **collet**, or **between centres**.

## Parameters

- Spindle speed N = 1000·v/(π·D) rpm (v in m/min, D in mm).
- Feed f (mm/rev); feed rate f_r = f·N (mm/min).
- Cutting time t = L/(f·N) (add approach and overtravel to L).
- Depth of cut d = (D₀ − D_f)/2.
- **MRR** ≈ v·f·d (with v in mm/min → mm³/min, i.e. 1000·v·f·d).
- Theoretical finish: Ra ≈ f²/(32r) (r nose radius).

Roughing uses large f and d; finishing small f and d at higher v.

## Example

Turning a 50 mm bar to 46 mm over 200 mm at v = 180 m/min, f = 0.25 mm/rev: N = 1146 rpm; d = 2 mm; t = 200/(0.25 × 1146) = 0.70 min; MRR = 180 000 × 0.25 × 2 = 90 000 mm³/min.

## Recap

- N = 1000v/(πD); t = L/(fN); d = (D₀ − D_f)/2; MRR = v f d.
- Chucks, collets, centres; facing, boring, threading, parting.

## Check yourself

### Why must spindle speed rise as diameter falls?
- [x] To keep the same cutting speed at the tool tip
- [ ] To increase the feed
- [ ] To reduce tool wear
Why: v = πDN.

### Which operation enlarges an existing hole on a lathe?
- [x] Boring
- [ ] Facing
- [ ] Parting
Why: A single-point internal tool.

## Final test

### A [[d]] mm bar is turned at [[v]] m/min. What spindle speed is needed?
Given: d = one of 20, 32, 50, 75, 100; v = one of 60, 120, 180, 250
- [x] [[round(1000*v/(pi*d), 0)]] rpm
- [ ] [[round(v/(pi*d), 3)]] rpm
- [ ] [[round(1000*v/d, 0)]] rpm
- [ ] [[round(pi*d*v, 0)]] rpm
Why: N = 1000v/(πD).

### A [[l]] mm length is turned at [[n]] rpm with feed [[f]] mm/rev. How long does the cut take?
Given: l = one of 80, 120, 200, 350; n = one of 400, 800, 1200, 2000; f = one of 0.1, 0.15, 0.25, 0.4
- [x] [[round(l/(f*n), 3)]] min
- [ ] [[round(l*f/n, 5)]] min
- [ ] [[round(l/n, 3)]] min
- [ ] [[round(f*n/l, 2)]] min
Why: Feed rate = [[f*n]] mm/min.

### A bar is turned from [[d0]] mm to [[d1]] mm at [[v]] m/min with feed [[f]] mm/rev. What is the MRR?
Given: d0 = one of 50, 60, 80; d1 = one of 34, 36, 44, 46; v = one of 100, 150, 200; f = one of 0.2, 0.25, 0.3
- [x] [[round(1000*v*f*(d0 - d1)/2/1000, 2)]] cm³/min
- [ ] [[round(1000*v*f*(d0 - d1)/1000, 2)]] cm³/min
- [ ] [[round(v*f*d0, 2)]] cm³/min
- [ ] [[round(1000*v*f/1000, 2)]] cm³/min
Why: d = [[(d0 - d1)/2]] mm; MRR = v f d.

### With a [[r]] mm nose radius and feed [[f]] mm/rev, what is the theoretical Ra?
Given: r = one of 0.4, 0.8, 1.2; f = one of 0.08, 0.1, 0.15, 0.2, 0.3
- [x] [[round(f^2/(32*r)*1000, 3)]] µm
- [ ] [[round(f^2/(8*r)*1000, 3)]] µm
- [ ] [[round(f/(32*r)*1000, 2)]] µm
- [ ] [[round(f^2/(32*r), 6)]] µm
Why: Ra ≈ f²/(32r).

### Facing a [[d]] mm diameter end at a constant [[n]] rpm, feed [[f]] mm/rev from the outside to the centre. How long does it take?
Given: d = one of 40, 60, 80, 120; n = one of 300, 500, 800; f = one of 0.1, 0.2, 0.3
- [x] [[round(d/2/(f*n), 3)]] min
- [ ] [[round(d/(f*n), 3)]] min
- [ ] [[round(pi*d/(f*n), 3)]] min
- [ ] [[round(d/2*f/n, 6)]] min
Why: The tool travels the radius, [[d/2]] mm.

### What is facing?
- [x] Machining the flat end of a workpiece
- [ ] Turning a diameter
- [ ] Cutting a thread
- [ ] Drilling
Why: Tool moves across the axis.

### What does a 3-jaw chuck do?
- [x] Grips round work and centres it automatically
- [ ] Holds square work independently
- [ ] Drives work between centres
- [ ] Holds drills
Why: Self-centring.

### When is a 4-jaw chuck used?
- [x] For irregular or off-centre work, with each jaw adjusted separately
- [ ] For quick round work only
- [ ] For drilling
- [ ] Never
Why: Independent jaws.

### What is parting off?
- [x] Cutting a finished part off the bar
- [ ] Facing
- [ ] Threading
- [ ] Boring
Why: A thin grooving tool.

### How do roughing and finishing cuts differ?
- [x] Roughing uses large feed and depth; finishing small feed and depth
- [ ] Roughing is faster speed always
- [ ] They're identical
- [ ] Finishing uses larger depth
Why: Productivity first, then quality.

### What does feed mean in turning?
- [x] Distance the tool advances per revolution
- [ ] Spindle speed
- [ ] Depth of cut
- [ ] Cutting speed
Why: mm/rev.

### Why turn long slender parts between centres?
- [x] Support at both ends reduces deflection and keeps them concentric
- [ ] It's faster
- [ ] Chucks can't hold them
- [ ] For threading only
Why: Often with a steady rest.

### What does boring do on a lathe?
- [x] Enlarges and trues an existing hole with a single-point tool
- [ ] Faces the end
- [ ] Cuts external threads
- [ ] Parts off the workpiece
Why: Internal turning.

### What is a collet used for?
- [x] Gripping small round bar accurately and quickly
- [ ] Holding large castings
- [ ] Supporting long shafts
- [ ] Cutting threads
Why: Good concentricity.

### What happens to cutting time if the feed is doubled?
- [x] It halves
- [ ] It doubles
- [ ] It stays the same
- [ ] It quadruples
Why: t = L/(fN).
