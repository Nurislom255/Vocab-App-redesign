---
title: Non-traditional machining and CNC
word: EDM
week: 10
topic: Non-traditional machining
tier: full
minutes: 8
---
## Core idea

Some jobs defeat conventional cutting tools: very hard materials, tiny or intricate features, thin fragile parts, or complex shapes in sheet. **Non-traditional processes** remove material with electrical sparks, light, high-pressure water or chemistry instead of a sharp edge. Meanwhile, **CNC** (computer numerical control) has made both conventional and non-traditional machines programmable and repeatable.

## Electrical discharge machining (EDM)

Sparks between an electrode and a conductive workpiece in a **dielectric** fluid melt and vaporise tiny craters.
- **Sinker (ram) EDM**: a shaped graphite or copper electrode sinks its form into the part (mould cavities).
- **Wire EDM**: a moving brass wire (~0.25 mm) cuts profiles through the part (punches, dies, gears).
- Works on any conductive material regardless of hardness. Slow; leaves a thin recast layer. Wire kerf = wire diameter + 2 × spark gap.

## Laser cutting

A focused laser (CO₂ or **fibre**) melts or vaporises the material; assist gas (oxygen for steel: adds heat; nitrogen: clean edges) blows it out. Fast for sheet up to ~25 mm steel; small kerf (~0.1–0.4 mm); heat-affected zone. Also laser marking, drilling, welding.

## Waterjet and abrasive waterjet

Water at up to ~400–600 MPa through a tiny orifice; adding garnet abrasive cuts metals, stone and glass. **No heat-affected zone**, any material, thick sections, but slower and with a slight edge taper.

## Other processes

**Electrochemical machining (ECM)**: anodic dissolution, no tool wear, good for turbine blades. **Chemical milling/etching**: masks and etchant. **Ultrasonic machining**: brittle materials. **Plasma cutting**: thick steel plate, fast, rough edges.

## Introduction to CNC

A computer drives the machine axes from a programme.
- Axes: X, Y, Z (linear), plus A, B, C (rotary) on 4- and 5-axis machines.
- **G-code**: G00 rapid, G01 linear feed, G02/G03 arcs, G90 absolute / G91 incremental; M03 spindle on, M06 tool change, M08 coolant; F feed, S speed, T tool.
- Programmes come from **CAM** software working from the CAD model; simulated to avoid collisions.
- Benefits: repeatability, complex shapes, less skilled operation, quick changeover.

## Example

A 1.2 mm thick 500 mm perimeter part laser cut at 8 m/min takes 0.0625 min = 3.75 s (plus piercing).

## Recap

- EDM: sparks, any conductive material; sinker vs wire; kerf = d + 2 gap.
- Laser: fast sheet cutting, assist gas, HAZ.
- Waterjet: no HAZ, any material, abrasive for metals.
- ECM, chemical, ultrasonic, plasma.
- CNC: axes, G/M codes, CAM.

## Check yourself

### What must a workpiece be for EDM?
- [x] Electrically conductive
- [ ] Soft
- [ ] Transparent
Why: Sparks need a conductive path.

### Which process leaves no heat-affected zone?
- [x] Waterjet
- [ ] Laser
- [ ] Plasma
Why: Cold cutting.

## Final test

### A wire EDM uses a [[d]] mm wire with a spark gap of [[g]] mm. What is the kerf width, and what offset must the path use from the part edge?
Given: d = one of 0.1, 0.2, 0.25, 0.3; g = one of 0.02, 0.025, 0.03, 0.04
- [x] Kerf [[d + 2*g]] mm; offset [[round(d/2 + g, 4)]] mm
- [ ] Kerf [[d]] mm; offset [[d/2]] mm
- [ ] Kerf [[d + g]] mm; offset [[d + g]] mm
- [ ] Kerf [[d + 2*g]] mm; offset [[d + 2*g]] mm
Why: Path is offset by the wire radius plus gap.

### A laser cuts a part with perimeter [[p]] mm at [[v]] m/min, with [[n]] pierces of [[s]] s each. How long does it take?
Given: p = one of 400, 800, 1500, 3000; v = one of 2, 5, 8, 12; n = one of 1, 4, 8, 12; s = one of 0.5, 1, 2
- [x] [[round(p/1000/v*60 + n*s, 2)]] s
- [ ] [[round(p/v*60 + n*s, 0)]] s
- [ ] [[round(p/1000/v*60, 2)]] s
- [ ] [[round(p/1000/v + n*s, 3)]] s
Why: Cutting [[round(p/1000/v*60, 2)]] s plus piercing.

