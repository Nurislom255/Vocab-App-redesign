---
title: Internship: documenting an industrial process
word: process documentation
week: 14
topic: Internship
tier: full
minutes: 8
---
## Core idea

The internship places you in a real plant to see how the processes from this course run at scale, with real constraints: takt times, scrap, safety rules, maintenance and people. Your job is to **observe**, **measure** and **document** a process clearly enough that someone else could understand and evaluate it, and to suggest improvements backed by numbers.

## Before and on arrival

- Complete the plant's **safety induction**; wear required PPE; follow escorts and signage; never operate equipment without authorisation.
- Respect **confidentiality**: ask what you may photograph and publish; anonymise data if needed.
- Agree a focus process and a contact person (mentor).

## What to record

- **Process flow**: steps from raw material to finished part, shown as a flow chart or **process flow diagram** with operation, transport, inspection, delay and storage symbols.
- **Equipment** and **parameters**: machine types, speeds, feeds, temperatures, pressures, tooling.
- **Times**: cycle time per operation, set-up times, waiting. Time several cycles and average.
- **Output and quality**: parts per shift, **scrap rate**, rework, inspection methods (link to Metrology).
- **Layout**: how material moves; distances; storage.
- **Safety and environment**: guards, hazards, waste, energy.

## Key metrics

- **Takt time** = available time / customer demand: the pace the line must keep.
- **Bottleneck**: the operation with the longest cycle time limits output: throughput = 1/(longest cycle).
- **First-pass yield** = good parts first time / parts started.
- **OEE** (overall equipment effectiveness) = Availability × Performance × Quality. World class ≈ 85%.
  - Availability = run time / planned time.
  - Performance = (ideal cycle × parts made) / run time.
  - Quality = good parts / parts made.

## The report

1. Company and process introduction.
2. Method: what you observed, how you measured.
3. Process description with flow diagram, parameters and photos/sketches (with permission).
4. Analysis: metrics (takt, bottleneck, OEE, scrap), comparison with theory from the course.
5. Improvement proposals with estimated benefit and cost.
6. Reflection: what you learned; safety observations.
Write factually, cite sources, label figures, and use SI units.

## Example

Planned time 480 min, downtime 60 min, ideal cycle 0.5 min, 700 parts made, 665 good. Availability = 420/480 = 87.5%; Performance = 0.5 × 700/420 = 83.3%; Quality = 665/700 = 95%. OEE = 69.3%.

## Recap

- Safety induction, PPE, confidentiality, a mentor.
- Record flow, equipment, parameters, times, output, quality, layout, safety.
- Takt = available time/demand; bottleneck sets throughput.
- OEE = A × P × Q.
- Report: intro, method, description, analysis, proposals, reflection.

## Check yourself

### What limits a production line's output?
- [x] The bottleneck: the slowest operation
- [ ] The fastest operation
- [ ] The number of operators only
Why: Everything waits for it.

### What should you do before photographing in a plant?
- [x] Ask permission and respect confidentiality
- [ ] Nothing
- [ ] Post it online first
Why: Processes may be proprietary.

## Final test

### A shift has [[t]] min available, and customers need [[d]] parts per shift. What is the takt time?
Given: t = one of 420, 450, 480, 900; d = one of 200, 350, 600, 1200
- [x] [[round(t*60/d, 2)]] s
- [ ] [[round(d/t, 3)]] s
- [ ] [[round(t/d, 3)]] s
- [ ] [[round(d*60/t, 2)]] s
Why: Takt = available time / demand.

### A line has operations taking [[a]], [[b]], [[c]] and [[d]] s. What is the maximum output per hour?
Given: a = 20..40; b = 25..50; c = 15..45; d = 20..35
- [x] [[floor(3600/max(a, b, c, d))]] parts
- [ ] [[floor(3600/(a + b + c + d))]] parts
- [ ] [[floor(3600/min(a, b, c, d))]] parts
- [ ] [[floor(3600/((a + b + c + d)/4))]] parts
Why: The bottleneck ([[max(a, b, c, d)]] s) sets throughput.

