---
title: Bending
word: bending moment
week: 12
topic: Bending
tier: full
minutes: 7
---
## Core idea

Beams carry loads across a span: floors, bridges, shelves, bone plates, the femur when you stand on one leg. Loads perpendicular to the beam create internal **shear forces** and **bending moments**; the moment bends the beam, compressing one side and stretching the other. Most beams fail or deflect too much because of bending.

## Shear and moment diagrams

Cut the beam at x and use equilibrium of one side: shear V(x) and moment M(x).

- $\frac{dV}{dx} = -w$ (distributed load), $\frac{dM}{dx} = V$: the moment is largest where the shear crosses zero.
- Simply supported, central point load P, span L: M_max = PL/4.
- Simply supported, uniform load w over L: M_max = wL²/8.
- Cantilever, end load P: M_max = PL at the wall.

## Flexural stress

$$\sigma = -\frac{M y}{I}, \qquad \sigma_{max} = \frac{M c}{I} = \frac{M}{S}$$
y is distance from the **neutral axis** (through the centroid, where stress is zero), I the **second moment of area**, c the distance to the outermost fibre, S = I/c the **section modulus**.

- Rectangle b × h: I = bh³/12, S = bh²/6.
- Solid circle: I = πd⁴/64, S = πd³/32.

Depth matters most (h³): an I-beam or a tube puts material far from the neutral axis. A plank on edge is far stiffer than flat.

## Deflection

Integrate EI y'' = M(x), or use standard results:

| Case | Max deflection |
|---|---|
| Simply supported, central P | PL³/(48EI) |
| Simply supported, uniform w | 5wL⁴/(384EI) |
| Cantilever, end P | PL³/(3EI) |

**EI** is the **flexural rigidity**.

## Example

A 1 m simply supported aluminium bar (E = 69 GPa), 20 × 40 mm, loaded at the centre with 2 kN, standing on its 40 mm edge (h = 40): M = 2000 × 1000/4 = 500,000 N·mm; I = 20 × 40³/12 ≈ 106,667 mm⁴; σ = 500,000 × 20/106,667 ≈ 93.8 MPa; deflection = 2000 × 1000³/(48 × 69,000 × 106,667) ≈ 5.7 mm. Laid flat (h = 20), I is 4× smaller: stress 2× and deflection 4× larger.

## Recap

- Draw V and M diagrams; M_max where V = 0.
- PL/4, wL²/8, PL for standard cases.
- σ = My/I; σ_max = M/S; rectangle S = bh²/6; circle πd³/32.
- Deflections PL³/48EI, 5wL⁴/384EI, PL³/3EI.

## Check yourself

### Where is bending stress zero?
- [x] At the neutral axis
- [ ] At the top surface
- [ ] At the supports only
Why: Fibres there neither stretch nor shorten.

### Why is a plank stiffer on edge than flat?
- [x] I depends on the cube of the depth
- [ ] It is heavier on edge
- [ ] Gravity acts differently
Why: bh³/12.

## Final test

### A simply supported beam of span [[L]] m carries [[P]] kN at midspan. What is the maximum bending moment?
Given: L = 1..10; P = 1..50
- [x] [[P*L/4]] kN·m
- [ ] [[P*L/8]] kN·m
- [ ] [[P*L]] kN·m
- [ ] [[P*L/2]] kN·m
Why: $PL/4 = [[P]] \times [[L]]/4$.

### A [[b]] × [[h]] mm rectangular beam carries M = [[M]] kN·m. What is the maximum bending stress?
Given: b = 10..60 step 10; h = 20..120 step 10; M = one of 0.5, 1, 2, 5, 10
- [x] [[round(M*1000000*6/(b*h^2), 2)]] MPa
- [ ] [[round(M*1000000*6/(h*b^2), 2)]] MPa
- [ ] [[round(M*1000000*12/(b*h^3), 4)]] MPa
- [ ] [[round(M*1000000/(b*h), 2)]] MPa
Why: $\sigma = M/S = 6M/(bh^2)$.

### A cantilever of length [[L]] mm, EI = [[EI]] × 10⁹ N·mm², has [[P]] N at its end. What is the tip deflection?
Given: L = 200..1000 step 100; EI = one of 1, 2, 5, 10, 20; P = 100..1000 step 100
- [x] [[round(P*L^3/(3*EI*1000000000), 3)]] mm
- [ ] [[round(P*L^3/(48*EI*1000000000), 4)]] mm
- [ ] [[round(P*L^2/(2*EI*1000000000), 5)]] mm
- [ ] [[round(P*L^3/(EI*1000000000), 3)]] mm
Why: $PL^3/(3EI)$.

### A simply supported beam of span [[L]] m carries a uniform [[w]] kN/m. What is the maximum moment?
Given: L = 2..12; w = 1..20
- [x] [[w*L^2/8]] kN·m
- [ ] [[w*L^2/4]] kN·m
- [ ] [[w*L/8]] kN·m
- [ ] [[w*L^2/2]] kN·m
Why: $wL^2/8$.

### A solid round bar of diameter [[d]] mm carries M = [[M]] N·m. What is the maximum bending stress?
Given: d = 10..50 step 5; M = 10..500 step 10
- [x] [[round(32*M*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(16*M*1000/(pi*d^3), 2)]] MPa
- [ ] [[round(64*M*1000/(pi*d^4), 4)]] MPa
- [ ] [[round(M*1000/(pi*d^2/4), 2)]] MPa
Why: $\sigma = 32M/(\pi d^3)$.

### What is the neutral axis?
- [x] The line through the centroid where bending stress is zero
- [ ] The top surface
- [ ] The support line
- [ ] The line of the load
Why: Tension one side, compression the other.

### What is the second moment of area I?
- [x] A section property describing resistance to bending
- [ ] The mass moment of inertia
- [ ] The area of the section
- [ ] The beam's length
Why: bh³/12 for a rectangle.

### What is the section modulus?
- [x] S = I/c, so σ_max = M/S
- [ ] E × I
- [ ] The area
- [ ] Load per length
Why: Combines size and shape.

### Where is the bending moment largest?
- [x] Where the shear force is zero (or changes sign)
- [ ] Where the shear is largest
- [ ] Always at the supports
- [ ] At the ends of a simply supported beam
Why: dM/dx = V.

### What is flexural rigidity?
- [x] EI: resistance to bending deflection
- [ ] GJ
- [ ] AE
- [ ] M/I
Why: Appears in every deflection formula.

### Why are I-beams efficient?
- [x] They put most material far from the neutral axis, maximising I per kg
- [ ] They are solid
- [ ] They have no flanges
- [ ] They avoid shear
Why: Flanges carry the bending stress.

### Where is the maximum moment in a cantilever with an end load?
- [x] At the fixed support
- [ ] At the free end
- [ ] At midspan
- [ ] It is uniform
Why: M = PL there.

### What does doubling the span do to a central point-load deflection?
- [x] Multiplies it by 8
- [ ] Doubles it
- [ ] Quadruples it
- [ ] No change
Why: Deflection ∝ L³.

### Which side of a simply supported beam under downward load is in tension?
- [x] The bottom
- [ ] The top
- [ ] Neither
- [ ] Both
Why: It sags.

### How does the femur carry load when standing on one leg?
- [x] In combined compression and bending, because the hip load is offset from the shaft axis
- [ ] In pure tension
- [ ] In pure torsion
- [ ] It carries no load
Why: The femoral neck creates an offset.
