---
title: Flowing fluids
word: Bernoulli's equation
week: 9
topic: Fluids in motion
tier: full
minutes: 5
majors: be, ie
---
## Core idea

Water through a pipe, blood through an artery, air over a wing: moving fluids follow two simple rules. What goes in must come out (**continuity**), and energy is conserved along the flow (**Bernoulli**). Real fluids also have internal friction, **viscosity**, which needs pressure to push them along.

## Flow rate and continuity

The **volume flow rate** is $Q = Av$: cross-section area times speed, in m³/s (1 L = 10⁻³ m³). A liquid can't be compressed, so the same $Q$ passes every section of a pipe:

$$A_1 v_1 = A_2 v_2$$

Where the pipe narrows, the fluid speeds up. For round pipes $A = \pi d^2/4$, so $v_2 = v_1 (d_1/d_2)^2$: half the diameter, four times the speed.

## Bernoulli's equation

Along a streamline of a non-viscous fluid,

$$p + \tfrac{1}{2}\rho v^2 + \rho g h = \text{constant}$$

It is energy conservation per volume: pressure energy, kinetic energy and height energy. In a horizontal pipe, **where the fluid is faster, the pressure is lower**: $p_1 - p_2 = \tfrac{1}{2}\rho(v_2^2 - v_1^2)$.

Water leaving a hole a depth $h$ below the surface of a tank comes out at $v = \sqrt{2gh}$ (**Torricelli**), the same speed as a stone falling from that height.

## Viscosity and pipe flow

Real fluids resist flowing; honey has a much higher viscosity than water. In smooth (**laminar**) flow through a pipe of radius $r$, Poiseuille's law gives

$$Q = \frac{\pi r^4 \Delta p}{8 \eta L}$$

The flow depends on $r^4$: an artery narrowed to half its radius passes only 1/16 of the flow at the same pressure. That is why plaque in arteries is so dangerous, and why pumps need much more power for thin pipes. The power needed to push a flow is $P = \Delta p \cdot Q$.

At high speeds flow becomes chaotic: **turbulent**. The **Reynolds number** $Re = \dfrac{\rho v D}{\eta}$ tells which: below about 2000 laminar, above about 4000 turbulent.

## Worked example

Water at 2 m/s in a 4 cm pipe enters a 2 cm section: $v_2 = 2 \cdot (4/2)^2 = 8$ m/s. The pressure drop is $\tfrac{1}{2} \cdot 1000 \cdot (8^2 - 2^2) = 30$ kPa.

## Recap

- $Q = Av$; continuity $A_1v_1 = A_2v_2$; round pipes $v \propto 1/d^2$.
- Bernoulli: $p + \tfrac12\rho v^2 + \rho g h$ is constant; faster means lower pressure.
- Torricelli: $v = \sqrt{2gh}$.
- Poiseuille: $Q \propto r^4$; Reynolds number decides laminar or turbulent.

## Check yourself

### A river flows from a wide section into a narrow gorge. What happens to the water's speed?
- [x] It increases
- [ ] It decreases
- [ ] It stays the same
Why: The same flow rate through a smaller area needs a larger speed.

### In a horizontal pipe, the fluid speeds up. What happens to its pressure?
- [ ] It rises
- [x] It falls
- [ ] It stays the same
Why: Bernoulli: the kinetic energy grows, so the pressure energy must shrink.

### What is viscosity?
- [ ] The density of a fluid
- [x] A fluid's internal friction, its resistance to flowing
- [ ] The speed of a fluid
Why: Honey is more viscous than water.

## Final test

### Water flows at $[[v1]]$ m/s in a pipe of $[[d1]]$ cm diameter, which narrows to $[[d2]]$ cm. How fast is it in the narrow part?
Given: v1 = 1..5; d1 = one of 2, 4, 6; d2 = one of 1, 2, 3
Require: d1 > d2
- [x] $[[round(v1*(d1/d2)^2, 2)]]$ m/s
- [ ] $[[round(v1*d1/d2, 2)]]$ m/s
- [ ] $[[round(v1*(d2/d1)^2, 2)]]$ m/s
- [ ] $[[v1]]$ m/s
Why: $v_2 = v_1 \left(\dfrac{d_1}{d_2}\right)^2 = [[v1]] \times \left(\dfrac{[[d1]]}{[[d2]]}\right)^2 \approx [[round(v1*(d1/d2)^2, 2)]]$ m/s. The area goes with the diameter squared.

### Water flows at $[[v]]$ m/s through a pipe of cross-section $[[A]]$ cm². What is the flow rate?
Given: A = one of 2, 5, 10, 20; v = 2..5
- [x] $[[A*v/10]]$ L/s
- [ ] $[[A*v]]$ L/s
- [ ] $[[A*v/100]]$ L/s
- [ ] $[[round(A/(10*v), 3)]]$ L/s
Why: $Q = Av = [[A]] \times 10^{-4} \times [[v]] = [[A*v/10000]]$ m³/s $= [[A*v/10]]$ L/s.