### An EDM removes [[r]] mm³/min. How long does it take to sink a [[a]] × [[b]] × [[c]] mm cavity?
Given: r = one of 20, 50, 100, 200; a = one of 20, 30, 40; b = one of 10, 20, 25; c = one of 5, 8, 12
- [x] [[round(a*b*c/r/60, 3)]] h
- [ ] [[round(a*b*c/r, 1)]] h
- [ ] [[round(a*b*c*r/60, 0)]] h
- [ ] [[round((a + b + c)/r, 3)]] h
Why: Volume [[a*b*c]] mm³.

### In G-code with G90 (absolute), the tool is at X[[x1]]. The next line is G01 X[[x2]] F[[f]]. How far and how long does it move?
Given: x1 = one of 0, 10, 25, 40; x2 = one of 50, 75, 100, 120; f = one of 100, 200, 500
- [x] [[abs(x2 - x1)]] mm in [[round(abs(x2 - x1)/f*60, 2)]] s
- [ ] [[x2]] mm in [[round(x2/f*60, 2)]] s
- [ ] [[x1 + x2]] mm in [[round((x1 + x2)/f*60, 2)]] s
- [ ] [[abs(x2 - x1)]] mm in [[round(abs(x2 - x1)/f, 3)]] s
Why: G90 means X is a position, not a distance.

### What does the G-code [[pick(t, "G00", "G01", "G02", "G91", "M03", "M06")]] do?
Given: t = 0..5
- [x] [[pick(t, "Rapid move", "Linear move at feed", "Clockwise arc", "Incremental positioning", "Spindle on clockwise", "Tool change")]]
- [ ] [[pick(t, "Linear move at feed", "Rapid move", "Incremental positioning", "Clockwise arc", "Tool change", "Spindle on clockwise")]]
- [ ] [[pick(t, "Tool change", "Clockwise arc", "Rapid move", "Spindle on clockwise", "Rapid move", "Linear move at feed")]]
Why: Standard ISO codes.

### Why is EDM useful for hardened tool steel?
- [x] It removes material regardless of hardness
- [ ] It softens the steel first
- [ ] It's faster than milling soft steel
- [ ] It uses diamond tools
Why: Thermal erosion.

### What does a sinker EDM electrode do?
- [x] Sinks its shape into the workpiece as a cavity
- [ ] Cuts a profile with a wire
- [ ] Polishes the part
- [ ] Welds parts
Why: Mould cavities.

### What does oxygen assist gas do in laser cutting steel?
- [x] Burns with the steel, adding heat for faster cutting
- [ ] Prevents all oxidation
- [ ] Cools the lens only
- [ ] Nothing
Why: Nitrogen gives oxide-free edges.

### Why add abrasive to a waterjet?
- [x] To cut hard materials like metal, stone and glass
- [ ] To soften the water
- [ ] To reduce pressure
- [ ] For colour
Why: Pure water cuts soft materials.

### What is electrochemical machining?
- [x] Removing metal by anodic dissolution in an electrolyte
- [ ] Spark erosion
- [ ] Laser melting
- [ ] Abrasive cutting
Why: No tool wear.

### What is plasma cutting good for?
- [x] Fast cutting of thick steel plate
- [ ] Precision micro features
- [ ] Glass
- [ ] Wood
Why: Rougher edges.

### What is CAM?
- [x] Software that generates machine tool paths from a CAD model
- [ ] A cam follower
- [ ] A camera
- [ ] A type of EDM
Why: Computer-aided manufacturing.

### What does a 5-axis machine add?
- [x] Two rotary axes to reach complex surfaces in one set-up
- [ ] Five spindles
- [ ] Five tools at once
- [ ] Five operators
Why: X, Y, Z plus two of A, B, C.

### What is the recast layer in EDM?
- [x] A thin re-solidified layer on the machined surface
- [ ] A coating applied afterwards
- [ ] The electrode wear
- [ ] Dielectric residue
Why: May need removing for fatigue parts.

### What is a benefit of CNC?
- [x] Repeatable, complex machining with quick changeover
- [ ] No programming needed
- [ ] No tooling needed
- [ ] Always cheaper for one part
Why: Programme once, run many.
