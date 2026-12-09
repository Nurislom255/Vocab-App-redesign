---
title: Solutions and gases
word: molarity
week: 7
topic: Solutions and gases
tier: full
minutes: 7
---
## Core idea

Most chemistry in the body and the lab happens in **solutions** and with **gases**. Concentration, usually **molarity**, says how much solute is in a volume; the **ideal gas law** links a gas's pressure, volume, temperature and amount. Both matter for drug doses and blood gases.

## Concentration

- **Molarity** c = n / V (mol/L, written M).
- **Mass concentration**: g/L or mg/dL (blood glucose ≈ 90 mg/dL).
- **Percent**: % w/v = g per 100 mL (0.9 % saline = 9 g NaCl per L).
- **ppm**: parts per million, for trace amounts.

## Dilution

Adding solvent keeps the moles of solute the same:

$$c_1 V_1 = c_2 V_2$$

To make 250 mL of 0.1 M from 1 M stock: V₁ = 0.1 × 250 / 1 = 25 mL of stock, topped up to 250 mL.

## Ideal gas law

$$pV = nRT$$

with p in Pa, V in m³, T in **kelvin**, R = 8.314 J/(mol·K). In litres and atmospheres, R = 0.08206 L·atm/(mol·K). At 0 °C and 1 atm, one mole of gas occupies about 22.4 L.

Special cases: Boyle (T fixed, pV constant), Charles (p fixed, V ∝ T).

## Partial pressures

