---
title: The respiratory system
word: spirometry
week: 11
topic: Respiratory system
tier: full
minutes: 9
---
## Core idea

The lungs bring oxygen into the blood and remove carbon dioxide. Air moves in and out because the chest changes the lungs' volume, so their pressure changes (Boyle's law). Gas then crosses into the blood by **diffusion**. **Spirometry** measures how much air moves and how fast; **ventilators** take over the pumping when a patient can't.

## Airways

Nose/mouth → pharynx → larynx → **trachea** → two **bronchi** → ever-smaller **bronchioles** → about 300–500 million **alveoli**: tiny air sacs with walls one cell thick, wrapped in capillaries, giving a gas-exchange area of about 70 m².

## Mechanics of breathing

- **Inspiration**: the **diaphragm** contracts and flattens, the external intercostal muscles lift the ribs; chest volume rises, lung pressure falls below atmospheric, air flows in. Active.
- **Expiration** at rest: the muscles relax, elastic lungs recoil, pressure rises, air flows out. Passive.
- **Surfactant** lowers surface tension in the alveoli so they don't collapse; premature babies may lack it.
- **Compliance** = change in volume / change in pressure: how easily the lungs stretch. Low in fibrosis (stiff lungs), high in emphysema.

## Gas exchange

Gases move from high to low **partial pressure**. Alveolar O₂ (≈100 mmHg) is higher than in blood arriving from the body (≈40 mmHg), so O₂ diffuses in; CO₂ moves the other way. Most O₂ is carried bound to **haemoglobin**; a pulse oximeter measures the percentage saturated (SpO₂, normally 95–100%).

## Spirometry

- **Tidal volume** (TV): one normal breath, about 500 mL.
- **Vital capacity** (VC): the largest breath out after the deepest breath in.
- **FEV₁**: volume breathed out in the first second of a forced breath; **FEV₁/FVC** ratio normally above 0.7.
- **Obstructive** disease (asthma, COPD): airways narrowed, FEV₁/FVC < 0.7. **Restrictive** disease (fibrosis): lungs small, ratio normal or high but volumes low.
- **Minute ventilation** = tidal volume × breathing rate.

## Ventilators

A mechanical ventilator pushes air in with positive pressure (the opposite of natural breathing). Settings include tidal volume, rate, oxygen fraction and **PEEP** (positive end-expiratory pressure), which keeps alveoli open at the end of each breath.

## Example

TV = 500 mL at 12 breaths/min gives 6 L/min. FEV₁ = 2.1 L and FVC = 3.5 L give a ratio of 0.6: obstructive.

## Recap

- Airways → alveoli (huge, thin exchange surface).
- Diaphragm contracts → volume up → pressure down → air in; expiration at rest is passive.
- Surfactant; compliance = ΔV/ΔP.
- Diffusion down partial-pressure gradients; haemoglobin carries O₂; SpO₂.
- Spirometry: TV, VC, FEV₁/FVC < 0.7 = obstructive; minute ventilation = TV × rate.
- Ventilators: positive pressure, PEEP.

## Check yourself

### What happens when the diaphragm contracts?
- [x] Chest volume rises, lung pressure falls and air flows in
- [ ] Air is pushed out
- [ ] The lungs collapse
Why: Boyle's law: more volume, less pressure.

### FEV₁/FVC of 0.55 suggests:
- [x] Obstructive disease such as asthma or COPD
- [ ] Normal lungs
- [ ] Restrictive disease
Why: Below 0.7.

## Final test

### Tidal volume is [[tv]] mL and the breathing rate is [[rr]] per minute. What is the minute ventilation?
Given: tv = one of 350, 400, 450, 500, 600; rr = one of 10, 12, 14, 16, 20
- [x] [[tv*rr/1000]] L/min
- [ ] [[tv + rr]] L/min
- [ ] [[round(tv/rr, 1)]] L/min
- [ ] [[tv*rr]] L/min
Why: TV × rate = [[tv*rr]] mL/min.

### FEV₁ is [[f1]] L and FVC is [[fvc]] L. What is the ratio, and what pattern is it?
Given: f1 = one of 1.5, 2, 2.4, 2.8, 3.2; fvc = one of 3, 3.5, 4, 4.5
Require: f1 < fvc
- [x] [[round(f1/fvc, 3)]]; [[if(f1/fvc < 0.7, "obstructive", "not obstructive")]]
- [ ] [[round(f1/fvc, 3)]]; [[if(f1/fvc < 0.7, "not obstructive", "obstructive")]]
- [ ] [[round(fvc/f1, 3)]]; [[if(f1/fvc < 0.7, "obstructive", "not obstructive")]]
- [ ] [[round(fvc - f1, 2)]]; [[if(f1/fvc < 0.7, "obstructive", "not obstructive")]]
Why: Below 0.7 means obstruction.

