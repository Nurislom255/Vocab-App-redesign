---
title: Photogrammetry
word: photogrammetry
week: 7
topic: Photogrammetry
tier: full
minutes: 8
---
## Core idea

**Photogrammetry** reconstructs 3D shape from ordinary overlapping photographs. Software finds the same features in many images, works out where each camera was, and triangulates the features into 3D points, then a dense cloud and a textured mesh. It needs only a camera and free software, scales from coins to buildings (with drones), and captures colour texture too.

## How it works

1. **Feature detection and matching**: distinctive points (e.g. SIFT features) are found in each image and matched between images.
2. **Structure from motion (SfM)**: solves for camera positions, orientations and lens parameters together with sparse 3D points (bundle adjustment minimises reprojection error).
3. **Multi-view stereo (MVS)**: computes a dense point cloud using the solved cameras.
4. **Meshing and texturing**: a mesh is built and photos are projected onto it as texture.
Free tools: **Meshroom** (AliceVision), **COLMAP**, RealityScan; commercial: Agisoft Metashape, RealityCapture.

## Taking good photos

- **Overlap**: each point should appear in at least 3 images; aim for **60–80% overlap** between neighbouring shots. Move around the object in rings at different heights, roughly every 10–15°.
- Sharp images: good light, small aperture (f/8–f/11) for depth of field, low ISO, fast shutter or tripod.
- Diffuse, even lighting; avoid shadows that move and reflections.
- Avoid shiny, transparent, featureless (plain white) surfaces, or add texture (spray, tape, projected patterns).
- Fixed focal length; don't zoom between shots.

## Scale and accuracy

Photogrammetry alone has **no absolute scale**. Add **scale bars** or measured distances between targets (coded targets); the software scales the model.

**Ground sampling distance (GSD)**, the size of one pixel on the object: GSD = (sensor width × distance) / (focal length × image width in pixels). Accuracy is typically about 1–2 GSD at best. Closer shots or longer lenses give finer detail but need more images.

## When to use it

Large objects (buildings, statues, terrain with drones), colour-textured models (heritage, games, VR), low budgets, field work. For tight engineering tolerances, use structured light or CMM, or combine: photogrammetry targets provide a stable framework that structured light scans are aligned to (reduces drift on big parts).

## Example

Full-frame sensor 36 mm wide, 6000 px, 50 mm lens, 1.5 m away: GSD = 36 × 1500/(50 × 6000) = 0.18 mm per pixel.

## Recap

- Features → SfM (cameras + sparse points) → MVS (dense) → mesh + texture.
- 60–80% overlap, ≥ 3 images per point, sharp, even light, fixed focal length.
- Needs scale bars or known distances.
- GSD = sensor width × distance / (focal length × pixels).
- Great for large or textured objects; combine for accuracy.

## Check yourself

### Why does photogrammetry need scale bars?
- [x] Photos alone give shape but not absolute size
- [ ] To align the camera
- [ ] To add colour
Why: Scale is unknown without a reference.

### Why do plain white, featureless surfaces scan badly?
- [x] The software can't find matching features between images
- [ ] They're too bright for any camera
- [ ] They absorb all light
Why: Feature matching needs texture.

## Final test

### A camera has a [[sw]] mm sensor, [[px]] px wide images and a [[f]] mm lens, at [[d]] m from the object. What is the GSD?
Given: sw = one of 23.5, 36; px = one of 4000, 6000, 8000; f = one of 24, 35, 50, 85; d = one of 0.5, 1, 2, 5
- [x] [[round(sw*d*1000/(f*px), 4)]] mm/pixel
- [ ] [[round(sw*f/(d*1000*px), 6)]] mm/pixel
- [ ] [[round(sw*d/(f*px), 6)]] mm/pixel
- [ ] [[round(d*1000/px, 4)]] mm/pixel
Why: GSD = sensor width × distance /(focal length × pixels).

