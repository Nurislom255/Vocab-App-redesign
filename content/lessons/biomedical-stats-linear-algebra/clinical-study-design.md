---
title: Clinical study design
word: randomised controlled trial
week: 14
topic: Clinical study design
tier: full
minutes: 9
---
## Core idea

The statistics in weeks 9–13 are only as good as the study that produced the data. Good design makes the groups being compared alike in everything except the treatment, so a difference in outcome can be blamed on the treatment and nothing else.

## Study types

- **Observational**: researchers only watch. **Cohort** studies follow exposed and unexposed people forward and compare who develops disease (**relative risk**). **Case–control** studies start from people with and without the disease and look back at exposures (**odds ratio**). Cheap and useful, but open to confounding.
- **Randomised controlled trial (RCT)**: patients are assigned to treatment or control **by chance**. Randomisation balances known and unknown factors between groups on average, which is why RCTs are the strongest evidence for cause and effect.

## Bias and confounding

- A **confounder** is linked to both the exposure and the outcome (age, smoking) and can create or hide an effect. Handle it by randomisation, matching, or adjusting in regression (week 13).
- **Selection bias**: the people studied differ from those the results are applied to.
- **Measurement bias**: outcomes recorded differently between groups. **Blinding** prevents it: in a double-blind trial neither patients nor assessors know who got what, often helped by a **placebo**.
- **Intention-to-treat** analysis keeps every patient in the group they were randomised to, even if they stopped treatment.

## Effect measures

With risk = events / people in each group:
- **Relative risk** RR = risk_treated / risk_control.
- **Absolute risk reduction** ARR = risk_control − risk_treated.
- **Number needed to treat** NNT = 1 / ARR, rounded up: how many patients must be treated to prevent one event.

## Survival analysis

When the outcome is time to an event, some patients leave or the study ends before it happens: they are **censored**. The **Kaplan–Meier** curve estimates the share still event-free over time, using everyone's information up to when they were censored. Curves are compared with the **log-rank test**.

## Example

A trial: 10% of control patients and 6% of treated patients have a stroke. RR = 0.6; ARR = 0.04; NNT = 25: treat 25 patients to prevent one stroke.

## Recap

- Cohort (forward, RR), case–control (backward, OR), RCT (random assignment, strongest).
- Confounders, selection and measurement bias; blinding, placebo, intention-to-treat.
- RR, ARR, NNT = 1/ARR.
- Kaplan–Meier handles censored times; compare with the log-rank test.

## Check yourself

### Why are RCTs the strongest evidence of cause and effect?
- [x] Randomisation balances known and unknown factors between groups
- [ ] They always have more patients
- [ ] They don't need statistics
Why: The groups differ only by chance and by the treatment.

### Patients who left a study before the event happened are:
- [x] Censored
- [ ] Removed from the analysis
- [ ] Counted as events
Why: Their event-free time still counts in Kaplan–Meier.

## Final test

### The event rate is [[rc]] in the control group and [[rt]] in the treated group. What is the relative risk?
Given: rc = one of 0.1, 0.2, 0.25, 0.3, 0.4; f = one of 0.5, 0.6, 0.75, 0.8; rt = round(rc*f, 3)
- [x] [[f]]
- [ ] [[round(rc - rt, 3)]]
- [ ] [[round(rc/rt, 3)]]
- [ ] [[round(1 - f, 3)]]
Why: RR = [[rt]] / [[rc]].

### The event rate is [[rc]] in the control group and [[rt]] in the treated group. What is the absolute risk reduction?
Given: rc = one of 0.1, 0.15, 0.2, 0.3, 0.4; d = one of 0.02, 0.04, 0.05, 0.1; rt = round(rc - d, 3)
Require: rt > 0
- [x] [[d]]
- [ ] [[round(rt/rc, 3)]]
- [ ] [[round(1/d, 1)]]
- [ ] [[round(rc + rt, 3)]]
Why: ARR = [[rc]] − [[rt]].

