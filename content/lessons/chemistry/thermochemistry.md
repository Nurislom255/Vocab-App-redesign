---
title: Thermochemistry
word: enthalpy
week: 8
topic: Thermochemistry
tier: full
minutes: 7
---
## Core idea

Reactions take in or give out heat. The heat change at constant pressure is the **enthalpy** change, ΔH. Negative ΔH is **exothermic** (heat released, like burning fuel or metabolising glucose); positive ΔH is **endothermic** (heat absorbed, like a cold pack).

## Enthalpy and equations

A **thermochemical equation** states ΔH for the amounts written:

CH₄ + 2 O₂ → CO₂ + 2 H₂O   ΔH = −890 kJ

- Double the equation → double ΔH.
- Reverse it → change the sign of ΔH.
- Heat released from n mol = n × |ΔH per mol|.

## Calorimetry

Heat absorbed or released by a substance:

$$q = m c \Delta T$$

with c the **specific heat capacity** (water: 4.18 J/(g·°C)). In a coffee-cup calorimeter the reaction's heat goes into the water, so q_reaction = −q_water. Dividing by moles reacted gives ΔH per mole.

## Hess's law

ΔH depends only on the start and end, not the route. So you can add equations (and their ΔH values) to get one you can't measure directly.

Using **standard enthalpies of formation** ΔH°f (elements in their standard states have ΔH°f = 0):

$$\Delta H^\circ_{rxn} = \sum n\,\Delta H^\circ_f(\text{products}) - \sum n\,\Delta H^\circ_f(\text{reactants})$$

## Bond enthalpies

Breaking bonds takes energy; forming bonds releases it. An estimate: ΔH ≈ Σ(bonds broken) − Σ(bonds formed). If the new bonds are stronger, the reaction is exothermic.

## Example

50.0 g of water warms from 21.0 to 27.0 °C when 0.0100 mol of a salt dissolves. q_water = 50.0 × 4.18 × 6.0 = 1254 J. The process released that heat, so ΔH = −1254 J / 0.0100 mol ≈ −125 kJ/mol.

## Recap

- ΔH < 0 exothermic; ΔH > 0 endothermic.
- Scale ΔH with the equation; reverse → change sign.
- q = mcΔT; q_rxn = −q_water.
- Hess's law and formation enthalpies; bond enthalpies give estimates.

## Check yourself

### A reaction has ΔH = −200 kJ. Is it exothermic or endothermic?
- [x] Exothermic
- [ ] Endothermic
- [ ] Neither
Why: Negative ΔH: heat leaves the system.

### What happens to ΔH when an equation is reversed?
- [ ] It doubles
- [x] Its sign changes
- [ ] Nothing
Why: The reverse process exchanges the same heat the other way.

## Final test

### How much heat raises [[m]] g of water by [[d]] °C? (c = 4.18 J/(g·°C))
Given: m = 50..500 step 50; d = 2..30
- [x] [[round(m*4.18*d, 0)]] J
- [ ] [[round(m*d, 0)]] J
- [ ] [[round(m*4.18/d, 1)]] J
- [ ] [[round(4.18*d, 1)]] J
Why: $q = [[m]] \times 4.18 \times [[d]] = [[round(m*4.18*d, 0)]]$ J.

### CH₄ + 2 O₂ → CO₂ + 2 H₂O, ΔH = −890 kJ. How much heat does burning [[n]] mol of CH₄ release?
Given: n = one of 0.1, 0.25, 0.5, 2, 3, 5
- [x] [[890*n]] kJ
- [ ] [[round(890/n, 1)]] kJ
- [ ] 890 kJ
- [ ] [[1780*n]] kJ
Why: $[[n]] \times 890 = [[890*n]]$ kJ.

