---
title: Structural FEA
word: finite element analysis
week: 11
topic: Structural FEA
tier: hard
minutes: 9
---
## Core idea

Hand formulas cover beams, shafts and plates; real parts have holes, ribs and odd shapes. **Finite element analysis** (FEA) splits the part into thousands of small **elements**, solves the stiffness equations for each, and gives stresses and displacements everywhere. It is powerful, but it always gives an answer, even a wrong one. The engineer's job is to set it up correctly and to judge the results.

## Workflow

1. **Simplify** geometry: remove cosmetic fillets, logos and tiny holes far from critical areas. Keep fillets where stress concentrates.
2. **Material**: E, ν, yield strength (linear static assumes elastic behaviour).
3. **Fixtures** (boundary conditions): fixed, roller/slider, hinge, bolt connections. Unrealistic fixtures are the most common error: a fully fixed face is stiffer than any real support, and creates artificial stress peaks.
4. **Loads**: forces, pressure, gravity, bearing loads, remote loads; take them from hand calculation or motion studies (week 10).
5. **Contacts** in assemblies: bonded, no-penetration, bolts.
6. **Mesh**: solid tetrahedral elements (second order for accuracy); **refine** where stress gradients are high.
7. **Solve** and **check**.

## Interpreting results

- **Displacement**: check it is realistic and matches expectations (linear static assumes small displacements).
- **von Mises stress** for ductile metals (week 13 of Dynamics); max principal stress for brittle materials.
- **Factor of safety** = yield ÷ von Mises; plot FoS to find regions below target.
- **Singularities**: sharp re-entrant corners, point loads and point fixtures give stresses that grow without limit as the mesh is refined. Ignore them or model a real fillet; don't design to them.

## Verification

- **Mesh convergence**: refine the mesh until the result of interest changes less than ~5 %.
- **Hand calculation**: compare with a beam or plate formula for a sanity check.
- **Reaction forces**: should equal the applied loads.
- Physical tests for critical parts.

## Example

A 6 mm steel bracket with 1000 N at its tip: hand calculation as a cantilever gives 120 MPa at the root. FEA shows 115 MPa near the root and 380 MPa at a sharp inside corner. Refining the mesh raises the corner value further: a singularity. Adding a 3 mm fillet gives a converged peak of 175 MPa; FoS = 250/175 = 1.4. The designer thickens to 8 mm for FoS > 2.

## Recap

- Simplify, material, fixtures, loads, contacts, mesh, solve, check.
- Realistic fixtures; second-order mesh refined at stress gradients.
- von Mises and FoS; singularities at sharp corners and point loads.
- Mesh convergence, hand calculations, reaction checks.

## Check yourself

### What is a stress singularity?
- [x] A stress that keeps rising as the mesh is refined, at sharp corners or point loads
- [ ] The true maximum stress
- [ ] A mesh error message
Why: Infinite in theory; don't design to it.

### Why is a fully fixed face often unrealistic?
- [x] Real supports are never perfectly rigid, so it overstiffens the model
- [ ] It is never allowed
- [ ] It removes all stress
Why: Creates artificial peaks.

## Final test

### Yield strength is [[y]] MPa and the peak von Mises stress is [[s]] MPa. What is the factor of safety? Is it above [[t]]?
Given: y = one of 250, 275, 350, 500, 880; s = 50..400 step 25; t = one of 1.5, 2, 3
Require: abs(y/s - t) > 0.01
- [x] [[round(y/s, 2)]], [[if(y/s > t, "yes", "no")]]
- [ ] [[round(s/y, 3)]], [[if(s/y > t, "yes", "no")]]
- [ ] [[round(y/s, 2)]], [[if(y/s > t, "no", "yes")]]
- [ ] [[round(y - s, 0)]], [[if(y - s > t, "yes", "no")]]
Why: FoS = [[y]]/[[s]].

### Peak stress is [[a]] MPa with a coarse mesh and [[b]] MPa after refining. What is the change, and has it converged (< 5 %)?
Given: a = 110..300 step 10; d = one of 1, 2, 3, 4, 6, 8, 12, 20; b = round(a*(1 + d/100), 0)
- [x] [[round(100*(b - a)/a, 1)]] %, [[if(100*(b - a)/a < 5, "yes", "no")]]
- [ ] [[b - a]] %, [[if(b - a < 5, "yes", "no")]]
- [ ] [[round(100*(b - a)/a, 1)]] %, [[if(100*(b - a)/a < 5, "no", "yes")]]
Why: $([[b]] - [[a]])/[[a]]$.

