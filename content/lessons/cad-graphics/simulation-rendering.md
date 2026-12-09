---
title: Simulation and rendering
word: finite element analysis
week: 13
topic: Simulation and rendering
tier: full
minutes: 7
---
## Core idea

CAD can test a design before it exists. **Finite element analysis** (FEA) predicts stress and deformation under load, so you can find weak spots and remove unneeded material. **Rendering** produces photorealistic images for design reviews, users and marketing.

## How FEA works

The part is divided into a **mesh** of small elements (tetrahedra in 3D) joined at nodes. The solver writes equilibrium equations for every node and solves for displacements; strains and stresses follow. A finer mesh gives more accurate results but takes longer: refine where stress changes quickly (fillets, holes).

## Setting up a static study

1. **Material**: elastic modulus E, Poisson's ratio, yield strength.
2. **Fixtures** (boundary conditions): where the part is held: fixed, hinge, roller.
3. **Loads**: forces, pressures, torques, gravity.
4. **Mesh**, then run.

## Reading results

- **Von Mises stress**: one combined value to compare with yield strength.
- **Displacement**: how far it moves (check it's acceptable and the scale is shown).
- **Factor of safety** FOS = yield strength / maximum stress. FOS < 1 means yielding is predicted; medical devices often aim for 2 or more.

Check results against a hand calculation. For a cantilever of length L, with load F at the tip: maximum stress σ = M c / I with M = F L, and for a rectangle b × h, I = b h³/12, c = h/2.

Watch for **singularities**: stress that keeps rising as the mesh refines at a sharp corner or point load: an artefact, not real.

## Limits

Linear static FEA assumes small deformations, linear elastic material and static loads. Plastics, rubber, contact, impact and fatigue need other analyses. "Garbage in, garbage out": wrong fixtures give confident but wrong answers.

## Rendering

Assign **appearances** (materials such as brushed aluminium, matte plastic), set a **scene** (environment lighting, background, floor), add **decals**, choose a camera, and render with a ray tracer (PhotoView 360, Visualize, Fusion render). Good renders help non-engineers judge a product.

## Example

A 100 mm plastic lever, 10 × 5 mm section (h = 5 in bending), 20 N at the tip. I = 10 × 5³/12 = 104.2 mm⁴; M = 2000 N·mm; σ = 2000 × 2.5 / 104.2 ≈ 48 MPa. ABS yields at about 40 MPa: FOS ≈ 0.83, so make it thicker. FEA agrees and shows the peak at the fixed end.

## Recap

- FEA: mesh, material, fixtures, loads, solve.
- Von Mises vs yield; FOS = yield / max stress.
- Check with hand calculations; beware singularities and wrong fixtures.
- Rendering: appearances, scenes, lighting, camera.

## Check yourself

### What does factor of safety < 1 mean?
- [x] The part is predicted to yield
- [ ] The part is very safe
- [ ] The mesh is too fine
Why: Stress exceeds yield strength.

### What is a fixture in FEA?
- [ ] A load
- [x] A boundary condition saying where and how the part is held
- [ ] A mesh element
Why: Without fixtures the part would just float away.

## Final test

### Yield strength [[Y]] MPa, maximum von Mises stress [[s]] MPa. What is the factor of safety?
Given: Y = one of 40, 70, 250, 275, 500, 880; k = one of 0.3, 0.5, 0.8, 1.2, 1.5; s = round(Y*k, 1)
- [x] [[round(Y/s, 2)]]
- [ ] [[round(s/Y, 2)]]
- [ ] [[round(Y - s, 1)]]
- [ ] [[round(Y*s/1000, 2)]]
Why: $[[Y]] / [[s]] \approx [[round(Y/s, 2)]]$.

### A cantilever [[b]] × [[h]] mm (bending in h) and [[L]] mm long has [[F]] N at the tip. What is the maximum bending stress?
Given: b = 5..20; h = 3..12; L = 50..200 step 10; F = 5..50 step 5
- [x] [[round(6*F*L/(b*h^2), 1)]] MPa
- [ ] [[round(6*F*L/(h*b^2), 1)]] MPa
- [ ] [[round(F/(b*h), 2)]] MPa
- [ ] [[round(12*F*L/(b*h^3), 2)]] MPa
Why: $\sigma = \frac{6FL}{bh^2} = \frac{6 \times [[F]] \times [[L]]}{[[b]] \times [[h]]^2} \approx [[round(6*F*L/(b*h^2), 1)]]$ MPa.

### What is the second moment of area of a [[b]] × [[h]] mm rectangle bending about its width?
Given: b = 5..30; h = 2..15
- [x] [[round(b*h^3/12, 1)]] mm⁴
- [ ] [[round(h*b^3/12, 1)]] mm⁴
- [ ] [[b*h]] mm⁴
- [ ] [[round(b*h^2/6, 1)]] mm⁴
Why: $I = bh^3/12 = [[b]] \times [[h]]^3/12 \approx [[round(b*h^3/12, 1)]]$ mm⁴.

### A rod of area [[A]] mm² carries [[F]] N in tension. What stress should FEA report far from any holes or corners?
Given: A = 10..200 step 10; F = 100..5000 step 100
- [x] [[round(F/A, 2)]] MPa
- [ ] [[round(A/F, 3)]] MPa
- [ ] [[F*A]] MPa
- [ ] [[F]] MPa
Why: $\sigma = F/A = [[F]] / [[A]] \approx [[round(F/A, 2)]]$ MPa.

### Mesh refinement at a sharp inside corner gives [[s1]], then [[round(s1*1.4, 0)]], then [[round(s1*1.96, 0)]] MPa. What does this suggest?
Given: s1 = 80..300 step 20
- [x] A stress singularity: add a fillet or read stress away from the corner
- [ ] The result has converged at [[round(s1*1.96, 0)]] MPa
- [ ] The material is wrong
- [ ] The load is too small
Why: Converging results level off; these keep rising.

### What is a mesh in FEA?
- [x] The model divided into small elements joined at nodes
- [ ] A surface texture
- [ ] A render setting
- [ ] A type of sketch
Why: Equations are solved for each element.

### What does von Mises stress combine?
- [x] All stress components into one value to compare with yield
- [ ] Mass and volume
- [ ] Displacement and time
- [ ] Temperature and pressure
Why: A single number for ductile materials.

### Where should the mesh be finer?
- [x] Where stress changes quickly, such as fillets and holes
- [ ] Everywhere equally
- [ ] Only on flat faces
- [ ] Far from loads
Why: Accuracy where it matters, speed elsewhere.

### What does linear static FEA assume?
- [x] Small deformations, linear elastic material and static loads
- [ ] Impact loads
- [ ] Rubber-like materials
- [ ] Fatigue
Why: Other cases need other analyses.

### Why compare FEA with a hand calculation?
- [x] To catch set-up errors like wrong fixtures, units or loads
- [ ] Hand calculations are always exact
- [ ] Software requires it
- [ ] It is faster than FEA
Why: Garbage in, garbage out.

### What do you check besides stress?
- [x] Displacement, to make sure deflection is acceptable
- [ ] Only colour
- [ ] File size
- [ ] Nothing
Why: A part can be strong but too flexible.

### What makes a render realistic?
- [x] Appearances, environment lighting, scene and camera settings
- [ ] The mesh size
- [ ] Fixtures
- [ ] Mates
Why: Ray tracing simulates light.

### What material data does a static study need?
- [x] Elastic modulus, Poisson's ratio and yield strength
- [ ] Only colour
- [ ] Only density
- [ ] Melting point
Why: Stiffness for strain, yield for safety.

### What factor of safety do medical devices often target?
- [ ] 0.5
- [ ] 1
- [x] 2 or more
- [ ] 100
Why: Uncertainty in loads, materials and use.

### Why is a render useful in a design review?
- [x] Non-engineers can judge appearance and ergonomics before a prototype exists
- [ ] It checks stress
- [ ] It replaces drawings
- [ ] It sets tolerances
Why: Clear communication saves iterations.
