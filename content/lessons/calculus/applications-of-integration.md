---
title: Areas, volumes and work
word: solid of revolution
week: 13
topic: Applications of integration
tier: hard
minutes: 6
---
## Core idea

The integral adds up many thin pieces. Choose the right piece and you can measure more than area under a curve: area **between** curves, **volumes**, **work**, and **average values**. In every case: slice, write the size of one slice, integrate.

## Area between curves

If $f(x) \ge g(x)$ on $[a, b]$, a thin vertical strip has height $f - g$, so

$$\text{Area} = \int_a^b \big(f(x) - g(x)\big)\,dx \qquad \text{(top minus bottom)}$$

Example: between $y = 2x$ and $y = x^2$. They meet where $x^2 = 2x$, at $x = 0$ and $x = 2$, and $2x$ is on top: $\int_0^2 (2x - x^2)\,dx = \left[x^2 - \dfrac{x^3}{3}\right]_0^2 = 4 - \dfrac{8}{3} = \dfrac{4}{3}$. In general, between $y = kx$ and $y = x^2$ the area is $\dfrac{k^3}{6}$.

## Volumes of revolution

Spin the region under $y = f(x)$, $a \le x \le b$, around the $x$-axis. Each slice is a thin **disk** of radius $f(x)$:

$$V = \int_a^b \pi f(x)^2\,dx$$

Example: $y = x$ from $0$ to $h$ spins into a cone: $V = \int_0^h \pi x^2\,dx = \dfrac{\pi h^3}{3}$. If the region has a hole (between two curves), subtract the inner disk: **washers**, $\pi\int (R^2 - r^2)\,dx$.

Spinning around the **$y$-axis** instead, use **shells**: a thin strip at $x$ sweeps out a cylinder of radius $x$, height $f(x)$ and thickness $dx$:

$$V = \int_a^b 2\pi x\,f(x)\,dx$$

Example: $y = x^2$, $0 \le x \le 2$, around the $y$-axis: $V = \int_0^2 2\pi x^3\,dx = 2\pi \cdot \dfrac{16}{4} = 8\pi$.

## Worked example: work

