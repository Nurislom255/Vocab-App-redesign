---
title: Load and stress analysis
word: stress concentration
week: 2
topic: Load and stress analysis review
tier: full
minutes: 9
---
## Core idea

Machine parts usually carry several loads at once: a shaft is bent by gear forces and twisted by torque. We find each stress, combine them at the most dangerous point, and find the **principal stresses** (the largest normal stresses on any plane) and the maximum shear stress. Holes, grooves and shoulders raise local stress, measured by a **stress concentration factor**.

## Basic stresses

- Axial: σ = F/A.
- Bending: σ = M·c/I; for a solid round bar σ = 32M/(πd³).
- Torsion: τ = T·r/J; for a solid round bar τ = 16T/(πd³).
- Transverse shear in a solid round bar: τ_max = 4V/(3A), at the neutral axis, where bending stress is zero, so it is often ignored at the outer fibre.

## Combined plane stress

At a point with normal stresses σx, σy and shear τxy:

σ₁,₂ = (σx + σy)/2 ± √[((σx − σy)/2)² + τxy²]

τ_max (in-plane) = √[((σx − σy)/2)² + τxy²]

For a shaft surface (σy = 0): σ₁,₂ = σ/2 ± √[(σ/2)² + τ²].

**Mohr's circle** draws this: centre at (σx + σy)/2, radius = τ_max. Principal planes are at angle θp where tan 2θp = 2τxy/(σx − σy).

## Stress concentration

At a notch the peak stress is σ_max = K_t · σ_nom. K_t comes from charts and depends on geometry (e.g. a shoulder fillet with r/d = 0.1 gives K_t ≈ 1.7 in bending). Sharp corners give high K_t; generous fillets lower it. For ductile materials under static loads, local yielding relieves the peak, so K_t is often ignored statically, but it matters for brittle materials and for fatigue (week 4).

## Example

A 30 mm shaft carries M = 200 N·m and T = 300 N·m. σ = 32·200 000/(π·30³) = 75.5 MPa; τ = 16·300 000/(π·30³) = 56.6 MPa. σ₁ = 37.7 + √(37.7² + 56.6²) = 37.7 + 68.0 = 105.7 MPa; σ₂ = −30.3 MPa; τ_max = 68.0 MPa.

## Recap

- σ = F/A; σ = 32M/(πd³); τ = 16T/(πd³) for solid round bars.
- σ₁,₂ = (σx + σy)/2 ± √[((σx − σy)/2)² + τ²]; τ_max = radius of Mohr's circle.
- tan 2θp = 2τ/(σx − σy).
- σ_max = K_t σ_nom; fillets lower K_t; matters for brittle and fatigue.

## Check yourself

### What is the radius of Mohr's circle?
- [x] The maximum in-plane shear stress
- [ ] The average normal stress
- [ ] The largest principal stress
Why: Centre ± radius gives σ₁ and σ₂.

### Why is K_t often ignored for ductile parts under static load?
- [x] Local yielding at the notch redistributes the peak stress
- [ ] Ductile materials have no notches
- [ ] K_t is always 1 for steel
Why: Not so for fatigue or brittle materials.

## Final test

