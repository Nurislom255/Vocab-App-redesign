---
title: The digestive system
word: enzyme
week: 13
topic: Digestive system
tier: full
minutes: 8
---
## Core idea

The digestive system breaks food into molecules small enough to cross into the blood, absorbs them, and gets rid of what's left. It does this **mechanically** (chewing, churning) and **chemically** (enzymes and acid). Most absorption happens in the small intestine, whose huge folded surface works like the alveoli of the lungs.

## The tract

Mouth → pharynx → **oesophagus** → **stomach** → **small intestine** (duodenum, jejunum, ileum; about 6 m) → **large intestine** (colon; about 1.5 m) → rectum → anus.
- Food is moved along by **peristalsis**: waves of smooth-muscle contraction (week 4).
- **Sphincters** (rings of muscle) control flow between sections.

## Accessory organs

- **Salivary glands**: saliva with **amylase** (starts starch digestion).
- **Liver**: makes **bile**, which emulsifies fats into small droplets; also processes absorbed nutrients and drugs.
- **Gallbladder**: stores and releases bile.
- **Pancreas**: releases bicarbonate to neutralise stomach acid, and enzymes for all food types (week 8 covers its hormones).

## Chemical digestion

| Food | Enzyme | Product |
|---|---|---|
| Carbohydrates | Amylase | Sugars (glucose) |
| Proteins | Pepsin (stomach), trypsin (pancreas) | Amino acids |
| Fats | Lipase (+ bile) | Fatty acids and glycerol |

The stomach's **hydrochloric acid** (pH ≈ 1.5–2) kills microbes and activates pepsin. Each enzyme works best at its own pH and temperature.

## Absorption

The small intestine's lining is folded, covered in finger-like **villi**, and their cells carry **microvilli**: together they raise the surface to about 30 m² or more. Sugars and amino acids enter the blood capillaries and go first to the liver; fats enter lymph vessels (**lacteals**). The large intestine absorbs water and salts, and its bacteria make some vitamins (K).

## Engineering links

Swallowable **capsule endoscopes** photograph the gut; drug designers use pH differences to release medicines in the intestine rather than the stomach (**enteric coatings**).

## Example

A drug release coating dissolves only above pH 5.5: it passes through the stomach (pH 2) intact and opens in the small intestine (pH 6–7.5). The stomach's pH 2 is 10^(5.5−2) ≈ 3000 times more acidic than pH 5.5.

## Recap

- Mouth → oesophagus → stomach → small intestine → large intestine; peristalsis.
- Liver (bile), gallbladder (stores bile), pancreas (enzymes, bicarbonate).
- Amylase → sugars; pepsin/trypsin → amino acids; lipase + bile → fatty acids.
- Villi and microvilli give a huge absorbing surface; large intestine absorbs water.

## Check yourself

### Where are most nutrients absorbed?
- [x] The small intestine
- [ ] The stomach
- [ ] The large intestine
Why: Its villi give a huge surface.

### What does bile do?
- [x] Breaks fats into small droplets so lipase can act
- [ ] Digests protein
- [ ] Neutralises the mouth
Why: It emulsifies fats.

## Final test

### Which enzyme [[pick(t, "digests starch into sugars", "digests protein in the stomach", "digests fats", "digests protein in the small intestine")]]?
Given: t = 0..3
- [x] [[pick(t, "Amylase", "Pepsin", "Lipase", "Trypsin")]]
- [ ] [[pick(t, "Lipase", "Amylase", "Pepsin", "Amylase")]]
- [ ] [[pick(t, "Pepsin", "Lipase", "Amylase", "Lipase")]]
Why: Each enzyme matches one food type.

### Which organ [[pick(t, "makes bile", "stores bile", "releases bicarbonate and most digestive enzymes", "absorbs most water left in the waste", "makes hydrochloric acid", "moves food from the throat to the stomach")]]?
Given: t = 0..5
- [x] [[pick(t, "Liver", "Gallbladder", "Pancreas", "Large intestine", "Stomach", "Oesophagus")]]
- [ ] [[pick(t, "Gallbladder", "Liver", "Stomach", "Small intestine", "Pancreas", "Trachea")]]
- [ ] [[pick(t, "Pancreas", "Pancreas", "Liver", "Stomach", "Liver", "Small intestine")]]
Why: Each organ has its own job.

