---
title: Acids, bases and buffers
word: buffer
week: 11
topic: Acids, bases and buffers
tier: full
minutes: 7
---
## Core idea

**Acids** donate protons (H⁺); **bases** accept them. pH measures how acidic a solution is. Blood must stay between pH 7.35 and 7.45, and it manages that with **buffers**: mixtures that resist changes in pH.

## pH

$$\text{pH} = -\log[\text{H}^+] \qquad \text{pOH} = -\log[\text{OH}^-] \qquad \text{pH} + \text{pOH} = 14 \text{ (25 °C)}$$

pH < 7 acidic, 7 neutral, > 7 basic. Each pH unit is a **factor of 10** in [H⁺].

## Strong and weak

- **Strong acids** (HCl, HNO₃, H₂SO₄) ionise completely: [H⁺] = acid concentration.
- **Weak acids** (acetic acid, carbonic acid) ionise only partly: HA ⇌ H⁺ + A⁻, with
$$K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}, \qquad \text{p}K_a = -\log K_a$$
A smaller pKa means a stronger acid. For a weak acid, $[\text{H}^+] \approx \sqrt{K_a \cdot c}$.

## Titration

Adding a base of known concentration to an acid until it is just neutralised (the **equivalence point**, shown by an indicator or pH meter): $c_a V_a = c_b V_b$ for a 1:1 reaction. For a weak acid, at the **half-equivalence point** pH = pKa.

## Buffers

A buffer is a weak acid and its conjugate base (or a weak base and its conjugate acid). Added acid is mopped up by A⁻; added base by HA. The **Henderson–Hasselbalch equation**:

$$\text{pH} = \text{p}K_a + \log\frac{[\text{A}^-]}{[\text{HA}]}$$

A buffer works best within about ±1 of its pKa and with high concentrations.

## Blood pH

The main blood buffer is carbonic acid / bicarbonate: CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ (pKa ≈ 6.1). Normal [HCO₃⁻]/[H₂CO₃] ≈ 20, giving pH ≈ 7.4. The lungs adjust CO₂ (fast); the kidneys adjust HCO₃⁻ (slow). Too little breathing → CO₂ builds up → respiratory **acidosis**; hyperventilation → **alkalosis**.

## Example

pH of 0.01 M HCl = −log 0.01 = 2. A buffer with [A⁻] = [HA] has pH = pKa. Blood: pH = 6.1 + log 20 = 6.1 + 1.3 = 7.4.

## Recap

- pH = −log[H⁺]; pH + pOH = 14; each unit ×10.
- Strong acids ionise fully; weak acids have Ka, pKa.
- Titration: c_aV_a = c_bV_b; half-equivalence pH = pKa.
- Buffers: pH = pKa + log([A⁻]/[HA]); blood uses bicarbonate.

## Check yourself

### What is the pH of 0.001 M HCl?
- [ ] 1
- [x] 3
- [ ] 11
Why: −log 10⁻³ = 3.

### What does a buffer do?
- [x] Resists changes in pH when acid or base is added
- [ ] Makes a solution neutral
- [ ] Speeds up reactions
Why: Weak acid and its conjugate base mop up additions.

## Final test

### What is the pH of [[pick(j, "0.1", "0.01", "0.001", "0.0001", "0.05", "0.005", "0.0005", "0.2", "0.02", "0.002")]] M HCl?
Given: j = 0..9; c = pick(j, 0.1, 0.01, 0.001, 0.0001, 0.05, 0.005, 0.0005, 0.2, 0.02, 0.002)
- [x] [[round(-log10(c), 2)]]
- [ ] [[round(14 + log10(c), 2)]]
- [ ] [[round(-log10(c) + 1, 2)]]
- [ ] [[round(-log10(c) - 0.5, 2)]]
Why: Strong acid: [H⁺] = c, so pH = −log c ≈ [[round(-log10(c), 2)]].

### A solution has pH [[p]]. What is its pOH, and is it acidic or basic?
Given: j = 1..26; p = j/2
Require: p != 7
- [x] [[14 - p]], [[if(p < 7, "acidic", "basic")]]
- [ ] [[14 - p]], [[if(p < 7, "basic", "acidic")]]
- [ ] [[p]], [[if(p < 7, "acidic", "basic")]]
Why: pOH = 14 − [[p]] = [[14 - p]].

