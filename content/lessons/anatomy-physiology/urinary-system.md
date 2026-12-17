---
title: The urinary system
word: glomerular filtration
week: 12
topic: Urinary system
tier: full
minutes: 9
---
## Core idea

The kidneys clean the blood. They filter a huge volume of plasma, take back almost everything useful, and leave wastes and extra water and salt as urine. In doing so they control blood volume, blood pressure, salt and acid balance. When they fail, **dialysis** does the filtering with a machine.

## Anatomy

Two kidneys → **ureters** → **bladder** → **urethra**. Each kidney has about a million **nephrons**, its working units. A nephron has:
- the **glomerulus**, a knot of capillaries inside **Bowman's capsule**, where filtering happens;
- a long **tubule** (proximal tubule, loop of Henle, distal tubule) leading to a **collecting duct**.

## Three processes

1. **Filtration**: blood pressure pushes water and small molecules (salts, glucose, urea) out of the glomerulus. Cells and large proteins stay in the blood. The **glomerular filtration rate (GFR)** is about 125 mL/min, about 180 L a day.
2. **Reabsorption**: the tubules return about 99% of the water, all the glucose (normally), and most salts to the blood.
3. **Secretion**: some wastes and drugs are actively added to the tubule.

Urine output is about 1–2 L/day. Glucose in the urine means blood glucose is above what the tubules can take back, a sign of diabetes (week 8).

## Hormonal control

- **ADH** (from the pituitary) makes the collecting ducts take back more water: concentrated urine when dehydrated.
- **Aldosterone** (adrenals) makes the tubules keep more sodium, and water follows.
- The kidney releases **renin** when blood pressure falls, starting a hormone chain that raises it. Kidneys also make **erythropoietin**, which drives red-cell production.

## Kidney function and dialysis

GFR is estimated from blood **creatinine**, a muscle waste filtered by the glomerulus. A falling GFR means chronic kidney disease; below about 15 mL/min, kidney failure.

**Haemodialysis**: blood flows on one side of a semi-permeable membrane, dialysate on the other. Small solutes (urea, potassium) diffuse down their concentration gradients into the dialysate; pressure across the membrane removes extra water (**ultrafiltration**). Typically 4 hours, three times a week.

## Example

Clearance of a substance = (urine concentration × urine flow) / plasma concentration. Creatinine: urine 100 mg/dL, flow 1.25 mL/min, plasma 1 mg/dL → clearance = 125 mL/min ≈ GFR.

## Recap

- Kidney → ureter → bladder → urethra; nephron = glomerulus + tubule.
- Filtration (~125 mL/min), reabsorption (~99% of water), secretion.
- ADH (water), aldosterone (sodium), renin (pressure), erythropoietin (red cells).
- Clearance = U × V / P; creatinine clearance ≈ GFR.
- Dialysis: diffusion across a membrane + ultrafiltration.

## Check yourself

### Where is blood filtered in a nephron?
- [x] The glomerulus
- [ ] The loop of Henle
- [ ] The bladder
Why: Capillaries inside Bowman's capsule.

### What does ADH do?
- [x] Makes the kidneys take back more water
- [ ] Raises blood glucose
- [ ] Filters blood
Why: Urine becomes more concentrated.

## Final test

### Urine creatinine is [[u]] mg/dL, urine flow [[v]] mL/min and plasma creatinine [[p]] mg/dL. What is the creatinine clearance?
Given: u = one of 60, 80, 100, 120, 150; v = one of 0.8, 1, 1.25, 1.5, 2; p = one of 0.8, 1, 1.2, 2
- [x] [[round(u*v/p, 1)]] mL/min
- [ ] [[round(u*p/v, 1)]] mL/min
- [ ] [[round(p*v/u, 4)]] mL/min
- [ ] [[u*v]] mL/min
Why: Clearance = U × V / P.

