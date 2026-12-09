---
title: Regulation, safety and ethics
word: medical device
week: 14
topic: Regulation, safety and ethics
tier: full
minutes: 6
---
## Core idea

A faulty **medical device** can injure or kill, so no device reaches patients until a regulator agrees that its benefits outweigh its risks. The stricter the risk, the stricter the rules. Engineers must also protect patients' rights and data.

## Device classes

Regulators group devices by risk:

| Class (US FDA) | Risk | Examples | Typical route |
|---|---|---|---|
| I | low | bandages, tongue depressors | general controls |
| II | moderate | blood-pressure cuffs, infusion pumps | 510(k): show it is like an approved device |
| III | high | pacemakers, heart valves | PMA: full clinical evidence |

The EU uses classes I, IIa, IIb and III and the **CE marking**, granted after a **notified body** checks the device (except low-risk class I).

## Clinical trials

New high-risk devices are tested in people in stages: a small **feasibility** study for safety, then a larger **pivotal** trial for effectiveness, often **randomised** against standard care. After approval, **post-market surveillance** watches for problems in real use, and faulty devices are **recalled**.

## Safety engineering

**Risk management** (ISO 14971) lists hazards, estimates how likely and how severe each is, and reduces the risk by design first, then by protective features, then by warnings. Quality systems (ISO 13485) make sure every device is built and tested the same way.

## Ethics and data

- **Informed consent**: trial participants understand the risks and agree freely; they can leave at any time.
- An ethics committee must approve every trial.
- **Patient data privacy**: health data is sensitive. Laws such as HIPAA (US) and GDPR (EU) require consent, secure storage, and removing names and IDs (**anonymisation**) before data is shared for research.

## Example

A new wearable ECG patch that alerts doctors to dangerous rhythms is a moderate-to-high-risk device. The team runs a risk analysis, tests it in a clinical study with informed consent, stores data encrypted and pseudonymised, applies for approval, and keeps monitoring complaints after launch.

## Recap

- Devices are classed by risk; higher class, more evidence.
- FDA: 510(k) for most class II, PMA for class III. EU: CE marking.
- Trials: feasibility → pivotal → post-market surveillance.
- Risk management, informed consent, ethics approval, data privacy.

## Check yourself

### Which FDA class is a pacemaker?
- [ ] Class I
- [ ] Class II
- [x] Class III
Why: Life-sustaining implants are high risk.

### What is informed consent?
- [x] A participant understands the risks and freely agrees to take part
- [ ] The regulator's approval letter
- [ ] A doctor's signature on a prescription
Why: It protects participants' autonomy.

## Final test

### Which FDA class fits [[pick(t, "an elastic bandage", "an infusion pump", "an implanted heart valve", "a tongue depressor", "a blood-pressure cuff", "an implanted pacemaker")]]?
Given: t = 0..5
- [x] [[pick(t, "Class I", "Class II", "Class III", "Class I", "Class II", "Class III")]]
- [ ] [[pick(t, "Class II", "Class III", "Class I", "Class III", "Class I", "Class II")]]
- [ ] [[pick(t, "Class III", "Class I", "Class II", "Class II", "Class III", "Class I")]]
Why: Risk to the patient sets the class: [[pick(t, "low", "moderate", "high", "low", "moderate", "high")]].

### A risk analysis rates a hazard's likelihood [[l]] and severity [[s]] (each 1–5). The risk score is their product. Is it acceptable if the limit is [[lim]]?
Given: l = 1..5; s = 1..5; lim = one of 6, 8, 10, 12
- [x] [[if(l*s <= lim, "Yes", "No")]], the score is [[l*s]]
- [ ] [[if(l*s <= lim, "No", "Yes")]], the score is [[l*s]]
- [ ] [[if(l + s <= lim, "Yes", "No")]], the score is [[l + s]]
Why: $[[l]] \times [[s]] = [[l*s]]$, which is [[if(l*s <= lim, "within", "above")]] the limit of [[lim]].

### A trial randomises [[n]] patients equally into device and control groups. How many get the device?
Given: m = 20..300; n = 2*m
- [x] [[m]]
- [ ] [[n]]
- [ ] [[m/2]]
- [ ] [[n + m]]
Why: Equal groups: $[[n]] / 2 = [[m]]$.

### What comes next after [[pick(t, "a feasibility study shows the device is safe", "a pivotal trial shows the device works", "the device is approved and sold", "post-market data shows many failures")]]?
Given: t = 0..3
- [x] [[pick(t, "A larger pivotal trial for effectiveness", "Applying for approval", "Post-market surveillance", "A recall or safety notice")]]
- [ ] [[pick(t, "Immediate sale", "Another feasibility study only", "Stopping all monitoring", "Nothing; keep selling")]]
- [ ] [[pick(t, "Post-market surveillance", "A recall", "A feasibility study", "Applying for class I")]]
Why: Feasibility → pivotal → approval → surveillance; problems found later can lead to recalls.

### What is the 510(k) route for?
- [x] Showing a moderate-risk device is substantially equivalent to one already approved
- [ ] Approving new high-risk implants
- [ ] Registering bandages only
- [ ] Recalling devices
Why: Most class II devices use it.

### What is a PMA?
- [ ] A low-risk registration
- [x] Premarket approval with full clinical evidence, for class III devices
- [ ] A data privacy law
- [ ] An ethics committee
Why: High-risk devices need the most evidence.

### What does CE marking show?
- [x] A device meets EU requirements and may be sold in the EU
- [ ] US FDA approval
- [ ] That it is free of charge
- [ ] That it is class I only
Why: It is the EU's conformity mark.

### What is post-market surveillance?
- [ ] Testing before approval
- [x] Monitoring a device's safety after it is on sale
- [ ] Advertising
- [ ] Designing the device
Why: Rare problems often only appear in large real-world use.

### What is a recall?
- [x] Removing or correcting a faulty device on the market
- [ ] A clinical trial
- [ ] A design review
- [ ] A patent
Why: It protects patients when a defect is found.

### In risk management, what is the preferred first way to reduce a risk?
- [ ] Add a warning label
- [x] Change the design so the hazard can't occur
- [ ] Train users
- [ ] Ignore it if rare
Why: Inherent safety by design comes before protection and warnings.

### Who must approve a clinical trial before it starts?
- [x] An ethics committee
- [ ] The device's marketing team
- [ ] The patients' employers
- [ ] No one
Why: Independent review protects participants.

### What does anonymisation do?
- [ ] Encrypts the device
- [x] Removes names and identifiers from patient data
- [ ] Deletes all data
- [ ] Publishes the data
Why: Shared research data shouldn't identify people.

### Which law protects personal data in the EU?
- [ ] HIPAA
- [x] GDPR
- [ ] FDA
- [ ] ISO 14971
Why: HIPAA is the US health-privacy law.

### What does ISO 14971 cover?
- [x] Risk management for medical devices
- [ ] Data privacy
- [ ] Building codes
- [ ] Drug prices
Why: It is the standard for identifying and controlling device risks.

### Can a trial participant leave the study at any time?
- [x] Yes
- [ ] Only with the sponsor's permission
- [ ] No, once enrolled they must stay
- [ ] Only after six months
Why: Freedom to withdraw is part of informed consent.

### What does ISO 13485 cover?
- [ ] Data privacy
- [x] Quality management systems for making medical devices
- [ ] Device classes
- [ ] Clinical trial ethics
Why: It makes sure every device is built and tested consistently.
