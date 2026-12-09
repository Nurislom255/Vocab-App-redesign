---
title: Material selection and corrosion
word: material index
week: 14
topic: Material selection and corrosion
tier: hard
minutes: 9
---
## Core idea

There are over 100,000 engineering materials. Picking by habit ("it's always steel") wastes money and weight. **Systematic selection** translates the design requirements into numbers and searches all materials for the best fit. And whatever you pick must survive its environment, so **corrosion** is part of the decision.

## Ashby's method

1. **Translate** the design: **function** (what it does: tie, beam, panel, shaft), **objective** (minimise mass, cost, volume), **constraints** (must carry the load, stiffness, temperature, environment), **free variables** (e.g. cross-section area).
2. **Screen**: eliminate materials that fail any constraint (too hot, corrodes, not available).
3. **Rank** by a **material index** M derived from the objective and constraint.
4. **Document**: look up the top candidates' detailed data and experience.

## Material indices

| Function and constraint, minimise mass | Index to maximise |
|---|---|
| Tie, given stiffness | E/ρ |
| Tie, given strength | σ_f/ρ |
| Beam (bending), given stiffness | E^½/ρ |
| Beam, given strength | σ_f^⅔/ρ |
| Panel (plate), given stiffness | E^⅓/ρ |

For minimum cost, replace ρ by C_m ρ (price per kg × density).

On **Ashby charts** (log E vs log ρ, etc.), lines of constant index are straight: E/ρ has slope 1, E^½/ρ slope 2, E^⅓/ρ slope 3. Materials above the line are better. Software: Granta EduPack.

## Corrosion

Electrochemical degradation, mostly of metals.
- **Galvanic series**: when two metals touch in an electrolyte, the more active (anodic) one corrodes. Zinc and magnesium are anodic; stainless steel, titanium and gold are noble. Avoid dissimilar-metal contact or insulate it; avoid a small anode with a large cathode.
- **Forms**: uniform, **galvanic**, **pitting** (stainless steel in chlorides), **crevice**, intergranular, **stress-corrosion cracking**, erosion corrosion, hydrogen embrittlement.
- **Corrosion rate**: CPR (mm/year) = 87.6 W/(ρ A t), with W in mg, ρ in g/cm³, A in cm², t in hours.

## Protection

- Material choice (stainless, Al, Ti, polymers).
- **Coatings**: paint, powder coat, galvanising (zinc, sacrificial), anodising (aluminium), plating.
- **Cathodic protection**: sacrificial anodes (Zn, Mg, Al on ships and pipelines) or impressed current.
- **Design**: avoid crevices and water traps, allow drainage, insulate dissimilar metals.
- Environment control: inhibitors, dehumidifying.

## Example

A light, stiff beam: steel E^½/ρ = √200/7.85 = 1.80; aluminium √70/2.70 = 3.10; CFRP √100/1.6 = 6.25; wood (spruce) √10/0.45 = 7.0. Wood and CFRP beat metals for light, stiff beams, which is why bicycle frames, ladders and aircraft use them.

## Recap

- Function, objective, constraints, free variables → screen → rank → document.
- Indices: tie E/ρ; beam E^½/ρ; panel E^⅓/ρ; cost uses C_m ρ.
- Ashby charts: index lines with slopes 1, 2, 3.
- Corrosion: galvanic series, forms, CPR; protect by coatings, cathodic protection, design.

## Check yourself

### In a galvanic couple, which metal corrodes?
- [x] The more active (anodic) one
- [ ] The more noble one
- [ ] Both equally
Why: It gives up electrons.

### Which index should be maximised for a light, stiff beam?
- [ ] E/ρ
- [x] E^½/ρ
- [ ] σ/ρ
Why: Bending stiffness with a free cross-section.

## Final test

### Rank for a light, stiff beam: E = [[E]] GPa, ρ = [[r]] g/cm³. What is E^½/ρ?
Given: E = one of 3, 10, 45, 70, 110, 200, 400; r = one of 0.45, 1.2, 1.6, 1.8, 2.7, 4.5, 7.85
- [x] [[round(sqrt(E)/r, 3)]]
- [ ] [[round(E/r, 2)]]
- [ ] [[round(E^(1/3)/r, 3)]]
- [ ] [[round(sqrt(E/r), 3)]]
Why: $\sqrt{[[E]]}/[[r]]$.

### For a light, stiff [[pick(f, "tie", "beam", "panel")]], which index applies, and what is its value for E = [[E]] GPa, ρ = [[r]]?
Given: f = 0..2; E = one of 70, 110, 200; r = one of 2.7, 4.5, 7.85
- [x] [[pick(f, "E/ρ = " + round(E/r, 2), "E^½/ρ = " + round(sqrt(E)/r, 3), "E^⅓/ρ = " + round(E^(1/3)/r, 3))]]
- [ ] [[pick(f, "E^½/ρ = " + round(sqrt(E)/r, 3), "E^⅓/ρ = " + round(E^(1/3)/r, 3), "E/ρ = " + round(E/r, 2))]]
- [ ] [[pick(f, "E^⅓/ρ = " + round(E^(1/3)/r, 3), "E/ρ = " + round(E/r, 2), "E^½/ρ = " + round(sqrt(E)/r, 3))]]
Why: Tie E/ρ, beam E^½/ρ, panel E^⅓/ρ.

