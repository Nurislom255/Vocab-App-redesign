---
title: The endocrine system
word: hormone
week: 8
topic: Endocrine system
tier: full
minutes: 8
---
## Core idea

The endocrine system sends messages by **hormones**: chemicals released by glands into the blood that act on distant **target cells** with the right receptors. Compared with nerves it is slow (seconds to days) but long-lasting and body-wide. Most hormone levels are held steady by negative feedback (week 1).

## Main glands

- **Hypothalamus**: links the brain to the endocrine system; controls the pituitary.
- **Pituitary** ("master gland"): growth hormone, TSH (to the thyroid), ACTH (to the adrenals), ADH (water balance, week 12).
- **Thyroid**: thyroxine (T4/T3), sets the metabolic rate.
- **Adrenal glands**: adrenaline (fast stress response) and cortisol (longer stress response, raises glucose).
- **Pancreas** (islets): **insulin** from beta cells lowers blood glucose; **glucagon** from alpha cells raises it.
- **Gonads**: oestrogen, progesterone, testosterone (week 14).

## Feedback example: the thyroid axis

Hypothalamus → TRH → pituitary → TSH → thyroid → thyroxine. High thyroxine **inhibits** the hypothalamus and pituitary, so less TSH is made. Low thyroxine raises TSH. This is why a blood TSH test detects thyroid problems.

## Blood glucose and diabetes

Normal fasting glucose is about 4–6 mmol/L. After a meal glucose rises → insulin is released → cells take up glucose and the liver stores it as glycogen → glucose falls. Between meals glucagon makes the liver release glucose.

- **Type 1 diabetes**: the immune system destroys beta cells; no insulin. Treated with insulin injections or pumps.
- **Type 2 diabetes**: cells respond poorly to insulin (**insulin resistance**). Treated with lifestyle, drugs, later insulin.
- Technology: glucose meters, continuous glucose monitors (CGMs) under the skin, and **closed-loop** systems ("artificial pancreas") where an algorithm adjusts an insulin pump from CGM readings: an engineered negative feedback loop.

## Example

Glucose readings are given in mmol/L or mg/dL; 1 mmol/L = 18 mg/dL. A fasting value of 7.5 mmol/L = 135 mg/dL, above the diabetes threshold of 7.0 mmol/L (126 mg/dL).

## Recap

- Hormones travel in blood to target cells with receptors; slow but lasting.
- Glands: hypothalamus, pituitary, thyroid, adrenals, pancreas, gonads.
- Thyroid axis: TRH → TSH → thyroxine, with negative feedback.
- Insulin lowers glucose, glucagon raises it.
- Type 1 = no insulin; type 2 = insulin resistance; CGMs and closed-loop pumps.

## Check yourself

### Which hormone lowers blood glucose?
- [x] Insulin
- [ ] Glucagon
- [ ] Cortisol
Why: It makes cells take up glucose.

### How do hormones reach their targets?
- [x] Through the blood
- [ ] Along nerves
- [ ] Through the lymph only
Why: Endocrine glands release into the bloodstream.

## Final test

### A glucose reading is [[g]] mmol/L. What is it in mg/dL?
Given: g = one of 3.5, 4.5, 5.5, 6, 7.5, 9, 11
- [x] [[g*18]] mg/dL
- [ ] [[round(g/18, 3)]] mg/dL
- [ ] [[g*10]] mg/dL
- [ ] [[g + 18]] mg/dL
Why: 1 mmol/L = 18 mg/dL.

### A glucose reading is [[m]] mg/dL. What is it in mmol/L, and is it above the fasting diabetes threshold (7.0 mmol/L)?
Given: m = one of 81, 90, 108, 117, 135, 162, 198
- [x] [[round(m/18, 2)]] mmol/L; [[if(m/18 >= 7, "yes", "no")]]
- [ ] [[round(m/18, 2)]] mmol/L; [[if(m/18 >= 7, "no", "yes")]]
- [ ] [[m*18]] mmol/L; yes
- [ ] [[round(m/10, 2)]] mmol/L; [[if(m/18 >= 7, "yes", "no")]]
Why: Divide by 18.

