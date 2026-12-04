---
title: Thermodynamics
word: first law of thermodynamics
week: 10
topic: Thermodynamics
tier: hard
minutes: 6
weeks: cs=13
---
## Core idea

**Temperature** measures how fast the particles of a body jiggle on average. **Heat** $Q$ is energy that flows from a hotter body to a colder one because of their temperature difference. Thermodynamics is the bookkeeping of heat, work and energy.

## Temperature scales

Physics uses the **kelvin** scale, which starts at absolute zero, the coldest possible temperature:

$$T(\text{K}) = T(°\text{C}) + 273$$

A change of 1 °C is the same as a change of 1 K.

## Heating and phase changes

Heating a mass $m$ raises its temperature by $\Delta T$:

$$Q = m c \Delta T$$

where $c$ is the **specific heat**: the energy to warm 1 kg by 1 K. Water has a large one, $c \approx 4186\ \text{J/(kg·K)}$, which is why the sea and the human body change temperature slowly.

Melting or boiling needs heat with **no** temperature change: $Q = mL$, with $L$ the **latent heat**. Sweat evaporating takes a lot of heat from the skin: that is how the body cools itself.

## The first law

Energy is conserved. For a gas or any system:

$$\Delta U = Q - W$$

$\Delta U$ is the change in internal energy, $Q$ the heat **added** to the system, and $W$ the work **done by** the system (for example a gas pushing a piston out).

## The second law and engines

Heat flows by itself only from hot to cold, never the other way. A **heat engine** takes heat $Q_h$ from a hot source, turns part into work $W$, and dumps the rest $Q_c$ into a cold sink. Its **efficiency** is

$$\eta = \frac{W}{Q_h}$$

The second law limits it: no engine between temperatures $T_h$ and $T_c$ (in kelvin) can beat the **Carnot efficiency** $\eta_{\max} = 1 - \dfrac{T_c}{T_h}$. A refrigerator runs the cycle backwards, using work to pump heat from cold to hot.

## Worked example

How much heat warms 2 kg of water from 20 °C to 70 °C? $Q = 2 \cdot 4186 \cdot 50 = 418\,600$ J $\approx 419$ kJ.

An engine runs between 500 K and 300 K: $\eta_{\max} = 1 - \dfrac{300}{500} = 0.4$, so at most 40% of the heat can become work.

## Recap

- $T(\text{K}) = T(°\text{C}) + 273$.
- $Q = mc\Delta T$; phase changes $Q = mL$ at constant temperature.
- First law: $\Delta U = Q - W$.
- Efficiency $\eta = W/Q_h \le 1 - T_c/T_h$ (kelvin).

## Check yourself

### What is $27$ °C in kelvin?
- [ ] $27$ K
- [x] $300$ K
- [ ] $246$ K
Why: Add 273.

### A gas gets $500$ J of heat and does $200$ J of work. What is $\Delta U$?
- [x] $300$ J
- [ ] $700$ J
- [ ] $-300$ J
Why: $\Delta U = Q - W = 500 - 200 = 300$ J.

### What is the maximum efficiency of an engine between $500$ K and $300$ K?
- [ ] $60\%$
- [x] $40\%$
- [ ] $100\%$
Why: $1 - 300/500 = 0.4$.

## Final test

### What is $[[C]]$ °C in kelvin?
Given: C = -50..100 step 5
Require: C != 0
- [x] $[[C + 273]]$ K
- [ ] $[[C - 273]]$ K
- [ ] $[[C]]$ K
- [ ] $[[273 - C]]$ K
Why: $T = [[C]] + 273 = [[C + 273]]$ K.

### How much heat raises $[[m]]$ kg of water by $[[dT]]$ °C ($c = 4186\ \text{J/(kg·K)}$)?
Given: m = 1..5; dT = 10..60 step 10
- [x] $[[m*4186*dT]]$ J
- [ ] $[[4186*dT]]$ J
- [ ] $[[m*4186]]$ J
- [ ] $[[m*4186*(dT + 273)]]$ J
Why: $Q = mc\Delta T = [[m]] \cdot 4186 \cdot [[dT]] = [[m*4186*dT]]$ J. A temperature change is the same in °C and K, so no 273 is added.

