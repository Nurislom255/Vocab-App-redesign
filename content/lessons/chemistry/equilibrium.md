---
title: Chemical equilibrium
word: equilibrium constant
week: 10
topic: Chemical equilibrium
tier: full
minutes: 7
---
## Core idea

Many reactions don't go to completion. As products build up, the reverse reaction speeds up until both directions run at the same rate. Concentrations then stop changing: the system is at **dynamic equilibrium**. The **equilibrium constant** K says where that balance lies.

## The equilibrium constant

For aA + bB ⇌ cC + dD:

$$K_c = \frac{[C]^c[D]^d}{[A]^a[B]^b}$$

- Pure solids and liquids are left out.
- **K ≫ 1**: mostly products at equilibrium. **K ≪ 1**: mostly reactants.
- K depends only on temperature.
- Reverse the equation → K becomes 1/K. Multiply the equation by n → K becomes Kⁿ.

## The reaction quotient

Q has the same form as K but uses the current concentrations.

- Q < K: too few products → reaction goes **forward**.
- Q > K: too many products → goes **backward**.
- Q = K: at equilibrium.

## Le Chatelier's principle

If an equilibrium is disturbed, it shifts to **counteract** the change:

| Change | Shift |
|---|---|
| Add reactant / remove product | → forward |
| Add product / remove reactant | ← backward |
| Raise pressure (gases) | towards fewer gas moles |
| Raise temperature | in the **endothermic** direction (K changes) |
| Add a catalyst | no shift; equilibrium reached faster |

## In the body and industry

Haemoglobin + O₂ ⇌ oxyhaemoglobin: in the lungs, high pO₂ pushes it forward; in tissues, low pO₂ releases oxygen. The Haber process (N₂ + 3H₂ ⇌ 2NH₃, exothermic) uses high pressure for yield and a moderate temperature with a catalyst as a compromise with rate.

## Example

H₂ + I₂ ⇌ 2HI at equilibrium: [H₂] = [I₂] = 0.1 M, [HI] = 0.7 M. K = 0.7² / (0.1 × 0.1) = 49. Mostly HI. If HI is removed, Q drops below 49 and more HI forms.

## Recap

- Dynamic equilibrium: forward rate = reverse rate.
- K = products over reactants, powers = coefficients; solids and liquids left out.
- Q vs K tells the direction.
- Le Chatelier: the system shifts to oppose the change; only temperature changes K.

## Check yourself

### K = 10⁵ for a reaction. What does the equilibrium mixture contain?
- [x] Mostly products
- [ ] Mostly reactants
- [ ] Equal amounts
Why: K ≫ 1.

### Does a catalyst shift an equilibrium?
- [ ] Yes, towards products
- [x] No, it only reaches equilibrium faster
- [ ] Yes, towards reactants
Why: It speeds both directions equally.

## Final test

### A + B ⇌ C. At equilibrium [A] = [[a]], [B] = [[b]], [C] = [[c]] M. What is K?
Given: a = one of 0.1, 0.2, 0.5, 1; b = one of 0.1, 0.2, 0.4, 0.5; c = one of 0.2, 0.5, 1, 2
- [x] [[round(c/(a*b), 2)]]
- [ ] [[round(a*b/c, 3)]]
- [ ] [[round(c/(a + b), 2)]]
- [ ] [[round(c*a*b, 3)]]
Why: $K = [C]/([A][B]) = [[c]] / ([[a]] \times [[b]]) = [[round(c/(a*b), 2)]]$.

### 2A ⇌ B. At equilibrium [A] = [[a]] M and [B] = [[b]] M. What is K?
Given: a = one of 0.1, 0.2, 0.3, 0.5; b = one of 0.05, 0.1, 0.5, 1
- [x] [[round(b/a^2, 2)]]
- [ ] [[round(b/(2*a), 2)]]
- [ ] [[round(a^2/b, 3)]]
- [ ] [[round(b/a, 2)]]
Why: $K = [B]/[A]^2 = [[b]] / [[a]]^2 = [[round(b/a^2, 2)]]$.