### A [[A]] cm² steel coupon (7.9 g/cm³) loses [[W]] mg in [[t]] h. What is the corrosion rate?
Given: A = one of 10, 20, 50, 100; W = one of 50, 100, 250, 500, 1000; t = one of 100, 500, 1000, 2000
- [x] [[round(87.6*W/(7.9*A*t), 4)]] mm/year
- [ ] [[round(W/(7.9*A*t), 6)]] mm/year
- [ ] [[round(87.6*W*7.9/(A*t), 3)]] mm/year
- [ ] [[round(87.6*W/(A*t), 4)]] mm/year
Why: CPR = 87.6 W/(ρAt).

### A pipe wall has [[c]] mm corrosion allowance and corrodes at [[r]] mm/year. How long will the allowance last?
Given: c = one of 1, 1.5, 2, 3, 6; r = one of 0.05, 0.1, 0.2, 0.25
- [x] [[round(c/r, 1)]] years
- [ ] [[round(c*r, 3)]] years
- [ ] [[round(r/c, 3)]] years
- [ ] [[c]] years
Why: [[c]] ÷ [[r]].

### Material A costs [[c1]] per kg with ρ = [[r1]]; B costs [[c2]] per kg with ρ = [[r2]]. Both have E = [[E]] GPa. Which gives the cheaper stiff tie (maximise E/(C_m ρ))?
Given: c1 = one of 0.8, 1, 2, 3; r1 = one of 7.85, 8.9; c2 = one of 2.5, 4, 25; r2 = one of 2.7, 4.5; E = one of 70, 110
Require: abs(c1*r1 - c2*r2) > 0.5
- [x] [[if(c1*r1 < c2*r2, "A", "B")]] (C_mρ = [[round(min(c1*r1, c2*r2), 2)]] vs [[round(max(c1*r1, c2*r2), 2)]])
- [ ] [[if(c1*r1 < c2*r2, "B", "A")]] (C_mρ = [[round(max(c1*r1, c2*r2), 2)]] vs [[round(min(c1*r1, c2*r2), 2)]])
- [ ] They are equally good, since E is the same
Why: Same E, so the lower C_m ρ wins.

### What is a material index?
- [x] A combination of properties that measures performance for a given function, objective and constraint
- [ ] The price of a material
- [ ] Its density
- [ ] A hardness scale
Why: e.g. E/ρ.

### What does screening do in Ashby's method?
- [x] Eliminates materials that fail a constraint
- [ ] Ranks materials by cost
- [ ] Tests materials in the lab
- [ ] Draws the part
Why: Before ranking.

### What does the slope of an index line on a log E–log ρ chart show?
- [x] Which index it is: 1 for E/ρ, 2 for E^½/ρ, 3 for E^⅓/ρ
- [ ] The price
- [ ] The corrosion rate
- [ ] The temperature
Why: Materials above the line are better.

### What is pitting corrosion?
- [x] Localised attack forming small deep holes, e.g. stainless steel in chlorides
- [ ] Uniform thinning
- [ ] Cracking under stress
- [ ] Wear by abrasion
Why: Hard to detect.

### How does galvanising protect steel?
- [x] A zinc coating corrodes sacrificially in place of the steel
- [ ] It makes steel noble
- [ ] It removes oxygen
- [ ] It paints the steel
Why: Zinc is anodic to steel.

### What is cathodic protection?
- [x] Making the protected metal the cathode, using sacrificial anodes or impressed current
- [ ] Making it the anode
- [ ] Coating with gold
- [ ] Heating the metal
Why: Ships and pipelines.

### Why avoid a small anode with a large cathode?
- [x] The anode corrodes very fast
- [ ] The cathode corrodes
- [ ] No corrosion occurs
- [ ] It improves protection
Why: Current concentrates on the small anode.

### What is stress-corrosion cracking?
- [x] Cracking from combined tensile stress and a corrosive environment
- [ ] Uniform corrosion
- [ ] Fatigue in air
- [ ] Creep
Why: Can occur well below yield.

### What is anodising?
- [x] Growing a thick protective oxide layer on aluminium electrochemically
- [ ] Zinc coating on steel
- [ ] Painting
- [ ] Chrome plating
Why: Can be dyed.

### How can design reduce corrosion?
- [x] Avoid crevices and water traps, allow drainage, insulate dissimilar metals
- [ ] Add more crevices
- [ ] Join copper directly to aluminium
- [ ] Trap water to cool parts
Why: Prevention is cheaper than repair.
