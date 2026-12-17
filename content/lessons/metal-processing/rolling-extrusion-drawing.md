---
title: Rolling, extrusion and drawing
word: extrusion
week: 5
topic: Bulk forming II
tier: full
minutes: 9
---
## Core idea

Most metal starts life as long products made by **continuous** bulk forming. **Rolling** squeezes slabs between rotating rolls into plate, sheet, bars and beams. **Extrusion** pushes a billet through a shaped die to make constant cross-sections like window frames. **Drawing** pulls bar or wire through a die to make it thinner and more accurate.

## Flat rolling

- **Draft** d = h₀ − h_f; reduction r = d/h₀.
- Maximum draft limited by friction: d_max = μ²·R (R roll radius). No friction, no bite.
- Volume constancy: h₀w₀v₀ = h_f·w_f·v_f, so the strip speeds up as it thins. At the **neutral point** strip and roll speeds match.
- Contact length L ≈ √(R·d). Roll force F ≈ Ȳ·w·L; torque T = 0.5·F·L per roll; power P = 2πN·F·L for two rolls (N in rev/s).
- Hot rolling breaks down ingots and slabs; cold rolling gives finish, accuracy and strength. **Shape rolling** makes I-beams and rails; **thread rolling** forms threads without cutting; **ring rolling** makes bearing races.

## Extrusion