### A cantilever bracket of length [[L]] mm, width [[w]] mm, thickness [[t]] mm carries [[F]] N at its tip. What bending stress does the hand calculation give at the root?
Given: L = 50..200 step 25; w = one of 20, 30, 40, 50; t = one of 4, 5, 6, 8, 10; F = 200..2000 step 200
- [x] [[round(6*F*L/(w*t^2), 1)]] MPa
- [ ] [[round(6*F*L/(t*w^2), 1)]] MPa
- [ ] [[round(F*L/(w*t^2), 1)]] MPa
- [ ] [[round(F/(w*t), 2)]] MPa
Why: $\sigma = 6FL/(wt^2)$ with M = FL and S = wt²/6.

### A model has [[n]] thousand nodes, 3 degrees of freedom each. How many equations does the solver handle?
Given: n = one of 10, 25, 50, 100, 200, 500
- [x] [[3*n]] thousand
- [ ] [[n]] thousand
- [ ] [[6*n]] thousand
- [ ] [[n^2]] thousand
Why: Solid elements have 3 translations per node.

### Applied loads total [[F]] N. The reactions read [[R]] N. What is the error, and is it acceptable (< 1 %)?
Given: F = 1000..10000 step 500; e = one of 0.2, 0.5, 2, 5, 10; R = F*(1 - e/100)
- [x] [[e]] %, [[if(e < 1, "acceptable", "check the setup")]]
- [ ] [[e]] %, [[if(e < 1, "check the setup", "acceptable")]]
- [ ] [[round(F - R, 1)]] %, [[if(F - R < 1, "acceptable", "check the setup")]]
Why: Reactions should balance the applied loads.

### What does FEA stand for?
- [x] Finite element analysis
- [ ] Final engineering assessment
- [ ] Fixed edge approximation
- [ ] Force equilibrium algorithm
Why: The part is divided into finite elements.

### What is mesh convergence?
- [x] Refining the mesh until the result of interest stops changing significantly
- [ ] Making the coarsest mesh possible
- [ ] Merging parts
- [ ] Removing elements
Why: Typically < 5 % change.

### Which stress is used for ductile metals?
- [x] von Mises
- [ ] Maximum principal only
- [ ] Hoop stress
- [ ] Contact pressure
Why: It predicts yielding.

### What is a fixture in FEA?
- [x] A boundary condition restraining how the model can move
- [ ] A load
- [ ] A mesh control
- [ ] A material
Why: Fixed, roller, hinge, etc.

### Why simplify geometry before meshing?
- [x] Tiny features add elements and time without affecting results far away
- [ ] To change the material
- [ ] Meshes need simple shapes always
- [ ] It is not done
Why: Keep fillets at critical areas.

### What does linear static analysis assume?
- [x] Small displacements and elastic material behaviour
- [ ] Large rotations
- [ ] Plastic flow
- [ ] Moving parts
Why: Check displacements and stress < yield.

### Why compare FEA with a hand calculation?
- [x] To catch setup errors with a quick sanity check
- [ ] Hand calculations are always exact
- [ ] FEA requires it
- [ ] To make the mesh finer
Why: Order-of-magnitude agreement expected.

### Where should the mesh be refined?
- [x] Where stress changes rapidly, such as fillets and holes
- [ ] Everywhere equally
- [ ] Only at fixtures
- [ ] Only where stress is low
Why: High gradients need small elements.

### Why are second-order elements preferred?
- [x] They model curved geometry and stress gradients more accurately
- [ ] They are faster
- [ ] They use fewer nodes
- [ ] They ignore material
Why: Mid-side nodes.

### What is a bonded contact?
- [x] Touching faces glued together so they move as one
- [ ] Faces that may separate
- [ ] A bolt
- [ ] A spring
Why: The default in many tools.

### Why should you not design to a singularity stress?
- [x] It is a mathematical artefact that grows with refinement, not a real value
- [ ] It is always too low
- [ ] It is the yield strength
- [ ] It's the average stress
Why: Model a real fillet instead.
