---
title: Mass properties and model checking
word: centre of mass
week: 8
topic: Mass properties and model checking
tier: full
minutes: 6
---
## Core idea

A CAD model is not just a shape: once a **material** is assigned, the software knows its mass, **centre of mass** and moments of inertia. Engineers use these numbers constantly: will a prosthetic foot feel too heavy, will a handheld device tip over, how much material will a print use? Before trusting the numbers, the model must be checked for errors.

## Assigning material

Pick a material from the library (aluminium 6061, ABS, titanium Ti-6Al-4V, PLA…). It sets density, plus elastic modulus and strength for simulation later. Mass = density × volume. Watch units: steel ≈ 7.85 g/cm³ = 7850 kg/m³ = 0.00785 g/mm³.

## Mass properties

The **mass properties** tool reports:

- **Volume** and **surface area** (area matters for coating and painting).
- **Mass**.
- **Centre of mass** (x̄, ȳ, z̄) relative to the origin or a chosen coordinate system.
- **Moments of inertia**: resistance to rotation, important for moving parts and limbs.

For composite shapes, the centre of mass is the mass-weighted average of the parts' centres:
$$\bar{x} = \frac{\sum m_i x_i}{\sum m_i}$$

## Measure tool

**Measure** picks entities and reports distances, angles, radii, arc lengths and areas: check a clearance, a hole spacing or a wall thickness without adding dimensions.

## Checking the model

- **Rebuild errors**: features shown with red/yellow flags after an edit; read the message, usually a missing reference (a face that was deleted or changed).
- **Dangling** sketches or dimensions that lost their geometry.
- **Geometry check**: finds invalid faces, gaps and zero-thickness geometry that break meshing and printing.
- **Thickness analysis**: finds walls too thin to print or mould.
- Keep the tree tidy: name key features, group them in folders.

## Example

A titanium (4.43 g/cm³) bone plate has volume 4.2 cm³: mass = 18.6 g. A prosthetic hand assembly reports a centre of mass 60 mm from the wrist; moving the battery closer to the wrist shifts it to 45 mm, so it feels lighter to the user even though the mass is the same.

## Recap

- Material sets density; mass = ρ × V; check units.
- Mass properties: volume, area, mass, centre of mass, inertia.
- Composite centre of mass = Σmx / Σm.
- Fix rebuild errors; run geometry and thickness checks.

## Check yourself

### What must you assign before CAD reports a correct mass?
- [x] A material (density)
- [ ] A colour
- [ ] A drawing
Why: Mass = density × volume.

### What does a rebuild error usually mean?
- [ ] The file is too big
- [x] A feature lost a reference it depends on
- [ ] The material is missing
Why: An earlier face or edge changed or vanished.

## Final test

### A part has volume [[V]] cm³ and is made of [[pick(j, "aluminium (2.70 g/cm³)", "steel (7.85 g/cm³)", "titanium (4.43 g/cm³)", "ABS (1.04 g/cm³)", "PLA (1.24 g/cm³)")]]. What is its mass?
Given: V = 2..60; j = 0..4; r = pick(j, 2.70, 7.85, 4.43, 1.04, 1.24)
- [x] [[round(r*V, 1)]] g
- [ ] [[round(V/r, 1)]] g
- [ ] [[V]] g
- [ ] [[round(r*V*10, 0)]] g
Why: $[[r]] \times [[V]] = [[round(r*V, 1)]]$ g.

### Two parts: [[m1]] g with centre at x = [[x1]] mm, and [[m2]] g at x = [[x2]] mm. Where is the combined centre of mass?
Given: m1 = 10..100 step 10; m2 = 10..100 step 10; x1 = 0..50 step 10; x2 = 60..200 step 10
- [x] x = [[round((m1*x1 + m2*x2)/(m1 + m2), 1)]] mm
- [ ] x = [[round((x1 + x2)/2, 1)]] mm
- [ ] x = [[round((m1*x2 + m2*x1)/(m1 + m2), 1)]] mm
- [ ] x = [[round((m1*x1 + m2*x2)/100, 1)]] mm
Why: $\bar x = ([[m1]] \cdot [[x1]] + [[m2]] \cdot [[x2]])/([[m1 + m2]]) \approx [[round((m1*x1 + m2*x2)/(m1 + m2), 1)]]$ mm.

