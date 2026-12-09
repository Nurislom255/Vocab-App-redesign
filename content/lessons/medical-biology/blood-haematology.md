---
title: Blood and haematology
word: haematocrit
week: 13
topic: Blood and haematology
tier: full
minutes: 7
---
## Core idea

Blood carries oxygen, nutrients, hormones, heat and immune cells, and seals leaks by clotting. A **full blood count** is the most common lab test, and many devices handle blood: dialysers, oxygenators, blood analysers, stents. Getting it wrong means clotting or damaged cells.

## Composition

An adult has about **5 L** of blood (≈ 7 % of body mass).

- **Plasma** (~55 %): water with proteins (albumin, clotting factors, antibodies), glucose, ions, hormones.
- **Red blood cells** (erythrocytes, ~45 %): biconcave discs, no nucleus, full of **haemoglobin**; live ~120 days. About 5 × 10¹² per litre.
- **White blood cells** (leukocytes, < 1 %): 4–11 × 10⁹/L; neutrophils, lymphocytes, monocytes, eosinophils, basophils.
- **Platelets** (thrombocytes): cell fragments, 150–400 × 10⁹/L; start clotting.

**Haematocrit** (Hct) is the fraction of blood volume that is red cells: about 0.40–0.50 in men, 0.36–0.46 in women. **Anaemia** is low haemoglobin (< ~130 g/L men, < ~120 women).

## Oxygen transport

Each haemoglobin molecule carries up to 4 O₂. Fully saturated, 1 g Hb carries about **1.34 mL O₂**. Oxygen content ≈ 1.34 × Hb (g/dL) × SaO₂ mL per dL (plus a little dissolved). A **pulse oximeter** estimates SaO₂ from red and infrared light absorption.

## Clotting (haemostasis)

1. **Vascular spasm**: the vessel narrows.
2. **Platelet plug**: platelets stick to exposed collagen and to each other.
3. **Coagulation cascade**: clotting factors activate each other; **thrombin** converts fibrinogen to **fibrin**, a mesh that traps cells.

Needs **calcium** (citrate or EDTA blood tubes stop clotting by binding it). **Anticoagulants**: heparin (used in dialysis circuits), warfarin, newer oral drugs. Blood on artificial surfaces tends to clot, so devices use heparin coatings and smooth flow.

## Blood groups

Red cells carry **A**, **B**, both or neither antigens; plasma holds antibodies against the ones you lack. **Rh** (D) is the other key antigen.

- Group O⁻ red cells: **universal donor**. AB⁺: **universal recipient** (for red cells).
- Typing (lab): mix blood with anti-A, anti-B, anti-D sera; **agglutination** means the antigen is present.

## Blood smear (lab)

A drop of blood spread thin, stained (Wright/Giemsa), viewed at 1000× under oil: check cell shapes, count white-cell types (a differential), spot abnormal cells (sickle cells, leukaemia blasts).

## Example

Hb 150 g/L (15 g/dL), SaO₂ 98 %: O₂ content ≈ 1.34 × 15 × 0.98 ≈ 19.7 mL/dL. With cardiac output 5 L/min (50 dL), oxygen delivery ≈ 985 mL/min.

## Recap

- Plasma 55 %, red cells 45 %, white cells and platelets.
- Hct = red cell fraction; O₂ content ≈ 1.34 × Hb × SaO₂.
- Clotting: spasm, platelet plug, fibrin; calcium needed; heparin on devices.
- ABO and Rh; O⁻ universal donor, AB⁺ universal recipient.

## Check yourself

### Which cells start blood clotting?
- [ ] Red blood cells
- [x] Platelets
- [ ] Lymphocytes
Why: They form the first plug.

### Blood agglutinates with anti-A only. What group is it?
- [x] A
- [ ] B
- [ ] AB
Why: A antigen present, B absent.

## Final test

### A [[V]] mL blood sample is centrifuged; red cells occupy [[r]] mL. What is the haematocrit?
Given: V = one of 8, 10, 12; r = 3..6
- [x] [[round(r/V, 2)]]
- [ ] [[round((V - r)/V, 2)]]
- [ ] [[r]]
- [ ] [[round(V/r, 2)]]
Why: $[[r]] / [[V]] = [[round(r/V, 2)]]$.

### Hb = [[h]] g/dL and SaO₂ = [[s]] %. What is the oxygen content (bound O₂)?
Given: h = 7..18; s = 80..100 step 2
- [x] [[round(1.34*h*s/100, 1)]] mL/dL
- [ ] [[round(1.34*h, 1)]] mL/dL
- [ ] [[round(h*s/100, 1)]] mL/dL
- [ ] [[round(1.34*s, 1)]] mL/dL
Why: $1.34 \times [[h]] \times [[s/100]] \approx [[round(1.34*h*s/100, 1)]]$ mL/dL.

