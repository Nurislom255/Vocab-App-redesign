---
title: Chemical kinetics
word: activation energy
week: 9
topic: Chemical kinetics
tier: full
minutes: 7
---
## Core idea

Thermochemistry says whether a reaction gives out energy; **kinetics** says how fast it goes. Molecules must collide with enough energy, the **activation energy** Eₐ, to react. Anything that makes useful collisions more frequent or lowers Eₐ speeds the reaction up.

## Rate

Rate = change in concentration per unit time (mol/(L·s)). It is fastest at the start and slows as reactants are used up.

What raises the rate:

- Higher **concentration** (or pressure for gases): more collisions.
- Higher **temperature**: faster molecules, and many more with energy above Eₐ. A rough rule: +10 °C about doubles the rate.
- Larger **surface area** (powder instead of a lump).
- A **catalyst**.

## Rate laws and order

$$\text{rate} = k[A]^m[B]^n$$

k is the **rate constant**; m and n are the **orders**, found by experiment (not from the equation's coefficients). Overall order = m + n.

- Zero order: rate doesn't depend on [A].
- First order: double [A] → double the rate.
- Second order: double [A] → four times the rate.

For a first-order reaction the **half-life** is constant: $t_{1/2} = 0.693 / k$. After n half-lives, $(1/2)^n$ remains. Drug elimination and radioactive decay are typically first order.

## Activation energy and the Arrhenius equation

$$k = A e^{-E_a/RT}$$

A higher T or lower Eₐ gives a larger k.

## Catalysts and enzymes

A **catalyst** gives an alternative route with lower Eₐ. It speeds up the forward and reverse reactions equally, isn't used up, and doesn't change ΔH. **Enzymes** are protein catalysts with an **active site** that fits their substrate; they can speed reactions by factors of 10⁶ or more and work best at a particular temperature and pH.

## Example

A drug has k = 0.139 h⁻¹, so t½ = 0.693 / 0.139 ≈ 5 h. A 400 mg dose falls to 200 mg after 5 h, 100 mg after 10 h, and 50 mg after 15 h.

## Recap

- Collisions with energy ≥ Eₐ react.
- Concentration, temperature, surface area, catalysts raise the rate.
- rate = k[A]ᵐ[B]ⁿ; orders come from experiment.
- First order: t½ = 0.693/k; catalysts and enzymes lower Eₐ.

## Check yourself

### A reaction is second order in A. [A] doubles. What happens to the rate?
- [ ] Doubles
- [x] Quadruples
- [ ] No change
Why: 2² = 4.

### How does a catalyst speed up a reaction?
- [x] It provides a route with lower activation energy
- [ ] It raises ΔH
- [ ] It is used up as fuel
Why: More collisions have enough energy.

## Final test

### A reaction is order [[m]] in A. [A] is multiplied by [[f]]. By what factor does the rate change?
Given: m = 0..3; f = 2..4
- [x] [[f^m]]
- [ ] [[f^(m + 1)]]
- [ ] [[if(m == 0, 2*f, 1)]]
Why: Rate ∝ [A]^[[m]], so the factor is $[[f]]^{[[m]]} = [[f^m]]$.

### A first-order reaction has k = [[k]] per hour. What is its half-life?
Given: k = one of 0.05, 0.1, 0.139, 0.2, 0.25, 0.5, 0.693
- [x] [[round(0.693/k, 2)]] h
- [ ] [[round(k/0.693, 3)]] h
- [ ] [[round(0.693*k, 3)]] h
- [ ] [[round(1/k, 2)]] h
Why: $t_{1/2} = 0.693 / [[k]] \approx [[round(0.693/k, 2)]]$ h.

### A [[d]] mg dose has a half-life of [[h]] h (first order). How much is left after [[n*h]] h?
Given: d = one of 100, 200, 400, 800, 1000; h = 2..8; n = 1..5
- [x] [[round(d/2^n, 2)]] mg
- [ ] [[round(d/(2*n), 2)]] mg
- [ ] [[round(d - d*n/5, 2)]] mg
- [ ] [[round(d/2^(n + 1), 2)]] mg
Why: [[n]] half-lives: $[[d]] \times (1/2)^{[[n]]} = [[round(d/2^n, 2)]]$ mg.

### rate = k[A]^[[m]][B]^[[n]]. What is the overall order?
Given: m = 0..2; n = 0..3
Require: m + n > 0
- [x] [[m + n]]
- [ ] [[m*n + 3]]
- [ ] [[abs(m - n) + 5]]
Why: Add the orders: [[m]] + [[n]] = [[m + n]].

### By the rough rule that +10 °C doubles the rate, how much faster is a reaction at [[t + 10*k]] °C than at [[t]] °C?
Given: t = 10..40 step 5; k = 1..5
- [x] [[2^k]] times
- [ ] [[2*k]] times
- [ ] [[k]] times
- [ ] [[10*k]] times
Why: [[k]] steps of 10 °C: $2^{[[k]]} = [[2^k]]$.

### What is activation energy?
- [x] The minimum energy colliding molecules need to react
- [ ] The heat released by the reaction
- [ ] The energy of the products
- [ ] The rate constant
Why: Collisions below it just bounce.

### Why does raising temperature speed up reactions?
- [ ] It lowers Eₐ
- [x] More molecules have energy above Eₐ, and collisions are more frequent
- [ ] It changes ΔH
- [ ] It adds a catalyst
Why: The energy distribution shifts upward.

### Why does powdering a solid speed up its reaction?
- [x] More surface area for collisions
- [ ] It raises the temperature
- [ ] It changes the formula
- [ ] It lowers ΔH
Why: Only surface particles can collide.

### How are reaction orders found?
- [ ] From the balanced equation's coefficients
- [x] By experiment
- [ ] From ΔH
- [ ] From the molar mass
Why: Coefficients don't predict the mechanism.

### Does a catalyst change ΔH?
- [ ] Yes, it lowers it
- [x] No
- [ ] Yes, it raises it
- [ ] Only for enzymes
Why: Start and end are the same; only the route changes.

### What is an enzyme?
- [x] A protein that catalyses a biological reaction
- [ ] A type of fat
- [ ] A reactant that is used up
- [ ] An inhibitor of all reactions
Why: Its active site binds the substrate.

### What happens to most enzymes at very high temperature?
- [ ] They work faster forever
- [x] They denature and stop working
- [ ] They become reactants
- [ ] Nothing
Why: The protein unfolds and the active site is lost.

### What is special about a first-order half-life?
- [x] It is constant, whatever the starting concentration
- [ ] It doubles each time
- [ ] It depends on the dose
- [ ] It is zero
Why: t½ = 0.693/k.

### In a zero-order reaction, what happens to the rate if [A] doubles?
- [ ] It doubles
- [ ] It quadruples
- [x] It doesn't change
- [ ] It halves
Why: [A]⁰ = 1.

### According to the Arrhenius equation, what does lowering Eₐ do to k?
- [x] Increases it
- [ ] Decreases it
- [ ] No effect
- [ ] Makes it negative
Why: $e^{-E_a/RT}$ gets larger.
