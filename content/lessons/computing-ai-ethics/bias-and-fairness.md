---
title: Bias and fairness
word: algorithmic bias
week: 12
topic: Bias and fairness
tier: full
minutes: 5
---
## Core idea

Algorithms now help decide who gets a loan, a job interview or parole. They seem objective, but a model learns from data made by people, and it can repeat or even amplify unfair patterns: **algorithmic bias**. Engineers need to find it, measure it and take responsibility for it.

## Where bias comes from

- **Historical bias**: the data reflects past discrimination. Amazon dropped a CV-screening tool in 2018 after it learned to downgrade CVs mentioning "women's".
- **Representation (sampling) bias**: some groups are missing or rare in the data. The 2018 *Gender Shades* study found commercial face analysis wrong for up to about 35 % of darker-skinned women but under 1 % of lighter-skinned men.
- **Measurement or proxy bias**: a feature stands in for a protected attribute, such as a postcode that tracks ethnicity.
- **Feedback loops**: predictive policing sends more patrols where more arrests were recorded, which records more arrests there.

## Measuring fairness

- **Demographic parity**: groups are selected at similar **rates**. The US **four-fifths rule** flags a problem if one group's rate is below 80 % of the highest group's.
- **Equal opportunity**: among people who truly qualify, each group is approved at a similar rate (equal true positive rates).
- **Calibration**: a score of 70 % means 70 % for every group.

When groups have different base rates, these metrics generally **can't all be satisfied at once**, so choosing a metric is itself an ethical decision. The COMPAS reoffending tool was calibrated, but Black defendants who did not reoffend were wrongly flagged as high risk about twice as often as white ones.

## Accountability and explainability

Someone must be **accountable** for an algorithm's decisions. **Explainable AI** methods show which features drove a decision, so people can challenge it. Good practice: audit data and results by group, test before and after launch, keep humans in the loop for high-stakes decisions, and document limits.

## Worked example

A hiring model selects 30 of 100 men and 18 of 100 women. Rates: 30 % and 18 %. Ratio $18 / 30 = 0.6 < 0.8$: it fails the four-fifths rule.

## Recap

- Sources: historical, representation, proxy, feedback loops.
- Demographic parity (four-fifths rule), equal opportunity, calibration; not all compatible.
- Accountability, explainability, audits, humans in the loop.

## Check yourself

### What is a proxy variable?
- [x] A feature that stands in for a protected attribute
- [ ] A missing value
- [ ] A network setting
Why: Like postcode for ethnicity.

### What did Gender Shades show?
- [ ] Face analysis works equally for everyone
- [x] Error rates were far higher for darker-skinned women
- [ ] Face analysis is illegal
Why: The training data under-represented them.

### Can all fairness metrics usually be met at the same time?
- [ ] Yes, always
- [x] No, not when groups' base rates differ
- [ ] Only for small datasets
Why: Choosing a metric is a value judgement.

## Final test

### A model selects [[a]] of [[n]] applicants from group A and [[b]] of [[n]] from group B. What is the selection-rate ratio (lower ÷ higher)?
Given: n = one of 100, 200; a = 20..60; b = 10..60
Require: a != b
- [x] [[round(min(a, b)/max(a, b), 2)]]
- [ ] [[round(max(a, b)/min(a, b), 2)]]
- [ ] [[round(abs(a - b)/n, 2)]]
- [ ] [[round(min(a, b)/n, 2)]]
Why: Rates are [[round(100*a/n, 1)]] % and [[round(100*b/n, 1)]] %; their ratio is $[[min(a, b)]] / [[max(a, b)]] \approx [[round(min(a, b)/max(a, b), 2)]]$.

### Group A's selection rate is [[ra]] % and group B's is [[rb]] %. Does this pass the four-fifths rule?
Given: ra = 30..60 step 5; rb = 15..60 step 3
Require: rb < ra
- [x] [[if(rb/ra >= 0.8, "Yes: the ratio is " + round(rb/ra, 2) + ", at least 0.8", "No: the ratio is " + round(rb/ra, 2) + ", below 0.8")]]
- [ ] [[if(rb/ra >= 0.8, "No: the rates must be exactly equal", "Yes: any ratio above 0.5 passes")]]
- [ ] It can't be judged without the model's code
- [ ] [[if(rb/ra >= 0.8, "No: the difference is " + (ra - rb) + " points", "Yes: the difference is only " + (ra - rb) + " points")]]
Why: $[[rb]] / [[ra]] \approx [[round(rb/ra, 2)]]$; the rule needs at least 0.8.

