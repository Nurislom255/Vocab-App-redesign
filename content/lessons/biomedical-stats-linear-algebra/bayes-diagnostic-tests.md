---
title: Bayes and diagnostic tests
word: sensitivity
week: 7
topic: Bayes and diagnostic tests
tier: hard
minutes: 9
---
## Core idea

A test with 99 % sensitivity and 95 % specificity comes back positive. What is the chance the patient has the disease? If the disease is rare, it may be under 20 %. **Bayes' theorem** explains why, and it is the single most useful piece of probability for anyone designing or interpreting diagnostic devices.

## The 2 × 2 table

| | Disease + | Disease − |
|---|---|---|
| **Test +** | True positive (TP) | False positive (FP) |
| **Test −** | False negative (FN) | True negative (TN) |

- **Sensitivity** = TP/(TP + FN) = P(test + | disease). High sensitivity: few missed cases. A negative result on a highly sensitive test rules disease **out** (SnNout).
- **Specificity** = TN/(TN + FP) = P(test − | no disease). A positive result on a highly specific test rules disease **in** (SpPin).
- **Prevalence** = proportion with the disease in the tested population.

Sensitivity and specificity are properties of the test; the next two depend on prevalence.

## Predictive values and Bayes

- **Positive predictive value** PPV = TP/(TP + FP) = P(disease | test +).
- **Negative predictive value** NPV = TN/(TN + FN) = P(no disease | test −).

**Bayes' theorem**:
$$P(D \mid +) = \frac{P(+ \mid D)\,P(D)}{P(+ \mid D)P(D) + P(+ \mid \bar{D})P(\bar{D})} = \frac{\text{sens} \cdot p}{\text{sens} \cdot p + (1 - \text{spec})(1 - p)}$$

As prevalence falls, false positives from the large healthy group swamp the true positives, and PPV drops. That is why mass screening for rare conditions produces many false alarms, and why confirmatory tests follow.

**Natural frequencies** make it intuitive: imagine 10,000 people and fill in the table.

## Likelihood ratios

- LR+ = sens/(1 − spec); LR− = (1 − sens)/spec.
- **Post-test odds = pre-test odds × LR**. Odds = p/(1 − p). LR+ > 10 or LR− < 0.1 shift probabilities strongly.

## ROC curves