### A reaction has K = [[K]]. What is K for the reverse reaction?
Given: K = one of 0.01, 0.04, 0.25, 2, 4, 5, 20, 100
- [x] [[round(1/K, 3)]]
- [ ] [[-K]]
- [ ] [[K]]
- [ ] [[K^2]]
Why: Reverse → $1/K = [[round(1/K, 3)]]$.

### K = [[K]] and Q = [[Q]]. Which way does the reaction go?
Given: K = one of 0.1, 1, 4, 10, 50; Q = one of 0.05, 0.5, 2, 20, 100
Require: K != Q
- [x] [[if(Q < K, "Forward, towards products", "Backward, towards reactants")]]
- [ ] [[if(Q < K, "Backward, towards reactants", "Forward, towards products")]]
- [ ] It is at equilibrium
Why: Q [[if(Q < K, "<", ">")]] K.

### For N₂ + 3H₂ ⇌ 2NH₃ (exothermic), which way does it shift if you [[pick(t, "add N₂", "remove NH₃", "raise the pressure", "raise the temperature", "add a catalyst", "add NH₃")]]?
Given: t = 0..5
- [x] [[pick(t, "Forward", "Forward", "Forward", "Backward", "No shift", "Backward")]]
- [ ] [[pick(t, "Backward", "Backward", "Backward", "Forward", "Forward", "Forward")]]
- [ ] [[pick(t, "No shift", "No shift", "No shift", "No shift", "Backward", "No shift")]]
Why: [[pick(t, "Use up the added reactant", "Replace the removed product", "4 gas moles → 2: fewer moles", "Heat favours the endothermic, reverse direction", "Catalysts don't shift equilibria", "Use up the added product")]].

### What is dynamic equilibrium?
- [x] Forward and reverse reactions running at equal rates, so concentrations stay constant
- [ ] Both reactions stopped
- [ ] Only products present
- [ ] Equal concentrations of everything
Why: Molecules still react; nothing changes overall.

### Which factor changes the value of K?
- [ ] Concentration
- [ ] Pressure
- [x] Temperature
- [ ] A catalyst
Why: Only temperature.

### Why are pure solids left out of K?
- [x] Their concentration doesn't change
- [ ] They don't react
- [ ] They are too heavy
- [ ] It is a mistake
Why: A solid's "concentration" is fixed by its density.

### What does Le Chatelier's principle say?
- [x] A disturbed equilibrium shifts to counteract the change
- [ ] Reactions always go to completion
- [ ] K is always 1
- [ ] Catalysts shift equilibrium
Why: It partly undoes the disturbance.

### What does Q < K mean?
- [ ] Too many products
- [x] Too few products; the reaction goes forward
- [ ] At equilibrium
- [ ] The reaction stops
Why: It moves to make Q equal K.

### Raising pressure shifts a gas equilibrium towards:
- [x] The side with fewer gas moles
- [ ] The side with more gas moles
- [ ] The solid side always
- [ ] No change ever
Why: Fewer moles reduce the pressure.

### How does haemoglobin release O₂ in tissues?
- [ ] It is destroyed
- [x] Low pO₂ in tissues shifts Hb + O₂ ⇌ HbO₂ backwards
- [ ] Tissues are hotter than lava
- [ ] A catalyst forces it
Why: Le Chatelier in the body.

### K ≪ 1 means:
- [x] Mostly reactants at equilibrium
- [ ] Mostly products
- [ ] A fast reaction
- [ ] An exothermic reaction
Why: The numerator is small.

### If an equation is doubled, what happens to K?
- [ ] It doubles
- [x] It is squared
- [ ] It halves
- [ ] It is unchanged
Why: Each power doubles.

### Why does the Haber process use a moderate temperature?
- [x] A compromise: lower temperature favours yield, higher gives a useful rate
- [ ] Ammonia melts otherwise
- [ ] The catalyst only works cold
- [ ] It is endothermic
Why: The forward reaction is exothermic.