### A person has [[V]] L of blood with Hct [[H]]. What volume is plasma?
Given: V = one of 4, 4.5, 5, 5.5, 6; H = one of 0.36, 0.4, 0.42, 0.45, 0.48
- [x] [[round(V*(1 - H), 2)]] L
- [ ] [[round(V*H, 2)]] L
- [ ] [[V]] L
- [ ] [[round(V*(1 - H)/2, 2)]] L
Why: $[[V]] \times (1 - [[H]]) = [[round(V*(1 - H), 2)]]$ L.

### Can a group [[pick(d, "O⁻", "A⁺", "B⁻", "AB⁺", "O⁺", "A⁻")]] donor give red cells to a group [[pick(r, "O⁻", "A⁺", "B⁺", "AB⁺", "AB⁻", "A⁻")]] patient?
Given: d = 0..5; r = 0..5; dA = pick(d, 0, 1, 0, 1, 0, 1); dB = pick(d, 0, 0, 1, 1, 0, 0); dD = pick(d, 0, 1, 0, 1, 1, 0); rA = pick(r, 0, 1, 0, 1, 1, 1); rB = pick(r, 0, 0, 1, 1, 1, 0); rD = pick(r, 0, 1, 1, 1, 0, 0)
- [x] [[if(dA <= rA and dB <= rB and dD <= rD, "Yes", "No")]]
- [ ] [[if(dA <= rA and dB <= rB and dD <= rD, "No", "Yes")]]
- [ ] Only after warming the blood
Why: The donor's cells must carry no antigen the patient lacks.

### A full blood count shows [[pick(t, "Hb 95 g/L", "WBC 18 × 10⁹/L", "platelets 60 × 10⁹/L", "WBC 2.5 × 10⁹/L", "platelets 600 × 10⁹/L", "Hb 145 g/L, WBC 7 × 10⁹/L")]]. What does it suggest?
Given: t = 0..5
- [x] [[pick(t, "Anaemia", "Raised white count, e.g. infection", "Low platelets: bleeding risk", "Low white count: infection risk", "High platelets: clotting risk", "Normal values")]]
- [ ] [[pick(t, "Normal values", "Anaemia", "High platelets: clotting risk", "Raised white count, e.g. infection", "Low platelets: bleeding risk", "Anaemia")]]
- [ ] [[pick(t, "Raised white count, e.g. infection", "Low platelets: bleeding risk", "Normal values", "Anaemia", "Normal values", "Low white count: infection risk")]]
Why: Normal: Hb 120–170 g/L, WBC 4–11, platelets 150–400 × 10⁹/L.

### What fraction of blood is plasma?
- [x] About 55 %
- [ ] About 10 %
- [ ] About 90 %
- [ ] About 45 %
Why: Red cells make up most of the rest.

### Why do red blood cells have no nucleus?
- [x] More room for haemoglobin and a flexible shape
- [ ] They are bacteria
- [ ] They divide constantly
- [ ] They are dead
Why: They squeeze through capillaries.

### How long do red blood cells live?
- [ ] 1 day
- [ ] 1 week
- [x] About 120 days
- [ ] For life
Why: Old ones are removed by the spleen.

### What does thrombin do?
- [x] Converts fibrinogen to fibrin
- [ ] Carries oxygen
- [ ] Makes antibodies
- [ ] Dissolves clots
Why: Fibrin forms the clot mesh.

### Why do EDTA and citrate tubes stop blood clotting?
- [x] They bind calcium, which clotting needs
- [ ] They kill platelets
- [ ] They dilute the blood
- [ ] They heat it
Why: No calcium, no cascade.

### Why is heparin used in dialysis circuits?
- [x] Blood tends to clot on artificial surfaces
- [ ] It cleans the filter
- [ ] It adds oxygen
- [ ] It sterilises the blood
Why: An anticoagulant.

### Who is the universal red cell donor?
- [x] O⁻
- [ ] AB⁺
- [ ] A⁺
- [ ] B⁻
Why: No A, B or D antigens.

### How does a pulse oximeter work?
- [x] It compares absorption of red and infrared light by oxygenated and deoxygenated haemoglobin
- [ ] It takes a blood sample
- [ ] It measures temperature
- [ ] It listens to the heart
Why: They absorb the two wavelengths differently.

### What is a blood smear used for?
- [x] Looking at cell shapes and counting white-cell types
- [ ] Measuring glucose
- [ ] Measuring blood pressure
- [ ] Typing DNA
Why: Spots sickle cells and leukaemia.

### How much O₂ can 1 g of fully saturated haemoglobin carry?
- [x] About 1.34 mL
- [ ] About 13.4 mL
- [ ] About 0.134 mL
- [ ] About 134 mL
Why: Four O₂ per haemoglobin molecule.
