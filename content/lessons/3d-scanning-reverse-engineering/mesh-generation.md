---
title: Mesh generation
word: mesh
week: 6
topic: Mesh generation
tier: full
minutes: 8
---
## Core idea

A **mesh** connects scan points into a surface of small triangles. It's what most software uses next: 3D printers read **STL** meshes, inspection compares meshes with CAD, and mesh-to-CAD tools fit surfaces to it. A good mesh is **watertight** (closed), **manifold**, free of defects, and as light as possible while keeping the shape.

## Triangulation

- **Delaunay**-based methods connect points so that triangles are as "fat" as possible (no point inside any triangle's circumcircle) – good for single views (2.5D).
- **Poisson surface reconstruction** fits a smooth implicit surface to oriented points (normals needed) and extracts a watertight mesh: robust to noise, fills small gaps, but can smooth detail and create "bubbles" where data is missing.
- **Ball pivoting** rolls a ball of radius r across points, forming triangles where it touches three points.

## Mesh topology

For a closed (watertight) mesh, **Euler's formula**: V − E + F = 2 (for a shape with no holes through it, genus 0); V − E + F = 2 − 2g in general (g = number of through-holes, "handles"). For a closed triangle mesh, each triangle has 3 edges shared by 2 triangles: E = 3F/2.

## Cleaning and repair

- **Hole filling**: patch gaps (curvature-based fill follows the surrounding shape; flat fill for planar areas).
- **Remove spikes** and **self-intersections**; fix **non-manifold** edges (shared by more than two triangles) and flipped normals.
- **Smoothing** (Laplacian, with care) and **sharpening** features.
- **Decimation** reduces triangle count, preferably curvature-aware; **remeshing** makes triangles more uniform.
- **Defeaturing** removes marks, text or targets' traces.

## STL quality

STL stores each triangle's three vertices and normal, with no units, colours or shared vertices. Check: watertight, consistent normals, no degenerate (zero-area) triangles, sensible file size. For printing, chord error between true surface and facets should be below the printer's resolution.

Binary STL size: 84 bytes header + 50 bytes per triangle.

## Example

A 2 M triangle mesh of a bracket (100 MB STL) is decimated to 300 000 triangles with curvature weighting; maximum deviation from the original 0.01 mm. Holes under the targets are filled with curvature fill; the mesh is checked watertight before printing.

## Recap

- Mesh: triangles; watertight, manifold, consistent normals.
- Delaunay, Poisson (needs normals; watertight), ball pivoting.
- Euler: V − E + F = 2 − 2g; closed triangle mesh E = 3F/2.
- Repair: holes, spikes, non-manifold edges, flipped normals; decimate and remesh.
- STL: triangles only; 84 + 50·F bytes binary.

## Check yourself

### What does watertight mean for a mesh?
- [x] It's completely closed with no holes
- [ ] It's waterproof when printed
- [ ] It has no colour
Why: Needed for volume and printing.

### What does Poisson reconstruction need?
- [x] Oriented normals on the points
- [ ] A CAD model
- [ ] Colour data
Why: It fits an implicit inside/outside function.

## Final test

### A binary STL has [[f]] triangles. How large is the file?
Given: f = one of 50000, 200000, 500000, 1000000, 2000000
- [x] [[round((84 + 50*f)/1000000, 3)]] MB
- [ ] [[round(50*f/1000, 0)]] MB
- [ ] [[round((84 + 12*f)/1000000, 3)]] MB
- [ ] [[round(f/1000000, 2)]] MB
Why: 84-byte header + 50 bytes per triangle.

### A closed triangle mesh has [[f]] faces. How many edges does it have?
Given: f = one of 1000, 4000, 12000, 50000, 100000
- [x] [[f*3/2]]
- [ ] [[f*3]]
- [ ] [[f]]
- [ ] [[f/2]]
Why: 3 edges per face, each shared by 2 faces.

### A closed triangle mesh with genus [[g]] has [[f]] faces. How many vertices does it have?
Given: g = 0..3; f = one of 1000, 4000, 20000, 60000
- [x] [[f/2 + 2 - 2*g]]
- [ ] [[f/2 - 2*g]]
- [ ] [[f + 2 - 2*g]]
- [ ] [[f*3/2 + 2 - 2*g]]
Why: V = 2 − 2g + E − F = 2 − 2g + F/2.

### A mesh of [[f]] triangles is decimated by [[p]]%. How many triangles remain, and what is the new binary STL size?
Given: f = one of 500000, 1000000, 2000000; p = one of 50, 75, 80, 90
- [x] [[f*(1 - p/100)]] triangles; [[round((84 + 50*f*(1 - p/100))/1000000, 3)]] MB
- [ ] [[f*p/100]] triangles; [[round((84 + 50*f*p/100)/1000000, 3)]] MB
- [ ] [[f]] triangles; [[round((84 + 50*f)/1000000, 3)]] MB
- [ ] [[f*(1 - p/100)]] triangles; [[round(f*(1 - p/100)/1000000, 3)]] MB
Why: Keep [[100 - p]]%.

### A cylinder of radius [[r]] mm is approximated by [[n]] flat facets around its circumference. What is the chord error (r(1 − cos(180°/n)))?
Given: r = one of 5, 10, 25, 50; n = one of 12, 24, 36, 72
- [x] [[round(r*(1 - cos(pi/n))*1000, 2)]] µm
- [ ] [[round(r*(1 - cos(2*pi/n))*1000, 2)]] µm
- [ ] [[round(r*sin(pi/n)*1000, 1)]] µm
- [ ] [[round(r/n*1000, 1)]] µm
Why: Maximum gap between the arc and the chord.

### What is a mesh?
- [x] A surface made of connected polygons, usually triangles
- [ ] A point cloud
- [ ] A parametric CAD model
- [ ] A scanner part
Why: Vertices, edges, faces.

### What is a non-manifold edge?
- [x] An edge shared by more than two triangles
- [ ] An edge on a hole
- [ ] A sharp edge
- [ ] A curved edge
Why: Invalid for solids and printing.

### What does hole filling do?
- [x] Patches gaps in the mesh, ideally following the surrounding curvature
- [ ] Drills holes
- [ ] Removes triangles
- [ ] Aligns scans
Why: Needed for watertight meshes.

### Why can Poisson reconstruction create bubbles?
- [x] It closes the surface even where data is missing, guessing a shape
- [ ] It uses too few triangles
- [ ] It ignores normals
- [ ] It's random
Why: Trim low-density areas.

### What does STL not store?
- [x] Units, colour and shared vertex connectivity
- [ ] Triangle vertices
- [ ] Triangle normals
- [ ] Geometry
Why: Simple triangle soup.

### What does remeshing do?
- [x] Rebuilds triangles to a more uniform size and shape
- [ ] Deletes the mesh
- [ ] Adds colour
- [ ] Converts to CAD
Why: Better for analysis and fitting.

### What are flipped normals?
- [x] Triangles whose normals point inward instead of outward
- [ ] Mirrored parts
- [ ] Rotated scans
- [ ] Holes
Why: Confuse rendering and printing.

### What is Delaunay triangulation?
- [x] Connecting points so no point lies inside any triangle's circumcircle
- [ ] Random triangles
- [ ] Squares only
- [ ] A smoothing filter
Why: Well-shaped triangles.

### Why use curvature-aware decimation?
- [x] It keeps triangles where the shape bends and removes them on flat areas
- [ ] It's always fastest
- [ ] It adds detail
- [ ] It smooths edges
Why: Shape preserved with fewer triangles.

### What does a degenerate triangle have?
- [x] Zero area, with collinear or repeated vertices
- [ ] Very large area
- [ ] Colour
- [ ] Four vertices
Why: Remove them.
