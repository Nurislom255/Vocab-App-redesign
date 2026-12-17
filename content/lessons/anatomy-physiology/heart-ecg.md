---
title: The heart and the ECG
word: cardiac cycle
week: 9
topic: Cardiovascular system I
tier: full
minutes: 9
---
## Core idea

The heart is two pumps side by side. The **right** side sends blood to the lungs (pulmonary circulation); the **left** side sends it to the body (systemic circulation). Each beat is started by the heart's own electrical system, and that electrical activity can be recorded from the skin as an **ECG**.

## Anatomy and blood flow

Four chambers: two **atria** (receiving) on top, two **ventricles** (pumping) below. Blood path:

body → vena cava → right atrium → tricuspid valve → right ventricle → pulmonary valve → lungs → left atrium → mitral valve → left ventricle → aortic valve → aorta → body.

Valves let blood flow one way only; their closing makes the "lub-dub" heart sounds. The left ventricle wall is the thickest because it pumps against the high systemic pressure.

## The cardiac cycle

- **Systole**: the ventricles contract; the AV valves close (first sound); blood is ejected.
- **Diastole**: the ventricles relax and fill; the aortic and pulmonary valves close (second sound).
- **Stroke volume** (SV) = blood ejected per beat (≈70 mL at rest). **Cardiac output** CO = heart rate × stroke volume (≈5 L/min at rest).
- **Ejection fraction** = SV / end-diastolic volume, normally about 55–70%; low values mean heart failure.

## Electrical conduction

The **sinoatrial (SA) node** in the right atrium is the natural pacemaker (60–100 beats/min). The signal spreads over the atria, is delayed at the **atrioventricular (AV) node** so the ventricles can fill, then races down the **bundle of His** and **Purkinje fibres** so the ventricles contract from the bottom up.

## The ECG

- **P wave**: atria depolarise.
- **QRS complex**: ventricles depolarise (a big, sharp spike).
- **T wave**: ventricles repolarise.
- **PR interval** (normally 0.12–0.20 s) shows the AV delay.
- Heart rate from the ECG: 60 / (R–R interval in seconds).

## Example

R peaks are 0.75 s apart: heart rate = 60 / 0.75 = 80 beats/min. With a stroke volume of 70 mL, CO = 80 × 70 = 5600 mL/min = 5.6 L/min.

## Recap

- Right heart → lungs; left heart → body; 4 chambers, 4 one-way valves.
- Systole ejects, diastole fills; CO = HR × SV; EF = SV/EDV.
- SA node → atria → AV node (delay) → bundle of His → Purkinje fibres.
- ECG: P (atria), QRS (ventricles), T (ventricular recovery); HR = 60 / RR.

## Check yourself

### Which chamber pumps blood into the aorta?
- [x] Left ventricle
- [ ] Right ventricle
- [ ] Left atrium
Why: The left side supplies the body.

### What does the QRS complex show?
- [x] Ventricular depolarisation
- [ ] Atrial depolarisation
- [ ] Ventricular repolarisation
Why: The ventricles' electrical activation.

## Final test

### Heart rate is [[hr]] beats/min and stroke volume [[sv]] mL. What is the cardiac output?
Given: hr = one of 60, 70, 75, 80, 90, 120; sv = one of 50, 60, 70, 80, 100
- [x] [[hr*sv/1000]] L/min
- [ ] [[hr + sv]] L/min
- [ ] [[round(sv/hr, 3)]] L/min
- [ ] [[hr*sv]] L/min
Why: CO = HR × SV = [[hr*sv]] mL/min.

### The R–R interval on an ECG is [[rr]] s. What is the heart rate?
Given: rr = one of 0.5, 0.6, 0.75, 0.8, 1, 1.2
- [x] [[round(60/rr, 1)]] beats/min
- [ ] [[round(rr*60, 1)]] beats/min
- [ ] [[round(1/rr, 2)]] beats/min
- [ ] [[round(100/rr, 1)]] beats/min
Why: 60 / R–R.