In a mixture, each gas exerts its own **partial pressure**, and they add up (**Dalton's law**): p_total = p₁ + p₂ + … The partial pressure of a gas = its mole fraction × total pressure.

Air is about 21 % O₂, so at sea level (760 mmHg) p(O₂) ≈ 160 mmHg. In the lungs, water vapour and CO₂ dilute it to about 100 mmHg. Blood gas analysers report **pO₂** and **pCO₂** (≈ 40 mmHg) in arterial blood to judge breathing.

## Example

How much glucose (180 g/mol) for 500 mL of 0.2 M? n = 0.2 × 0.5 = 0.1 mol → 18 g. And 2 mol of gas at 300 K in 50 L: p = 2 × 0.08206 × 300 / 50 ≈ 0.98 atm.

## Recap

- c = n / V; % w/v; mg/dL; ppm.
- Dilution: c₁V₁ = c₂V₂.
- pV = nRT, T in kelvin.
- Dalton: partial pressures add; p_i = x_i × p_total.

## Check yourself

### What is the molarity of 0.5 mol in 2 L?
- [x] 0.25 M
- [ ] 1 M
- [ ] 2.5 M
Why: 0.5 / 2.

### In pV = nRT, which temperature unit must you use?
- [ ] °C
- [x] K
- [ ] °F
Why: Gas laws need absolute temperature.

## Final test

### [[n]] mol of solute is dissolved to make [[V]] mL. What is the molarity?
Given: n = one of 0.05, 0.1, 0.2, 0.25, 0.5, 1; V = one of 100, 200, 250, 500, 1000
- [x] [[round(n/(V/1000), 3)]] M
- [ ] [[round(n/V, 4)]] M
- [ ] [[round(n*V/1000, 3)]] M
- [ ] [[round(V/1000/n, 3)]] M
Why: $c = [[n]] / [[V/1000]] = [[round(n/(V/1000), 3)]]$ M (volume in litres).

### How many mL of [[c1]] M stock make [[V2]] mL of [[c2]] M?
Given: c1 = one of 1, 2, 5, 10; V2 = one of 100, 250, 500, 1000; f = one of 0.1, 0.2, 0.25, 0.5; c2 = c1*f
- [x] [[round(c2*V2/c1, 1)]] mL
- [ ] [[round(c1*V2/c2, 1)]] mL
- [ ] [[V2]] mL
- [ ] [[round(c2*c1*V2/10, 1)]] mL
Why: $V_1 = c_2V_2/c_1 = [[c2]] \times [[V2]] / [[c1]] = [[round(c2*V2/c1, 1)]]$ mL.

### What pressure do [[n]] mol of gas exert in [[V]] L at [[T]] K? (R = 0.08206 L·atm/(mol·K))
Given: n = one of 0.5, 1, 2, 3; V = 10..50 step 5; T = 250..400 step 25
- [x] [[round(n*0.08206*T/V, 2)]] atm
- [ ] [[round(n*0.08206*V/T, 2)]] atm
- [ ] [[round(n*8.314*T/V, 1)]] atm
- [ ] [[round(V/(n*0.08206*T), 2)]] atm
Why: $p = nRT/V = [[n]] \times 0.08206 \times [[T]] / [[V]] \approx [[round(n*0.08206*T/V, 2)]]$ atm.

### A gas mixture at [[p]] mmHg is [[x]] % oxygen. What is the partial pressure of O₂?
Given: p = one of 380, 523, 600, 713, 760, 2280; x = one of 14, 21, 30, 40, 50, 100
- [x] [[round(p*x/100, 1)]] mmHg
- [ ] [[p]] mmHg
- [ ] [[round(p/x, 1)]] mmHg
- [ ] [[round(p*(100 - x)/100, 1)]] mmHg
Why: $p_{O_2} = [[x/100]] \times [[p]] = [[round(p*x/100, 1)]]$ mmHg.

### A gas at [[V1]] L and [[p1]] atm is compressed at constant temperature to [[V2]] L. What is the new pressure?
Given: V1 = 2..20; p1 = one of 0.5, 1, 1.5, 2; k = one of 2, 4, 5; V2 = round(V1/k, 2)
- [x] [[round(p1*V1/V2, 2)]] atm
- [ ] [[round(p1*V2/V1, 2)]] atm
- [ ] [[p1]] atm
- [ ] [[round(p1 + V1 - V2, 2)]] atm
Why: Boyle: $p_2 = p_1V_1/V_2 = [[round(p1*V1/V2, 2)]]$ atm.

### What is molarity?
- [x] Moles of solute per litre of solution
- [ ] Grams per litre
- [ ] Moles per kilogram of solvent
- [ ] Percent by mass
Why: Units mol/L, written M.

### What stays the same when a solution is diluted?
- [ ] The concentration
- [x] The moles of solute
- [ ] The volume
- [ ] The density
Why: Only solvent is added.

### What does 0.9 % w/v saline mean?
- [x] 0.9 g of NaCl per 100 mL
- [ ] 0.9 mol per litre
- [ ] 0.9 g per litre
- [ ] 90 % water by mass
Why: w/v = grams per 100 mL.

### What does Dalton's law state?
- [x] The total pressure of a mixture is the sum of the partial pressures
- [ ] pV is constant
- [ ] V is proportional to T
- [ ] Gases don't mix
Why: Each gas acts independently.

### What is Boyle's law?
- [ ] V ∝ T at fixed p
- [x] pV is constant at fixed temperature
- [ ] p ∝ n
- [ ] pV = 0
Why: Squeeze a gas and its pressure rises.

### What volume does 1 mol of ideal gas occupy at 0 °C and 1 atm?
- [ ] 1 L
- [x] About 22.4 L
- [ ] 8.314 L
- [ ] 100 L
Why: Molar volume at STP.

### What is a normal arterial pCO₂?
- [x] About 40 mmHg
- [ ] About 160 mmHg
- [ ] About 760 mmHg
- [ ] Zero
Why: It reflects how well you breathe out CO₂.

### Why is alveolar pO₂ lower than in dry air?
- [ ] Oxygen is destroyed
- [x] Water vapour and CO₂ in the lungs dilute it
- [ ] The lungs are at higher altitude
- [ ] Nitrogen reacts with it
Why: About 100 vs 160 mmHg.

### What is ppm used for?
- [ ] Very concentrated acids
- [x] Very small, trace concentrations
- [ ] Gas pressures
- [ ] Temperatures
Why: Parts per million.

### What happens to a gas's volume if its kelvin temperature doubles at fixed pressure?
- [x] It doubles
- [ ] It halves
- [ ] It stays the same
- [ ] It quadruples
Why: Charles's law: V ∝ T.
