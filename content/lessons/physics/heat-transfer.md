---
title: Heat transfer
word: conduction
week: 11
topic: Heat transfer
tier: full
minutes: 5
weeks: cs=13
---
## Core idea

Heat moves in three ways: **conduction** through a material, **convection** by a moving fluid, and **radiation** as light. Engineers design walls, heat sinks and clothes by controlling all three. The power $P$ (heat per second, in W) is what we calculate.

## Conduction

Heat flows through a slab of area $A$ and thickness $L$ when its sides are at different temperatures:

$$P = \frac{kA\,\Delta T}{L}$$

$k$ is the **thermal conductivity**: high for metals (copper ≈ 400 W/(m·K)), low for insulators (wood ≈ 0.1, air ≈ 0.025). Twice the thickness halves the heat flow. Twice the area or twice the temperature difference doubles it.

## Convection

A moving fluid (air, water, blood) carries heat away from a surface:

$$P = hA\,\Delta T$$

where $h$ is the **heat transfer coefficient**. It is much bigger when the fluid moves fast: wind chill and fans work this way.

## Radiation

Every object emits electromagnetic radiation, more the hotter it is:

$$P = \varepsilon \sigma A T^4$$

with $T$ in **kelvin**, $\sigma = 5.67 \times 10^{-8}\ \text{W/(m}^2\text{·K}^4)$, and emissivity $\varepsilon$ between 0 and 1 (black surfaces near 1). Because of $T^4$, doubling the absolute temperature multiplies the radiated power by 16. Radiation needs no material: it is how the Sun heats the Earth.

## Worked example

A window: glass $k = 0.8$ W/(m·K), area 2 m², thickness 4 mm, inside 20 °C and outside 0 °C:

$$P = \frac{0.8 \cdot 2 \cdot 20}{0.004} = 8000 \text{ W}$$

That is why double glazing with an air gap (tiny $k$) saves so much.

## Thermal modelling with finite differences

To find how temperature changes along a rod over time, the labs split it into points $T_0, T_1, \dots$ and step in time. Each point moves toward the average of its neighbours:

$$T_i^{\text{new}} = T_i + r\,(T_{i-1} - 2T_i + T_{i+1})$$

where $r$ depends on the material, the spacing and the time step (keep $r \le 0.5$, or the simulation blows up).

```python
T = [100, 20, 20, 20, 0]            # hot end, rod, cold end
r = 0.25
for _ in range(500):
    T = [T[0]] + [T[i] + r*(T[i-1] - 2*T[i] + T[i+1]) for i in range(1, 4)] + [T[4]]
print([round(t) for t in T])        # [100, 75, 50, 25, 0]: a straight line
```

## Recap

- Conduction $P = kA\Delta T/L$; convection $P = hA\Delta T$; radiation $P = \varepsilon\sigma AT^4$ (kelvin).
- Thick, low-$k$ layers insulate; moving fluids carry heat away faster.
- Finite differences: each point moves toward its neighbours' average.

## Check yourself

### A wall is made twice as thick. What happens to the heat flow through it?
- [ ] It doubles
- [x] It halves
- [ ] It stays the same
Why: $P = kA\Delta T/L$: $L$ is in the denominator.

### Which way of heat transfer works through empty space?
- [ ] Conduction
- [ ] Convection
- [x] Radiation
Why: Radiation is light; it needs no material, so sunlight crosses space.

### An object's absolute temperature doubles. How does its radiated power change?
- [ ] It doubles
- [ ] It becomes 4 times larger
- [x] It becomes 16 times larger
Why: $P \propto T^4$ and $2^4 = 16$.

## Final test

### A slab has $k = [[k]]$ W/(m·K), area $[[A]]$ m² and thickness $[[L]]$ m, with $[[dT]]$ K between its sides. What power flows through it?
Given: k = one of 0.5, 1, 2, 4; A = 1..5; L = one of 0.05, 0.1, 0.2, 0.5; dT = 10..40 step 10
- [x] $[[k*A*dT/L]]$ W
- [ ] $[[k*A*dT*L]]$ W
- [ ] $[[k*A*dT]]$ W
- [ ] $[[round(k*dT/(A*L), 2)]]$ W
Why: $P = \dfrac{kA\Delta T}{L} = \dfrac{[[k]] \cdot [[A]] \cdot [[dT]]}{[[L]]} = [[k*A*dT/L]]$ W.

### The thickness of an insulating wall is multiplied by $[[n]]$. What happens to the heat flow?
Given: n = 2..6
- [x] It becomes $[[n]]$ times smaller
- [ ] It becomes $[[n]]$ times larger
- [ ] It becomes $[[n^2]]$ times smaller
- [ ] It stays the same
Why: $P = kA\Delta T/L$, so $P$ is inversely proportional to the thickness $L$.