### A lung's volume rises by [[dv]] mL when pressure changes by [[dp]] cmH₂O. What is its compliance?
Given: dv = one of 200, 300, 500, 600, 800; dp = one of 2, 4, 5, 8, 10
- [x] [[round(dv/dp, 2)]] mL/cmH₂O
- [ ] [[round(dp/dv, 4)]] mL/cmH₂O
- [ ] [[dv*dp]] mL/cmH₂O
- [ ] [[dv - dp]] mL/cmH₂O
Why: Compliance = ΔV / ΔP.

### Air in the alveoli has P(O₂) = [[pa]] mmHg and the blood arriving has [[pv]] mmHg. What is the gradient, and which way does O₂ move?
Given: pa = one of 95, 100, 105; pv = one of 35, 40, 45
- [x] [[pa - pv]] mmHg, from the alveoli into the blood
- [ ] [[pa - pv]] mmHg, from the blood into the alveoli
- [ ] [[pa + pv]] mmHg, from the alveoli into the blood
- [ ] [[round(pa/pv, 2)]] mmHg, from the blood into the alveoli
Why: Diffusion goes from high to low partial pressure.

### Which airway structure [[pick(t, "is where gas exchange happens", "divides into the two main airways", "is the main breathing muscle", "keeps alveoli from collapsing", "holds the vocal cords")]]?
Given: t = 0..4
- [x] [[pick(t, "Alveoli", "Trachea", "Diaphragm", "Surfactant", "Larynx")]]
- [ ] [[pick(t, "Bronchi", "Larynx", "Intercostal muscles", "Haemoglobin", "Trachea")]]
- [ ] [[pick(t, "Trachea", "Alveoli", "Bronchi", "Mucus", "Pharynx")]]
Why: Each part has a job.

### Why is quiet expiration passive?
- [x] The elastic lungs recoil when the muscles relax
- [ ] The diaphragm contracts harder
- [ ] A valve pushes air out
- [ ] The heart squeezes the lungs
Why: No muscle work needed at rest.

### What is tidal volume?
- [x] The volume of one normal breath
- [ ] The largest possible breath
- [ ] The air left after breathing out fully
- [ ] Air breathed per minute
Why: About 500 mL.

### What carries most oxygen in the blood?
- [x] Haemoglobin
- [ ] Plasma water
- [ ] White blood cells
- [ ] Platelets
Why: Inside red blood cells.

### What does a pulse oximeter measure?
- [x] The percentage of haemoglobin saturated with oxygen
- [ ] Lung volume
- [ ] Breathing rate only
- [ ] CO₂ in exhaled air
Why: Light passed through the finger.

### What is a restrictive lung disease?
- [x] One where the lungs hold too little air (e.g. fibrosis)
- [ ] One with narrowed airways
- [ ] One with a high FEV₁/FVC only
- [ ] A heart disease
Why: Volumes are low.

### What does PEEP do on a ventilator?
- [x] Keeps alveoli open at the end of each breath
- [ ] Sets the breathing rate
- [ ] Removes CO₂ directly
- [ ] Measures SpO₂
Why: Positive end-expiratory pressure.

### How does a mechanical ventilator move air in?
- [x] By pushing it in with positive pressure
- [ ] By lowering chest pressure like the diaphragm
- [ ] By diffusion only
- [ ] By stimulating the heart
Why: The opposite of natural breathing.

### Why is the alveolar surface so good for gas exchange?
- [x] It is huge and only one cell thick
- [ ] It is thick and muscular
- [ ] It has no blood supply
- [ ] It is small and dry
Why: About 70 m².

### What is lung compliance?
- [x] How easily the lungs stretch: change in volume per change in pressure
- [ ] How fast air flows
- [ ] The oxygen content
- [ ] The number of alveoli
Why: Low in stiff, fibrotic lungs.

### Why may premature babies struggle to breathe?
- [x] They may not make enough surfactant
- [ ] Their diaphragm is too strong
- [ ] They have too many alveoli
- [ ] Their haemoglobin carries no oxygen
Why: Alveoli tend to collapse.
