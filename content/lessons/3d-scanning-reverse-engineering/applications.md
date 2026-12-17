---
title: Applications of scanning and reverse engineering
word: digital twin
week: 14
topic: Applications
tier: full
minutes: 7
---
## Core idea

The scan → process → model → verify → make chain is used far beyond copying parts. Each field has its own accuracy needs, data formats and constraints. Knowing them helps you plan a project and pick tools.

## Spare parts and maintenance

Old machines, discontinued products and imported equipment often lack drawings. RE produces drawings and models for **spare parts** (gears, impellers, castings), reducing downtime. Combined with additive manufacturing, it enables **on-demand** or **digital inventory**: store the file, print when needed. Always check IP (week 1).

## Quality control and production

- **First-article inspection** and routine checks with colour maps (week 12).
- **Tool and die** repair: scan worn dies, compare with CAD, plan welding and re-machining.
- **Assembly and fit**: scanning as-built structures (aircraft fuselages, ship blocks) to adapt mating parts.
- **Digital twins**: scanned as-built geometry of plants and machines kept up to date for planning and simulation.

## Heritage and culture

Museums scan statues, artefacts and buildings to archive, study, restore and share them (online, VR). Photogrammetry and long-range laser scanning dominate; texture and colour matter as much as geometry. Replicas protect fragile originals. Respect ownership, cultural sensitivity and access rights.

## Medical

- **Prosthetics and orthotics**: scan a residual limb or foot, design a socket or insole, print it; better fit, faster.
- **Dental**: intraoral scanners → crowns, aligners milled or printed.
- **Surgical planning**: CT/MRI → 3D models of bones; patient-specific guides and implants.
- Hearing-aid shells from ear impressions.
Data is personal health information: privacy, consent and medical device regulations apply.

## Other fields

Automotive styling (clay to CAD), aerospace blade repair, forensics, film and games (character and set capture), architecture (BIM from point clouds), consumer products (ergonomics).

## Choosing tools by application

Accuracy needed vs object size usually decides: µm for dental and precision parts; tenths of mm for most mechanical RE; mm–cm for buildings. Budget, portability, colour and speed follow.

## Example

A hospital scans a residual limb (structured light, 0.1 mm), designs a socket with 3 mm walls and relief areas, prints it in nylon (MJF), and fits it the same week, compared with two weeks for plaster casting.

## Recap

- Spare parts, digital inventory; check IP.
- QC, die repair, as-built fitting, digital twins.
- Heritage: archive, restore, share; texture matters; respect rights.
- Medical: prosthetics, dental, surgical guides; privacy and regulation.
- Choose tools by accuracy, size, budget, colour.

## Check yourself

### What is a digital inventory?
- [x] Storing part files and printing parts on demand instead of stocking them
- [ ] A spreadsheet of stock
- [ ] A barcode system
Why: Reduces warehouse costs.

### What extra obligations come with medical scanning?
- [x] Patient privacy, consent and medical device regulations
- [ ] None
- [ ] Only colour accuracy
Why: Health data is sensitive.

## Final test

### A plant stocks [[n]] rarely used spare parts at €[[c]] each per year in storage. Switching [[p]]% to a digital inventory saves how much per year?
Given: n = one of 200, 500, 1200, 3000; c = one of 5, 12, 25, 40; p = one of 20, 40, 60
- [x] €[[n*c*p/100]]
- [ ] €[[n*c]]
- [ ] €[[n*p/100]]
- [ ] €[[round(c*p/100, 2)]]
Why: [[p]]% of [[n]] parts × €[[c]].

### Machine downtime costs €[[d]]/h. A spare takes [[w]] weeks from the OEM but [[r]] days by RE and printing. How much downtime cost does RE save (24 h/day operation)?
Given: d = one of 200, 500, 1000, 2500; w = one of 2, 4, 8; r = one of 2, 3, 5
- [x] €[[(w*7 - r)*24*d]]
- [ ] €[[w*7*24*d]]
- [ ] €[[(w - r)*24*d]]
- [ ] €[[(w*7 - r)*d]]
Why: Saving [[w*7 - r]] days.

