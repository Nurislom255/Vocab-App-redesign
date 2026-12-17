---
title: Point cloud processing
word: decimation
week: 5
topic: Point cloud processing
tier: full
minutes: 8
---
## Core idea

A raw scan is a **point cloud**: millions of (x, y, z) points, often with normals and colour, that include noise, stray points from the background, overlapping duplicates from several views, and far more density than needed in flat areas. Processing turns this into a clean, registered, right-sized dataset ready for meshing.

## Typical steps

1. **Remove background and stray points**: delete the table, fixtures and turntable by selection or by a plane cut.
2. **Outlier removal**: points far from their neighbours. **Statistical outlier removal** computes each point's mean distance to its k nearest neighbours and deletes points whose mean is more than (μ + α·σ) of the whole cloud (e.g. α = 1–2).
3. **Noise reduction**: smoothing moves points towards a local fitted surface. Too much smoothing rounds sharp edges and fine detail.
4. **Registration**: if not done during acquisition (week 4): coarse then ICP fine, then global.
5. **Merge** overlapping scans; remove or average duplicates in overlap regions.
6. **Decimation (subsampling)**: reduce point count to make data manageable:
   - **Uniform/grid** (voxel) subsampling keeps one point per cell of size s.
   - **Random** subsampling keeps a fraction.
   - **Curvature-based** keeps more points where the surface bends and fewer on flat areas: best for preserving features.
7. **Normals**: estimate surface normals from local neighbourhoods and orient them consistently outwards; meshing needs them.

## Data formats

PLY, XYZ/ASC (plain text), E57 (standard for laser scanners), PTS, LAS (survey). Binary formats are smaller and faster than text.

## Tools

Free: **CloudCompare** and **MeshLab**. Commercial: Geomagic Design X/Wrap, PolyWorks, and scanner vendor software.

## Size estimates

A text XYZ line is ~30–40 bytes; binary stores 3 floats = 12 bytes per point (24 with normals). A 20-million-point cloud is ~240 MB in binary XYZ alone.

## Example

A 25 million point scan of a casting: remove the table (−3 M), statistical outlier removal (−0.2 M), merge overlaps, then curvature-based decimation to 4 M points. The flat faces keep 0.5 mm spacing; fillets keep 0.1 mm.

## Recap

- Remove background, outliers (k-NN statistical), noise (careful smoothing).
- Register, merge, remove duplicates.
- Decimate: grid, random, curvature-based (keeps features).
- Estimate and orient normals.
- Formats: PLY, XYZ, E57; tools: CloudCompare, MeshLab.

## Check yourself

### What is the risk of too much noise smoothing?
- [x] Sharp edges and fine details get rounded off
- [ ] The file gets larger
- [ ] Alignment fails
Why: Smoothing averages away real geometry.

### Which decimation method best preserves features?
- [x] Curvature-based
- [ ] Random
- [ ] Deleting every other scan
Why: Keeps density where the surface bends.

## Final test

### A cloud has mean neighbour distance μ = [[m]] mm and σ = [[s]] mm. With α = [[a]], above what distance are points removed?
Given: m = one of 0.1, 0.15, 0.2, 0.3; s = one of 0.02, 0.04, 0.05, 0.08; a = one of 1, 1.5, 2, 3
- [x] [[round(m + a*s, 4)]] mm
- [ ] [[round(m - a*s, 4)]] mm
- [ ] [[round(a*m, 3)]] mm
- [ ] [[round(m*s*a, 5)]] mm
Why: Threshold μ + ασ.

### A flat region of [[a]] cm² is grid-subsampled at [[s]] mm spacing. About how many points remain?
Given: a = one of 50, 100, 400, 1000; s = one of 0.2, 0.5, 1, 2
- [x] [[round(a*100/s^2, 0)]]
- [ ] [[round(a*100/s, 0)]]
- [ ] [[round(a/s^2, 0)]]
- [ ] [[round(a*100*s^2, 0)]]
Why: One point per [[s]] × [[s]] mm cell; area [[a*100]] mm².

### A cloud has [[n]] million points with normals stored as binary floats (6 × 4 bytes per point). How big is the file?
Given: n = one of 2, 5, 12, 20, 50
- [x] [[n*24]] MB
- [ ] [[n*12]] MB
- [ ] [[n*4]] MB
- [ ] [[n*240]] MB
Why: 24 bytes × [[n]] million.

### Random subsampling keeps [[p]]% of a [[n]] million point cloud. How many points remain?
Given: p = one of 5, 10, 20, 25, 50; n = one of 8, 12, 30, 60
- [x] [[n*p/100]] million
- [ ] [[n*(100 - p)/100]] million
- [ ] [[round(n/p, 3)]] million
- [ ] [[n*p]] million
Why: [[p]]% of [[n]] million.

### Two overlapping scans of [[a]] M and [[b]] M points share [[o]]% of scan B's area. Removing duplicates from the overlap, how many points remain?
Given: a = one of 4, 6, 10; b = one of 3, 5, 8; o = one of 20, 30, 40
- [x] [[a + b*(1 - o/100)]] M
- [ ] [[a + b]] M
- [ ] [[(a + b)*(1 - o/100)]] M
- [ ] [[a + b*o/100]] M
Why: Keep all of A plus the non-overlapping part of B.

### What is a point cloud?
- [x] A set of 3D points, often with normals and colour, from a scan
- [ ] A triangle mesh
- [ ] A CAD model
- [ ] A weather map
Why: Raw scan data.

### What is statistical outlier removal?
- [x] Deleting points whose neighbour distances are unusually large
- [ ] Deleting random points
- [ ] Smoothing edges
- [ ] Aligning scans
Why: Based on k nearest neighbours.

### Why decimate a point cloud?
- [x] To reduce data size so processing and meshing are manageable
- [ ] To add detail
- [ ] To align scans
- [ ] To colour points
Why: Flat areas don't need dense points.

### Why are surface normals needed?
- [x] Meshing and shading need to know which way the surface faces
- [ ] To colour points
- [ ] To measure temperature
- [ ] They aren't
Why: Must be oriented outwards.

### What is E57?
- [x] A standard file format for 3D scanner data
- [ ] A scanner model
- [ ] A mesh repair tool
- [ ] A tolerance grade
Why: Vendor-neutral.

### Name a free tool for point cloud processing.
- [x] CloudCompare
- [ ] Geomagic Design X
- [ ] PolyWorks
- [ ] AutoCAD only
Why: Also MeshLab.

### Why remove the background and fixtures first?
- [x] They're not part of the object and would corrupt the mesh
- [ ] They're too small
- [ ] To add noise
- [ ] They're needed for meshing
Why: Clean data.

### What problem do duplicates in overlap regions cause?
- [x] Uneven density and thick, noisy surfaces
- [ ] None
- [ ] Missing data
- [ ] Wrong colour
Why: Merge or average them.

### Why are binary formats preferred for large clouds?
- [x] They're smaller and faster to read and write than text
- [ ] They're easier to read by eye
- [ ] They hold more detail
- [ ] They're required
Why: 12 bytes vs ~35 per point.

### What does grid (voxel) subsampling do?
- [x] Keeps one point per cell of a fixed size
- [ ] Keeps random points
- [ ] Keeps only edges
- [ ] Deletes everything
Why: Uniform spacing.
