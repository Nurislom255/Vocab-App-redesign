---
title: Geometric tolerances (GD&T)
word: datum
week: 7
topic: Geometric tolerances
tier: full
minutes: 9
---
## Core idea

Size tolerances alone don't control shape. A shaft can be the right diameter everywhere and still be bent, oval or off-centre. **Geometric dimensioning and tolerancing (GD&T)** (ISO 1101, ASME Y14.5) adds tolerances for **form**, **orientation**, **location** and **runout**, each defining a **tolerance zone** the feature must lie within, usually relative to **datums**.

## The feature control frame

A box on the drawing: [symbol | tolerance (Ø if cylindrical zone) | modifiers | datum A | B | C]. E.g. "⌖ Ø0.1 Ⓜ A B C": position within a Ø0.1 cylinder at maximum material condition, relative to datums A, B and C.

**Datums** are reference features (a flat face, a hole) from which others are measured. In inspection they are simulated by surface plates, mandrels and fixtures: primary datum (3 points of contact), secondary (2), tertiary (1): the **3-2-1** principle.

## Form (no datum)

- **Flatness**: all points between two parallel planes t apart.
- **Straightness**: of a line or axis.
- **Roundness (circularity)**: each cross-section between two concentric circles t apart (radial). Measured on a roundness machine; a dial indicator in a V-block can mislead for odd-lobed shapes.
- **Cylindricity**: whole surface between two coaxial cylinders.

## Orientation (needs a datum)

**Parallelism**, **perpendicularity**, **angularity**: the feature lies within a zone at the stated orientation to the datum. Example check: part on a surface plate (datum A), dial indicator over the top face; the full indicator reading (FIR) is the parallelism error.

## Location

- **Position**: true position is given by basic (boxed, exact) dimensions; the actual axis must lie within a cylinder of diameter t. Measured deviations dx, dy give the diametral position error: **2·√(dx² + dy²)**.
- **Bonus tolerance** with Ⓜ (maximum material condition): as a hole grows from its MMC (smallest) size, the extra size is added to the position tolerance. Allowed = t + (actual size − MMC size). This matches how a bolt fits through a hole.
- **Concentricity** and **symmetry** are less used.

## Runout

- **Circular runout**: rotate the part on its datum axis; FIR at each section ≤ t.
- **Total runout**: across the whole surface.
Quick and practical with a dial indicator and centres or V-blocks.

## Example

A Ø10 +0.2/0 hole has position Ø0.1 Ⓜ. Measured at dx = 0.04, dy = 0.06 and size 10.12: error = 2√(0.04² + 0.06²) = 0.144 mm. Allowed = 0.1 + (10.12 − 10.00) = 0.22 mm: accepted.

## Recap

- Feature control frame: symbol, zone, modifiers, datums; 3-2-1 datum set-up.
- Form: flatness, straightness, roundness, cylindricity (no datum).
- Orientation: parallelism, perpendicularity, angularity.
- Position error = 2√(dx² + dy²); bonus = actual − MMC size.
- Runout: FIR while rotating about the datum axis.

## Check yourself

### Which tolerance needs no datum?
- [x] Flatness
- [ ] Parallelism
- [ ] Position
Why: Form tolerances control a feature's own shape.

### What does the Ⓜ modifier allow?
- [x] Bonus tolerance as the feature departs from maximum material size
- [ ] A tighter tolerance
- [ ] Ignoring the datum
Why: Larger holes can be further off position and still fit.

## Final test

### A hole's axis is measured [[dx]] mm and [[dy]] mm from true position. What is the diametral position error, and is it within Ø[[t]]?
Given: dx = one of 0.01, 0.02, 0.03, 0.04, 0.05; dy = one of 0.01, 0.03, 0.04, 0.06; t = one of 0.05, 0.1, 0.15
- [x] Ø[[round(2*sqrt(dx^2 + dy^2), 4)]]; [[if(2*sqrt(dx^2 + dy^2) <= t, "yes", "no")]]
- [ ] Ø[[round(sqrt(dx^2 + dy^2), 4)]]; [[if(sqrt(dx^2 + dy^2) <= t, "yes", "no")]]
- [ ] Ø[[round(2*(dx + dy), 4)]]; [[if(2*(dx + dy) <= t, "yes", "no")]]
- [ ] Ø[[round(2*sqrt(dx^2 + dy^2), 4)]]; [[if(2*sqrt(dx^2 + dy^2) <= t, "no", "yes")]]
Why: Diametral error = 2√(dx² + dy²).

