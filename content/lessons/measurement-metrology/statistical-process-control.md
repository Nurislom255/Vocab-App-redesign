---
title: Statistical process control
word: process capability
week: 13
topic: Statistical process control
tier: full
minutes: 9
---
## Core idea

Every process varies. **Statistical process control (SPC)** separates **common-cause** variation (the natural, random noise of a stable process) from **special-cause** variation (a tool breaking, a new batch of material). **Control charts** flag special causes as they happen; **capability indices** say whether a stable process can meet the tolerance.

## X̄ and R charts

Take small subgroups (typically n = 5 consecutive parts) at regular intervals. For each subgroup plot the mean X̄ and range R.
- Centre lines: X̿ (grand mean) and R̄ (mean range).
- X̄ chart limits: X̿ ± A₂·R̄.
- R chart limits: D₃·R̄ and D₄·R̄.
- Constants for n = 5: A₂ = 0.577, D₃ = 0, D₄ = 2.114, d₂ = 2.326. (n = 4: A₂ = 0.729, D₄ = 2.282, d₂ = 2.059.)
- Process standard deviation estimate: σ̂ = R̄/d₂.

Control limits come from the **process**, not the drawing: they show what the process does, not what the customer wants.

## Out-of-control signals

- A point outside the control limits.
- A **run** of 7–9 points on one side of the centre line (shift).
- A **trend** of 6–7 points steadily rising or falling (tool wear).
- Cycles or unusual patterns (e.g. alternating operators or machines).
React by finding and removing the cause, not by adjusting after every point (tampering adds variation).

## Process capability

For a stable process with mean μ and standard deviation σ, and limits LSL and USL:
- **Cp** = (USL − LSL)/(6σ): potential capability if centred.
- **Cpk** = min(USL − μ, μ − LSL)/(3σ): actual capability, including off-centring.
Cp = Cpk only when centred. Common targets: **Cpk ≥ 1.33** (about 63 ppm defective), 1.67 for critical features; Cpk = 1 means ±3σ just fits (0.27% outside). Cpk < 1: the process makes defects even when in control.

## Example

Subgroups of 5: X̿ = 25.010 mm, R̄ = 0.012 mm. X̄ limits: 25.010 ± 0.577 × 0.012 = 25.003 to 25.017. σ̂ = 0.012/2.326 = 0.00516 mm. Tolerance 25.000 ± 0.025: Cp = 0.05/(6 × 0.00516) = 1.61; Cpk = (25.025 − 25.010)/(3 × 0.00516) = 0.97: capable spread, but off-centre: recentre the process.

## Recap

- Common vs special causes; control charts detect special causes.
- X̄ chart: X̿ ± A₂R̄; R chart: D₃R̄ to D₄R̄; σ̂ = R̄/d₂ (n = 5: 0.577, 0, 2.114, 2.326).
- Signals: outside limits, runs, trends; don't tamper.
- Cp = tolerance/6σ; Cpk = nearest-limit distance/3σ; target ≥ 1.33.

## Check yourself

### Where do control limits come from?
- [x] The process's own data
- [ ] The drawing tolerance
- [ ] The customer
Why: They describe process behaviour.

### When does Cp equal Cpk?
- [x] When the process is centred between the limits
- [ ] Always
- [ ] Never
Why: Cpk penalises off-centring.

## Final test

### Subgroups of 5 give X̿ = [[x]] mm and R̄ = [[r]] mm. What are the X̄ chart control limits?
Given: x = one of 10.002, 25.01, 40.005, 50.012; r = one of 0.006, 0.01, 0.012, 0.02
- [x] [[round(x - 0.577*r, 4)]] to [[round(x + 0.577*r, 4)]] mm
- [ ] [[round(x - 2.114*r, 4)]] to [[round(x + 2.114*r, 4)]] mm
- [ ] [[round(x - r, 4)]] to [[round(x + r, 4)]] mm
- [ ] [[round(x - 3*r, 4)]] to [[round(x + 3*r, 4)]] mm
Why: X̿ ± A₂R̄ with A₂ = 0.577.

### Subgroups of 5 have R̄ = [[r]] mm. What are the R chart limits and σ̂?
Given: r = one of 0.005, 0.008, 0.012, 0.02, 0.03
- [x] 0 to [[round(2.114*r, 5)]] mm; σ̂ = [[round(r/2.326, 5)]] mm
- [ ] 0 to [[round(0.577*r, 5)]] mm; σ̂ = [[round(r/2.326, 5)]] mm
- [ ] 0 to [[round(2.114*r, 5)]] mm; σ̂ = [[round(r*2.326, 5)]] mm
- [ ] [[round(r/2, 5)]] to [[round(2*r, 5)]] mm; σ̂ = [[r]] mm
Why: D₃ = 0, D₄ = 2.114, d₂ = 2.326.

