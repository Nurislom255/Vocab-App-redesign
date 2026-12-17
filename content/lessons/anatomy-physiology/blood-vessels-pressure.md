---
title: Blood vessels and blood pressure
word: blood pressure
week: 10
topic: Cardiovascular system II
tier: full
minutes: 9
---
## Core idea

Blood vessels are a branching network of pipes. Flow through them follows the same rule as current in a circuit: **flow = pressure difference / resistance**. The body controls blood pressure mainly by changing the width of small arteries. When vessels or the heart's rhythm fail, engineers step in with **stents** and **pacemakers**.

## Vessel types

- **Arteries**: thick, elastic, muscular walls; carry blood away from the heart at high pressure. The elastic aorta smooths the pulsing flow.
- **Arterioles**: small arteries with muscular walls; widening or narrowing them is the main control of resistance.
- **Capillaries**: one cell thick; where gases, nutrients and wastes are exchanged.
- **Veins**: thin walls, low pressure, **valves** to stop backflow; muscles squeezing them help return blood. They hold most of the blood volume.

## Blood pressure

Written as **systolic / diastolic**, e.g. 120/80 mmHg.
- **Pulse pressure** = systolic − diastolic.
- **Mean arterial pressure** MAP ≈ diastolic + (systolic − diastolic)/3, because the heart spends longer in diastole.
- **Hypertension**: consistently ≥ 140/90 mmHg (≥130/80 in some guidelines). It strains the heart and damages vessels.
- Measured with a cuff (sphygmomanometer) or directly with an arterial line.

## Flow and resistance

Like Ohm's law: Q = ΔP / R, so MAP ≈ CO × total peripheral resistance. **Poiseuille's law**: resistance ∝ 1/r⁴. Halving a vessel's radius raises its resistance 16-fold, which is why small changes in arteriole width control flow so strongly and why a narrowed coronary artery is so dangerous.

Short-term control: **baroreceptors** in the aorta and carotid arteries sense pressure; the brainstem changes heart rate and arteriole width (negative feedback).

## Devices

- **Stent**: a metal mesh tube expanded by a balloon inside a narrowed artery (often coronary) to hold it open; drug-eluting stents release a drug to stop re-narrowing.
- **Pacemaker**: a battery-powered generator under the skin with leads into the heart; it senses the heart's rhythm and fires a pulse when the natural rate is too slow or blocked (e.g. AV block).

## Example

BP 130/85: pulse pressure 45 mmHg; MAP ≈ 85 + 45/3 = 100 mmHg. A plaque that narrows an artery to 80% of its radius raises resistance by 1/0.8⁴ ≈ 2.4 times.

## Recap

- Arteries (high pressure, elastic), arterioles (control), capillaries (exchange), veins (valves, volume).
- Pulse pressure = S − D; MAP ≈ D + (S − D)/3; hypertension ≥ 140/90.
- Q = ΔP/R; R ∝ 1/r⁴; baroreceptor feedback.
- Stents open narrowed arteries; pacemakers fix slow rhythms.

## Check yourself

### Where are gases exchanged between blood and tissues?
- [x] Capillaries
- [ ] Arteries
- [ ] Veins
Why: Their walls are one cell thick.

### If a vessel's radius halves, its resistance:
- [x] Rises 16-fold
- [ ] Doubles
- [ ] Halves
Why: R ∝ 1/r⁴.

## Final test

### Blood pressure is [[s]]/[[d]] mmHg. What is the mean arterial pressure?
Given: s = one of 110, 120, 130, 140, 150, 160; d = one of 70, 75, 80, 90, 95
- [x] [[round(d + (s - d)/3, 1)]] mmHg
- [ ] [[round((s + d)/2, 1)]] mmHg
- [ ] [[s - d]] mmHg
- [ ] [[round(s + (s - d)/3, 1)]] mmHg
Why: MAP ≈ D + (S − D)/3.