### Of [[qa]] qualified applicants in group A, [[xa]] were approved; of [[qb]] qualified in group B, [[xb]] were approved. What is the gap in true positive rates?
Given: qa = 50..100 step 10; qb = 50..100 step 10; xa = 30..50; xb = 20..45
- [x] [[round(abs(100*xa/qa - 100*xb/qb), 1)]] percentage points
- [ ] [[abs(xa - xb)]] percentage points
- [ ] [[round(100*xa/qa, 1)]] percentage points
- [ ] [[round(abs(100*xa/qa - 100*xb/qb), 1) + 10]] percentage points
Why: TPR A = [[round(100*xa/qa, 1)]] %, TPR B = [[round(100*xb/qb, 1)]] %. Equal opportunity wants this gap near 0.

### What kind of bias is this: [[pick(t, "a face dataset is 80 % light-skinned faces", "a hiring model is trained on 10 years of hires that were mostly men", "a loan model uses postcode, which tracks ethnicity", "police patrol where arrests were recorded, which creates more recorded arrests there")]]?
Given: t = 0..3
- [x] [[pick(t, "Representation bias", "Historical bias", "Proxy bias", "A feedback loop")]]
- [ ] [[pick(t, "Historical bias", "Proxy bias", "A feedback loop", "Representation bias")]]
- [ ] [[pick(t, "Proxy bias", "A feedback loop", "Representation bias", "Historical bias")]]
- [ ] [[pick(t, "A feedback loop", "Representation bias", "Historical bias", "Proxy bias")]]
Why: Missing groups, past discrimination, stand-in features and self-reinforcing predictions are different sources.

### A face system's error rate is [[e1]] % for one group and [[e2]] % for another. How many times higher is the first?
Given: e1 = 10..40; e2 = one of 0.5, 1, 2, 4, 5
- [x] [[round(e1/e2, 1)]] times
- [ ] [[e1 - e2]] times
- [ ] [[round(e2/e1, 3)]] times
- [ ] [[e1]] times
Why: $[[e1]] / [[e2]] \approx [[round(e1/e2, 1)]]$.

### Why can removing the "gender" column fail to remove gender bias?
- [x] Other features can act as proxies for gender
- [ ] The model still reads the column
- [ ] Gender has no effect
- [ ] It always works
Why: Hobbies, job titles or names can encode it.

### What does demographic parity require?
- [ ] Equal accuracy
- [x] Similar selection rates across groups
- [ ] Equal group sizes
- [ ] No sensitive data at all
Why: Measured, for example, with the four-fifths rule.

### What does explainable AI provide?
- [ ] Faster models
- [x] Reasons for a decision, such as which features mattered
- [ ] More training data
- [ ] Encryption
Why: People can then understand and challenge decisions.

### Who is accountable for an algorithm's harmful decision?
- [ ] Nobody: the computer decided
- [x] The people and organisations who built and deployed it
- [ ] Only the users
- [ ] Only the data
Why: Responsibility can't be handed to a machine.

### What was found about COMPAS?
- [ ] It was perfectly fair by every measure
- [x] Black defendants who didn't reoffend were wrongly flagged high-risk more often
- [ ] It was never used
- [ ] It had no errors
Why: It was calibrated, but its false positive rates differed.

### What is a feedback loop in algorithmic bias?
- [x] Predictions change the world in a way that produces data confirming them
- [ ] A bug in a loop
- [ ] User feedback forms
- [ ] Retraining every day
Why: Biased predictions then reinforce themselves.

### What does "human in the loop" mean?
- [ ] Humans train the model by hand
- [x] A person reviews or can override high-stakes automated decisions
- [ ] Humans replace the model
- [ ] A loop in the code
Why: It adds judgement and a route to appeal.

### Why did Amazon drop its CV-screening tool?
- [ ] It was too slow
- [x] It learned from past hires to downgrade CVs from women
- [ ] It was too expensive
- [ ] It hired too many people
Why: Historical bias in its training data.

### What is an algorithmic audit?
- [x] A systematic check of a system's data and outcomes for problems like bias
- [ ] A financial report
- [ ] A speed test
- [ ] A code style review
Why: Results are compared across groups.

### What does equal opportunity require?
- [x] Truly qualified people in each group are approved at similar rates
- [ ] Everyone is approved
- [ ] Equal group sizes in the data
- [ ] Equal selection rates for all applicants
Why: It compares true positive rates.