### LSL = [[l]], USL = [[u]], μ = [[m]], σ = [[s]]. What are Cp and Cpk?
Given: l = 9.95; u = 10.05; m = one of 9.98, 9.99, 10, 10.01, 10.02, 10.03; s = one of 0.005, 0.008, 0.01, 0.012, 0.015
- [x] Cp = [[round((u - l)/(6*s), 3)]], Cpk = [[round(min(u - m, m - l)/(3*s), 3)]]
- [ ] Cp = [[round(min(u - m, m - l)/(3*s), 3)]], Cpk = [[round((u - l)/(6*s), 3)]]
- [ ] Cp = [[round((u - l)/(3*s), 3)]], Cpk = [[round(min(u - m, m - l)/(6*s), 3)]]
- [ ] Cp = [[round((u - l)/(6*s), 3)]], Cpk = [[round(max(u - m, m - l)/(3*s), 3)]]
Why: Cp uses the full tolerance; Cpk the nearest limit.

### A process has Cpk = [[c]]. Does it meet the usual 1.33 target, and is it producing defects beyond ±3σ?
Given: c = one of 0.8, 0.95, 1.1, 1.25, 1.4, 1.67, 2
- [x] [[if(c >= 1.33, "Meets 1.33", "Below 1.33")]]; [[if(c < 1, "yes, the nearest limit is inside 3σ", "no, ±3σ fits")]]
- [ ] [[if(c >= 1.33, "Below 1.33", "Meets 1.33")]]; [[if(c < 1, "yes, the nearest limit is inside 3σ", "no, ±3σ fits")]]
- [ ] [[if(c >= 1.33, "Meets 1.33", "Below 1.33")]]; [[if(c < 1, "no, ±3σ fits", "yes, the nearest limit is inside 3σ")]]
Why: Cpk < 1 means the nearest limit is closer than 3σ.

### A process with tolerance [[t]] mm wide must reach Cp = [[c]]. What is the largest allowable σ?
Given: t = one of 0.02, 0.05, 0.1, 0.2; c = one of 1, 1.33, 1.67, 2
- [x] [[round(t/(6*c)*1000, 3)]] µm
- [ ] [[round(t/(3*c)*1000, 3)]] µm
- [ ] [[round(t*c/6*1000, 3)]] µm
- [ ] [[round(t/6*1000, 3)]] µm
Why: σ = tolerance/(6 Cp).

### What is common-cause variation?
- [x] The natural random variation of a stable process
- [ ] A tool breaking
- [ ] An operator error
- [ ] A new material batch
Why: Always present.

### What is special-cause variation?
- [x] Variation from a specific, identifiable event
- [ ] Random noise
- [ ] The tolerance
- [ ] Measurement resolution
Why: Find and remove it.

### What does a run of 8 points above the centre line suggest?
- [x] The process mean has shifted
- [ ] All is well
- [ ] Tool breakage
- [ ] The chart is wrong
Why: Unlikely by chance.

### What does a steady trend of rising points usually indicate?
- [x] Gradual change such as tool wear
- [ ] A random event
- [ ] A perfect process
- [ ] A new operator
Why: Drift.

### What is tampering?
- [x] Adjusting a stable process after every point, which adds variation
- [ ] Removing special causes
- [ ] Calibrating gauges
- [ ] Plotting a chart
Why: Over-adjustment.

### Why plot an R chart alongside the X̄ chart?
- [x] To monitor the process spread as well as its centre
- [ ] It's decoration
- [ ] To plot tolerances
- [ ] To replace the X̄ chart
Why: Both can change.

### What does Cpk = 1.33 roughly correspond to?
- [x] The nearest limit is 4σ from the mean
- [ ] 3σ
- [ ] 6σ
- [ ] 1σ
Why: 1.33 × 3 = 4.

### Why must a process be in control before calculating capability?
- [x] Capability only predicts future performance for a stable process
- [ ] It's faster
- [ ] Charts need it
- [ ] It doesn't matter
Why: Unstable processes are unpredictable.

### What is a typical subgroup size for X̄–R charts?
- [x] 4 or 5 consecutive parts
- [ ] 100 parts
- [ ] 1 part
- [ ] The whole batch
Why: Small rational subgroups.

### A process has high Cp but low Cpk. What should be done?
- [x] Recentre the process mean
- [ ] Reduce the spread
- [ ] Widen the control limits
- [ ] Nothing
Why: The spread is fine; it's off-centre.
