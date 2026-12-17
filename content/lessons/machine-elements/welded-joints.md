---
title: Welded joints
word: fillet weld
week: 8
topic: Welded joints
tier: full
minutes: 8
---
## Core idea

Welding fuses parts into one, making strong, tight joints cheaply. But welds contain residual stresses, changed metal near the joint (the **heat-affected zone**) and geometric notches, so they are a common place for fatigue failure. Design checks the weld's **throat** stress and, for cycling loads, uses fatigue classes for the joint detail.

## Weld types

- **Butt (groove) welds**: join plates edge to edge; a full-penetration butt weld is as strong as the plate in static loading.
- **Fillet welds**: triangular welds in a corner (T-joints, lap joints): the most common. Size is the **leg** h; the weakest section is the **throat** t = 0.707·h (for equal legs at 45°).
- Symbols on drawings show type, size, length and side.

## Stress in fillet welds

- **Parallel or transverse loading** (simplified, conservative): shear on the throat area: τ = F / (0.707·h·l), where l is the total weld length. Compare with allowable shear, e.g. 0.30 × electrode ultimate strength (AISC), or 0.577 S_y/n.
- **Torsion** on a weld group (load offset from the centroid): primary shear τ' = V/A plus secondary shear τ'' = M·r/J, with J = 0.707 h·J_u (unit polar moment of the weld line pattern). Add the two vectorially at the most stressed point.
- **Bending**: σ = M·c/(0.707 h·I_u), using the unit second moment I_u of the weld pattern from tables.

## Fatigue of welds

Welds have built-in stress concentrations and tensile residual stresses near yield, so **mean stress matters little**: design standards (Eurocode 3, IIW) use **stress range** Δσ and **detail categories** (e.g. FAT 71 = 71 MPa range at 2 million cycles). Life N = 2×10⁶ · (FAT/Δσ)³ for the usual slope m = 3. Improvements: grinding the weld toe, shot peening, placing welds away from high-stress areas.

## Weld quality

Defects: porosity, slag, lack of fusion, cracks, undercut. Inspected visually and by dye penetrant, magnetic particle, ultrasonic or radiographic testing.

## Example

Two fillet welds, each 50 mm long with 6 mm legs, carry 40 kN: τ = 40 000/(0.707·6·100) = 94.3 MPa. With an allowable of 0.30 × 480 MPa (E48 electrode) = 144 MPa, n = 1.53.

## Recap

- Butt welds (full penetration = plate strength) and fillet welds (throat 0.707h).
- τ = F/(0.707 h l); weld groups: τ' = V/A plus τ'' = Mr/J.
- Weld fatigue: stress range, FAT classes, N = 2×10⁶ (FAT/Δσ)³; mean stress matters little.
- Defects and NDT methods.

## Check yourself

### What is the throat of a 45° fillet weld with leg h?
- [x] 0.707h
- [ ] h
- [ ] 1.414h
Why: The shortest distance from root to face.

### Why does mean stress matter little in weld fatigue design?
- [x] Tensile residual stresses near yield already exist in the weld
- [ ] Welds have no mean stress
- [ ] Welds don't fatigue
Why: So codes use stress range.

## Final test

### Fillet welds with [[h]] mm legs and total length [[l]] mm carry [[f]] kN. What is the throat shear stress?
Given: h = one of 4, 5, 6, 8, 10; l = one of 60, 100, 150, 200, 300; f = one of 20, 40, 60, 100
- [x] [[round(f*1000/(0.707*h*l), 2)]] MPa
- [ ] [[round(f*1000/(h*l), 2)]] MPa
- [ ] [[round(f*1000/(1.414*h*l), 2)]] MPa
- [ ] [[round(f/(0.707*h*l), 4)]] MPa
Why: τ = F/(0.707 h l).

### A load of [[f]] kN must be carried by fillet welds with [[h]] mm legs. The allowable shear is [[a]] MPa. What total weld length is needed?
Given: f = one of 30, 50, 80, 120; h = one of 5, 6, 8; a = one of 100, 120, 144
- [x] [[round(f*1000/(0.707*h*a), 1)]] mm
- [ ] [[round(f*1000/(h*a), 1)]] mm
- [ ] [[round(f*1000*0.707/(h*a), 1)]] mm
- [ ] [[round(f/(0.707*h*a), 4)]] mm
Why: l = F/(0.707 h τ_allow).

