---
title: Milling, drilling and grinding
word: milling
week: 9
topic: Milling, drilling and grinding
tier: full
minutes: 9
---
## Core idea

Turning makes round parts; most other shapes come from **milling** (a rotating multi-tooth cutter moving across stationary work), holes from **drilling**, and the finest finishes and tightest tolerances from **grinding** with an abrasive wheel. Each has its own formulas for speed, time and removal rate.

## Milling

- **Peripheral (slab)** milling uses teeth on the cutter's circumference; **face milling** uses the end face for flat surfaces; **end milling** cuts slots, pockets and profiles.
- **Up (conventional)** milling: cutter rotates against the feed; chip starts thin. **Down (climb)** milling: rotates with the feed; chip starts thick, better finish and tool life, needs a backlash-free machine (CNC).
- Spindle speed N = 1000v/(πD). Feed per tooth f_t (mm/tooth); table feed f_r = N·n_t·f_t (n_t teeth).
- MRR = w·d·f_r (width × depth × feed rate).
- Time t = (L + A)/f_r, where A is approach: for face milling with the cutter centred, A = D/2 (plus overtravel when cutting off the end).
Machines: knee-and-column (vertical, horizontal), bed type, **machining centres** with automatic tool changers.

## Drilling and hole making

- Twist drills (118° point for general use). MRR = (πD²/4)·f·N.
- Time t = (L + A)/(f·N); approach A = 0.5·D·tan(90° − θ/2) for point angle θ.
- **Reaming** improves size and finish (H7); **tapping** cuts internal threads; **counterboring** and **countersinking** recess screw heads; **boring** improves position and roundness.
- Drill presses, radial drills, and machining centres. Peck drilling clears chips in deep holes.

## Grinding

- A wheel of abrasive grains (aluminium oxide for steels, silicon carbide for cast iron and non-ferrous, CBN and diamond superabrasives) held in a **bond** (vitrified, resin, metal). Wheel marking gives abrasive, grit size (higher = finer), grade (hardness of bond), structure and bond.
- Very high wheel speeds (25–35 m/s or more), tiny depths, high specific energy (much is ploughing and rubbing), lots of heat: risk of **burn** and residual stresses; use plenty of coolant.
- **Surface**, **cylindrical** and **centreless** grinding; IT5–IT6 tolerances and Ra 0.1–1.6 µm.
- **Dressing** re-exposes sharp grains and trues the wheel shape.
- **Grinding ratio** G = volume of work removed / volume of wheel worn.

## Example

Face milling a 300 × 80 mm surface with a 100 mm, 6-tooth cutter at v = 200 m/min, f_t = 0.12 mm: N = 637 rpm; f_r = 637 × 6 × 0.12 = 459 mm/min; t = (300 + 50)/459 = 0.76 min.

## Recap

- Peripheral, face, end milling; up vs climb.
- f_r = N n_t f_t; MRR = w d f_r; t = (L + A)/f_r.
- Drilling: MRR = πD²fN/4; reaming, tapping, counterboring.
- Grinding: abrasive, grit, grade, bond; high specific energy; burn; dressing; G ratio.

## Check yourself

### Why does climb milling need a backlash-free machine?
- [x] The cutter tends to pull the table forward
- [ ] It runs backwards
- [ ] It needs coolant
Why: Common on CNC with ball screws.

### What does dressing a grinding wheel do?
- [x] Exposes sharp new grains and restores the wheel shape
- [ ] Paints the wheel
- [ ] Balances the machine
Why: Dull, loaded wheels burn the work.

## Final test

### A [[d]] mm cutter with [[n]] teeth runs at [[v]] m/min with [[ft]] mm/tooth. What is the table feed rate?
Given: d = one of 16, 25, 50, 80, 125; n = one of 2, 4, 6, 8; v = one of 80, 150, 250; ft = one of 0.05, 0.08, 0.1, 0.15
- [x] [[round(1000*v/(pi*d)*n*ft, 1)]] mm/min
- [ ] [[round(1000*v/(pi*d)*ft, 1)]] mm/min
- [ ] [[round(v*n*ft, 2)]] mm/min
- [ ] [[round(1000*v/(pi*d)*n, 0)]] mm/min
Why: N = [[round(1000*v/(pi*d), 1)]] rpm; f_r = N n f_t.

