---
title: Optical and laser metrology
word: interferometry
week: 10
topic: Optical and laser metrology
tier: full
minutes: 8
---
## Core idea

Light can measure without touching: it doesn't deflect parts, is fast, and its wavelength (about 0.5 µm) is a natural ruler. Optical metrology ranges from **optical comparators** that magnify a part's profile, through **vision systems** that measure camera images, to **interferometers** that measure to fractions of a wavelength.

## Optical comparators (profile projectors)

Project a magnified shadow of a part onto a screen (10×, 20×, 50×, 100×) and compare it with an overlay chart or measure with a moving stage. Good for small profiles: threads, gear teeth, springs, form tools. Image size = magnification × part size.

## Vision systems

A camera with telecentric optics and controlled lighting; software finds edges at sub-pixel precision. **Field of view / pixels** gives the pixel size; sub-pixel edge detection reaches about 1/10 pixel. Fast for flat parts (PCBs, stampings, plastic mouldings) and in-line inspection.

## Interferometry

Two beams from a coherent source recombine. Their path difference makes bright and dark **fringes**; one fringe corresponds to a path change of one wavelength λ.
- **Optical flats** on a surface: each fringe = λ/2 of height (the light travels the gap twice). Flatness ≈ (fringe bending / fringe spacing) × λ/2. With helium light λ ≈ 0.589 µm → 0.29 µm per fringe.
- **Laser interferometers** (HeNe, λ = 632.8 nm) count fringes as a reflector moves: displacement = N·λ/2. Used to calibrate machine tool and CMM axes over metres, with corrections for air temperature, pressure and humidity (they change the refractive index).

## Laser scanners and triangulation

A laser spot or line is viewed by a camera at an angle; the position of the spot in the image gives distance by **triangulation**. Laser line scanners capture thousands of points per second (week 11). **Time-of-flight** and phase-shift scanners measure large objects (buildings) with lower precision.

## Other optical methods

Laser micrometers (shadow of a shaft in a scanning beam, for in-process diameter checks), confocal and white-light sensors (week 8), autocollimators (week 6).

## Example

A laser interferometer counts 31 600 fringes: displacement = 31 600 × 0.6328/2 µm = 9998.2 µm ≈ 10.0 mm.

## Recap

- Comparators magnify profiles; vision systems use sub-pixel edges.
- Interferometry: one fringe = λ/2 of height or displacement (reflected light).
- Optical flats: ~0.29 µm per fringe with helium light.
- Laser interferometers calibrate machine axes; correct for air conditions.
- Triangulation for laser scanners; time-of-flight for large ranges.

## Check yourself

### With reflected light, what height change does one fringe represent?
- [x] Half a wavelength
- [ ] One wavelength
- [ ] Two wavelengths
Why: The light crosses the gap twice.

### Why do laser interferometers need air temperature and pressure?
- [x] They change the air's refractive index and so the effective wavelength
- [ ] To protect the laser
- [ ] To set the magnification
Why: Wavelength in air depends on conditions.

## Final test

### A laser interferometer (λ = 632.8 nm) counts [[n]] fringes as the reflector moves. What is the displacement?
Given: n = one of 1000, 5000, 15800, 31600, 63200, 100000
- [x] [[round(n*0.6328/2/1000, 4)]] mm
- [ ] [[round(n*0.6328/1000, 4)]] mm
- [ ] [[round(n*0.6328/4/1000, 4)]] mm
- [ ] [[round(n*632.8/2/1000, 1)]] mm
Why: N λ/2.

### An optical flat shows [[f]] fringes of bending across a surface using light of λ = [[l]] µm. What is the flatness error?
Given: f = one of 0.5, 1, 1.5, 2, 3, 4; l = one of 0.546, 0.589, 0.633
- [x] [[round(f*l/2, 4)]] µm
- [ ] [[round(f*l, 4)]] µm
- [ ] [[round(f*l/4, 4)]] µm
- [ ] [[round(f/l, 3)]] µm
Why: Each fringe = λ/2.

### A profile projector at [[m]]× shows a feature [[s]] mm long on the screen. What is its real size?
Given: m = one of 10, 20, 50, 100; s = one of 25, 42.5, 60, 87.5, 120
- [x] [[round(s/m, 4)]] mm
- [ ] [[s*m]] mm
- [ ] [[s]] mm
- [ ] [[round(s/(m*2), 4)]] mm
Why: Real size = screen size / magnification.

### A vision camera images a [[fov]] mm field of view on [[px]] pixels across. With 1/10-pixel edge detection, what is the edge resolution?
Given: fov = one of 10, 20, 50, 100; px = one of 1280, 2048, 4096, 5120
- [x] [[round(fov/px/10*1000, 3)]] µm
- [ ] [[round(fov/px*1000, 2)]] µm
- [ ] [[round(fov*px/10, 0)]] µm
- [ ] [[round(fov/px/10, 6)]] µm
Why: Pixel = [[round(fov/px*1000, 2)]] µm; one tenth of that.

### A triangulation sensor's camera sees the spot move by [[d]] pixels, with a sensitivity of [[k]] µm per pixel. How far did the surface move?
Given: d = one of 12, 25, 40, 75, 150; k = one of 2, 5, 8, 12.5
- [x] [[d*k/1000]] mm
- [ ] [[round(d/k, 3)]] mm
- [ ] [[d*k]] mm
- [ ] [[round(d*k/100, 2)]] mm
Why: [[d]] × [[k]] µm.

### What does an optical comparator do?
- [x] Projects a magnified shadow of a part's profile onto a screen
- [ ] Measures roughness
- [ ] Measures hardness
- [ ] Counts fringes
Why: Compare to a chart or measure.

### Why use telecentric lenses in vision systems?
- [x] Magnification doesn't change with small changes in distance
- [ ] They're cheaper
- [ ] They add colour
- [ ] They increase distortion
Why: Accurate edge positions.

### What creates interference fringes?
- [x] Two coherent beams recombining with a path difference
- [ ] Dust on the lens
- [ ] Vibration only
- [ ] Polarisers
Why: Constructive and destructive interference.

### What is a laser interferometer used for in calibration?
- [x] Checking the positioning accuracy of machine tool and CMM axes
- [ ] Measuring surface colour
- [ ] Measuring hardness
- [ ] Weighing parts
Why: Traceable length over metres.

### How does laser triangulation measure distance?
- [x] A camera views a laser spot at an angle; its image position gives distance
- [ ] By timing a pulse only
- [ ] By counting fringes
- [ ] By touching the part
Why: Geometry of the triangle.

### When is time-of-flight scanning preferred?
- [x] For large objects at long range, like buildings
- [ ] For micrometre accuracy on small parts
- [ ] For roughness
- [ ] For threads
Why: Long range, lower precision.

### What does a laser micrometer measure?
- [x] A part's diameter from the shadow it casts in a scanning beam
- [ ] Surface roughness
- [ ] Angles
- [ ] Temperature
Why: Fast, in-process checks.

### Why is non-contact measurement useful?
- [x] It doesn't deflect or scratch soft or delicate parts and is fast
- [ ] It's always more accurate
- [ ] It needs no calibration
- [ ] It works through metal
Why: Light exerts no force.

### What is a typical sub-pixel edge precision?
- [x] About one tenth of a pixel
- [ ] Ten pixels
- [ ] One pixel exactly
- [ ] A hundred pixels
Why: Software interpolates the edge.

### What light source does an optical flat often use?
- [x] Monochromatic light such as a helium or sodium lamp
- [ ] White daylight
- [ ] Infrared heaters
- [ ] X-rays
Why: Clear single-wavelength fringes.