### A part is [[V]] mm³ of steel (0.00785 g/mm³). What is its mass?
Given: V = 1000..50000 step 1000
- [x] [[round(V*0.00785, 1)]] g
- [ ] [[round(V*7.85, 0)]] g
- [ ] [[round(V/7.85, 1)]] g
- [ ] [[round(V*0.785, 1)]] g
Why: $[[V]] \times 0.00785 = [[round(V*0.00785, 1)]]$ g.

### A print uses [[V]] cm³ of PLA (1.24 g/cm³), and filament costs [[c]] per kg. What does the material cost?
Given: V = 10..400 step 10; c = 15..40 step 5
- [x] [[round(V*1.24/1000*c, 2)]]
- [ ] [[round(V*c/1000, 2)]]
- [ ] [[round(V*1.24*c, 2)]]
- [ ] [[round(V/1.24/1000*c, 2)]]
Why: Mass = [[round(V*1.24, 1)]] g = [[round(V*1.24/1000, 3)]] kg; × [[c]] = [[round(V*1.24/1000*c, 2)]].

### A [[L]] mm long handle of [[m]] g has a [[M]] g weight added at its far end. How far from the near end is the centre of mass? (Handle's own centre at its middle.)
Given: L = 100..300 step 20; m = 20..100 step 10; M = 10..200 step 10
- [x] [[round((m*L/2 + M*L)/(m + M), 1)]] mm
- [ ] [[L/2]] mm
- [ ] [[L]] mm
- [ ] [[round((m*L/2 + M*L)/m, 1)]] mm
Why: $([[m]] \times [[L/2]] + [[M]] \times [[L]])/([[m + M]]) \approx [[round((m*L/2 + M*L)/(m + M), 1)]]$ mm.

### What does mass properties report?
- [x] Volume, surface area, mass, centre of mass and moments of inertia
- [ ] Only the colour
- [ ] Stresses
- [ ] Tool paths
Why: Stress needs simulation.

### What do moments of inertia describe?
- [x] Resistance to rotational acceleration
- [ ] Resistance to corrosion
- [ ] Surface roughness
- [ ] Melting point
Why: Important for limbs and moving parts.

### What is the Measure tool for?
- [x] Checking distances, angles and areas without adding dimensions
- [ ] Assigning materials
- [ ] Fixing errors
- [ ] Making drawings
Why: Quick checks during design.

### What does a geometry check find?
- [x] Invalid faces, gaps and zero-thickness geometry
- [ ] Spelling mistakes
- [ ] Missing materials only
- [ ] Wrong colours
Why: These break meshing and printing.

### What is thickness analysis used for?
- [x] Finding walls too thin (or thick) to manufacture
- [ ] Measuring weight
- [ ] Measuring draft
- [ ] Checking mates
Why: Thin walls fail in printing and moulding.

### Why does surface area matter?
- [x] It sets the amount of coating, paint or plating needed
- [ ] It sets the mass
- [ ] It sets the strength
- [ ] It never matters
Why: Coatings are priced by area.

### How do you usually fix a rebuild error?
- [ ] Delete the whole tree
- [x] Edit the failing feature and re-select its missing reference
- [ ] Change the material
- [ ] Save as STL
Why: The message tells you what's missing.

### Why can moving a battery change how heavy a prosthetic hand feels?
- [x] It moves the centre of mass, changing the moment about the wrist
- [ ] It changes the total mass
- [ ] It changes the material
- [ ] It doesn't
Why: Moment = weight × distance.

### What is 7.85 g/cm³ in kg/m³?
- [ ] 7.85
- [ ] 785
- [x] 7850
- [ ] 78,500
Why: ×1000.

### Why name key features in the tree?
- [x] So you and others can find and edit them quickly
- [ ] It changes their geometry
- [ ] CAD requires it
- [ ] It makes the file smaller
Why: A tidy tree is easier to maintain.