### Planned time [[p]] min, downtime [[dt]] min, ideal cycle [[ic]] min, [[n]] parts made, [[g]] good. What is the OEE?
Given: p = 480; dt = one of 30, 45, 60, 90; ic = one of 0.4, 0.5, 0.6; n = one of 500, 600, 650; g = one of 470, 480, 490
Require: ic*n <= p - dt and g <= n
- [x] [[round((p - dt)/p*(ic*n/(p - dt))*(g/n)*100, 2)]]%
- [ ] [[round((p - dt)/p*100, 2)]]%
- [ ] [[round(g/n*100, 2)]]%
- [ ] [[round(((p - dt)/p + ic*n/(p - dt) + g/n)/3*100, 2)]]%
Why: A = [[round((p - dt)/p*100, 2)]]%, P = [[round(ic*n/(p - dt)*100, 2)]]%, Q = [[round(g/n*100, 2)]]%.

### [[s]] parts were started; [[r]] needed rework and [[x]] were scrapped. What is the first-pass yield?
Given: s = one of 500, 800, 1000, 2000; r = one of 10, 25, 40; x = one of 5, 12, 20
- [x] [[round((s - r - x)/s*100, 2)]]%
- [ ] [[round((s - x)/s*100, 2)]]%
- [ ] [[round((r + x)/s*100, 2)]]%
- [ ] [[round((s - r)/s*100, 2)]]%
Why: Only parts good the first time count.

### You time [[n]] cycles totalling [[t]] s. The machine runs [[h]] h per shift. How many parts per shift (ignoring stoppages)?
Given: n = one of 5, 10, 20; t = one of 240, 450, 900, 1300; h = one of 7.5, 8
- [x] [[floor(h*3600/(t/n))]]
- [ ] [[floor(h*3600/t)]]
- [ ] [[floor(h*60/(t/n))]]
- [ ] [[floor(t/n*h)]]
Why: Average cycle [[round(t/n, 2)]] s.

### What is a process flow diagram?
- [x] A diagram of the steps from raw material to finished part, with standard symbols
- [ ] A floor plan only
- [ ] A cost spreadsheet
- [ ] An organisation chart
Why: Operation, transport, inspection, delay, storage.

### What is takt time?
- [x] The pace at which parts must be made to meet customer demand
- [ ] The machine's cycle time
- [ ] Set-up time
- [ ] Break time
Why: Available time / demand.

### What are the three factors of OEE?
- [x] Availability, performance and quality
- [ ] Speed, feed and depth
- [ ] Cost, time and scope
- [ ] Safety, health and environment
Why: Multiplied together.

### Why time several cycles instead of one?
- [x] Cycles vary; an average is more representative
- [ ] One is never allowed
- [ ] To fill the report
- [ ] Machines speed up
Why: Random variation.

### What should improvement proposals include?
- [x] Estimated benefit and cost, backed by observed data
- [ ] Only opinions
- [ ] Criticism of staff
- [ ] Nothing measurable
Why: Credible and actionable.

### Why must interns not operate equipment without authorisation?
- [x] For their own and others' safety, and because training is required
- [ ] To save energy
- [ ] It's always fine
- [ ] To speed up production
Why: Plant safety rules apply.

### What does first-pass yield measure?
- [x] The fraction of parts that are good without rework
- [ ] Total output
- [ ] Machine speed
- [ ] Scrap value
Why: Rework hides quality problems.

### What is a typical world-class OEE?
- [x] About 85%
- [ ] 100%
- [ ] 50%
- [ ] 20%
Why: Benchmark figure.

### What does the reflection section of a report cover?
- [x] What you learned and how theory compared with practice
- [ ] The company's finances
- [ ] Gossip
- [ ] Nothing
Why: Personal learning.

### Why use SI units and labelled figures in the report?
- [x] So readers can understand and check the data unambiguously
- [ ] It looks nicer
- [ ] It's shorter
- [ ] It's optional
Why: Clear technical communication.