### A weld detail has FAT [[fat]] (MPa at 2 × 10⁶ cycles, slope 3). The stress range is [[ds]] MPa. What is the predicted life?
Given: fat = one of 50, 63, 71, 80, 90; ds = one of 40, 60, 80, 100, 120
- [x] [[round(2*(fat/ds)^3, 3)]] million cycles
- [ ] [[round(2*fat/ds, 3)]] million cycles
- [ ] [[round(2*(ds/fat)^3, 3)]] million cycles
- [ ] [[round(2*(fat/ds)^5, 3)]] million cycles
Why: N = 2×10⁶ (FAT/Δσ)³.

### A weld group has throat area [[a]] mm². It carries a shear of [[v]] kN plus a moment causing secondary shear of [[s]] MPa at the critical point, at right angles to the primary shear. What is the resultant shear?
Given: a = one of 500, 800, 1000, 1500; v = one of 10, 20, 30, 40; s = one of 15, 25, 40, 60
- [x] [[round(sqrt((v*1000/a)^2 + s^2), 2)]] MPa
- [ ] [[round(v*1000/a + s, 2)]] MPa
- [ ] [[round(v*1000/a, 2)]] MPa
- [ ] [[s]] MPa
Why: Primary τ' = [[round(v*1000/a, 2)]] MPa; perpendicular components add as √(τ'² + τ''²).

### A weld's stress is [[t]] MPa and the electrode strength is [[e]] MPa. With allowable shear = 0.30 × electrode strength, what is the factor of safety?
Given: t = one of 50, 80, 100, 120; e = one of 420, 480, 550
- [x] [[round(0.3*e/t, 3)]]
- [ ] [[round(e/t, 3)]]
- [ ] [[round(0.577*e/t, 3)]]
- [ ] [[round(t/(0.3*e), 3)]]
Why: Allowable [[0.3*e]] MPa ÷ [[t]].

### What is the heat-affected zone?
- [x] Base metal near the weld whose structure was changed by heat
- [ ] The weld metal itself
- [ ] The electrode
- [ ] The area that is never heated
Why: It may be harder or weaker.

### What is a full-penetration butt weld's static strength?
- [x] About equal to the plate it joins
- [ ] Half the plate strength
- [ ] Twice the plate strength
- [ ] Zero
Why: The weld fuses the full thickness.

### What is FAT 71?
- [x] A weld detail category with a 71 MPa stress range at 2 million cycles
- [ ] A weld size
- [ ] An electrode type
- [ ] A test method
Why: Used in Eurocode 3 and IIW.

### Which weld defect is a groove melted into the base metal at the weld toe?
- [x] Undercut
- [ ] Porosity
- [ ] Slag inclusion
- [ ] Lack of fusion
Why: It acts as a notch.

### How can the fatigue strength of a weld be improved?
- [x] Grinding the weld toe or shot peening
- [ ] Adding more weld passes randomly
- [ ] Painting it
- [ ] Increasing mean stress
Why: Removes notches and adds compressive stress.

### Which NDT method uses sound waves to find internal weld defects?
- [x] Ultrasonic testing
- [ ] Dye penetrant
- [ ] Visual inspection
- [ ] Magnetic particle
Why: Reflections reveal flaws.

### What is a fillet weld?
- [x] A triangular weld joining two surfaces at an angle, e.g. in a T-joint
- [ ] A weld along plate edges in line
- [ ] A spot weld
- [ ] A bolted joint
Why: The most common weld type.

### Why use the throat rather than the leg to compute stress?
- [x] The throat is the smallest section and the likely failure plane
- [ ] It's larger and safer
- [ ] Codes ignore the throat
- [ ] The leg is unknown
Why: Conservative and standard.

### What are secondary shear stresses in a weld group?
- [x] Shear caused by a moment when the load is offset from the weld centroid
- [ ] Shear from axial loads
- [ ] Residual stresses
- [ ] Thermal stresses
Why: τ'' = Mr/J.

### What is porosity in a weld?
- [x] Gas bubbles trapped in the weld metal
- [ ] A crack
- [ ] Too much penetration
- [ ] Excess reinforcement
Why: Reduces strength and fatigue life.