- **Direct** (forward): the ram pushes billet through the die; friction against the container adds force.
- **Indirect** (backward): the die moves into the billet; less friction.
- **Extrusion ratio** r_x = A₀/A_f. Ideal true strain ε = ln r_x.
- Ram pressure (Johnson's formula): p = Ȳ·(a + b·ln r_x), with a ≈ 0.8, b ≈ 1.2–1.5, plus container friction for direct extrusion. Force F = p·A₀.
- Aluminium is hot-extruded into complex hollow profiles (with bridge dies). Cold **impact extrusion** makes cans and tubes.
- Defects: centre burst, piping, surface cracking (too hot or fast).

## Wire and bar drawing

- Pulled, not pushed, so the drawing stress must stay below the drawn material's yield strength: σ_d < Y_f. In practice reductions per pass are limited to about 30–45%, and the ideal maximum strain is ε = 1 (63% reduction) with no friction.
- Ideal drawing stress σ_d = Ȳ·ln(A₀/A_f); friction and die angle increase it.
- Wire is drawn through a series of dies with intermediate annealing.

## Example

Rolling 25 mm to 20 mm with R = 250 mm: d = 5 mm; μ needed ≥ √(5/250) = 0.14. L = √(250 × 5) = 35.4 mm. With Ȳ = 200 MPa and w = 300 mm: F = 200 × 300 × 35.4 = 2.12 MN.

## Recap

- Rolling: d = h₀ − h_f; d_max = μ²R; L = √(Rd); F = Ȳ w L; speed rises as strip thins.
- Extrusion: r_x = A₀/A_f; p = Ȳ(a + b ln r_x); direct vs indirect.
- Drawing: pulled; σ_d < Y; ~30–45% per pass; σ_d ≈ Ȳ ln(A₀/A_f).

## Check yourself

### Why is the reduction per pass in drawing limited?
- [x] The drawing stress must stay below the strength of the drawn wire
- [ ] The die would melt
- [ ] Volume isn't constant
Why: Otherwise the wire breaks.

### Why does indirect extrusion need less force than direct?
- [x] The billet doesn't slide against the container
- [ ] It uses smaller billets
- [ ] It's always hot
Why: Less friction.

## Final test

### Rolls of radius [[r]] mm with μ = [[mu]]. What is the maximum possible draft?
Given: r = one of 150, 200, 250, 300, 400; mu = one of 0.08, 0.1, 0.12, 0.15, 0.2
- [x] [[round(mu^2*r, 3)]] mm
- [ ] [[round(mu*r, 2)]] mm
- [ ] [[round(sqrt(mu*r), 3)]] mm
- [ ] [[round(mu^2/r, 6)]] mm
Why: d_max = μ²R.

### A [[w]] mm wide strip is rolled from [[h0]] to [[h]] mm with roll radius [[r]] mm and average flow stress [[y]] MPa. Estimate the roll force.
Given: w = one of 200, 300, 500; h0 = one of 20, 25, 30; h = one of 15, 18, 22; r = one of 200, 250, 300; y = one of 150, 200, 250
Require: h < h0
- [x] [[round(y*w*sqrt(r*(h0 - h))/1000000, 3)]] MN
- [ ] [[round(y*w*r*(h0 - h)/1000000, 2)]] MN
- [ ] [[round(y*w*(h0 - h)/1000000, 4)]] MN
- [ ] [[round(y*w*sqrt(r*h0)/1000000, 3)]] MN
Why: L = √(R d) = [[round(sqrt(r*(h0 - h)), 2)]] mm.

### Strip enters rolls at [[v]] m/min and [[h0]] mm thick, and leaves [[h]] mm thick (width constant). What is the exit speed?
Given: v = one of 20, 30, 50, 80; h0 = one of 10, 12, 20, 25; h = one of 6, 8, 9
Require: h < h0
- [x] [[round(v*h0/h, 2)]] m/min
- [ ] [[round(v*h/h0, 2)]] m/min
- [ ] [[v]] m/min
- [ ] [[round(v*(h0 - h), 1)]] m/min
Why: h₀v₀ = h_f v_f.

### A [[d0]] mm billet is extruded to a [[d]] mm round bar. With Ȳ = [[y]] MPa, a = 0.8 and b = 1.4, what is the ram pressure (no container friction)?
Given: d0 = one of 60, 80, 100, 120; d = one of 15, 20, 25, 30; y = one of 50, 80, 120
- [x] [[round(y*(0.8 + 1.4*ln((d0/d)^2)), 1)]] MPa
- [ ] [[round(y*ln((d0/d)^2), 1)]] MPa
- [ ] [[round(y*(0.8 + 1.4*ln(d0/d)), 1)]] MPa
- [ ] [[round(y*(0.8 + 1.4*(d0/d)^2), 0)]] MPa
Why: r_x = ([[d0]]/[[d]])² = [[round((d0/d)^2, 3)]].

### Wire is drawn from [[d0]] mm to [[d]] mm. What is the area reduction, and is it within a 45% single-pass limit?
Given: d0 = one of 2, 3, 4, 5, 6; d = one of 1.6, 2.4, 2.8, 3.5, 4.5
Require: d < d0
- [x] [[round((1 - (d/d0)^2)*100, 2)]]%; [[if((1 - (d/d0)^2) <= 0.45, "yes", "no")]]
- [ ] [[round((1 - d/d0)*100, 2)]]%; [[if((1 - d/d0) <= 0.45, "yes", "no")]]
- [ ] [[round((d/d0)^2*100, 2)]]%; [[if((d/d0)^2 <= 0.45, "yes", "no")]]
- [ ] [[round((1 - (d/d0)^2)*100, 2)]]%; [[if((1 - (d/d0)^2) <= 0.45, "no", "yes")]]
Why: Area ∝ d².

### What is draft in rolling?
- [x] The reduction in thickness, h₀ − h_f
- [ ] The taper of a pattern
- [ ] The roll radius
- [ ] The strip width
Why: Limited by friction.

### Why does strip speed up as it passes through rolls?
- [x] Volume is constant, so thinner strip must move faster
- [ ] The rolls accelerate it
- [ ] It gets lighter
- [ ] It doesn't
Why: h₀v₀ = h_f v_f.

### What is the neutral point in rolling?
- [x] Where the strip and roll surface speeds are equal
- [ ] The roll centre
- [ ] The exit
- [ ] Where force is zero
Why: Friction changes direction there.

### What is shape rolling used for?
- [x] Making I-beams, channels and rails
- [ ] Making sheet
- [ ] Making wire
- [ ] Making castings
Why: Grooved rolls.

### What is thread rolling?
- [x] Forming threads by squeezing between dies instead of cutting
- [ ] Cutting threads on a lathe
- [ ] Casting threads
- [ ] Grinding threads
Why: Stronger threads, no chips.

### What makes extrusion suited to aluminium window frames?
- [x] It produces long, complex, constant cross-sections including hollows
- [ ] It's cheapest for one-offs
- [ ] It makes sheet
- [ ] It adds strength by alloying
Why: Bridge dies form hollows.

### What is extrusion ratio?
- [x] Starting area divided by final area
- [ ] Ram speed / product speed
- [ ] Length / diameter
- [ ] Pressure / flow stress
Why: r_x = A₀/A_f.

### What is a centre burst?
- [x] Internal cracks along the axis of an extruded or drawn product
- [ ] Surface scale
- [ ] A die fracture
- [ ] A rolling defect only
Why: From tensile stresses at the centre.

### Why is wire annealed between drawing passes?
- [x] To restore ductility lost by strain hardening
- [ ] To clean it
- [ ] To make it thinner
- [ ] To colour it
Why: Allows further reduction.

### What is the main difference between drawing and extrusion?
- [x] Drawing pulls metal through a die; extrusion pushes it
- [ ] Drawing is always hot
- [ ] Extrusion makes wire only
- [ ] There is no difference
Why: Pulling limits reduction.
