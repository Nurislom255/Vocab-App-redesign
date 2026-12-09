---
title: Disease mechanisms
word: atherosclerosis
week: 14
topic: Disease mechanisms
tier: full
minutes: 7
---
## Core idea

Most of what biomedical engineers build answers a disease: stents for blocked arteries, glucose sensors for diabetes, ventilators for lung failure. Understanding the **mechanisms**, how a disease starts and progresses, tells you what a device must do and where it can fail.

## Infection

A pathogen enters (breach of a barrier), **colonises**, multiplies, evades immunity and causes damage (directly or through toxins and the immune response). **Sepsis** is a dysregulated body-wide response to infection; blood pressure falls, organs fail. Hospital-acquired infections often come from devices: catheters, ventilators, central lines.

## Inflammation

**Acute** inflammation (hours–days) is protective: neutrophils, fluid, healing. **Chronic** inflammation (weeks–years) does damage: macrophages and lymphocytes stay, tissue is replaced by scar (**fibrosis**). Chronic inflammation underlies atherosclerosis, rheumatoid arthritis and type 2 diabetes complications. Markers: CRP, white count, fever.

## Cardiovascular disease

**Atherosclerosis**: LDL cholesterol enters a damaged artery wall, is oxidised, macrophages swallow it and become foam cells, a fatty **plaque** with a fibrous cap grows and narrows the artery. If the cap ruptures, a **thrombus** forms and can block the vessel: **myocardial infarction** (heart attack) or **stroke**.

Risk factors: high blood pressure, smoking, high LDL, diabetes, obesity, inactivity, age.

Flow depends very strongly on radius: by **Poiseuille's law**, flow ∝ r⁴, so halving the radius cuts flow to 1/16. A narrowing is usually described by **% stenosis** of the diameter. Treatments: drugs (statins, antiplatelets), **angioplasty and stents**, bypass grafts.

## Metabolic disease

**Diabetes mellitus**: chronically high blood glucose.

- **Type 1**: autoimmune destruction of insulin-producing beta cells; needs insulin.
- **Type 2**: insulin resistance plus declining insulin secretion; linked to obesity; diet, exercise, drugs, sometimes insulin.

Diagnosis: fasting glucose ≥ 7.0 mmol/L or **HbA1c** ≥ 48 mmol/mol (6.5 %), which reflects average glucose over ~3 months. High glucose damages small vessels (eyes, kidneys, nerves) and large ones (heart attack, stroke).

## Cancer (recap)

Accumulated mutations in oncogenes and tumour suppressors → uncontrolled growth, invasion, metastasis. Imaging, biopsy and biomarkers detect it; surgery, radiotherapy, chemotherapy and immunotherapy treat it.

## Example

A coronary artery has a 70 % diameter stenosis: radius falls to 0.3 of normal, so resistance rises by 1/0.3⁴ ≈ 123×. At rest, the vessel may still cope by dilating downstream, but on exercise chest pain (angina) appears. A stent restores the radius; a drug-eluting coating stops scar tissue re-narrowing it.

## Recap

- Infection: entry, colonisation, damage; sepsis; device-related infection.
- Acute inflammation protects; chronic inflammation damages.
- Atherosclerosis: plaque, rupture, thrombus; flow ∝ r⁴.
- Diabetes types 1 and 2; HbA1c ≥ 48 mmol/mol (6.5 %).

## Check yourself

### What is the main cause of type 1 diabetes?
- [x] Autoimmune destruction of insulin-producing beta cells
- [ ] Eating too much sugar
- [ ] Insulin resistance only
Why: The body stops making insulin.

### What usually triggers a heart attack in atherosclerosis?
- [ ] Slow plaque growth alone
- [x] Plaque rupture followed by a blood clot
- [ ] Low cholesterol
Why: The thrombus blocks the artery suddenly.

## Final test

### An artery's radius narrows to [[f]] of normal. By Poiseuille's law (flow ∝ r⁴), what fraction of flow remains at the same pressure?
Given: f = one of 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9
- [x] [[round(f^4, 4)]]
- [ ] [[f]]
- [ ] [[round(f^2, 4)]]
- [ ] [[round(f^3, 4)]]
Why: $[[f]]^4 \approx [[round(f^4, 4)]]$.