### Water in a horizontal pipe speeds up from $[[v1]]$ m/s to $[[v2]]$ m/s. By how much does its pressure drop ($\rho = 1000$ kg/m³)?
Given: v1 = 1..3; v2 = 4..8
- [x] $[[0.5*(v2^2 - v1^2)]]$ kPa
- [ ] $[[0.5*(v2 - v1)^2]]$ kPa
- [ ] $[[v2^2 - v1^2]]$ kPa
- [ ] $[[0.5*v2^2]]$ kPa
Why: $\Delta p = \tfrac{1}{2}\rho(v_2^2 - v_1^2) = 500 \times ([[v2^2]] - [[v1^2]]) = [[500*(v2^2 - v1^2)]]$ Pa $= [[0.5*(v2^2 - v1^2)]]$ kPa.

### Water leaks from a hole $[[h]]$ m below the surface of an open tank. How fast does it come out ($g = 9.8$)?
Given: h = one of 0.45, 0.8, 1.25, 1.8, 3.2, 5
- [x] $[[round(sqrt(2*9.8*h), 2)]]$ m/s
- [ ] $[[round(sqrt(9.8*h), 2)]]$ m/s
- [ ] $[[round(2*9.8*h, 1)]]$ m/s
- [ ] $[[round(9.8*h, 2)]]$ m/s
Why: Torricelli: $v = \sqrt{2gh} = \sqrt{2 \times 9.8 \times [[h]]} \approx [[round(sqrt(2*9.8*h), 2)]]$ m/s.

### An artery's radius changes to $[[k]]$ times its old value; the pressure difference stays the same. By what factor does the laminar flow change?
Given: k = one of 0.5, 0.8, 0.9, 1.5, 2
- [x] $[[round(k^4, 4)]]$
- [ ] $[[round(k^2, 4)]]$
- [ ] $[[k]]$
- [ ] $[[round(k^3, 4)]]$
Why: Poiseuille: $Q \propto r^4$, so the flow changes by $[[k]]^4 \approx [[round(k^4, 4)]]$.

### Water ($\rho = 1000$ kg/m³, $\eta = 0.001$ Pa·s) flows at $[[v]]$ m/s in a pipe of $[[D]]$ m diameter. What is the Reynolds number, and is the flow laminar or turbulent?
Given: v = one of 0.01, 0.02, 0.05, 0.1, 0.2; D = one of 0.01, 0.02, 0.05
Require: v*D*1000000 < 2000 or v*D*1000000 > 4000
- [x] $Re = [[round(v*D*1000000)]]$, [[if(v*D*1000000 < 2000, "laminar", "turbulent")]]
- [ ] $Re = [[round(v*D*1000000)]]$, [[if(v*D*1000000 < 2000, "turbulent", "laminar")]]
- [ ] $Re = [[round(v*D*10000)]]$, laminar
- [ ] $Re = [[round(v*D*1000000000)]]$, turbulent
Why: $Re = \dfrac{\rho v D}{\eta} = \dfrac{1000 \times [[v]] \times [[D]]}{0.001} = [[round(v*D*1000000)]]$, which is [[if(v*D*1000000 < 2000, "below 2000: laminar", "above 4000: turbulent")]].

### What does the continuity equation express?
- [x] The flow rate is the same through every section of a pipe
- [ ] The pressure is the same everywhere
- [ ] The speed is the same everywhere
- [ ] Energy is lost in pipes
Why: A liquid can't pile up or be compressed: $A_1v_1 = A_2v_2$.

### What is Bernoulli's equation, physically?
- [ ] Newton's third law
- [x] Energy conservation for a flowing fluid
- [ ] Mass conservation
- [ ] The definition of viscosity
Why: Pressure, kinetic and height energy per volume add to a constant.

### Why is a partly blocked artery so serious?
- [ ] Blood becomes thicker
- [x] Flow depends on the fourth power of the radius, so a small narrowing cuts flow a lot
- [ ] The pressure drops to zero
- [ ] Arteries cannot narrow
Why: Halving the radius cuts the flow to 1/16 at the same pressure difference.

### What is the difference between laminar and turbulent flow?
- [x] Laminar flow is smooth layers; turbulent flow is chaotic with eddies
- [ ] Laminar flow is faster always
- [ ] Turbulent flow has no friction
- [ ] They are the same
Why: Turbulence sets in at high Reynolds numbers.

### What does a Reynolds number above about 4000 indicate?
- [ ] Laminar flow
- [x] Turbulent flow
- [ ] No flow
- [ ] A fluid at rest
Why: Below about 2000 flow is laminar; above about 4000 it is turbulent.

### What power does a pump need to push a flow $Q$ against a pressure difference $\Delta p$?
- [ ] $P = Q/\Delta p$
- [x] $P = \Delta p \cdot Q$
- [ ] $P = \Delta p + Q$
- [ ] $P = \Delta p^2 Q$
Why: Pressure (N/m²) times volume flow (m³/s) gives N·m/s = W.

### How is the speed of water from a hole related to its depth below the surface?
- [ ] $v = gh$
- [x] $v = \sqrt{2gh}$
- [ ] $v = 2gh$
- [ ] It doesn't depend on depth
Why: Torricelli's result, the same as a free fall from height $h$.

### What is the volume flow rate through a pipe?
- [ ] Speed divided by area
- [x] Cross-section area times speed
- [ ] Pressure times area
- [ ] Mass times speed
Why: $Q = Av$, in m³/s.
