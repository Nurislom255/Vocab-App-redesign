---
title: Scanning technologies
word: structured light
week: 2
topic: Scanning technologies
tier: full
minutes: 8
---
## Core idea

There are many ways to capture an object's shape, and each trades accuracy, speed, object size, cost and what surfaces it can see. **Contact** methods touch the part point by point; **non-contact** methods use light, X-rays or photos to capture millions of points quickly. Choosing the right one starts the reverse engineering job well.

## Contact

- **CMM** with touch or scanning probe (Metrology week 9): very accurate (µm), slow, sparse points. Best for prismatic features: holes, planes, datums.
- **Articulated arms** with touch probes: portable, ~0.02–0.1 mm.
Doesn't care about colour or shine, but can't capture soft or delicate parts and needs access for the stylus.

## Laser triangulation

A laser line is projected onto the part; a camera at an angle sees it deform. Each image gives a profile; moving the scanner sweeps a surface. Handheld (with targets or tracking), arm-mounted or on CMMs. Accuracy ~0.02–0.1 mm; handles darker and shinier surfaces better than structured light.

## Structured light

A projector casts a series of fringe or coded patterns; one or two cameras capture the distortion and compute depth for every pixel. Captures millions of points in a second per view; accuracy ~0.01–0.05 mm on bench systems. Sensitive to ambient light and shiny or dark surfaces. Blue light systems reduce ambient interference.

## Computed tomography (CT)

X-ray images from hundreds of angles are reconstructed into a 3D volume, including **internal** geometry, wall thickness and porosity. Accuracy depends on voxel size (part size / detector pixels). Limited by object size and density; expensive.

## Photogrammetry

3D points from overlapping photographs (week 7). Cheap (any camera), scales from small objects to buildings; accuracy depends on the camera, scale bars and image overlap.

## Long range

**Time-of-flight** and **phase-shift** terrestrial laser scanners for buildings, plants and heritage sites (mm to cm accuracy).

## Choosing

| Need | Choose |
|---|---|
| Highest accuracy on prismatic features | CMM |
| Freeform surfaces, fast | Structured light or laser |
| Internal features | CT |
| Low cost, large objects | Photogrammetry |
| Buildings, sites | Long-range laser |

Often combined: CMM for datums and holes, optical scan for freeform surfaces.

## Example

A 200 mm part on a CT scanner with a 2000-pixel detector gives a voxel size of about 0.1 mm.

## Recap

- Contact (CMM, arms): accurate, slow, sparse.
- Laser triangulation and structured light: fast, dense, surface-sensitive.
- CT: internal features; voxel ≈ size/pixels.
- Photogrammetry: cheap, scalable.
- Long-range ToF/phase for sites. Combine methods.

## Check yourself

### Which technology captures internal features?
- [x] CT scanning
- [ ] Structured light
- [ ] Photogrammetry
Why: X-rays pass through the part.

### What is a weakness of structured light scanning?
- [x] Shiny or dark surfaces and strong ambient light cause problems
- [ ] It's very slow
- [ ] It can't capture freeform shapes
Why: It relies on reflected patterns.

## Final test

### A CT scan covers a [[s]] mm field of view with a [[p]]-pixel detector. What is the approximate voxel size?
Given: s = one of 50, 100, 200, 300, 400; p = one of 1000, 2000, 3000, 4000
- [x] [[round(s/p*1000, 2)]] µm
- [ ] [[round(s*p/1000, 0)]] µm
- [ ] [[round(s/p, 4)]] µm
- [ ] [[round(p/s, 2)]] µm
Why: Voxel ≈ field of view ÷ pixels.

### A structured light camera has [[px]] × [[py]] pixels. How many points can one shot capture at most?
Given: px = one of 1280, 2048, 2448, 4096; py = one of 1024, 1536, 2048, 3000
- [x] [[px*py]] points
- [ ] [[px + py]] points
- [ ] [[px]] points
- [ ] [[round(px*py/1000, 0)]] points
Why: One point per pixel.