### A reaction has ΔH = [[h]] kJ. What is ΔH for the reverse reaction written [[k]] times?
Given: h = -500..500 step 25; k = 2..4
Require: h != 0
- [x] [[-h*k]] kJ
- [ ] [[h*k]] kJ
- [ ] [[-h]] kJ
- [ ] [[round(-h/k, 2)]] kJ
Why: Reverse changes the sign, scaling multiplies: $-([[h]]) \times [[k]] = [[-h*k]]$ kJ.

### Water ([[m]] g) warms by [[d]] °C as [[n]] mol of a solid dissolves. What is ΔH per mole of solid?
Given: m = 50..200 step 25; d = 2..12; n = one of 0.01, 0.02, 0.05, 0.1
- [x] [[round(-m*4.18*d/n/1000, 1)]] kJ/mol
- [ ] [[round(m*4.18*d/n/1000, 1)]] kJ/mol
- [ ] [[round(-m*4.18*d/1000, 2)]] kJ/mol
- [ ] [[round(-m*d/n/1000, 1)]] kJ/mol
Why: $q_{water} = [[round(m*4.18*d, 0)]]$ J absorbed, so the dissolving released it: $-[[round(m*4.18*d, 0)]] / [[n]] / 1000 \approx [[round(-m*4.18*d/n/1000, 1)]]$ kJ/mol.

### Bonds broken total [[b]] kJ and bonds formed total [[f]] kJ. Estimate ΔH and the reaction type.
Given: b = 1000..3000 step 100; f = 1000..3000 step 100
Require: b != f
- [x] [[b - f]] kJ, [[if(b < f, "exothermic", "endothermic")]]
- [ ] [[f - b]] kJ, [[if(b < f, "endothermic", "exothermic")]]
- [ ] [[b + f]] kJ, endothermic
Why: $\Delta H \approx [[b]] - [[f]] = [[b - f]]$ kJ.

### What is enthalpy change (ΔH)?
- [x] The heat exchanged by a reaction at constant pressure
- [ ] The speed of a reaction
- [ ] The mass of the products
- [ ] The temperature of the reactants
Why: Measured in kJ or kJ/mol.

### Which is endothermic?
- [ ] Burning wood
- [x] A cold pack dissolving ammonium nitrate
- [ ] Respiration
- [ ] An explosion
Why: It absorbs heat, so it feels cold.

### What does Hess's law say?
- [x] ΔH depends only on the start and end states, not the route
- [ ] Heat always flows from cold to hot
- [ ] pV = nRT
- [ ] Reactions are fast
Why: So equations and their ΔH can be added.

### What is ΔH°f of an element in its standard state, like O₂(g)?
- [ ] 1 kJ/mol
- [x] 0
- [ ] −286 kJ/mol
- [ ] It varies
Why: By definition.

### What is specific heat capacity?
- [x] The heat needed to raise 1 g of a substance by 1 °C
- [ ] The total heat in a sample
- [ ] The boiling point
- [ ] The heat of a reaction
Why: Water's is 4.18 J/(g·°C).

### In a coffee-cup calorimeter, how does q_reaction relate to q_water?
- [x] q_reaction = −q_water
- [ ] They are equal
- [ ] q_reaction = 2 q_water
- [ ] There is no relation
Why: Heat released by the reaction is absorbed by the water.

### Is bond breaking endothermic or exothermic?
- [x] Endothermic
- [ ] Exothermic
- [ ] Neither
- [ ] Depends on colour
Why: Energy is needed to pull atoms apart.

### Why is water a good coolant in engines and the body?
- [ ] It is cheap only
- [x] Its high specific heat absorbs a lot of heat for a small temperature rise
- [ ] It boils at a low temperature
- [ ] It is a metal
Why: 4.18 J/(g·°C) is high.

### What sign does ΔH have when heat flows out of the system?
- [x] Negative
- [ ] Positive
- [ ] Zero
- [ ] Undefined
Why: The system loses energy.

### What does doubling every coefficient in a thermochemical equation do?
- [x] Doubles ΔH
- [ ] Halves ΔH
- [ ] Changes its sign
- [ ] Nothing
Why: Twice the amount, twice the heat.