### A gas absorbs $[[Q]]$ J of heat and does $[[W]]$ J of work on its surroundings. What is the change in its internal energy?
Given: Q = 100..900 step 100; W = 50..800 step 50
Require: Q != W and Q != 2*W
- [x] $[[Q - W]]$ J
- [ ] $[[Q + W]]$ J
- [ ] $[[W - Q]]$ J
- [ ] $[[Q]]$ J
Why: First law: $\Delta U = Q - W = [[Q]] - [[W]] = [[Q - W]]$ J.

### An engine takes in $[[Qh]]$ J of heat and does $[[W]]$ J of work. What is its efficiency?
Given: Qh = 1000..5000 step 1000; p = 10..60 step 5; W = Qh*p/100
- [x] $[[p]]\%$
- [ ] $[[100 - p]]\%$
- [ ] $[[round(100*Qh/W)]]\%$
- [ ] $[[round(100*W/(Qh - W))]]\%$
Why: $\eta = \dfrac{W}{Q_h} = \dfrac{[[W]]}{[[Qh]]} = [[p/100]] = [[p]]\%$.

### What is the highest possible efficiency of an engine between $[[Th]]$ K and $[[Tc]]$ K?
Given: Th = 400..1000 step 100; Tc = 250..350 step 50
- [x] $[[round(100*(1 - Tc/Th), 1)]]\%$
- [ ] $[[round(100*Tc/Th, 1)]]\%$
- [ ] $100\%$
- [ ] $[[round(100*(1 - Th/Tc), 1)]]\%$
Why: Carnot: $1 - \dfrac{T_c}{T_h} = 1 - \dfrac{[[Tc]]}{[[Th]]} \approx [[round(1 - Tc/Th, 3)]]$, or $[[round(100*(1 - Tc/Th), 1)]]\%$.

### How much heat melts $[[m]]$ kg of ice at 0 °C ($L = 334\ \text{kJ/kg}$)?
Given: m = one of 0.5, 1, 1.5, 2, 3, 4
- [x] $[[334*m]]$ kJ
- [ ] $[[round(334/m, 1)]]$ kJ
- [ ] $0$ kJ, the temperature doesn't change
- [ ] $[[334*m*273]]$ kJ
Why: $Q = mL = [[m]] \cdot 334 = [[334*m]]$ kJ. Melting takes heat even though the temperature stays at 0 °C.

### What is heat?
- [ ] The temperature of a body
- [x] Energy that flows because of a temperature difference
- [ ] The total energy of a body
- [ ] A kind of fluid
Why: Bodies have temperature and internal energy; heat is energy in transit from hot to cold.

### What is specific heat $c$?
- [x] The energy needed to warm 1 kg of a substance by 1 K
- [ ] The temperature at which it boils
- [ ] The heat needed to melt it
- [ ] Its density
Why: That's why $Q = mc\Delta T$.

### What does the first law of thermodynamics express?
- [ ] Heat flows from cold to hot
- [x] Conservation of energy: $\Delta U = Q - W$
- [ ] No engine is perfect
- [ ] Temperature can't go below zero
Why: Energy added as heat either stays as internal energy or leaves as work.

### What does the second law say about heat flow?
- [x] By itself, heat flows only from hot to cold
- [ ] Heat flows from cold to hot
- [ ] Heat never flows
- [ ] Heat always becomes work
Why: Moving heat from cold to hot needs work, like in a refrigerator.

### During melting, what happens to the temperature?
- [ ] It rises steadily
- [x] It stays constant while the heat breaks the solid apart
- [ ] It drops
- [ ] It doubles
Why: The heat goes into the phase change, $Q = mL$, not into raising the temperature.

### Why is the Carnot formula used with kelvin, not °C?
- [ ] It isn't; any scale works
- [x] It needs temperatures measured from absolute zero
- [ ] Kelvin numbers are smaller
- [ ] °C can't be negative
Why: $T_c/T_h$ is a ratio of absolute temperatures; with °C the ratio would be meaningless (and 0 °C would break it).

### How does sweating cool the body?
- [ ] Sweat is colder than the body
- [x] Evaporating sweat takes latent heat from the skin
- [ ] It blocks the sun
- [ ] It lowers the body's specific heat
Why: Turning liquid into vapour needs heat, $Q = mL$, and that heat comes from the skin.

### Can any engine turn all its heat into work?
- [ ] Yes, if it is well built
- [x] No; the second law limits it to at most $1 - T_c/T_h$
- [ ] Yes, at very low temperatures
- [ ] Only electric engines
Why: Some heat must always be dumped into the cold sink.