Many tests give a continuous value (troponin, PSA, a classifier's score) and a **threshold** decides positive vs negative. Lowering the threshold raises sensitivity but lowers specificity. The **ROC curve** plots sensitivity against 1 − specificity for all thresholds.
- **AUC** (area under the curve): 0.5 = chance, 1.0 = perfect; ≥ 0.8 is usually good. AUC = the probability a random diseased person scores higher than a random healthy one.
- The best threshold depends on costs: maximising **Youden's J** = sens + spec − 1 treats both errors equally; screening for a deadly treatable disease favours sensitivity.

## Example

Prevalence 1 %, sens 99 %, spec 95 %, 10,000 people: 100 diseased → 99 TP, 1 FN; 9900 healthy → 495 FP, 9405 TN. PPV = 99/594 = 16.7 %; NPV = 9405/9406 = 99.99 %.

## Recap

- 2 × 2 table; sensitivity (SnNout), specificity (SpPin).
- PPV and NPV depend on prevalence; Bayes' theorem; natural frequencies.
- LR+ and LR−; post-test odds = pre-test odds × LR.
- ROC curves, AUC, threshold choice (Youden's J, costs).

## Check yourself

### What happens to PPV as prevalence falls, with the same test?
- [x] It falls
- [ ] It rises
- [ ] It stays the same
Why: False positives from healthy people dominate.

### A highly sensitive test is negative. What does that suggest?
- [x] The disease is unlikely (rule out)
- [ ] The disease is likely
- [ ] Nothing at all
Why: SnNout.

## Final test

### TP = [[tp]], FN = [[fn]], FP = [[fp]], TN = [[tn]]. What are the sensitivity and specificity?
Given: tp = 40..95 step 5; fn = 2..20 step 2; fp = 10..80 step 10; tn = 300..900 step 100
Require: tp*fp != tn*fn
- [x] [[round(100*tp/(tp + fn), 1)]] %, [[round(100*tn/(tn + fp), 1)]] %
- [ ] [[round(100*tp/(tp + fp), 1)]] %, [[round(100*tn/(tn + fn), 1)]] %
- [ ] [[round(100*tn/(tn + fp), 1)]] %, [[round(100*tp/(tp + fn), 1)]] %
- [ ] [[round(100*tp/(tp + fn + fp + tn), 1)]] %, [[round(100*tn/(tp + fn + fp + tn), 1)]] %
Why: Sens = TP/(TP + FN); spec = TN/(TN + FP).

### Prevalence [[p]] %, sensitivity [[se]] %, specificity [[sp]] %. What is the PPV?
Given: p = one of 0.5, 1, 2, 5, 10, 20; se = one of 85, 90, 95, 99; sp = one of 90, 95, 98, 99
- [x] [[round(100*se*p/(se*p + (100 - sp)*(100 - p)), 1)]] %
- [ ] [[se]] %
- [ ] [[sp]] %
- [ ] [[round(100*se*p/(se*p + sp*(100 - p)), 1)]] %
Why: Bayes: sens·p / (sens·p + (1 − spec)(1 − p)).

### Prevalence [[p]] %, sensitivity [[se]] %, specificity [[sp]] %. What is the NPV?
Given: p = one of 5, 10, 20, 30, 50; se = one of 70, 80, 85, 90; sp = one of 80, 90, 95
Require: se != sp or p != 50
- [x] [[round(100*sp*(100 - p)/(sp*(100 - p) + (100 - se)*p), 2)]] %
- [ ] [[sp]] %
- [ ] [[round(100*se*p/(se*p + (100 - sp)*(100 - p)), 2)]] %
- [ ] [[round(100 - p, 2)]] %
Why: spec·(1 − p) / (spec·(1 − p) + (1 − sens)·p).

### Sensitivity [[se]] %, specificity [[sp]] %. What is LR+?
Given: se = one of 70, 80, 90, 95, 99; sp = one of 80, 90, 95, 98
Require: se != sp
- [x] [[round(se/(100 - sp), 2)]]
- [ ] [[round((100 - se)/sp, 3)]]
- [ ] [[round(se/sp, 3)]]
- [ ] [[round(sp/(100 - se), 2)]]
Why: sens/(1 − spec).

### Pre-test probability [[p]] %, LR+ = [[lr]]. What is the post-test probability after a positive result?
Given: p = one of 5, 10, 20, 30, 50; lr = one of 2, 5, 10, 20
- [x] [[round(100*(p/(100 - p))*lr/(1 + (p/(100 - p))*lr), 1)]] %
- [ ] [[round(100*(p/(100 - p))*lr, 1)]] %
- [ ] [[round(p + lr, 1)]] %
Why: Odds [[round(p/(100 - p), 3)]] × [[lr]], then back to probability.

### Sensitivity [[se]] % and specificity [[sp]] % at a threshold. What is Youden's J?
Given: se = 60..98 step 2; sp = 60..98 step 2
- [x] [[round((se + sp)/100 - 1, 2)]]
- [ ] [[round((se + sp)/200, 2)]]
- [ ] [[round(se*sp/10000, 3)]]
- [ ] [[round(abs(se - sp)/100, 2)]]
Why: J = sens + spec − 1.

### What is sensitivity?
- [x] The proportion of people with the disease who test positive
- [ ] The proportion of positives who have the disease
- [ ] The proportion of healthy people who test negative
- [ ] The disease prevalence
Why: TP/(TP + FN).

### What is specificity?
- [x] The proportion of people without the disease who test negative
- [ ] The proportion with the disease who test positive
- [ ] The PPV
- [ ] The AUC
Why: TN/(TN + FP).

### What is the positive predictive value?
- [x] The probability of disease given a positive test
- [ ] The probability of a positive test given disease
- [ ] The prevalence
- [ ] The false-positive rate
Why: Depends on prevalence.

### What does an AUC of 0.5 mean?
- [x] The test discriminates no better than chance
- [ ] A perfect test
- [ ] A good test
- [ ] Half the patients are diseased
Why: The ROC curve is the diagonal.

### What does an ROC curve plot?
- [x] Sensitivity against 1 − specificity across thresholds
- [ ] PPV against prevalence
- [ ] Specificity against prevalence
- [ ] Sensitivity against time
Why: Shows the trade-off.

### Why does mass screening for a rare disease give many false positives?
- [x] The healthy group is so large that even a small false-positive rate produces many positives
- [ ] Tests are always worse in screening
- [ ] Sensitivity falls with prevalence
- [ ] Patients lie
Why: Low prevalence lowers PPV.

### Lowering a test's threshold usually does what?
- [x] Increases sensitivity and decreases specificity
- [ ] Increases both
- [ ] Decreases both
- [ ] Has no effect
Why: More people are called positive.

### What does SpPin mean?
- [x] A positive result on a highly specific test rules the disease in
- [ ] A specific test rules disease out
- [ ] Sensitivity equals specificity
- [ ] Specificity depends on prevalence
Why: Few false positives.

### What does an LR− of 0.05 mean?
- [x] A negative result strongly lowers the probability of disease
- [ ] A negative result raises the probability
- [ ] The test is useless
- [ ] Specificity is 5 %
Why: Post-test odds = pre-test odds × 0.05.

### Which quantities depend on prevalence?
- [x] PPV and NPV
- [ ] Sensitivity and specificity
- [ ] AUC
- [ ] LR+
Why: Sens and spec are test properties.

### Why are confirmatory tests used after a positive screening test?
- [x] Many screening positives are false positives at low prevalence
- [ ] Screening tests are always wrong
- [ ] To increase prevalence
- [ ] To lower specificity
Why: Raising the pre-test probability increases PPV.
