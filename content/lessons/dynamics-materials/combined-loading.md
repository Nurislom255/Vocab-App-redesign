---
title: Combined loading and stress transformation
word: principal stress
week: 13
topic: Combined loading and stress transformation
tier: hard
minutes: 9
---
## Core idea

Real parts are loaded several ways at once: a shaft bends and twists, a pressure vessel stretches in two directions, a bone is compressed, bent and twisted. The stresses combine, and the most dangerous ones may act on planes you never drew. **Stress transformation** finds them; **failure criteria** compare them with the material's strength.

## Combining stresses

At a point, superpose the stresses from each load: axial σ = F/A, bending σ = My/I, torsion τ = Tc/J, transverse shear. In 2D, the state of stress is (σx, σy, τxy).

Thin-walled pressure vessel (radius r, wall t, pressure p): hoop stress σ_h = pr/t, longitudinal stress σ_l = pr/(2t). That is why pipes split lengthwise.

## Principal stresses

Rotating the element changes the components. The extremes, the **principal stresses**, act on planes with zero shear:
$$\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$$
at angle $\tan 2\theta_p = \frac{2\tau_{xy}}{\sigma_x - \sigma_y}$.

**Maximum in-plane shear stress**: $\tau_{max} = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2} = \frac{\sigma_1 - \sigma_2}{2}$, on planes at 45° to the principal ones.

## Mohr's circle

Plot points (σx, τxy) and (σy, −τxy); join them; the line's midpoint is the **centre** C = (σx + σy)/2 and half its length is the **radius** R. Then σ₁ = C + R, σ₂ = C − R, τ_max = R. A rotation θ on the element is 2θ on the circle. Pure shear τ gives a circle centred at 0 with σ₁ = τ, σ₂ = −τ: hence tension at 45° in a twisted shaft.

## Failure criteria

- **Ductile** materials yield in shear:
  - **Tresca** (maximum shear stress): yield when σ_max − σ_min = σ_y.
  - **von Mises** (distortion energy): yield when $\sigma_v = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2} \ge \sigma_y$. For σ and τ only: $\sigma_v = \sqrt{\sigma^2 + 3\tau^2}$. Slightly less conservative than Tresca; used by FEA.
- **Brittle** materials fracture in tension: **maximum normal stress** criterion, σ₁ ≥ σ_UTS (Rankine). Bone, ceramics and cast iron behave this way in tension.

Safety factor = σ_y / σ_v (ductile).

## Example

A shaft has bending stress 80 MPa and torsional shear 40 MPa at its surface. σ₁,₂ = 40 ± √(40² + 40²) = 40 ± 56.6 → 96.6 and −16.6 MPa. τ_max = 56.6 MPa. von Mises: √(80² + 3 × 40²) ≈ 105.8 MPa. Steel with σ_y = 250 MPa: FS ≈ 2.4 (Tresca: 250/113.1 ≈ 2.2).

## Recap

- Superpose axial, bending, torsion stresses at a point.
- Pressure vessels: hoop pr/t, longitudinal pr/2t.
- Principal stresses C ± R; τ_max = R; Mohr's circle.
- Ductile: Tresca, von Mises √(σ² + 3τ²); brittle: maximum normal stress.

## Check yourself

### What is special about principal planes?
- [x] Shear stress is zero on them
- [ ] Normal stress is zero on them
- [ ] They are always horizontal
Why: Normal stress is extreme there.

### Why do pipes under pressure tend to split lengthwise?
- [x] Hoop stress is twice the longitudinal stress
- [ ] Longitudinal stress is larger
- [ ] Pipes are weaker along their length always
Why: pr/t vs pr/2t.

## Final test

### σx = [[sx]], σy = [[sy]], τxy = [[t]] MPa. What are the principal stresses?
Given: sx = -60..120 step 20; sy = -60..60 step 20; t = 10..60 step 10
- [x] [[round((sx + sy)/2 + sqrt(((sx - sy)/2)^2 + t^2), 1)]] and [[round((sx + sy)/2 - sqrt(((sx - sy)/2)^2 + t^2), 1)]] MPa
- [ ] [[round((sx + sy)/2 + sqrt((sx - sy)^2 + t^2), 1)]] and [[round((sx + sy)/2 - sqrt((sx - sy)^2 + t^2), 1)]] MPa
- [ ] [[sx]] and [[sy]] MPa
- [ ] [[round(sx + t, 1)]] and [[round(sy - t, 1)]] MPa
Why: C = [[(sx + sy)/2]], R = $\sqrt{([[(sx - sy)/2]])^2 + [[t]]^2} \approx [[round(sqrt(((sx - sy)/2)^2 + t^2), 1)]]$.