### Which accuracy class suits [[pick(t, "a dental crown", "a replacement pump impeller", "a cathedral facade", "a prosthetic socket")]]?
Given: t = 0..3
- [x] [[pick(t, "Micrometres to ~0.02 mm", "~0.05–0.2 mm", "Millimetres to centimetres", "~0.1–0.5 mm")]]
- [ ] [[pick(t, "Millimetres to centimetres", "Micrometres to ~0.02 mm", "~0.05–0.2 mm", "Millimetres to centimetres")]]
- [ ] [[pick(t, "~0.1–0.5 mm", "Millimetres to centimetres", "Micrometres to ~0.02 mm", "Micrometres to ~0.02 mm")]]
Why: Match accuracy to the application.

### Plaster casting a socket takes [[a]] days; scan-and-print takes [[b]] days. For [[n]] patients a year, how many patient-days of waiting are saved?
Given: a = one of 10, 14, 21; b = one of 3, 5, 7; n = one of 50, 120, 300
- [x] [[(a - b)*n]]
- [ ] [[a*n]]
- [ ] [[b*n]]
- [ ] [[a - b]]
Why: [[a - b]] days × [[n]] patients.

### A museum scans [[n]] objects; each takes [[s]] h to capture and [[p]] h to process. How many working days (8 h) is that?
Given: n = one of 50, 120, 400; s = one of 0.5, 1, 2; p = one of 1, 2, 4
- [x] [[round(n*(s + p)/8, 2)]] days
- [ ] [[round(n*s/8, 2)]] days
- [ ] [[n*(s + p)]] days
- [ ] [[round((s + p)/8, 3)]] days
Why: [[n*(s + p)]] h total.

### How does reverse engineering help with tool and die repair?
- [x] Scanning worn dies shows where to add and remove material
- [ ] It replaces the press
- [ ] It removes the need for dies
- [ ] It doesn't
Why: Compare with CAD.

### What is a digital twin?
- [x] A digital model of a real asset kept up to date for planning and simulation
- [ ] A copied part
- [ ] A backup file
- [ ] A twin-screw extruder
Why: Often built from scans.

### Why do museums scan artefacts?
- [x] To archive, study, restore and share them without handling originals
- [ ] To sell copies only
- [ ] To weigh them
- [ ] For security cameras
Why: Preservation and access.

### What is scanned for a custom insole?
- [x] The patient's foot
- [ ] The shoe factory
- [ ] An X-ray only
- [ ] Nothing
Why: Fits the individual.

### What scanners are used in dentistry?
- [x] Intraoral scanners
- [ ] Terrestrial laser scanners
- [ ] Drones
- [ ] CMMs with large probes
Why: Capture teeth directly.

### Why scan as-built aircraft fuselage sections?
- [x] To adapt mating parts to the real geometry for a good fit
- [ ] To repaint them
- [ ] To weigh them
- [ ] It's not done
Why: Large assemblies vary.

### What matters especially for heritage scans?
- [x] Colour texture as well as geometry
- [ ] Only tolerances
- [ ] Only weight
- [ ] Nothing
Why: Appearance is the value.

### How are point clouds used in architecture?
- [x] To build BIM models of existing buildings
- [ ] To design engines
- [ ] To make insoles
- [ ] They're not used
Why: As-built documentation.

### What usually decides which scanner to use?
- [x] Required accuracy versus object size
- [ ] Brand colour
- [ ] Operator height
- [ ] Day of the week
Why: Then budget, portability, colour.

### Why must spare-part reverse engineering consider IP?
- [x] Copying protected designs may infringe patents or designs
- [ ] It doesn't need to
- [ ] Spare parts are always exempt
- [ ] Only for software
Why: Check rights first.