### Blood pressure is [[s]]/[[d]] mmHg. What is the pulse pressure, and is it in the hypertension range (≥ 140/90)?
Given: s = one of 115, 125, 135, 145, 155; d = one of 70, 78, 85, 92, 98
Require: s > d + 20
- [x] [[s - d]] mmHg; [[if(s >= 140 or d >= 90, "yes", "no")]]
- [ ] [[s - d]] mmHg; [[if(s >= 140 or d >= 90, "no", "yes")]]
- [ ] [[s + d]] mmHg; [[if(s >= 140 or d >= 90, "yes", "no")]]
- [ ] [[round((s - d)/3, 1)]] mmHg; [[if(s >= 140 or d >= 90, "yes", "no")]]
Why: Pulse pressure = S − D.

### A vessel's radius falls to [[f]] of its original value. By what factor does its resistance rise?
Given: f = one of 0.5, 0.6, 0.7, 0.8, 0.9
- [x] [[round(1/f^4, 2)]]
- [ ] [[round(1/f, 2)]]
- [ ] [[round(1/f^2, 2)]]
- [ ] [[round(f^4, 3)]]
Why: R ∝ 1/r⁴.

### MAP is [[m]] mmHg and cardiac output is [[co]] L/min. What is the total peripheral resistance (venous pressure ≈ 0)?
Given: m = one of 80, 90, 93, 100, 110; co = one of 4, 5, 6, 8
- [x] [[round(m/co, 2)]] mmHg·min/L
- [ ] [[m*co]] mmHg·min/L
- [ ] [[round(co/m, 3)]] mmHg·min/L
- [ ] [[m - co]] mmHg·min/L
Why: R = ΔP / Q.

### Which vessel type [[pick(t, "exchanges gases with tissues", "has valves and holds most blood volume", "controls resistance by widening or narrowing", "carries blood away from the heart at high pressure")]]?
Given: t = 0..3
- [x] [[pick(t, "Capillaries", "Veins", "Arterioles", "Arteries")]]
- [ ] [[pick(t, "Veins", "Arteries", "Capillaries", "Veins")]]
- [ ] [[pick(t, "Arterioles", "Capillaries", "Veins", "Capillaries")]]
Why: Each type has a job.

### What do baroreceptors sense?
- [x] Blood pressure
- [ ] Blood glucose
- [ ] Oxygen levels only
- [ ] Temperature
Why: In the aorta and carotid arteries.

### What is a stent?
- [x] A mesh tube that holds a narrowed artery open
- [ ] A device that paces the heart
- [ ] An artificial valve
- [ ] A blood test
Why: Expanded by a balloon.

### When is a pacemaker needed?
- [x] When the heart's natural rhythm is too slow or blocked
- [ ] When blood pressure is high
- [ ] When an artery is narrowed
- [ ] After every heart attack
Why: It fires when the heart doesn't.

### Why do veins have valves?
- [x] To stop blood flowing backwards at low pressure
- [ ] To raise blood pressure
- [ ] To exchange gases
- [ ] To make the pulse
Why: Especially in the legs.

### Why does the heart's time in diastole matter for MAP?
- [x] The heart spends longer in diastole, so MAP is closer to diastolic pressure
- [ ] Diastole doesn't affect pressure
- [ ] MAP is always the average of S and D
- [ ] Diastole is when pressure peaks
Why: Hence D + (S − D)/3.

### How is blood flow like electric current?
- [x] Flow = pressure difference / resistance, like I = V/R
- [ ] Blood carries electrons
- [ ] Flow is constant everywhere
- [ ] Resistance doesn't matter
Why: The same form as Ohm's law.

### What is hypertension?
- [x] Consistently high blood pressure, at or above about 140/90 mmHg
- [ ] Low blood pressure
- [ ] A fast heart rate
- [ ] Narrowed veins
Why: It damages vessels and strains the heart.

### What does a drug-eluting stent add?
- [x] A drug that stops the artery from narrowing again
- [ ] A battery
- [ ] A valve
- [ ] A pressure sensor
Why: Reduces re-narrowing (restenosis).

### Why do arteries have elastic walls?
- [x] To stretch with each beat and smooth the pulsing flow
- [ ] To exchange gases
- [ ] To store blood
- [ ] To make valves
Why: The aorta acts like a pressure buffer.

### What happens to resistance when arterioles widen?
- [x] It falls, so flow increases
- [ ] It rises
- [ ] It doesn't change
- [ ] Blood stops
Why: Larger radius, much lower resistance.
