---
title: Light, refraction and lenses
word: refraction
week: 14
topic: Magnetism and optics
tier: full
minutes: 5
majors: be
---
## Core idea

Light travels in straight lines until it meets a surface. There it **reflects** (bounces back) or **refracts** (bends as it enters a new material). Mirrors, lenses, glasses, microscopes, the eye itself and the optical fibres in an endoscope all work with these two effects.

## Reflection and refraction

**Reflection**: the angle of reflection equals the angle of incidence, both measured from the **normal** (the line perpendicular to the surface).

**Refraction**: light is slower in a material than in vacuum. The **refractive index** is $n = c/v$, where $c = 3 \times 10^8$ m/s. Water has $n \approx 1.33$, glass about 1.5. Going into a material with a larger $n$, light bends **towards** the normal. **Snell's law**:

$$n_1 \sin\theta_1 = n_2 \sin\theta_2$$

## Total internal reflection

Going from a larger $n_1$ to a smaller $n_2$, light bends away from the normal. Beyond the **critical angle**, where $\sin\theta_c = \dfrac{n_2}{n_1}$, no light gets out: it all reflects. Into air ($n_2 = 1$), $\sin\theta_c = 1/n$. Optical fibres trap light this way, which lets endoscopes look inside the body.

## Lenses

A converging (convex) lens brings parallel rays to a focus at its **focal length** $f$; a diverging (concave) lens spreads them out and has a negative $f$. For an object at distance $d_o$, the image forms at $d_i$:

$$\frac{1}{f} = \frac{1}{d_o} + \frac{1}{d_i}$$

The **magnification** is $m = -\dfrac{d_i}{d_o}$: the image height is $|m|$ times the object height, and a negative $m$ means the image is upside down. Opticians use the **power** $P = 1/f$ with $f$ in metres, in **dioptres** (D). Thin lenses in contact add their powers.

## The eye

The cornea and lens focus light onto the retina. A short-sighted (myopic) eye focuses in front of the retina and is corrected with a **diverging** lens (negative power); a long-sighted eye needs a **converging** lens (positive power).

## Worked example

An object 30 cm from a lens with $f = 10$ cm: $\dfrac{1}{d_i} = \dfrac{1}{10} - \dfrac{1}{30} = \dfrac{2}{30}$, so $d_i = 15$ cm. The magnification is $-15/30 = -0.5$: half size, upside down.

## Recap

- Reflection: angle in = angle out. Refraction: $n = c/v$, $n_1\sin\theta_1 = n_2\sin\theta_2$.
- Total internal reflection beyond $\sin\theta_c = n_2/n_1$: fibres and endoscopes.
- Lens equation $1/f = 1/d_o + 1/d_i$; magnification $-d_i/d_o$; power $1/f$ in dioptres.
- Myopia: diverging lens; long sight: converging lens.

## Check yourself

### Light enters water from air at an angle. Which way does it bend?
- [x] Towards the normal
- [ ] Away from the normal
- [ ] It doesn't bend
Why: Water has the larger refractive index, so the light slows and bends towards the normal.

### Which lens corrects short sight (myopia)?
- [ ] A converging lens
- [x] A diverging lens
- [ ] No lens can
Why: The myopic eye focuses too strongly, so a diverging lens spreads the light first.

### Why can an optical fibre carry light around bends?
- [ ] The light is absorbed and re-emitted
- [x] Total internal reflection keeps the light inside
- [ ] The fibre is a mirror on the outside
Why: The light meets the wall beyond the critical angle, so all of it reflects.

## Final test

### Light enters a material with refractive index $[[n]]$. How fast does it travel there?
Given: n = one of 1.33, 1.44, 1.5, 1.6, 2.42
- [x] $[[round(3/n, 2)]] \times 10^8$ m/s
- [ ] $[[round(3*n, 2)]] \times 10^8$ m/s
- [ ] $3 \times 10^8$ m/s
- [ ] $[[round(n/3, 2)]] \times 10^8$ m/s
Why: $v = \dfrac{c}{n} = \dfrac{3 \times 10^8}{[[n]]} \approx [[round(3/n, 2)]] \times 10^8$ m/s.

### Light hits a material of index $[[n]]$ from air at $[[a]]°$ to the normal. What is $\sin\theta_2$ for the refracted ray?
Given: n = one of 1.33, 1.5, 1.6; a = one of 30, 45, 60
- [x] $[[round(sin(a*pi/180)/n, 3)]]$
- [ ] $[[round(sin(a*pi/180)*n, 3)]]$
- [ ] $[[round(sin(a*pi/180), 3)]]$
- [ ] $[[round(cos(a*pi/180)/n, 3)]]$
Why: Snell: $1 \times \sin [[a]]° = [[n]] \sin\theta_2$, so $\sin\theta_2 = \dfrac{[[round(sin(a*pi/180), 3)]]}{[[n]]} \approx [[round(sin(a*pi/180)/n, 3)]]$.