### GFR is [[g]] mL/min. How many litres are filtered per day?
Given: g = one of 60, 90, 100, 110, 125, 140
- [x] [[round(g*1440/1000, 1)]] L
- [ ] [[round(g*60/1000, 2)]] L
- [ ] [[round(g*24/1000, 2)]] L
- [ ] [[g]] L
Why: [[g]] mL/min × 1440 min/day.

### [[f]] L of filtrate is made per day and urine output is [[o]] L. What percentage of the water is reabsorbed?
Given: f = one of 150, 160, 180; o = one of 1, 1.5, 2, 2.5
- [x] [[round((f - o)/f*100, 2)]]%
- [ ] [[round(o/f*100, 2)]]%
- [ ] [[round(f/o, 1)]]%
- [ ] [[f - o]]%
Why: ([[f]] − [[o]]) / [[f]].

### A patient has GFR [[g]] mL/min. Is that in the kidney-failure range (below 15)?
Given: g = one of 8, 12, 14, 20, 35, 60, 95
- [x] [[if(g < 15, "Yes", "No")]]
- [ ] [[if(g < 15, "No", "Yes")]]
- [ ] It can't be told from GFR
Why: Below about 15 mL/min means kidney failure.

### Which hormone [[pick(t, "makes the collecting ducts keep water", "makes the tubules keep sodium", "is released when blood pressure falls", "drives red blood cell production")]]?
Given: t = 0..3
- [x] [[pick(t, "ADH", "Aldosterone", "Renin", "Erythropoietin")]]
- [ ] [[pick(t, "Aldosterone", "ADH", "Erythropoietin", "Renin")]]
- [ ] [[pick(t, "Insulin", "Renin", "ADH", "Aldosterone")]]
Why: Each has a different target.

### What is a nephron?
- [x] The working unit of the kidney: a glomerulus and its tubule
- [ ] A kidney stone
- [ ] The tube from kidney to bladder
- [ ] A blood cell
Why: About a million per kidney.

### What normally stays in the blood during filtration?
- [x] Blood cells and large proteins
- [ ] Water
- [ ] Glucose
- [ ] Urea
Why: They are too big to pass.

### Why does glucose appear in the urine in uncontrolled diabetes?
- [x] Blood glucose is so high the tubules can't reabsorb it all
- [ ] The glomerulus stops filtering
- [ ] ADH is missing
- [ ] The bladder makes glucose
Why: Normally all glucose is taken back.

### What is secretion in the kidney?
- [x] Actively adding wastes or drugs into the tubule
- [ ] Filtering plasma
- [ ] Storing urine
- [ ] Taking back water
Why: The third process.

### How does haemodialysis remove urea?
- [x] Urea diffuses across a membrane into the dialysate
- [ ] It is burned
- [ ] It is pumped into the bladder
- [ ] It is turned into glucose
Why: Down its concentration gradient.

### What is ultrafiltration in dialysis?
- [x] Removing extra water by pressure across the membrane
- [ ] Removing cells from the blood
- [ ] Adding drugs
- [ ] Filtering air
Why: Patients can't pass enough urine.

### Why is creatinine used to estimate GFR?
- [x] It is filtered by the glomerulus and is made at a steady rate
- [ ] It is a hormone
- [ ] It is reabsorbed completely
- [ ] It is only in urine
Why: Its clearance ≈ GFR.

### Where is urine stored?
- [x] The bladder
- [ ] The ureters
- [ ] The nephrons
- [ ] The urethra
Why: Ureters carry it there.

### What does the kidney help control besides wastes?
- [x] Blood volume, blood pressure, salt and acid balance
- [ ] Blood glucose production
- [ ] Body temperature only
- [ ] Digestion
Why: Through reabsorption and hormones.

### Which part of the nephron leads into the collecting duct?
- [x] The distal tubule
- [ ] The glomerulus
- [ ] Bowman's capsule
- [ ] The ureter
Why: Proximal tubule → loop of Henle → distal tubule → collecting duct.