### Which gland releases [[pick(t, "insulin and glucagon", "thyroxine", "adrenaline and cortisol", "TSH and growth hormone", "TRH")]]?
Given: t = 0..4
- [x] [[pick(t, "Pancreas", "Thyroid", "Adrenal glands", "Pituitary", "Hypothalamus")]]
- [ ] [[pick(t, "Thyroid", "Pituitary", "Pancreas", "Hypothalamus", "Pituitary")]]
- [ ] [[pick(t, "Adrenal glands", "Pancreas", "Thyroid", "Adrenal glands", "Thyroid")]]
Why: Each gland has its hormones.

### A patient's thyroxine is [[pick(t, "too high from an overactive thyroid", "too low from an underactive thyroid", "too high after taking too many thyroid tablets", "too low after thyroid surgery")]]. What happens to TSH?
Given: t = 0..3
- [x] [[pick(t, "It falls", "It rises", "It falls", "It rises")]]
- [ ] [[pick(t, "It rises", "It falls", "It rises", "It falls")]]
- [ ] It doesn't change
Why: Thyroxine feeds back negatively on the pituitary.

### An insulin pump gives a [[u]]-unit dose; 1 unit lowers glucose by [[s]] mmol/L for this patient. Glucose was [[g]] mmol/L. What is the expected value afterwards?
Given: u = 1..4; s = one of 1, 1.5, 2, 2.5; g = one of 10, 12, 14, 16
- [x] [[g - u*s]] mmol/L
- [ ] [[g + u*s]] mmol/L
- [ ] [[g - u]] mmol/L
- [ ] [[round(g/(u*s), 2)]] mmol/L
Why: [[g]] − [[u]] × [[s]].

### What is a hormone?
- [x] A chemical messenger carried in the blood to target cells
- [ ] A nerve impulse
- [ ] An enzyme in the gut
- [ ] A type of blood cell
Why: Made by endocrine glands.

### Why does a hormone affect only some cells?
- [x] Only target cells have receptors for it
- [ ] It only reaches some organs
- [ ] It is destroyed elsewhere
- [ ] Other cells are too small
Why: Receptor specificity.

### What does glucagon do?
- [x] Makes the liver release glucose, raising blood glucose
- [ ] Lowers blood glucose
- [ ] Stores fat
- [ ] Controls the thyroid
Why: The opposite of insulin.

### What causes type 1 diabetes?
- [x] Destruction of insulin-making beta cells
- [ ] Insulin resistance
- [ ] Too much glucagon
- [ ] A thyroid problem
Why: An autoimmune disease.

### What is insulin resistance?
- [x] Cells respond poorly to insulin
- [ ] The pancreas makes no insulin
- [ ] Insulin can't enter the blood
- [ ] Glucose is too low
Why: Typical of type 2 diabetes.

### What is a closed-loop "artificial pancreas"?
- [x] A CGM and insulin pump linked by an algorithm that adjusts the dose
- [ ] A transplanted pancreas
- [ ] A daily injection schedule
- [ ] A blood test
Why: An engineered negative feedback loop.

### Why is the pituitary called the master gland?
- [x] It releases hormones that control other glands
- [ ] It is the largest gland
- [ ] It makes insulin
- [ ] It controls muscles directly
Why: e.g. TSH and ACTH.

### What does thyroxine control?
- [x] The metabolic rate
- [ ] Blood glucose directly
- [ ] Water balance
- [ ] Heart rhythm only
Why: Too much speeds metabolism.

### How does the endocrine system differ from the nervous system?
- [x] It is slower but its effects last longer and reach the whole body
- [ ] It is faster
- [ ] It uses electrical signals
- [ ] It only works at night
Why: Hormones travel in the blood.

### What does cortisol do in stress?
- [x] Raises blood glucose over hours
- [ ] Lowers glucose
- [ ] Slows metabolism
- [ ] Makes insulin
Why: A longer-term stress hormone from the adrenals.