### End-diastolic volume is [[edv]] mL and stroke volume is [[sv]] mL. What is the ejection fraction?
Given: edv = one of 100, 120, 140, 160; sv = one of 35, 50, 70, 80
Require: sv < edv
- [x] [[round(sv/edv*100, 1)]]%
- [ ] [[round(edv/sv*100, 1)]]%
- [ ] [[round((edv - sv)/edv*100, 1)]]%
- [ ] [[sv]]%
Why: EF = SV / EDV.

### Cardiac output is [[co]] L/min at a heart rate of [[hr]]. What is the stroke volume?
Given: co = one of 4, 5, 6, 8, 10; hr = one of 50, 60, 80, 100, 125
- [x] [[round(co*1000/hr, 1)]] mL
- [ ] [[round(co/hr, 3)]] mL
- [ ] [[co*hr]] mL
- [ ] [[round(hr/co, 1)]] mL
Why: SV = CO / HR = [[co*1000]] mL/min ÷ [[hr]].

### After the [[pick(t, "right atrium", "right ventricle", "lungs", "left atrium", "left ventricle", "vena cava")]], where does blood go next?
Given: t = 0..5
- [x] [[pick(t, "Right ventricle", "Lungs", "Left atrium", "Left ventricle", "Aorta", "Right atrium")]]
- [ ] [[pick(t, "Left atrium", "Aorta", "Right atrium", "Right ventricle", "Lungs", "Left atrium")]]
- [ ] [[pick(t, "Lungs", "Left ventricle", "Aorta", "Aorta", "Right atrium", "Lungs")]]
Why: Body → right heart → lungs → left heart → body.

### What is the heart's natural pacemaker?
- [x] The sinoatrial (SA) node
- [ ] The AV node
- [ ] The Purkinje fibres
- [ ] The aortic valve
Why: It sets the rhythm at 60–100 beats/min.

### Why does the AV node delay the signal?
- [x] So the ventricles can fill before they contract
- [ ] To make the heart beat faster
- [ ] To repolarise the atria
- [ ] To close the valves
Why: The atria finish emptying first.

### What do heart valves do?
- [x] Make blood flow in one direction only
- [ ] Generate the heartbeat
- [ ] Oxygenate blood
- [ ] Measure pressure
Why: Their closing makes the heart sounds.

### What does the P wave represent?
- [x] Atrial depolarisation
- [ ] Ventricular depolarisation
- [ ] Ventricular repolarisation
- [ ] Valve closure
Why: The atria are activated first.

### What does the T wave represent?
- [x] Ventricular repolarisation
- [ ] Atrial depolarisation
- [ ] The AV delay
- [ ] Atrial contraction
Why: The ventricles recover.

### Why is the left ventricle wall thickest?
- [x] It pumps against the high pressure of the systemic circulation
- [ ] It holds more blood
- [ ] It receives blood from the lungs
- [ ] It contains the SA node
Why: More pressure needs more muscle.

### What is systole?
- [x] The phase when the ventricles contract and eject blood
- [ ] The phase when the heart fills
- [ ] A heart valve
- [ ] A type of ECG wave
Why: Diastole is the filling phase.

### What does a low ejection fraction suggest?
- [x] Heart failure: the ventricle pumps out too little of its blood
- [ ] A very fit heart
- [ ] Normal function
- [ ] High blood pressure only
Why: Normal is about 55–70%.

### Which side of the heart pumps blood to the lungs?
- [x] The right side
- [ ] The left side
- [ ] Both sides together
- [ ] Neither
Why: The pulmonary circulation.

### What does the PR interval show?
- [x] The delay between atrial and ventricular activation
- [ ] The heart rate
- [ ] Ventricular recovery
- [ ] Valve opening
Why: Normally 0.12–0.20 s.