### A laser line scanner captures [[l]] lines/s with [[p]] points per line. How many points per second is that?
Given: l = one of 60, 100, 200, 300; p = one of 640, 1000, 1280, 2000
- [x] [[l*p]]
- [ ] [[l + p]]
- [ ] [[round(l*p/60, 0)]]
- [ ] [[p]]
Why: Lines × points per line.

### A CMM measures [[n]] points at [[t]] s each. A structured light scan captures [[m]] million points in [[s]] s. How many times faster (points/s) is the scan?
Given: n = one of 50, 100, 200; t = one of 1, 2, 3; m = one of 2, 5, 8; s = one of 1, 2, 4
- [x] [[round(m*1000000/s/(n/(n*t)), 0)]]×
- [ ] [[round(m*1000000/(n*t), 0)]]×
- [ ] [[round(m/s, 2)]]×
- [ ] [[round(n*t/s, 2)]]×
Why: CMM rate = [[round(1/t, 4)]] points/s.

### Which technology best suits [[pick(t, "the internal cooling channels of a cast turbine blade", "a historic building facade", "precise bore positions on an engine block", "a car body panel's freeform surface quickly", "a large statue with only a consumer camera")]]?
Given: t = 0..4
- [x] [[pick(t, "CT scanning", "Long-range laser scanning", "CMM", "Structured light or laser scanning", "Photogrammetry")]]
- [ ] [[pick(t, "Structured light or laser scanning", "CMM", "CT scanning", "CMM", "CT scanning")]]
- [ ] [[pick(t, "Photogrammetry", "CT scanning", "Photogrammetry", "CT scanning", "CMM")]]
Why: Match the method to the need.

### What is a contact scanning method?
- [x] A CMM or arm with a touch probe
- [ ] Photogrammetry
- [ ] CT
- [ ] Structured light
Why: The stylus touches the part.

### What is laser triangulation?
- [x] Finding distance from where a camera at an angle sees a laser line
- [ ] Measuring time of flight
- [ ] Taking X-rays
- [ ] Touching the surface
Why: Geometry of a triangle.

### Why do blue-light structured light scanners exist?
- [x] Blue light reduces interference from ambient light
- [ ] They're cheaper
- [ ] Blue is prettier
- [ ] They penetrate metal
Why: Narrow-band filtering.

### What limits CT scanning?
- [x] Object size and density, and high equipment cost
- [ ] Surface colour
- [ ] Ambient light
- [ ] Shiny surfaces
Why: X-rays must penetrate the part.

### What is photogrammetry?
- [x] Computing 3D points from overlapping photographs
- [ ] X-ray scanning
- [ ] Touch probing
- [ ] Laser timing
Why: Image-based reconstruction.

### Why combine CMM and optical scanning?
- [x] CMM gives accurate datums and holes; optical captures freeform surfaces quickly
- [ ] They give identical data
- [ ] To double the cost
- [ ] It's required by law
Why: Strengths complement each other.

### What does time-of-flight scanning measure?
- [x] The time for a light pulse to travel to the object and back
- [ ] The angle of a laser line
- [ ] X-ray attenuation
- [ ] Stylus deflection
Why: Long range.

### Which method handles soft or delicate objects best?
- [x] A non-contact optical method
- [ ] A touch probe CMM
- [ ] A micrometer
- [ ] A caliper
Why: No force applied.

### What is a key advantage of contact probing?
- [x] High accuracy unaffected by surface colour or shine
- [ ] Millions of points per second
- [ ] Captures internal features
- [ ] Works on buildings
Why: Mechanical contact.

### What does a terrestrial laser scanner suit?
- [x] Buildings, plants and heritage sites
- [ ] Small precision parts
- [ ] Internal pores
- [ ] Coins
Why: Long range, mm–cm accuracy.
