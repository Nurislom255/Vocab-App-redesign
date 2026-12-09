---
title: Introduction to medical biology
word: homeostasis
week: 1
topic: Introduction to medical biology
tier: full
minutes: 6
---
## Core idea

A biomedical engineer designs for the human body, so they must know how it works. Life is organised in **levels**, from molecules to the whole organism, and the body works hard to keep its internal conditions steady: **homeostasis**. Most diseases, and most medical devices, are about restoring that balance.

## Levels of organisation

Atoms → molecules → organelles → **cells** → **tissues** → **organs** → **organ systems** → organism. The cell is the smallest unit that is alive. Problems at one level show up at others: a single faulty protein (molecule) can cause cystic fibrosis (organ systems).

## Homeostasis

Body temperature (~37 °C), blood glucose (~4–7 mmol/L), blood pH (7.35–7.45) and blood pressure are held in narrow ranges by **feedback loops**:

- A **sensor** (receptor) detects a change.
- A **control centre** (often the brain) compares it with the **set point**.
- An **effector** (muscle, gland) responds.

**Negative feedback** opposes the change and is the normal mechanism: if glucose rises, the pancreas releases insulin, cells take up glucose, and glucose falls. **Positive feedback** amplifies a change and is used only for events that must finish: blood clotting, childbirth contractions.

A closed-loop insulin pump (an "artificial pancreas") is an engineered negative feedback loop: glucose sensor, control algorithm, insulin pump.

## The scientific method

Observe → question → **hypothesis** (testable) → experiment with a **control** group and one changed **independent variable** → measure the **dependent variable** → analyse → conclude. Repeat to check results. Clinical trials use randomisation and blinding to avoid bias.

## Lab safety and biosafety levels

| Level | Agents | Example | Precautions |
|---|---|---|---|
| BSL-1 | not known to cause disease in healthy adults | non-pathogenic *E. coli* | standard practice, lab coat, gloves |
| BSL-2 | moderate risk | *Staphylococcus aureus*, hepatitis B | + biosafety cabinet, restricted access |
| BSL-3 | serious, airborne | *M. tuberculosis* | + negative-pressure room, respirators |
| BSL-4 | deadly, no treatment | Ebola | + full-body suits, isolated building |

Never eat or drink in the lab; dispose of sharps and biohazard waste in the marked containers; wash hands.

## Example

After a meal, glucose rises to 8 mmol/L. Sensors in the pancreas detect it, beta cells release insulin, muscle and liver take up glucose, and levels fall back towards 5 mmol/L. In type 1 diabetes the effector (insulin release) is missing, so the loop must be closed by injections or a pump.

## Recap

- Atoms → cells → tissues → organs → systems → organism.
- Homeostasis by feedback: sensor, control centre, effector.
- Negative feedback stabilises; positive feedback amplifies to an endpoint.
- Hypothesis, control, one variable; BSL-1 to 4.

## Check yourself

### Which is an example of positive feedback?
- [ ] Sweating when hot
- [x] Blood clotting
- [ ] Insulin release after a meal
Why: Clotting amplifies until the wound is sealed.

### What is the smallest unit that is alive?
- [ ] An organelle
- [x] A cell
- [ ] A molecule
Why: Organelles can't live on their own.

## Final test

### Which level of organisation is [[pick(t, "the heart", "a neuron", "the digestive system", "a mitochondrion", "muscle tissue", "haemoglobin")]]?
Given: t = 0..5
- [x] [[pick(t, "Organ", "Cell", "Organ system", "Organelle", "Tissue", "Molecule")]]
- [ ] [[pick(t, "Tissue", "Tissue", "Organ", "Cell", "Organ", "Organelle")]]
- [ ] [[pick(t, "Organ system", "Organelle", "Tissue", "Molecule", "Cell", "Cell")]]
Why: Molecule → organelle → cell → tissue → organ → system.

### Body temperature is [[T]] °C (set point 37 °C). What does negative feedback do?
Given: j = 0..7; T = pick(j, 35.5, 36, 36.3, 36.5, 37.5, 38, 38.5, 39)
- [x] [[if(T > 37, "Cool the body: sweating, skin vessels widen", "Warm the body: shivering, skin vessels narrow")]]
- [ ] [[if(T > 37, "Warm the body: shivering, skin vessels narrow", "Cool the body: sweating, skin vessels widen")]]
- [ ] Nothing until it reaches 40 °C
Why: Negative feedback opposes the change.

