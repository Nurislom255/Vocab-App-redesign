---
title: Neuron biophysics: Nernst and Goldman
word: equilibrium potential
week: 2
topic: Neuron biophysics
tier: hard
minutes: 10
---
## Core idea

A neuron's membrane separates solutions with different ion concentrations. Each ion is pushed by two forces: **diffusion** (from high to low concentration) and the **electric field** (charges attracted or repelled). The voltage at which these balance for one ion is its **equilibrium (Nernst) potential**. The resting potential is a weighted mix of these, given by the **Goldman equation**.

## Typical concentrations (mammalian neuron)

| Ion | Outside (mM) | Inside (mM) |
|---|---|---|
| K⁺ | 5 | 140 |
| Na⁺ | 145 | 12 |
| Cl⁻ | 110 | 10 |
| Ca²⁺ | 2 | 0.0001 |

The **Na⁺/K⁺ pump** keeps these gradients by moving 3 Na⁺ out and 2 K⁺ in per ATP.

## The Nernst equation

E = (RT / zF) · ln(C_out / C_in)

- R = 8.314 J/(mol·K), F = 96 485 C/mol, T in kelvin, z = ion charge (+1, +2, −1).
- At body temperature (310 K), RT/F ≈ 26.7 mV, so for z = +1: **E ≈ 61.5 · log₁₀(C_out/C_in) mV**.
- K⁺: 61.5 · log₁₀(5/140) ≈ −89 mV. Na⁺: 61.5 · log₁₀(145/12) ≈ +67 mV.
- A negative ion flips the sign: Cl⁻ ≈ 61.5 · log₁₀(10/110) ≈ −64 mV.

Meaning: if the membrane were permeable only to K⁺, it would settle at −89 mV.

## The Goldman (GHK) equation

Real membranes let several ions through, with different **permeabilities** P:

V = 61.5 · log₁₀[(P_K·K_out + P_Na·Na_out + P_Cl·Cl_in) / (P_K·K_in + P_Na·Na_in + P_Cl·Cl_out)]

(note Cl⁻ inside and outside swap places because it is negative). At rest P_K : P_Na : P_Cl ≈ 1 : 0.05 : 0.45, giving about −70 mV, close to E_K because K⁺ dominates. During an action potential P_Na rises hugely, and V swings towards E_Na. The membrane voltage is always pulled towards the equilibrium potential of whichever ion is most permeable.

## The membrane as a circuit

The membrane behaves like a **capacitor** (lipid bilayer, about 1 µF/cm²) in parallel with **conductances** (ion channels), each in series with a battery equal to that ion's Nernst potential. The current through each channel is I = g · (V − E): the **driving force** is V − E. This circuit is the basis of the Hodgkin–Huxley model (week 3).

Only a tiny number of ions has to cross to charge the membrane, so concentrations barely change during one spike. Charge needed: Q = C · ΔV.

## Example

Raising outside K⁺ from 5 to 10 mM changes E_K to 61.5 · log₁₀(10/140) ≈ −70 mV: depolarised by about 19 mV. That is why high blood potassium (hyperkalaemia) makes heart and nerve cells dangerously excitable.

## Recap

- Nernst: E = (RT/zF) ln(out/in) ≈ 61.5/z · log₁₀(out/in) mV at 37 °C.
- E_K ≈ −89 mV, E_Na ≈ +67 mV, E_Cl ≈ −64 mV.
- Goldman: weighted by permeabilities; rest ≈ −70 mV, near E_K.
- Membrane = capacitor + conductances with batteries; I = g(V − E).

## Check yourself

### If a membrane were permeable only to K⁺, its voltage would settle at:
- [x] E_K, about −89 mV
- [ ] E_Na, about +67 mV
- [ ] 0 mV
Why: The equilibrium potential balances diffusion and the field.

### Why is the resting potential close to E_K?
- [x] At rest the membrane is most permeable to K⁺
- [ ] Only K⁺ is charged
- [ ] The pump makes it exactly E_K
Why: The most permeable ion dominates the Goldman equation.

## Final test

### An ion with charge +1 is [[o]] mM outside and [[i]] mM inside. What is its Nernst potential at 37 °C (61.5 mV per decade)?
Given: o = one of 3, 5, 10, 20, 100, 145, 150; i = one of 5, 10, 12, 15, 100, 140
Require: o != i
- [x] [[round(61.5*log10(o/i), 1)]] mV
- [ ] [[round(-61.5*log10(o/i), 1)]] mV
- [ ] [[round(61.5*ln(o/i), 1)]] mV
- [ ] [[round(61.5*o/i, 1)]] mV
Why: E = 61.5 · log₁₀([[o]]/[[i]]).

### Ca²⁺ is [[o]] mM outside and [[i]] µM inside. What is E_Ca at 37 °C?
Given: o = one of 1, 1.5, 2, 2.5; i = one of 0.1, 0.2, 0.5
- [x] [[round(61.5/2*log10(o*1000/i), 1)]] mV
- [ ] [[round(61.5*log10(o*1000/i), 1)]] mV
- [ ] [[round(-61.5/2*log10(o*1000/i), 1)]] mV
- [ ] [[round(61.5*2*log10(o*1000/i), 1)]] mV
Why: z = 2 halves the factor: 30.75 · log₁₀([[o*1000]] µM / [[i]] µM).