### Photos are taken every [[a]]° around an object, in [[r]] rings. How many photos is that?
Given: a = one of 5, 10, 12, 15, 20; r = one of 2, 3, 4
- [x] [[360/a*r]]
- [ ] [[360/a]]
- [ ] [[a*r]]
- [ ] [[360*r]]
Why: [[360/a]] per ring.

### Neighbouring photos each cover [[w]] mm of a wall, with [[o]]% overlap. How far apart should they be taken?
Given: w = one of 500, 800, 1000, 2000; o = one of 60, 70, 75, 80
- [x] [[w*(1 - o/100)]] mm
- [ ] [[w*o/100]] mm
- [ ] [[w]] mm
- [ ] [[round(w/(1 - o/100), 0)]] mm
Why: Each step moves [[100 - o]]% of the coverage.

### A model measures a scale bar as [[m]] units; its true length is [[t]] mm. What scale factor converts the model to mm?
Given: m = one of 0.85, 1.2, 2.5, 4.8; t = one of 500, 1000
- [x] [[round(t/m, 3)]]
- [ ] [[round(m/t, 6)]]
- [ ] [[t]]
- [ ] [[round(t*m, 1)]]
Why: Multiply model units by [[round(t/m, 3)]].

### With GSD [[g]] mm and accuracy of about [[k]] GSD, can features of ±[[t]] mm tolerance be checked with a 1:4 rule?
Given: g = one of 0.05, 0.1, 0.2, 0.5; k = one of 1, 1.5, 2; t = one of 0.25, 0.5, 1, 2
- [x] Accuracy [[g*k]] mm; [[if(g*k <= t/4, "yes", "no")]]
- [ ] Accuracy [[g*k*4]] mm; [[if(g*k*4 <= t/4, "yes", "no")]]
- [ ] Accuracy [[g*k]] mm; [[if(g*k <= t/4, "no", "yes")]]
- [ ] Accuracy [[round(g*k/4, 4)]] mm; [[if(g*k/4 <= t/4, "yes", "no")]]
Why: Need accuracy ≤ [[t/4]] mm.

### What is photogrammetry?
- [x] Reconstructing 3D shape from overlapping photographs
- [ ] Laser scanning
- [ ] X-ray imaging
- [ ] Touch probing
Why: Image-based.

### What does structure from motion solve for?
- [x] Camera positions and orientations plus sparse 3D points
- [ ] Mesh texture
- [ ] Scale
- [ ] Surface roughness
Why: Bundle adjustment.

### What does multi-view stereo produce?
- [x] A dense point cloud from the solved cameras
- [ ] Camera positions
- [ ] Scale bars
- [ ] A CAD model
Why: After SfM.

### Why shouldn't you zoom between photos?
- [x] Changing focal length complicates the camera model and hurts accuracy
- [ ] It uses more battery
- [ ] It changes colour
- [ ] It's always fine
Why: Fixed intrinsics help.

### Why use a small aperture such as f/8?
- [x] For greater depth of field so the whole object is sharp
- [ ] To brighten images
- [ ] To blur the background
- [ ] To zoom
Why: Sharp features match better.

### Name a free photogrammetry tool.
- [x] Meshroom
- [ ] Agisoft Metashape
- [ ] PolyWorks
- [ ] Geomagic Wrap
Why: Also COLMAP.

### What is ground sampling distance?
- [x] The size on the object covered by one image pixel
- [ ] The camera height
- [ ] Overlap percentage
- [ ] Lens focal length
Why: Sets achievable detail.

### What is an advantage of photogrammetry over structured light?
- [x] Low cost and scalability to very large objects, with colour texture
- [ ] Always higher accuracy
- [ ] Works on transparent glass easily
- [ ] Needs no photos
Why: Any camera, even drones.

### How can photogrammetry help structured light scanning of large parts?
- [x] Its targets give a stable framework that reduces alignment drift
- [ ] It replaces calibration
- [ ] It adds colour only
- [ ] It doesn't
Why: Global reference.

### Why use diffuse, even lighting?
- [x] Moving shadows and reflections confuse feature matching
- [ ] To save energy
- [ ] It makes photos blurry
- [ ] Dark images are better
Why: Consistent appearance across views.