### Blood glucose is [[g]] mmol/L. Which hormone does the pancreas release to bring it towards 5?
Given: j = 0..7; g = pick(j, 2.8, 3.2, 3.5, 3.8, 7.5, 8.5, 10, 12)
- [x] [[if(g > 5, "Insulin", "Glucagon")]]
- [ ] [[if(g > 5, "Glucagon", "Insulin")]]
- [ ] Adrenaline only
Why: [[if(g > 5, "Insulin lowers glucose", "Glucagon raises glucose")]].

### An experiment tests [[pick(t, "whether a new coating reduces bacterial growth on catheters", "whether exercise lowers resting heart rate", "whether temperature affects enzyme activity", "whether a drug lowers blood pressure")]]. What is the independent variable?
Given: t = 0..3
- [x] [[pick(t, "The coating (coated or not)", "Exercise (amount)", "Temperature", "The drug (given or placebo)")]]
- [ ] [[pick(t, "Bacterial growth", "Resting heart rate", "Enzyme activity", "Blood pressure")]]
- [ ] [[pick(t, "The lab temperature", "The time of day", "The type of tube", "The patients' names")]]
Why: The independent variable is what you change; the dependent one is what you measure.

### Which biosafety level fits [[pick(t, "non-pathogenic E. coli for teaching", "Staphylococcus aureus", "Mycobacterium tuberculosis", "Ebola virus", "hepatitis B in blood samples", "baker's yeast")]]?
Given: t = 0..5
- [x] [[pick(t, "BSL-1", "BSL-2", "BSL-3", "BSL-4", "BSL-2", "BSL-1")]]
- [ ] [[pick(t, "BSL-3", "BSL-4", "BSL-1", "BSL-2", "BSL-4", "BSL-3")]]
- [ ] [[pick(t, "BSL-4", "BSL-1", "BSL-4", "BSL-1", "BSL-1", "BSL-4")]]
Why: Risk to healthy adults and airborne spread decide the level.

### What is homeostasis?
- [x] Keeping the internal environment within narrow, stable limits
- [ ] Growth of cells
- [ ] Cell division
- [ ] Digestion
Why: Temperature, glucose, pH, pressure.

### What are the three parts of a feedback loop?
- [x] Sensor, control centre, effector
- [ ] Brain, heart, lungs
- [ ] Input, output, error
- [ ] Cell, tissue, organ
Why: Detect, compare, respond.

### What does negative feedback do?
- [x] Opposes a change to return to the set point
- [ ] Amplifies a change
- [ ] Stops all body processes
- [ ] Only occurs in disease
Why: The usual stabilising mechanism.

### Why is a closed-loop insulin pump called an artificial pancreas?
- [x] It senses glucose and delivers insulin automatically, closing the feedback loop
- [ ] It is implanted in the pancreas
- [ ] It makes insulin from cells
- [ ] It replaces the liver
Why: Sensor, algorithm and pump replace the missing loop.

### What is a control group?
- [x] A group treated the same except for the variable being tested
- [ ] The group that gets the treatment
- [ ] The scientists running the study
- [ ] A group of controls on a device
Why: It shows what happens without the change.

### What is a hypothesis?
- [x] A testable prediction
- [ ] A proven fact
- [ ] A measurement
- [ ] A conclusion
Why: Experiments test it.

### Why are clinical trials blinded?
- [x] To stop expectations biasing the results
- [ ] To save money
- [ ] Because patients can't see
- [ ] To speed them up
Why: Placebo effects and observer bias are real.

### What is the normal blood pH range?
- [x] 7.35–7.45
- [ ] 6.8–7.0
- [ ] 7.8–8.2
- [ ] 5.5–6.5
Why: Held by buffers, lungs and kidneys.

### Where do used needles go?
- [x] A rigid sharps container
- [ ] The normal bin
- [ ] The sink
- [ ] Recycling
Why: Prevents needlestick injuries and infection.

### Which BSL needs a negative-pressure room?
- [ ] BSL-1
- [ ] BSL-2
- [x] BSL-3
- [ ] None
Why: For airborne pathogens.