### Stomach contents are pH [[a]] and the small intestine pH [[b]]. How many times more acidic (higher H⁺ concentration) is the stomach?
Given: a = one of 1.5, 2, 2.5, 3; b = one of 6, 6.5, 7, 7.5
- [x] [[round(10^(b - a), 0)]]
- [ ] [[b - a]]
- [ ] [[round(b/a, 2)]]
- [ ] [[round(2^(b - a), 1)]]
Why: Each pH unit is a factor of 10: 10^[[b - a]].

### The small intestine is [[l]] m long and [[d]] cm wide. Folds, villi and microvilli multiply its plain inner surface by [[k]]. Roughly what absorbing area does it have?
Given: l = one of 5, 6, 7; d = one of 2.5, 3; k = one of 30, 60, 100
- [x] [[round(pi*d/100*l*k, 1)]] m²
- [ ] [[round(pi*d/100*l, 2)]] m²
- [ ] [[round(l*d*k, 0)]] m²
- [ ] [[round(pi*(d/200)^2*l*k, 3)]] m²
Why: Plain tube area = π × diameter × length = [[round(pi*d/100*l, 3)]] m², × [[k]].

### A meal moves through the small intestine ([[l]] m) in [[h]] hours. What is the average speed?
Given: l = one of 5, 6, 7; h = one of 2, 3, 4, 5
- [x] [[round(l*100/(h*60), 2)]] cm/min
- [ ] [[round(l/h, 2)]] cm/min
- [ ] [[round(h*60/(l*100), 3)]] cm/min
- [ ] [[l*h]] cm/min
Why: [[l*100]] cm ÷ [[h*60]] min.

### What is peristalsis?
- [x] Waves of muscle contraction that push food along the gut
- [ ] Digestion of fat
- [ ] Absorption of water
- [ ] Chewing
Why: Smooth muscle in the gut wall.

### What does stomach acid do?
- [x] Kills microbes and activates pepsin
- [ ] Digests fats
- [ ] Absorbs glucose
- [ ] Makes bile
Why: pH about 1.5–2.

### Why does the small intestine have villi and microvilli?
- [x] To greatly increase the surface area for absorption
- [ ] To make enzymes only
- [ ] To store food
- [ ] To produce acid
Why: Like the alveoli in the lungs.

### Where do absorbed fats go first?
- [x] Into lymph vessels (lacteals)
- [ ] Straight into the liver's bile
- [ ] Into the stomach
- [ ] Into the alveoli
Why: Sugars and amino acids go to blood capillaries instead.

### Why does the pancreas release bicarbonate?
- [x] To neutralise stomach acid entering the small intestine
- [ ] To digest protein
- [ ] To make bile
- [ ] To lower blood glucose
Why: Intestinal enzymes need a near-neutral pH.

### What is an enteric coating on a tablet for?
- [x] To stop it dissolving in the acidic stomach so it opens in the intestine
- [ ] To make it taste better
- [ ] To digest the tablet faster
- [ ] To make it dissolve in the mouth
Why: It uses the pH difference.

### What do sphincters do in the gut?
- [x] Control the flow between sections
- [ ] Make enzymes
- [ ] Absorb nutrients
- [ ] Produce bile
Why: Rings of muscle.

### What do gut bacteria in the large intestine provide?
- [x] Some vitamins, such as vitamin K
- [ ] Bile
- [ ] Insulin
- [ ] Stomach acid
Why: They also ferment fibre.

### Where do absorbed sugars and amino acids go first?
- [x] To the liver, through the blood
- [ ] To the lungs
- [ ] To the lymph only
- [ ] To the kidneys
Why: The liver processes nutrients and drugs.

### What is the difference between mechanical and chemical digestion?
- [x] Mechanical breaks food into smaller pieces; chemical breaks molecules with enzymes and acid
- [ ] They are the same
- [ ] Mechanical uses enzymes
- [ ] Chemical uses only teeth
Why: Both happen together.
