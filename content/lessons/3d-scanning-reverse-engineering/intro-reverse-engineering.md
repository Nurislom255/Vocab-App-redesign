---
title: Introduction to reverse engineering
word: reverse engineering
week: 1
topic: Introduction to reverse engineering
tier: full
minutes: 7
---
## Core idea

**Reverse engineering (RE)** works backwards from a physical object to its design: measure it, capture its geometry digitally, and rebuild a model that can be analysed, modified or manufactured. It's used when drawings are lost, when a part must fit something that already exists, or when organic shapes are easier to sculpt by hand than to model on a screen.

## Industrial uses

- **Spare parts** for old machines whose supplier no longer exists.
- **Legacy data**: creating CAD for parts designed before CAD.
- **Design from physical models**: clay car styling models, hand-carved prototypes.
- **Fit and integration**: designing a bracket to fit an existing engine bay.
- **Inspection**: comparing manufactured parts with CAD (week 12).
- **Medical**: custom prostheses, orthoses and implants from body scans.
- **Heritage**: digitising artefacts and buildings.
- **Competitor analysis** (benchmarking) within the law.

## Legal and IP considerations

Physical access to a part doesn't give you the right to copy it.
- **Patents** protect inventions (~20 years); making, selling or using a patented design without licence infringes, however you obtained it.
- **Registered designs** protect appearance; **copyright** can cover drawings, software and artistic works; **trade marks** protect logos and brand names.
- **Trade secrets** are protected against improper acquisition, but independent reverse engineering of a legitimately bought product is generally lawful in many jurisdictions.
- Contracts and **licence agreements** (EULAs) may forbid reverse engineering.
- Spare-part and **interoperability** exceptions exist in some laws.
Always check ownership, expiry and contracts, and document how you obtained the data. When in doubt, ask legal advice.

## The workflow

1. **Define** the goal: what accuracy, what output (mesh for printing, parametric CAD for manufacturing, inspection report)?
2. **Plan and prepare** the scan (week 3).
3. **Acquire** data: scan or measure (weeks 2, 4, 7).
4. **Process** the point cloud (week 5) and **mesh** it (week 6).
5. **Model**: extract features and rebuild CAD (weeks 9–11).
6. **Verify**: compare the model with the scan (week 12).
7. **Reproduce**: print or machine the part (week 13).
Design intent matters: a worn hole measured at 10.06 mm was probably designed as 10 H7. Good RE recovers the intended design, not the wear.

## Example

A pump impeller for a 1970s plant has no drawings. It's scanned, meshed, rebuilt in CAD with blade surfaces fitted to the scan, compared within ±0.1 mm, and cast from a 3D-printed pattern.

## Recap

- RE: physical object → digital model → analysis, modification, manufacture.
- Uses: spare parts, legacy data, styling, fit, inspection, medical, heritage.
- IP: patents, designs, copyright, trade marks, trade secrets, contracts.
- Workflow: define → plan → acquire → process → mesh → model → verify → reproduce.
- Recover design intent, not wear.

## Check yourself

### Does owning a part give you the right to copy and sell it?
- [x] Not necessarily: patents, designs or contracts may forbid it
- [ ] Yes, always
- [ ] Only if it's old
Why: Check IP and agreements.

### A worn hole measures 10.06 mm. What should the rebuilt model use?
- [x] The likely design value, such as 10 mm with a standard fit
- [ ] 10.06 mm exactly
- [ ] A random value
Why: Recover design intent.

## Final test

### A patent was filed in [[y]] with a [[t]]-year term. In which year does it expire?
Given: y = 1995..2020; t = one of 20
- [x] [[y + t]]
- [ ] [[y + 10]]
- [ ] [[y + 50]]
- [ ] [[y + 70]]
Why: Patents generally last 20 years from filing.

### A measured hole is [[round(b + e, 2)]] mm. Which standard design size is most likely intended?
Given: b = one of 5, 6, 8, 10, 12, 16, 20, 25; e = one of -0.06, -0.04, 0.03, 0.05, 0.07
- [x] [[b]] mm
- [ ] [[round(b + e, 2)]] mm
- [ ] [[b + 1]] mm
- [ ] [[round(b + 2*e, 2)]] mm
Why: Round to the nearest standard size; [[e]] mm is wear or measurement error.