### A treatment reduces the absolute risk by [[a]]. What is the number needed to treat?
Given: a = one of 0.01, 0.02, 0.03, 0.04, 0.05, 0.08, 0.1, 0.15
- [x] [[ceil(1/a - 0.0001)]]
- [ ] [[round(a*100, 1)]]
- [ ] [[ceil(100/a)]]
- [ ] [[ceil(1/a - 0.0001) * 2]]
Why: NNT = 1/ARR, rounded up.

### In a cohort, [[a]] of [[n1]] smokers and [[b]] of [[n2]] non-smokers develop the disease. What is the relative risk?
Given: n1 = one of 100, 200, 500; n2 = one of 100, 200, 500; a = one of 10, 20, 30, 40; b = one of 5, 10, 15
- [x] [[round((a/n1)/(b/n2), 3)]]
- [ ] [[round(a/b, 3)]]
- [ ] [[round((a/n1) - (b/n2), 3)]]
- [ ] [[round((b/n2)/(a/n1), 3)]]
Why: Risk in smokers [[round(a/n1, 4)]] ÷ risk in non-smokers [[round(b/n2, 4)]].

### A case–control table has a = [[a]] exposed cases, b = [[b]] unexposed cases, c = [[c]] exposed controls, d = [[d]] unexposed controls. What is the odds ratio?
Given: a = one of 20, 30, 40, 60; b = one of 10, 20, 30; c = one of 10, 15, 25; d = one of 30, 40, 50
- [x] [[round(a*d/(b*c), 3)]]
- [ ] [[round(a*b/(c*d), 3)]]
- [ ] [[round((a/(a + b))/(c/(c + d)), 3)]]
- [ ] [[round(b*c/(a*d), 3)]]
Why: OR = ad / bc.

### What is a confounder?
- [x] A factor linked to both the exposure and the outcome
- [ ] A mistake in data entry
- [ ] A patient who leaves the study
- [ ] The treatment itself
Why: e.g. age when studying exercise and heart disease.

### How does a cohort study work?
- [x] It follows exposed and unexposed people forward to see who develops the disease
- [ ] It starts with diseased people and looks back
- [ ] It assigns treatments randomly
- [ ] It studies one patient
Why: It gives relative risks.

### How does a case–control study work?
- [x] It compares past exposures of people with and without the disease
- [ ] It follows healthy people forward
- [ ] It randomises patients
- [ ] It only uses lab experiments
Why: Good for rare diseases; gives odds ratios.

### What does blinding prevent?
- [x] Measurement bias from knowing who got which treatment
- [ ] Confounding by age
- [ ] Censoring
- [ ] Small samples
Why: Patients and assessors don't know the group.

### What is intention-to-treat analysis?
- [x] Analysing every patient in the group they were randomised to
- [ ] Analysing only patients who finished treatment
- [ ] Letting patients choose their group
- [ ] Removing patients with side effects
Why: It keeps the balance that randomisation created.

### What does a Kaplan–Meier curve show?
- [x] The share of patients still event-free over time
- [ ] Blood pressure over time
- [ ] The number of patients recruited
- [ ] The p-value over time
Why: It uses censored patients' time too.

### Which test compares two Kaplan–Meier curves?
- [x] Log-rank test
- [ ] Paired t-test
- [ ] Chi-square test of a 3×3 table
- [ ] Pearson correlation
Why: It compares survival over the whole follow-up.

### What is a placebo for?
- [x] To make the control treatment look the same, so blinding works
- [ ] To treat the disease
- [ ] To increase the sample size
- [ ] To remove confounders statistically
Why: Patients can't tell which group they're in.

### What is selection bias?
- [x] The people studied differ systematically from the population the results are meant for
- [ ] Random variation between samples
- [ ] Choosing the right test
- [ ] Blinding failure
Why: e.g. studying only volunteers who are healthier.

### What does an NNT of 50 mean?
- [x] 50 patients must be treated to prevent one event
- [ ] The treatment works in 50% of patients
- [ ] 50 patients had side effects
- [ ] The risk falls by 50%
Why: NNT = 1/ARR.