### A hole Ø[[b]] +[[u]]/0 has position tolerance Ø[[t]] Ⓜ. Its actual size is [[b]] + [[a]] mm. What position tolerance is allowed?
Given: b = one of 6, 8, 10, 12, 16; u = one of 0.1, 0.2, 0.3; t = one of 0.05, 0.1, 0.2; a = one of 0.02, 0.05, 0.08, 0.1
Require: a <= u
- [x] Ø[[round(t + a, 3)]]
- [ ] Ø[[t]]
- [ ] Ø[[round(t + u, 3)]]
- [ ] Ø[[round(t - a, 3)]]
Why: Bonus = actual − MMC = [[a]] mm.

### A face is checked for parallelism with a dial indicator; readings range from [[lo]] to [[hi]] µm. The tolerance is [[t]] mm. What is the error and is it acceptable?
Given: lo = -20..0; hi = 1..30; t = one of 0.01, 0.02, 0.03, 0.05
- [x] [[hi - lo]] µm; [[if((hi - lo)/1000 <= t, "yes", "no")]]
- [ ] [[hi]] µm; [[if(hi/1000 <= t, "yes", "no")]]
- [ ] [[round((hi - lo)/2, 1)]] µm; [[if((hi - lo)/2000 <= t, "yes", "no")]]
- [ ] [[hi - lo]] µm; [[if((hi - lo)/1000 <= t, "no", "yes")]]
Why: The full indicator reading (max − min).

### A shaft rotated on its datum axis gives dial readings between [[lo]] and [[hi]] µm at one section. What is the circular runout?
Given: lo = -15..5; hi = 6..25
- [x] [[hi - lo]] µm
- [ ] [[round((hi - lo)/2, 1)]] µm
- [ ] [[hi]] µm
- [ ] [[hi + lo]] µm
Why: Runout = FIR = max − min.

### Which GD&T control is [[pick(t, "flatness", "roundness", "parallelism", "perpendicularity", "position", "runout")]]?
Given: t = 0..5
- [x] [[pick(t, "Form, no datum", "Form, no datum", "Orientation, needs a datum", "Orientation, needs a datum", "Location, needs datums", "Runout, needs a datum axis")]]
- [ ] [[pick(t, "Orientation, needs a datum", "Location, needs datums", "Form, no datum", "Location, needs datums", "Form, no datum", "Form, no datum")]]
- [ ] [[pick(t, "Location, needs datums", "Orientation, needs a datum", "Location, needs datums", "Form, no datum", "Orientation, needs a datum", "Location, needs datums")]]
Why: Form controls shape; orientation and location relate to datums.

### What is a datum?
- [x] A reference feature from which other features are located or oriented
- [ ] A measured size
- [ ] A tolerance value
- [ ] A type of gauge
Why: Simulated by plates and fixtures in inspection.

### What does the 3-2-1 principle describe?
- [x] Locating a part with 3 points on the primary datum, 2 on the secondary and 1 on the tertiary
- [ ] Taking 3, 2 and 1 measurements
- [ ] Three tolerance classes
- [ ] A fit system
Why: Fixes all six degrees of freedom.

### What is a basic dimension?
- [x] An exact theoretical dimension, shown boxed, that locates true position
- [ ] A dimension with ± tolerance
- [ ] A reference-only dimension
- [ ] The largest size
Why: The tolerance comes from the frame.

### What is roundness?
- [x] Each cross-section lies between two concentric circles a set distance apart
- [ ] The diameter tolerance
- [ ] Whole-surface form
- [ ] The axis position
Why: A form control.

### Why can a V-block check of roundness mislead?
- [x] Shapes with odd numbers of lobes may show little variation
- [ ] V-blocks are always inaccurate
- [ ] It measures flatness instead
- [ ] It needs a CMM
Why: Use a roundness machine for accuracy.

### What is total runout?
- [x] FIR over the whole surface while rotating about the datum axis
- [ ] Runout at one section
- [ ] Position error
- [ ] Flatness
Why: Controls form and coaxiality together.

### Why does GD&T matter beyond size tolerances?
- [x] Parts can be the right size but the wrong shape, orientation or position
- [ ] Size tolerances are illegal
- [ ] It replaces all dimensions
- [ ] It's decoration
Why: Function depends on geometry.

### What is maximum material condition for a hole?
- [x] Its smallest allowed size
- [ ] Its largest allowed size
- [ ] Its nominal size
- [ ] Its average size
Why: Most material remains.

### What is a feature control frame?
- [x] The box that states the geometric tolerance, its zone, modifiers and datums
- [ ] A drawing border
- [ ] A fixture
- [ ] A gauge
Why: Read left to right.

### Which standard defines GD&T internationally?
- [x] ISO 1101
- [ ] ISO 9001
- [ ] ISO 286
- [ ] ISO 17025
Why: ASME Y14.5 in the USA.