### Reverse engineering a part costs €[[r]] once plus €[[c]] per part. A new OEM spare costs €[[o]]. How many parts until RE pays off?
Given: r = one of 2000, 5000, 8000, 12000; c = one of 40, 80, 150; o = one of 300, 500, 900
- [x] [[ceil(r/(o - c))]] parts
- [ ] [[ceil(r/o)]] parts
- [ ] [[ceil(r/c)]] parts
- [ ] [[ceil((r + c)/o)]] parts
Why: Saving per part €[[o - c]].

### A part's original drawing is [[pick(t, "lost, but the part is unpatented and yours", "protected by a current patent owned by another company", "covered by a licence agreement that forbids reverse engineering", "a historic artefact you're digitising for a museum with its permission")]]. Is reverse engineering it to make copies for sale likely acceptable?
Given: t = 0..3
- [x] [[pick(t, "Yes, generally acceptable", "No, it would infringe the patent", "No, it would breach the contract", "Only for the museum's agreed purposes")]]
- [ ] [[pick(t, "No, it would infringe the patent", "Yes, generally acceptable", "Yes, generally acceptable", "Yes, sell copies freely")]]
- [ ] [[pick(t, "No, it would breach the contract", "Only for the museum's agreed purposes", "No, it would infringe the patent", "No, it would infringe the patent")]]
Why: Check rights and agreements first.

### A scan takes [[s]] h, processing [[p]] h, CAD modelling [[m]] h and verification [[v]] h at €[[r]]/h. What does the RE job cost?
Given: s = one of 1, 2, 4; p = one of 2, 3, 6; m = one of 8, 16, 24, 40; v = one of 1, 2, 3; r = one of 50, 75, 90
- [x] €[[(s + p + m + v)*r]]
- [ ] €[[m*r]]
- [ ] €[[(s + p + m + v) + r]]
- [ ] €[[(s + m)*r]]
Why: Total [[s + p + m + v]] h.

### What is reverse engineering?
- [x] Working back from a physical object to its design data
- [ ] Designing from scratch
- [ ] Running a machine backwards
- [ ] Recycling parts
Why: Measure, capture, rebuild.

### Why might a company reverse engineer a 50-year-old part?
- [x] Drawings are lost and the supplier no longer exists
- [ ] To make it heavier
- [ ] It's always cheaper than buying
- [ ] To avoid maintenance
Why: Spare parts.

### What do patents protect?
- [x] Inventions, for a limited time
- [ ] Logos
- [ ] Books only
- [ ] Nothing
Why: Typically 20 years.

### What does a registered design protect?
- [x] A product's appearance
- [ ] Its function
- [ ] Its software
- [ ] Its brand name
Why: Shape, pattern, ornament.

### What is design intent?
- [x] The original designer's intended geometry and dimensions, not the worn or imperfect part
- [ ] The scanner settings
- [ ] The colour
- [ ] The patent
Why: Rebuild the design, not the defects.

### Name a medical use of reverse engineering.
- [x] Custom prostheses from body scans
- [ ] Pill manufacturing
- [ ] Hospital billing
- [ ] Sterilisation
Why: Fits the individual patient.

### What is the first step of the RE workflow?
- [x] Define the goal, required accuracy and output
- [ ] Buy a scanner
- [ ] Print the part
- [ ] Mesh the data
Why: Everything else depends on it.

### Why document how you obtained the data?
- [x] To show the work was lawful if challenged
- [ ] For decoration
- [ ] It's never useful
- [ ] To slow the project
Why: IP disputes.

### What can a licence agreement do?
- [x] Forbid reverse engineering of a product
- [ ] Make patents expire
- [ ] Grant copyright to the buyer
- [ ] Nothing
Why: Contract terms bind the user.

### Why is RE used in car styling?
- [x] Designers sculpt clay models, which are scanned into CAD
- [ ] Cars have no drawings
- [ ] To copy competitors
- [ ] For crash tests
Why: Physical design to digital.