### Milling a slot [[w]] mm wide and [[d]] mm deep at a feed rate of [[f]] mm/min. What is the MRR?
Given: w = one of 6, 10, 12, 16, 20; d = one of 2, 3, 5, 8; f = one of 100, 200, 350, 500
- [x] [[w*d*f/1000]] cm³/min
- [ ] [[w*d*f]] cm³/min
- [ ] [[round(w*f/1000, 2)]] cm³/min
- [ ] [[round(w*d/f, 4)]] cm³/min
Why: MRR = w d f_r.

### A [[d]] mm drill runs at [[n]] rpm with feed [[f]] mm/rev. What is the MRR?
Given: d = one of 6, 8, 10, 12, 20; n = one of 500, 800, 1200, 2000; f = one of 0.1, 0.15, 0.2, 0.25
- [x] [[round(pi*d^2/4*f*n/1000, 2)]] cm³/min
- [ ] [[round(pi*d*f*n/1000, 2)]] cm³/min
- [ ] [[round(d^2*f*n/1000, 2)]] cm³/min
- [ ] [[round(pi*d^2/4*n/1000, 1)]] cm³/min
Why: πD²/4 × f × N.

### Drilling a [[l]] mm deep through hole with a [[d]] mm, 118° drill at [[n]] rpm and [[f]] mm/rev. How long does it take (include approach A = 0.5D tan 31°)?
Given: l = one of 20, 30, 45, 60; d = one of 8, 10, 12, 16; n = one of 600, 900, 1200; f = one of 0.1, 0.15, 0.2
- [x] [[round((l + 0.5*d*tan(31*pi/180))/(f*n), 4)]] min
- [ ] [[round(l/(f*n), 4)]] min
- [ ] [[round((l + d)/(f*n), 4)]] min
- [ ] [[round((l + 0.5*d*tan(31*pi/180))*f/n, 6)]] min
Why: A = [[round(0.5*d*tan(31*pi/180), 3)]] mm.

### A grinding operation removes [[w]] mm³ of work and wears [[g]] mm³ of wheel. What is the grinding ratio?
Given: w = one of 2000, 5000, 12000, 30000; g = one of 50, 100, 250, 400
- [x] [[round(w/g, 2)]]
- [ ] [[round(g/w, 4)]]
- [ ] [[w - g]]
- [ ] [[round(w/g*100, 0)]]
Why: G = work removed / wheel worn.

### What is face milling used for?
- [x] Machining large flat surfaces with the cutter's end face
- [ ] Cutting threads
- [ ] Drilling holes
- [ ] Grinding
Why: Large multi-insert cutters.

### What is an end mill used for?
- [x] Slots, pockets and profiles
- [ ] Only flat faces
- [ ] Only holes
- [ ] Parting off
Why: Cuts with side and end.

### What does reaming do?
- [x] Brings a drilled hole to accurate size and good finish
- [ ] Makes threads
- [ ] Starts a hole
- [ ] Enlarges a hole greatly
Why: Removes a small amount.

### What is tapping?
- [x] Cutting internal threads in a hole
- [ ] Drilling a pilot hole
- [ ] Countersinking
- [ ] Reaming
Why: With a tap.

### Which abrasive grinds steels?
- [x] Aluminium oxide
- [ ] Silicon carbide
- [ ] Diamond
- [ ] Sand
Why: SiC suits cast iron and non-ferrous.

### What is grinding burn?
- [x] Overheating that discolours and damages the surface layer
- [ ] A fire
- [ ] A safety warning
- [ ] Wheel wear
Why: Reduce depth, dress the wheel, use coolant.

### What does a higher grit number mean?
- [x] Finer abrasive grains for a smoother finish
- [ ] Coarser grains
- [ ] Harder bond
- [ ] Faster speed
Why: e.g. 60 coarse, 220 fine.

### What is centreless grinding?
- [x] Grinding round parts supported on a work rest between a grinding wheel and a regulating wheel
- [ ] Grinding between centres
- [ ] Surface grinding
- [ ] Hand grinding
Why: High-volume pins and rollers.

### Why does grinding have high specific energy?
- [x] Many grains rub and plough rather than cut cleanly
- [ ] The wheel is slow
- [ ] It removes large chips
- [ ] It doesn't
Why: Negative rake grains.

### What is a machining centre?
- [x] A CNC machine with an automatic tool changer for milling, drilling and tapping
- [ ] A training college
- [ ] A lathe
- [ ] A grinding wheel
Why: Many operations in one set-up.