### A stenosis reduces diameter by [[p]] %. By what factor does resistance rise (∝ 1/r⁴)?
Given: p = one of 20, 30, 40, 50, 60, 70, 80
- [x] [[round(1/(1 - p/100)^4, 1)]]×
- [ ] [[round(1/(1 - p/100), 2)]]×
- [ ] [[round(1/(1 - p/100)^2, 2)]]×
- [ ] [[round(p/10, 1)]]×
Why: Radius → [[round(1 - p/100, 2)]]; $1/[[round(1 - p/100, 2)]]^4 \approx [[round(1/(1 - p/100)^4, 1)]]$.

### A patient's HbA1c is [[h]] mmol/mol. Does it meet the diabetes threshold (≥ 48)?
Given: h = 30..70 step 2
Require: h != 48
- [x] [[if(h >= 48, "Yes", "No")]]
- [ ] [[if(h >= 48, "No", "Yes")]]
- [ ] It can only be judged with a fasting test
Why: [[h]] is [[if(h >= 48, "at or above", "below")]] 48 mmol/mol (6.5 %).

### A patient's fasting glucose is [[g]] mmol/L. Which category is it (normal < 6.1, impaired 6.1–6.9, diabetes ≥ 7.0)?
Given: j = 0..9; g = pick(j, 4.5, 5.2, 5.8, 6.2, 6.5, 6.8, 7.2, 8, 9.5, 11)
- [x] [[if(g >= 7, "Diabetes range", if(g >= 6.1, "Impaired fasting glucose", "Normal"))]]
- [ ] [[if(g >= 7, "Normal", if(g >= 6.1, "Diabetes range", "Impaired fasting glucose"))]]
- [ ] [[if(g >= 7, "Impaired fasting glucose", if(g >= 6.1, "Normal", "Diabetes range"))]]
Why: Compare with the thresholds.

### A catheter-related bloodstream infection rate is [[r]] per 1000 catheter-days. How many infections are expected in [[d]] catheter-days?
Given: r = one of 0.5, 1, 1.5, 2, 3, 5; d = 1000..20000 step 1000
- [x] [[r*d/1000]]
- [ ] [[r*d]]
- [ ] [[round(d/r/1000, 2)]]
- [ ] [[r]]
Why: $[[r]] \times [[d]] / 1000 = [[r*d/1000]]$.

### What is sepsis?
- [x] A dysregulated body-wide response to infection causing organ dysfunction
- [ ] A local skin infection
- [ ] A type of cancer
- [ ] An allergy
Why: Blood pressure falls and organs fail.

### What is the difference between acute and chronic inflammation?
- [x] Acute is short and protective; chronic persists and causes damage
- [ ] They are the same
- [ ] Chronic is short
- [ ] Acute causes fibrosis
Why: Chronic inflammation drives many diseases.

### What are foam cells?
- [x] Macrophages filled with oxidised LDL in artery walls
- [ ] Red blood cells
- [ ] Fat cells
- [ ] Bubbles in blood
Why: An early sign of atherosclerosis.

### What does HbA1c measure?
- [x] Average blood glucose over about 3 months
- [ ] Glucose right now
- [ ] Insulin level
- [ ] Haemoglobin amount
Why: Glucose sticks to haemoglobin over a red cell's life.

### What is type 2 diabetes mainly due to?
- [x] Insulin resistance with declining insulin secretion
- [ ] Autoimmune destruction of beta cells
- [ ] An infection
- [ ] A single gene
Why: Linked to obesity and inactivity.

### Why do drug-eluting stents release a drug?
- [x] To stop scar tissue re-narrowing the artery
- [ ] To dissolve cholesterol
- [ ] To kill bacteria
- [ ] To lower blood sugar
Why: Restenosis was a problem with bare-metal stents.

### Which is a risk factor for atherosclerosis?
- [x] Smoking
- [ ] Regular exercise
- [ ] Low LDL cholesterol
- [ ] Low blood pressure
Why: Smoking damages artery walls.

### What is fibrosis?
- [x] Replacement of normal tissue by scar tissue
- [ ] A type of infection
- [ ] Fat build-up
- [ ] Fast healing
Why: A result of chronic inflammation.

### Why are central lines a major infection risk?
- [x] They give bacteria a direct route into the bloodstream and a surface for biofilm
- [ ] They are too short
- [ ] They carry oxygen
- [ ] They are made of metal
Why: Strict aseptic care reduces the risk.

### Which marker rises in inflammation?
- [x] C-reactive protein (CRP)
- [ ] HbA1c
- [ ] Haematocrit
- [ ] Platelet size
Why: Made by the liver in response to cytokines.