### Solution A has pH [[a]] and solution B has pH [[a + d]]. How many times higher is [H⁺] in A?
Given: a = 1..8; d = 1..4
- [x] [[10^d]]
- [ ] [[d]]
- [ ] [[2^d]]
- [ ] [[10*d]]
Why: Each pH unit is ×10: $10^{[[d]]} = [[10^d]]$.

### A buffer has pKa [[k]] and [A⁻]/[HA] = [[r]]. What is its pH?
Given: k = one of 3.8, 4.76, 6.1, 6.8, 7.2, 9.25; r = one of 0.1, 0.5, 1, 2, 10, 20
- [x] [[round(k + log10(r), 2)]]
- [ ] [[round(k - log10(r), 2)]]
- [ ] [[round(k*r, 2)]]
- [ ] [[k]][[if(r == 1, " + 1", "")]]
Why: $\text{pH} = [[k]] + \log [[r]] \approx [[round(k + log10(r), 2)]]$.

### [[Va]] mL of HCl is titrated to the end point by [[Vb]] mL of [[cb]] M NaOH. What is the acid's concentration?
Given: Va = one of 10, 20, 25, 50; Vb = 5..40 step 5; cb = one of 0.05, 0.1, 0.2, 0.5
- [x] [[round(cb*Vb/Va, 3)]] M
- [ ] [[round(cb*Va/Vb, 3)]] M
- [ ] [[cb]] M
- [ ] [[round(Vb/(cb*Va), 3)]] M
Why: $c_a = c_bV_b/V_a = [[cb]] \times [[Vb]] / [[Va]] = [[round(cb*Vb/Va, 3)]]$ M.

### What is an acid (Brønsted–Lowry)?
- [x] A proton (H⁺) donor
- [ ] A proton acceptor
- [ ] An electron donor
- [ ] Anything sour
Why: Bases accept protons.

### What is the difference between a strong and a weak acid?
- [ ] Concentration
- [x] A strong acid ionises completely; a weak acid only partly
- [ ] Strong acids are always more dangerous
- [ ] Weak acids are bases
Why: It is about ionisation, not concentration.

### What does a smaller pKa mean?
- [x] A stronger acid
- [ ] A weaker acid
- [ ] A base
- [ ] A neutral solution
Why: Larger Ka, more ionisation.

### At the half-equivalence point of a weak acid titration:
- [x] pH = pKa
- [ ] pH = 7
- [ ] pH = 14
- [ ] pH = 0
Why: [A⁻] = [HA], so log 1 = 0.

### What is the normal pH range of blood?
- [ ] 6.8–7.0
- [x] 7.35–7.45
- [ ] 7.8–8.0
- [ ] 5.5–6.5
Why: Outside it, enzymes and cells suffer.

### What is the main buffer in blood?
- [ ] Phosphoric acid / phosphate
- [x] Carbonic acid / bicarbonate
- [ ] Hydrochloric acid
- [ ] Ammonia only
Why: Linked to CO₂ by breathing.

### What does hypoventilation (breathing too little) cause?
- [x] CO₂ build-up and respiratory acidosis
- [ ] Respiratory alkalosis
- [ ] No change
- [ ] Higher blood bicarbonate only
Why: More CO₂ → more H₂CO₃ → more H⁺.

### Within what range of pKa is a buffer effective?
- [x] About ±1 pH unit
- [ ] ±5 units
- [ ] Only exactly at pKa
- [ ] Any pH
Why: Beyond that, one form runs out.

### What is the pH of pure water at 25 °C?
- [ ] 0
- [x] 7
- [ ] 14
- [ ] 1
Why: [H⁺] = [OH⁻] = 10⁻⁷ M.

### What does an indicator do in a titration?
- [x] Changes colour near the equivalence point
- [ ] Neutralises the acid
- [ ] Measures volume
- [ ] Speeds the reaction
Why: It signals the end point.
