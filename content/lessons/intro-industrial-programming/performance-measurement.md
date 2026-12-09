---
title: Performance measurement and OEE
word: overall equipment effectiveness
week: 10
topic: Performance measurement
tier: full
minutes: 7
---
## Core idea

You can't improve what you don't measure. A **KPI** (key performance indicator) is a number that shows how well a process meets its goal. The most used KPI for machines is **overall equipment effectiveness** (OEE), which combines three losses into one percentage.

## Basic KPIs

- **Throughput**: good units per unit time (units/hour).
- **Cycle time**: time between finished units at the end of the line.
- **Lead time**: time from order to delivery.
- **Utilisation**: time a resource is busy ÷ time available.
- **Scrap rate**: defective units ÷ total units.

## OEE

$$OEE = \text{Availability} \times \text{Performance} \times \text{Quality}$$

- **Availability** = run time / planned time. Lost to breakdowns and changeovers.
- **Performance** = (ideal cycle time × total count) / run time. Lost to slow running and small stops.
- **Quality** = good count / total count. Lost to scrap and rework.

World-class OEE is often quoted as about 85%; many plants run near 60%.

## Example

Planned 480 min, 48 min downtime → run 432 min, availability = 432/480 = 0.90.
Ideal cycle 1 min; 389 units made → performance = 389/432 ≈ 0.90.
370 good → quality = 370/389 ≈ 0.951.
OEE ≈ 0.90 × 0.90 × 0.951 ≈ 0.77 = 77%. The same OEE is also good count × ideal cycle / planned time = 370 × 1 / 480 ≈ 77%.

## Charts with Matplotlib

```python
import matplotlib.pyplot as plt
plt.bar(["A", "P", "Q"], [0.90, 0.90, 0.951])
plt.ylabel("Fraction")
plt.title("OEE factors, line 2")
plt.show()
```

A **bar chart** compares categories; a **line chart** shows a KPI over time; a **Pareto chart** sorts causes from largest to smallest so the biggest losses stand out.

## Recap

- KPIs: throughput, cycle time, lead time, utilisation, scrap rate.
- OEE = A × P × Q; each factor exposes a kind of loss.
- OEE also = good units × ideal cycle time / planned time.
- Plot KPIs: bars for categories, lines over time, Pareto for causes.

## Check yourself

### A = 0.9, P = 0.8, Q = 1.0. What is OEE?
- [x] 72%
- [ ] 90%
- [ ] 270%
Why: 0.9 × 0.8 × 1.0 = 0.72.

### Which OEE factor is lost when a machine breaks down?
- [x] Availability
- [ ] Performance
- [ ] Quality
Why: Breakdowns reduce run time.

## Final test

### Planned time is [[p]] min with [[d]] min downtime. What is availability?
Given: p = one of 400, 480, 500; d = 20..100 step 20
- [x] [[(p - d)/p]]
- [ ] [[d/p]]
- [ ] [[(p - d)/d]]
- [ ] [[p - d]]
Why: Run time [[p - d]] / planned [[p]] = [[(p - d)/p]].

### Availability [[A]], performance [[P]], quality [[Q]]. What is OEE?
Given: A = one of 0.8, 0.85, 0.9, 0.95; P = one of 0.75, 0.8, 0.9, 0.95; Q = one of 0.9, 0.95, 0.98, 0.99
- [x] [[round(100*A*P*Q, 1)]] %
- [ ] [[round(100*(A + P + Q)/3, 1)]] %
- [ ] [[round(100*min(A, P, Q), 1)]] %
- [ ] [[round(100*A*P, 1)]] %
Why: $[[A]] \times [[P]] \times [[Q]] \approx [[round(A*P*Q, 3)]]$.

### Ideal cycle [[c]] min, [[n]] units made in [[r]] min of run time. What is performance?
Given: c = one of 0.5, 1, 2; r = one of 400, 420, 450; f = one of 0.7, 0.8, 0.9, 0.95; n = floor(r*f/c)
- [x] [[round(c*n/r, 3)]]
- [ ] [[round(n/r, 3)]]
- [ ] [[round(r/(c*n), 3)]]
- [ ] [[round(c*n/480, 3)]]
Why: $[[c]] \times [[n]] / [[r]] \approx [[round(c*n/r, 3)]]$.

### [[n]] units were made and [[x]] were scrapped. What are quality and scrap rate?
Given: n = 200..800 step 50; x = 2..40
- [x] Quality [[round(100*(n - x)/n, 1)]] %, scrap rate [[round(100*x/n, 1)]] %
- [ ] Quality [[round(100*x/n, 1)]] %, scrap rate [[round(100*(n - x)/n, 1)]] %
- [ ] Quality [[n - x]] %, scrap rate [[x]] %
Why: Good / total = [[n - x]] / [[n]]; scrap / total = [[x]] / [[n]].

### [[g]] good units, ideal cycle [[c]] min, planned time [[p]] min. What is OEE?
Given: c = one of 0.5, 1, 2; p = one of 450, 480; f = one of 0.6, 0.65, 0.7, 0.75, 0.8, 0.85; g = floor(p*f/c)
- [x] [[round(100*g*c/p, 1)]] %
- [ ] [[round(100*g/p, 1)]] %
- [ ] [[round(100*g*c/(p - 60), 1)]] %
- [ ] [[round(100*p/(g*c), 1)]] %
Why: OEE = good × ideal cycle / planned = $[[g]] \times [[c]] / [[p]] \approx [[round(100*g*c/p, 1)]]\%$.

### A machine is busy [[b]] h of an [[h]]-hour shift. What is its utilisation?
Given: h = one of 8, 10, 12; b = 3..8
Require: b <= h
- [x] [[round(100*b/h, 1)]] %
- [ ] [[round(100*h/b, 1)]] %
- [ ] [[b]] %
- [ ] [[round(100*(h - b)/h, 1)]] %
Why: $[[b]] / [[h]] \approx [[round(100*b/h, 1)]]\%$.

### What is a KPI?
- [x] A number that shows how well a process meets a goal
- [ ] A type of machine
- [ ] A Python library
- [ ] A safety rule
Why: Key performance indicator.

### What is throughput?
- [ ] Time from order to delivery
- [x] Good units produced per unit time
- [ ] Defects per unit
- [ ] Number of machines
Why: For example 60 units/hour.

### What is lead time?
- [x] Time from order to delivery
- [ ] Time between finished units
- [ ] Time a machine is broken
- [ ] Time spent on breaks
Why: It is what the customer experiences.

### What does the performance factor of OEE capture?
- [ ] Breakdowns
- [x] Slow running and small stops
- [ ] Defects
- [ ] Planned breaks
Why: The machine runs, but slower than ideal.

### What does the quality factor of OEE capture?
- [ ] Downtime
- [ ] Speed losses
- [x] Scrap and rework
- [ ] Changeovers
Why: Good count / total count.

### What is often quoted as world-class OEE?
- [ ] 25%
- [ ] 50%
- [x] About 85%
- [ ] 100%
Why: Many plants run nearer 60%.

### Which chart sorts causes from largest to smallest?
- [x] Pareto chart
- [ ] Pie chart
- [ ] Scatter plot
- [ ] Line chart
Why: It shows the "vital few" causes.

### Which chart suits a KPI over weeks?
- [ ] Pie chart
- [x] Line chart
- [ ] Pareto chart
- [ ] Table only
Why: Lines show trends over time.

### What is cycle time?
- [x] The time between finished units leaving the end of the line
- [ ] The whole lead time
- [ ] A machine's age
- [ ] The time for a shift
Why: It sets the line's output rate.