### σx = [[sx]], σy = [[sy]], τxy = [[t]] MPa. What is the maximum in-plane shear stress?
Given: sx = -60..120 step 20; sy = -60..60 step 20; t = 10..60 step 10
- [x] [[round(sqrt(((sx - sy)/2)^2 + t^2), 1)]] MPa
- [ ] [[t]] MPa
- [ ] [[round(sqrt((sx - sy)^2 + t^2), 1)]] MPa
- [ ] [[round(abs(sx - sy)/2 + t, 1)]] MPa
Why: τ_max = R = $\sqrt{(\frac{\sigma_x - \sigma_y}{2})^2 + \tau^2}$.

### A point has σ = [[s]] MPa (bending) and τ = [[t]] MPa (torsion). What is the von Mises stress?
Given: s = 20..200 step 20; t = 10..100 step 10
- [x] [[round(sqrt(s^2 + 3*t^2), 1)]] MPa
- [ ] [[round(sqrt(s^2 + 4*t^2), 1)]] MPa
- [ ] [[round(s + t, 1)]] MPa
- [ ] [[round(sqrt(s^2 + t^2), 1)]] MPa
Why: $\sqrt{[[s]]^2 + 3 \times [[t]]^2}$ (the Tresca equivalent uses 4τ²).

### A thin vessel, radius [[r]] mm, wall [[w]] mm, pressure [[p]] MPa. What are the hoop and longitudinal stresses?
Given: r = 50..500 step 50; w = one of 2, 3, 5, 8, 10; p = one of 0.5, 1, 2, 5
- [x] [[round(p*r/w, 1)]] and [[round(p*r/(2*w), 1)]] MPa
- [ ] [[round(p*r/(2*w), 1)]] and [[round(p*r/w, 1)]] MPa
- [ ] [[round(p*r/w, 1)]] and [[round(p*r/w, 1)]] MPa (equal)
- [ ] [[round(p*w/r, 3)]] and [[round(p*w/(2*r), 3)]] MPa
Why: Hoop $pr/t$; longitudinal $pr/(2t)$.

### Steel (σ_y = [[y]] MPa) at a point has von Mises stress [[v]] MPa. What is the factor of safety, and does it yield?
Given: y = one of 250, 350, 500; k = one of 0.4, 0.5, 0.8, 1.25, 1.5; v = round(y*k, 0)
- [x] [[round(y/v, 2)]], [[if(v >= y, "yes", "no")]]
- [ ] [[round(v/y, 2)]], [[if(v >= y, "no", "yes")]]
- [ ] [[round(y - v, 1)]], [[if(v >= y, "yes", "no")]]
Why: FS = [[y]]/[[v]].

### What does Mohr's circle show?
- [x] How normal and shear stress change with the orientation of the plane
- [ ] Beam deflection
- [ ] Vibration modes
- [ ] Stress–strain curves
Why: Every point on the circle is one plane.

### What is the centre of Mohr's circle?
- [x] (σx + σy)/2 on the σ axis
- [ ] The origin always
- [ ] τxy
- [ ] σx
Why: The average normal stress.

### A rotation θ of the element corresponds to what on Mohr's circle?
- [x] 2θ
- [ ] θ
- [ ] θ/2
- [ ] 90° always
Why: The double-angle relations.

### Which criterion is used for brittle materials?
- [x] Maximum normal stress (Rankine)
- [ ] von Mises
- [ ] Tresca
- [ ] None
Why: They fracture in tension.

### What is the Tresca criterion?
- [x] Yield when the maximum shear stress reaches half the yield strength (σ_max − σ_min = σ_y)
- [ ] Yield when σ₁ = σ_UTS
- [ ] Yield when strain is 0.2 %
- [ ] Yield when energy is zero
Why: Maximum shear stress theory.

### Which is more conservative: Tresca or von Mises?
- [x] Tresca
- [ ] von Mises
- [ ] They always agree
- [ ] Neither
Why: Tresca's hexagon lies inside the von Mises ellipse.

### Why does a shaft in pure torsion have tensile stress at 45°?
- [x] Pure shear has principal stresses +τ and −τ at 45°
- [ ] Torsion is tension
- [ ] Gravity
- [ ] It doesn't
Why: Mohr's circle centred at 0.

### What does superposition of stresses assume?
- [x] Linear elastic behaviour and small deformations
- [ ] Plastic flow
- [ ] Large rotations
- [ ] Brittle fracture
Why: Effects add only when linear.

### Which stress does FEA usually report for ductile metals?
- [x] von Mises
- [ ] Tresca
- [ ] Maximum normal
- [ ] Hoop
Why: It predicts yield well.

### Where on a shaft under bending and torsion is the critical point?
- [x] At the outer surface where bending stress is largest
- [ ] At the centre
- [ ] On the neutral axis
- [ ] Anywhere
Why: Both bending and torsional stress peak at the surface.