Work is force times distance. When the force changes with position, $W = \int_a^b F(x)\,dx$. A spring pulls back with $F = kx$ when stretched $x$ metres (Hooke's law; $k$ in N/m), so stretching it from $0$ to $d$ takes

$$W = \int_0^d kx\,dx = \frac{k d^2}{2} \text{ joules}$$

## Average value

The average height of $f$ on $[a, b]$ is the area divided by the width:

$$f_{\text{avg}} = \frac{1}{b - a}\int_a^b f(x)\,dx$$

Example: $x^2$ on $[0, 3]$: $\dfrac{1}{3} \cdot 9 = 3$.

## Recap

- Area between curves: $\int (\text{top} - \text{bottom})$.
- Disks around the $x$-axis: $\pi\int f^2$. Shells around the $y$-axis: $2\pi\int x f$.
- Work: $\int F\,dx$; spring: $\dfrac{kd^2}{2}$.
- Average value: $\dfrac{1}{b - a}\int_a^b f$.

## Check yourself

### What is the area between $y = 2x$ and $y = x^2$?
- [ ] $4$
- [x] $\dfrac{4}{3}$
- [ ] $\dfrac{8}{3}$
Why: They meet at $0$ and $2$: $\int_0^2 (2x - x^2)\,dx = 4 - \dfrac{8}{3} = \dfrac{4}{3}$.

### Spinning $y = f(x)$ around the $x$-axis, what is the volume formula?
- [x] $\int_a^b \pi f(x)^2\,dx$
- [ ] $\int_a^b 2\pi f(x)\,dx$
- [ ] $\int_a^b f(x)^2\,dx$
Why: Each slice is a disk of radius $f(x)$ and area $\pi f(x)^2$.

### What is the average value of $x^2$ on $[0, 3]$?
- [ ] $9$
- [x] $3$
- [ ] $4.5$
Why: $\dfrac{1}{3}\int_0^3 x^2\,dx = \dfrac{1}{3} \cdot 9 = 3$.

## Final test

### What is the area between $y = [[k]]x$ and $y = x^2$?
Given: k = 2..9
- [x] $[[frac(k^3, 6)]]$
- [ ] $[[frac(k^3, 2)]]$
- [ ] $[[frac(k^3, 3)]]$
- [ ] $[[k^2]]$
Why: They meet at $x = 0$ and $x = [[k]]$, with $[[k]]x$ on top: $\int_0^{[[k]]} ([[k]]x - x^2)\,dx = \dfrac{[[k^3]]}{2} - \dfrac{[[k^3]]}{3} = [[frac(k^3, 6)]]$.

### The region under $y = x$ from $0$ to $[[h]]$ spins around the $x$-axis. What is the volume?
Given: h = 2..9
- [x] $[[frac(h^3, 3)]]\pi$
- [ ] $[[frac(h^2, 2)]]\pi$
- [ ] $[[h^3]]\pi$
- [ ] $[[frac(h^3, 3)]]$
Why: Disks of radius $x$: $\int_0^{[[h]]} \pi x^2\,dx = \pi \cdot \dfrac{[[h^3]]}{3}$, the volume of a cone.

### The region under $y = \sqrt{x}$ from $0$ to $[[b]]$ spins around the $x$-axis. What is the volume?
Given: b = 2..12
- [x] $[[frac(b^2, 2)]]\pi$
- [ ] $[[frac(2*b^3, 3)]]\pi$
- [ ] $[[b^2]]\pi$
- [ ] $[[frac(b, 2)]]\pi$
Why: Disks of radius $\sqrt{x}$ have area $\pi x$: $\int_0^{[[b]]} \pi x\,dx = \pi \cdot \dfrac{[[b^2]]}{2} = [[frac(b^2, 2)]]\pi$.

### The region under $y = x^2$, $0 \le x \le [[b]]$, spins around the $y$-axis. What is the volume?
Given: b = 2..8
- [x] $[[frac(b^4, 2)]]\pi$
- [ ] $[[frac(b^5, 5)]]\pi$
- [ ] $[[frac(b^4, 4)]]\pi$
- [ ] $[[b^4]]\pi$
Why: Shells: $\int_0^{[[b]]} 2\pi x \cdot x^2\,dx = 2\pi \cdot \dfrac{[[b^4]]}{4} = [[frac(b^4, 2)]]\pi$. The second option is the disk formula around the $x$-axis, the wrong axis.

### A spring has $k = [[k]]$ N/m. How much work does it take to stretch it $[[d]]$ m from rest?
Given: k = 20..200 step 20; d = one of 0.1, 0.2, 0.3, 0.5
- [x] $[[k*d^2/2]]$ J
- [ ] $[[k*d^2]]$ J
- [ ] $[[k*d]]$ J
- [ ] $[[k*d/2]]$ J
Why: $W = \int_0^{[[d]]} [[k]]x\,dx = \dfrac{[[k]] \cdot [[d]]^2}{2} = [[k*d^2/2]]$ J.

### What is the average value of $x^2$ on $[0, [[b]]]$?
Given: b = 2..9
- [x] $[[frac(b^2, 3)]]$
- [ ] $[[frac(b^3, 3)]]$
- [ ] $[[frac(b^2, 2)]]$
- [ ] $[[b^2]]$
Why: $\dfrac{1}{[[b]]}\int_0^{[[b]]} x^2\,dx = \dfrac{1}{[[b]]} \cdot \dfrac{[[b^3]]}{3} = [[frac(b^2, 3)]]$. The second option forgets to divide by the width.

### $\int_{[[a]]}^{[[b]]} f(x)\,dx = [[I]]$. What is the average value of $f$ on $[[[a]], [[b]]]$?
Given: a = 0..4; w = 2..6; b = a + w; q = -9..9 not 0; I = q*w
- [x] $[[q]]$
- [ ] $[[I]]$
- [ ] $[[frac(I, b)]]$
- [ ] $[[I*w]]$
Why: $f_{\text{avg}} = \dfrac{1}{[[b]] - [[a]]} \cdot [[I]] = \dfrac{[[I]]}{[[w]]} = [[q]]$.

### How do you find the area between $f$ and $g$ when $f \ge g$ on $[a, b]$?
- [x] $\int_a^b \big(f(x) - g(x)\big)\,dx$
- [ ] $\int_a^b f(x)\,g(x)\,dx$
- [ ] $\int_a^b \big(f(x) + g(x)\big)\,dx$
- [ ] $\int_a^b f(x)\,dx \div \int_a^b g(x)\,dx$
Why: Each thin strip has height top minus bottom.

### When finding the area between two curves, how do you get the limits $a$ and $b$?
- [ ] They are always $0$ and $1$
- [x] Where the curves meet: solve $f(x) = g(x)$
- [ ] Where $f'(x) = 0$
- [ ] Where both curves cross the $x$-axis
Why: The enclosed region runs from one meeting point to the next.

### What does the shell method use?
- [ ] Disks of radius $f(x)$
- [x] Thin cylinders of radius $x$ and height $f(x)$: $V = \int 2\pi x f(x)\,dx$
- [ ] Squares of side $f(x)$
- [ ] Washers with a hole
Why: Spinning a vertical strip at distance $x$ around the $y$-axis sweeps out a cylinder with area $2\pi x \cdot f(x)$.

### When do you use washers instead of disks?
- [x] When the solid has a hole, so the region lies between two curves
- [ ] When spinning around the $y$-axis
- [ ] When $f$ is negative
- [ ] Never
Why: Each slice is a disk with a smaller disk removed: $\pi(R^2 - r^2)$.

### How is work found when the force changes with position?
- [ ] Force times the total distance
- [x] $W = \int_a^b F(x)\,dx$
- [ ] $W = F'(x)$
- [ ] $W = F(b) - F(a)$
Why: On each small step the force is nearly constant, so the work pieces $F(x)\,dx$ add up to an integral.

### What is the average value of $f$ on $[a, b]$?
- [ ] $\dfrac{f(a) + f(b)}{2}$
- [x] $\dfrac{1}{b - a}\int_a^b f(x)\,dx$
- [ ] $\int_a^b f(x)\,dx$
- [ ] $f\!\left(\dfrac{a + b}{2}\right)$
Why: Area divided by width gives the height of a rectangle with the same area.

### What does Hooke's law say about a spring?
- [x] The force is $F = kx$, proportional to the stretch $x$
- [ ] The force is constant
- [ ] The work is $kx$
- [ ] The force is $kx^2$
Why: Twice the stretch, twice the pull; integrating $kx$ gives the work $\dfrac{kd^2}{2}$.