### A surface of $[[A]]$ m² is $[[dT]]$ K warmer than the air around it, with $h = [[h]]$ W/(m²·K). How much heat does convection carry away?
Given: A = one of 0.5, 1, 1.5, 2; dT = 5..30 step 5; h = 5..50 step 5
- [x] $[[h*A*dT]]$ W
- [ ] $[[h*dT]]$ W
- [ ] $[[h*A]]$ W
- [ ] $[[round(h*A/dT, 2)]]$ W
Why: $P = hA\Delta T = [[h]] \cdot [[A]] \cdot [[dT]] = [[h*A*dT]]$ W.

### An object's absolute temperature is multiplied by $[[n]]$. By what factor does its radiated power grow?
Given: n = 2..6
- [x] $[[n^4]]$
- [ ] $[[n]]$
- [ ] $[[n^2]]$
- [ ] $[[n^3]]$
Why: $P = \varepsilon\sigma AT^4$, so the factor is $[[n]]^4 = [[n^4]]$.

### A body at $[[C]]$ °C radiates heat. Which temperature goes into $P = \varepsilon\sigma A T^4$?
Given: C = 10..100 step 5
- [x] $[[C + 273]]$ K
- [ ] $[[C]]$ °C
- [ ] $[[273 - C]]$ K
- [ ] $[[C - 273]]$ K
Why: The radiation law uses absolute temperature: $T = [[C]] + 273 = [[C + 273]]$ K.

### In a finite-difference rod, $T_{i-1} = [[a]]$, $T_i = [[b]]$, $T_{i+1} = [[c]]$ and $r = [[r]]$. What is $T_i$ after one step?
Given: a = 20..100 step 10; b = 10..60 step 10; c = 0..40 step 10; r = one of 0.1, 0.2, 0.25, 0.5
Require: a - 2*b + c != 0
- [x] $[[b + r*(a - 2*b + c)]]$
- [ ] $[[b + r*(a + b + c)]]$
- [ ] $[[(a + c)/2]]$
- [ ] $[[b + r*(a - c)]]$
Why: $T_i + r(T_{i-1} - 2T_i + T_{i+1}) = [[b]] + [[r]] \cdot ([[a - 2*b + c]]) = [[b + r*(a - 2*b + c)]]$.

### What is conduction?
- [x] Heat flowing through a material from its hot side to its cold side
- [ ] Heat carried by a moving fluid
- [ ] Heat sent as light
- [ ] Heat turned into work
Why: Neighbouring particles pass on their jiggling; the material itself doesn't move.

### What is convection?
- [ ] Heat flowing through a solid wall
- [x] Heat carried away by a moving fluid such as air or water
- [ ] Heat radiated as light
- [ ] Heat stored in a body
Why: The fluid picks up heat at the surface and carries it away; faster flow means more heat.

### Which material is the best thermal insulator?
- [ ] Copper
- [ ] Steel
- [x] Still air
- [ ] Aluminium
Why: Air has a tiny conductivity (about 0.025 W/(m·K)); metals have large ones.

### Why does a fan cool you even when the air is warm-ish?
- [ ] It makes the air colder
- [x] Moving air raises the convection coefficient $h$, carrying heat away faster
- [ ] It reduces radiation
- [ ] It adds conduction
Why: $P = hA\Delta T$ and $h$ grows with air speed.

### Why must $r$ stay at or below $0.5$ in the finite-difference rod?
- [ ] To keep the rod short
- [x] Larger values make the simulation unstable and blow up
- [ ] Because temperatures are in kelvin
- [ ] It doesn't matter
Why: Too big a time step overshoots the neighbours' average, and the errors grow every step.

### What is the emissivity $\varepsilon$?
- [ ] The temperature of the surface
- [x] A number from 0 to 1 saying how well a surface radiates (black surfaces near 1)
- [ ] The thickness of the surface
- [ ] The speed of light
Why: Shiny surfaces radiate (and absorb) little; dark matte ones radiate well.

### Which law gives the power of thermal radiation?
- [ ] $P = kA\Delta T/L$
- [ ] $P = hA\Delta T$
- [x] $P = \varepsilon\sigma A T^4$
- [ ] $P = mc\Delta T$
Why: Radiation grows with the fourth power of the absolute temperature; the other two are conduction and convection.

### How does the heat flow through a wall change if its area doubles?
- [x] It doubles
- [ ] It halves
- [ ] It stays the same
- [ ] It becomes 4 times larger
Why: $P = kA\Delta T/L$ is proportional to $A$.