### A solid shaft of diameter [[d]] mm carries a bending moment of [[m]] N·m. What is the bending stress at the surface?
Given: d = one of 20, 25, 30, 40, 50; m = one of 50, 100, 200, 400, 800
- [x] [[round(32*m*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(16*m*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(32*m/(pi*d^3), 4)]] MPa
- [ ] [[round(4*m*1000/(pi*d^2), 2)]] MPa
Why: σ = 32M/(πd³), with M in N·mm.

### A solid shaft of diameter [[d]] mm carries a torque of [[t]] N·m. What is the shear stress at the surface?
Given: d = one of 20, 25, 30, 40, 50; t = one of 50, 100, 300, 500, 1000
- [x] [[round(16*t*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(32*t*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(16*t/(pi*d^3), 4)]] MPa
- [ ] [[round(t*1000/(pi*d^2), 2)]] MPa
Why: τ = 16T/(πd³).

### At a point σx = [[sx]] MPa, σy = [[sy]] MPa and τxy = [[t]] MPa. What are the principal stresses?
Given: sx = one of 40, 60, 80, 100, 120; sy = one of -40, -20, 0, 20; t = one of 10, 25, 30, 40, 50
- [x] [[round((sx + sy)/2 + sqrt(((sx - sy)/2)^2 + t^2), 1)]] and [[round((sx + sy)/2 - sqrt(((sx - sy)/2)^2 + t^2), 1)]] MPa
- [ ] [[round((sx + sy)/2 + sqrt((sx - sy)^2 + t^2), 1)]] and [[round((sx + sy)/2 - sqrt((sx - sy)^2 + t^2), 1)]] MPa
- [ ] [[sx]] and [[sy]] MPa
- [ ] [[round(sx + t, 1)]] and [[round(sy - t, 1)]] MPa
Why: Centre [[(sx + sy)/2]], radius [[round(sqrt(((sx - sy)/2)^2 + t^2), 2)]].

### At a point σx = [[sx]] MPa, σy = [[sy]] MPa and τxy = [[t]] MPa. What is the maximum in-plane shear stress?
Given: sx = one of 30, 50, 80, 100; sy = one of -30, -10, 0, 20; t = one of 15, 20, 40, 60
- [x] [[round(sqrt(((sx - sy)/2)^2 + t^2), 2)]] MPa
- [ ] [[round(sqrt((sx - sy)^2 + t^2), 2)]] MPa
- [ ] [[t]] MPa
- [ ] [[round((sx - sy)/2, 2)]] MPa
Why: The radius of Mohr's circle.

### A plate with a hole has nominal stress [[s]] MPa and K_t = [[k]]. What is the peak stress at the hole, and does it exceed a yield strength of [[sy]] MPa?
Given: s = one of 50, 80, 100, 120, 150; k = one of 1.5, 2, 2.5, 3; sy = one of 250, 350
- [x] [[s*k]] MPa; [[if(s*k > sy, "yes", "no")]]
- [ ] [[s*k]] MPa; [[if(s*k > sy, "no", "yes")]]
- [ ] [[round(s/k, 2)]] MPa; [[if(s/k > sy, "yes", "no")]]
- [ ] [[s + k]] MPa; no
Why: σ_max = K_t σ_nom.

### What are principal stresses?
- [x] The maximum and minimum normal stresses at a point, on planes with zero shear
- [ ] The stresses from the main load only
- [ ] The average stresses in a part
- [ ] The yield and ultimate strengths
Why: Found from the stress transformation.

### Where is bending stress greatest in a beam?
- [x] At the outer surface, farthest from the neutral axis
- [ ] At the neutral axis
- [ ] At the centroid
- [ ] Uniform across the section
Why: σ = Mc/I grows with c.

### Where is torsional shear stress greatest in a round shaft?
- [x] At the outer surface
- [ ] At the centre
- [ ] Equal everywhere
- [ ] At the neutral axis
Why: τ = Tr/J grows with r.

### What lowers a stress concentration factor at a shoulder?
- [x] A larger fillet radius
- [ ] A sharper corner
- [ ] A bigger step in diameter
- [ ] A smaller shaft
Why: Gentler geometry spreads the stress.

### Where is transverse shear stress maximum in a round bar?
- [x] At the neutral axis
- [ ] At the outer surface
- [ ] At the bar's end
- [ ] It is zero everywhere
Why: Where bending stress is zero.

### On Mohr's circle, what is the centre?
- [x] The average normal stress (σx + σy)/2
- [ ] The maximum shear stress
- [ ] Zero always
- [ ] σ₁
Why: Radius gives the spread.

### Why do stress concentrations matter for fatigue?
- [x] Cracks start at local stress peaks under repeated loading
- [ ] Fatigue ignores geometry
- [ ] They raise the endurance limit
- [ ] They only matter for static loads
Why: Week 4.

### What kind of stress does a torque produce in a shaft?
- [x] Shear stress
- [ ] Axial tensile stress
- [ ] Bending stress only
- [ ] Bearing stress
Why: τ = Tr/J.

### Where do you get K_t values?
- [x] From charts based on geometry ratios such as r/d and D/d
- [ ] From the material's yield strength
- [ ] From the load size
- [ ] From the safety factor
Why: Peterson-type charts or FEA.

### What does a shaft carrying both bending and torsion have at its surface?
- [x] Combined normal and shear stress, analysed with principal stresses
- [ ] Only bending stress
- [ ] Only shear stress
- [ ] No stress
Why: Then apply a failure theory (week 3).