### A fibre core has refractive index $[[n]]$ and is surrounded by air. What is $\sin$ of its critical angle?
Given: n = one of 1.33, 1.45, 1.5, 1.6, 2.42
- [x] $[[round(1/n, 3)]]$
- [ ] $[[n]]$
- [ ] $[[round(n - 1, 3)]]$
- [ ] $[[round(1/n^2, 3)]]$
Why: $\sin\theta_c = \dfrac{n_2}{n_1} = \dfrac{1}{[[n]]} \approx [[round(1/n, 3)]]$.

### An object is $[[a]]$ cm from a converging lens with $f = [[f]]$ cm. Where is the image?
Given: f = 5..20; m = one of 1.5, 2, 3, 5; a = f*m
- [x] $[[round(f*a/(a - f), 2)]]$ cm from the lens
- [ ] $[[round(f*a/(a + f), 2)]]$ cm from the lens
- [ ] $[[a - f]]$ cm from the lens
- [ ] $[[a + f]]$ cm from the lens
Why: $\dfrac{1}{d_i} = \dfrac{1}{[[f]]} - \dfrac{1}{[[a]]}$, so $d_i = \dfrac{[[f]] \times [[a]]}{[[a]] - [[f]]} \approx [[round(f*a/(a - f), 2)]]$ cm.

### A $[[h]]$ cm object $[[a]]$ cm from a lens forms an image $[[b]]$ cm behind it. How tall is the image?
Given: h = 1..5; a = one of 10, 20, 40; b = one of 15, 30, 60
- [x] $[[round(h*b/a, 2)]]$ cm, upside down
- [ ] $[[round(h*a/b, 2)]]$ cm, upside down
- [ ] $[[h]]$ cm, upright
- [ ] $[[round(h*(a + b)/a, 2)]]$ cm, upside down
Why: $|m| = \dfrac{d_i}{d_o} = \dfrac{[[b]]}{[[a]]}$, so the image is $[[h]] \times [[round(b/a, 3)]] \approx [[round(h*b/a, 2)]]$ cm, and the minus sign in $m$ means upside down.

### A lens has a focal length of $[[f]]$ cm. What is its power?
Given: f = one of 20, 25, 40, 50, -50, -25, -20
- [x] $[[100/f]]$ D
- [ ] $[[f]]$ D
- [ ] $[[1/f]]$ D
- [ ] $[[-100/f]]$ D
Why: $P = \dfrac{1}{f} = \dfrac{1}{[[f/100]]\ \text{m}} = [[100/f]]$ D. Use metres, and keep the sign.

### What is the law of reflection?
- [x] The angle of reflection equals the angle of incidence
- [ ] Light always reflects straight back
- [ ] The reflected ray is twice the angle
- [ ] Reflection only happens in mirrors
Why: Both angles are measured from the normal.

### What is the refractive index of a material?
- [ ] Its density
- [x] The speed of light in vacuum divided by its speed in the material
- [ ] The angle light bends by
- [ ] Its colour
Why: $n = c/v$; a larger $n$ means slower light.

### When can total internal reflection happen?
- [ ] Going from air into glass
- [x] Going from a larger refractive index to a smaller one, beyond the critical angle
- [ ] At any angle in any material
- [ ] Only in mirrors
Why: Only light leaving the denser material bends away from the normal and can be trapped.

### What does a negative magnification mean?
- [x] The image is upside down
- [ ] The image is smaller
- [ ] There is no image
- [ ] The lens is diverging
Why: $m = -d_i/d_o$ is negative for a real image behind a converging lens.

### What is a dioptre?
- [ ] The unit of focal length
- [x] The unit of lens power: one over the focal length in metres
- [ ] The unit of refractive index
- [ ] The unit of magnification
Why: A lens with $f = 0.5$ m has a power of 2 D.

### Two thin lenses of $+2$ D and $+3$ D are placed together. What is the combined power?
- [ ] $6$ D
- [x] $5$ D
- [ ] $1$ D
- [ ] $1.2$ D
Why: For thin lenses in contact, the powers add.

### What sign does the focal length of a diverging lens have?
- [ ] Positive
- [x] Negative
- [ ] Zero
- [ ] It has no focal length
Why: It spreads light out, so its focal point is virtual and $f < 0$.

### Which lens corrects long sight?
- [x] A converging lens (positive power)
- [ ] A diverging lens (negative power)
- [ ] A flat glass plate
- [ ] A mirror
Why: The long-sighted eye focuses too weakly, so a converging lens adds focusing power.