### Using RT/F, find the Nernst potential for a +1 ion at [[tc]] °C with a concentration ratio out/in of [[r]] (R = 8.314, F = 96 485).
Given: tc = one of 20, 25, 30, 37; r = one of 0.05, 0.1, 10, 20
- [x] [[round(8.314*(tc + 273.15)/96485*ln(r)*1000, 1)]] mV
- [ ] [[round(8.314*tc/96485*ln(r)*1000, 1)]] mV
- [ ] [[round(8.314*(tc + 273.15)/96485*log10(r)*1000, 1)]] mV
- [ ] [[round(-8.314*(tc + 273.15)/96485*ln(r)*1000, 1)]] mV
Why: T = [[tc + 273.15]] K; RT/F = [[round(8.314*(tc + 273.15)/96485*1000, 2)]] mV; × ln([[r]]).

### A channel has conductance [[g]] nS, its ion's reversal potential is [[e]] mV and the membrane is at [[v]] mV. What current flows (positive = outward)?
Given: g = one of 1, 2, 5, 10, 20; e = one of -90, -70, 0, 50, 60; v = one of -80, -65, -40, 0, 20
Require: v != e
- [x] [[g*(v - e)]] pA
- [ ] [[g*(e - v)]] pA
- [ ] [[g*v]] pA
- [ ] [[round((v - e)/g, 2)]] pA
Why: I = g(V − E) = [[g]] × ([[v - e]]) nS·mV = pA.

### Outside K⁺ rises from 5 mM to [[k]] mM (inside 140 mM). By how much does E_K change?
Given: k = one of 7, 8, 10, 12, 15, 20
- [x] It rises (depolarises) by [[round(61.5*log10(k/5), 1)]] mV
- [ ] It falls by [[round(61.5*log10(k/5), 1)]] mV
- [ ] It rises by [[round(61.5*(k - 5)/140, 1)]] mV
- [ ] It doesn't change
Why: ΔE = 61.5 · log₁₀([[k]]/5).

### A membrane of [[a]] µm² (capacitance 1 µF/cm² = 0.01 pF/µm²) depolarises by [[dv]] mV. How much charge must cross?
Given: a = one of 1000, 2000, 5000, 10000, 20000; dv = one of 10, 50, 100
- [x] [[a*0.01*dv/1000]] pC
- [ ] [[a*dv]] pC
- [ ] [[a*0.01/dv]] pC
- [ ] [[a*0.01*dv]] pC
Why: C = [[a*0.01]] pF; Q = C·ΔV = [[a*0.01]] pF × [[dv/1000]] V.

### What two forces balance at the equilibrium potential?
- [x] Diffusion down the concentration gradient and the electric field
- [ ] Gravity and pressure
- [ ] The pump and the channels
- [ ] Osmosis and filtration
Why: Net flow of that ion is zero.

### What does the Na⁺/K⁺ pump do per ATP?
- [x] Moves 3 Na⁺ out and 2 K⁺ in
- [ ] Moves 2 Na⁺ in and 3 K⁺ out
- [ ] Moves Cl⁻ out
- [ ] Opens sodium channels
Why: It keeps the gradients.

### Why do Cl⁻ concentrations swap places in the Goldman equation?
- [x] Cl⁻ is negatively charged
- [ ] Cl⁻ is not permeable
- [ ] Cl⁻ is always inside
- [ ] It's a typing convention only
Why: A negative charge reverses the direction of the field's effect.

### What happens to the membrane potential when P_Na rises sharply?
- [x] It moves towards E_Na, depolarising the cell
- [ ] It moves towards E_K
- [ ] It stays at rest
- [ ] It becomes more negative
Why: The most permeable ion dominates.

### In the circuit model, what does the lipid bilayer act as?
- [x] A capacitor
- [ ] A battery
- [ ] A resistor only
- [ ] A diode
Why: Thin insulator separating charges.

### What is the driving force on an ion?
- [x] V − E, the difference between membrane voltage and its reversal potential
- [ ] Its concentration inside
- [ ] The pump rate
- [ ] Its charge only
Why: No current flows when V = E.

### Why don't concentrations change much during one action potential?
- [x] Only a tiny number of ions must cross to change the membrane voltage
- [ ] Ions can't cross the membrane
- [ ] The pump works instantly
- [ ] Spikes don't involve ions
Why: Q = CΔV is small.

### Why is high blood potassium dangerous?
- [x] It depolarises E_K and resting potentials, making cells overexcitable
- [ ] It hyperpolarises neurons
- [ ] It blocks the pump completely
- [ ] It raises E_Na
Why: Especially for the heart.

### At 37 °C, how many mV per decade of concentration ratio does a +1 ion give?
- [x] About 61.5 mV
- [ ] About 26.7 mV
- [ ] About 100 mV
- [ ] About 8.3 mV
Why: 26.7 mV × ln(10).
