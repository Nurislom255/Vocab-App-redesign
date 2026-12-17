---
title: Helical, bevel and worm gears; gear trains
word: gear train
week: 13
topic: Helical, bevel and worm gears
tier: full
minutes: 9
---
## Core idea

Spur gears are only one option. **Helical** gears run quieter and carry more load; **bevel** gears turn the drive through an angle; **worm** gears give large reductions in one step. Combining gears into **trains** gives the overall ratio a machine needs, as in every gearbox.

## Helical gears

Teeth are cut at a **helix angle** ψ (typically 15–30°). Several teeth engage gradually, so they run smoothly and quietly.
- Normal module m_n (the cutter's module); transverse module m_t = m_n / cos ψ; pitch diameter d = N·m_n / cos ψ.
- Forces: tangential W_t, radial W_r = W_t · tan φ_n / cos ψ, and an **axial (thrust)** force W_a = W_t · tan ψ that bearings must carry. **Double-helical (herringbone)** gears cancel the thrust.

## Bevel gears

Cone-shaped gears for intersecting shafts, usually at 90°. Straight bevels are simple; **spiral bevels** are quieter and stronger (car differentials). Ratio = N₂/N₁ as for spur gears.

## Worm gears

A screw-like **worm** drives a **worm wheel** on a perpendicular shaft. Ratio = N_wheel / N_starts (a single-start worm with a 40-tooth wheel gives 40:1). Lots of sliding means lower efficiency (roughly 50–90%, lower for high ratios), more heat, and low-friction material pairs (steel worm, bronze wheel). Small lead angles can make them **self-locking**, useful for hoists.

## Gear trains

- A **simple train** of meshing gears: intermediate (idler) gears change direction but not the ratio.
- **Train value** e = (product of driving teeth)/(product of driven teeth); n_out = e · n_in.
- **Compound train**: two gears on one shaft rotate together, letting ratios multiply in a compact space. Each stage is usually kept below about 5:1 (spur/helical).
- Each external mesh reverses direction.
- **Planetary (epicyclic)** trains have a sun, planets, ring and carrier; compact and high ratio. With the ring fixed, input on the sun and output from the carrier: ratio = 1 + N_ring/N_sun.

## Gearbox design steps

Total ratio = n_motor / n_output → split into stages (e.g. √i each for two stages) → choose teeth (avoid common factors so wear spreads evenly, avoid undercutting) → size modules and face widths from bending and contact (week 12) → design shafts, bearings and keys (weeks 5, 6, 10).

## Example

Two-stage compound train: 20 → 60 teeth, then 18 → 72. e = (20·18)/(60·72) = 1/12. A motor at 1440 rpm gives 120 rpm. Torque rises by 12× (less losses, ~98% per stage: 12 × 0.96 = 11.5).

## Recap

- Helical: m_t = m_n/cos ψ; d = N m_n/cos ψ; W_a = W_t tan ψ; herringbone cancels thrust.
- Bevel for intersecting shafts; spiral bevel quieter.
- Worm: ratio = N_wheel/starts; low efficiency; can self-lock.
- e = Π driver teeth / Π driven teeth; idlers change direction only; compound trains multiply.
- Planetary (ring fixed, sun in, carrier out): 1 + N_ring/N_sun.

## Check yourself

### What does an idler gear change?
- [x] Only the direction of rotation
- [ ] The overall ratio
- [ ] The module
Why: Its teeth cancel out in the train value.

### Why do helical gears need thrust bearings?
- [x] The angled teeth create an axial force
- [ ] They are heavier
- [ ] They run faster
Why: W_a = W_t tan ψ.

## Final test

### A compound train has stages [[a]] → [[b]] teeth and [[c]] → [[d]] teeth. The input runs at [[n]] rpm. What is the output speed?
Given: a = 16..25; b = 40..80; c = 16..25; d = 40..90; n = one of 960, 1440, 1450, 2900
- [x] [[round(n*a*c/(b*d), 2)]] rpm
- [ ] [[round(n*b*d/(a*c), 1)]] rpm
- [ ] [[round(n*(a + c)/(b + d), 2)]] rpm
- [ ] [[round(n*a/b, 2)]] rpm
Why: e = ([[a]]×[[c]])/([[b]]×[[d]]) = [[round(a*c/(b*d), 5)]].

### A helical gear has [[n]] teeth, normal module [[m]] mm and helix angle [[psi]]°. What is its pitch diameter?
Given: n = 18..60; m = one of 2, 2.5, 3, 4; psi = one of 15, 20, 25, 30
- [x] [[round(n*m/cos(psi*pi/180), 2)]] mm
- [ ] [[n*m]] mm
- [ ] [[round(n*m*cos(psi*pi/180), 2)]] mm
- [ ] [[round(n*m/sin(psi*pi/180), 2)]] mm
Why: d = N m_n / cos ψ.

### A helical gear carries W_t = [[wt]] N with ψ = [[psi]]°. What is the axial thrust?
Given: wt = one of 500, 1000, 2000, 4000; psi = one of 15, 20, 25, 30, 35
- [x] [[round(wt*tan(psi*pi/180), 1)]] N
- [ ] [[round(wt*sin(psi*pi/180), 1)]] N
- [ ] [[round(wt/tan(psi*pi/180), 1)]] N
- [ ] [[round(wt*cos(psi*pi/180), 1)]] N
Why: W_a = W_t tan ψ.

### A worm with [[s]] start(s) drives a wheel of [[n]] teeth. The worm turns at [[w]] rpm. What are the ratio and wheel speed?
Given: s = 1..4; n = 30..80; w = one of 960, 1440, 2900
- [x] [[round(n/s, 3)]]:1; [[round(w*s/n, 2)]] rpm
- [ ] [[n*s]]:1; [[round(w/(n*s), 3)]] rpm
- [ ] [[n]]:1; [[round(w/n, 2)]] rpm
- [ ] [[round(s/n, 4)]]:1; [[round(w*n/s, 0)]] rpm
Why: Ratio = N_wheel/starts.

### A planetary set has a sun of [[s]] teeth and a ring of [[r]] teeth. With the ring fixed, input on the sun and output from the carrier, what is the reduction?
Given: s = 15..30; r = 60..100
- [x] [[round(1 + r/s, 3)]]:1
- [ ] [[round(r/s, 3)]]:1
- [ ] [[round(1 + s/r, 3)]]:1
- [ ] [[round(r/s - 1, 3)]]:1
Why: 1 + N_ring/N_sun.

### Why are helical gears quieter than spur gears?
- [x] Their teeth engage gradually and several share the load
- [ ] They have fewer teeth
- [ ] They are made of plastic
- [ ] They turn slower
Why: Smoother load transfer.

### What do herringbone gears do?
- [x] Cancel the axial thrust of helical teeth
- [ ] Increase thrust
- [ ] Turn the drive through 90°
- [ ] Act as worm gears
Why: Two opposite helices.

### What are bevel gears used for?
- [x] Transmitting motion between intersecting shafts, often at 90°
- [ ] Parallel shafts only
- [ ] Very high ratios in one step
- [ ] Linear motion
Why: Cone-shaped gears.

### Why are worm gears less efficient?
- [x] There is a lot of sliding between worm and wheel
- [ ] They have too few teeth
- [ ] They're always plastic
- [ ] They have no lubrication
Why: Sliding friction produces heat.

### Why is a worm wheel often made of bronze?
- [x] It slides well against a steel worm with low friction and wear
- [ ] Bronze is stronger than steel
- [ ] It is lighter
- [ ] It's magnetic
Why: Good sliding pair.

### What is a compound gear train?
- [x] A train where two gears on the same shaft turn together, so ratios multiply
- [ ] A single pair of gears
- [ ] A train with only idlers
- [ ] A belt drive
Why: Compact large ratios.

### Why avoid common factors between meshing tooth numbers?
- [x] So each tooth meets many different teeth and wear spreads evenly
- [ ] To increase the ratio
- [ ] It's a legal requirement
- [ ] To reduce cost
Why: "Hunting tooth" design.

### How does each external gear mesh affect direction?
- [x] It reverses the direction of rotation
- [ ] It keeps the same direction
- [ ] It stops rotation
- [ ] It doubles speed
Why: Count meshes to find output direction.

### What is a typical maximum ratio per spur or helical stage?
- [x] About 5:1
- [ ] About 50:1
- [ ] About 1.1:1
- [ ] Unlimited
Why: Larger ratios make gears too big or pinions too small.

### When can a worm drive be self-locking?
- [x] When its lead angle is small, so the wheel can't drive the worm
- [ ] Always
- [ ] Never
- [ ] Only with many starts
Why: Useful for hoists.
