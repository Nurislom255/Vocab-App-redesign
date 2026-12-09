---
title: Lean and quality
word: lean manufacturing
week: 13
topic: Lean and quality
tier: full
minutes: 6
---
## Core idea

**Lean manufacturing**, from the Toyota Production System, makes only what the customer needs, when it is needed, with as little waste as possible. **Quality** methods such as **Six Sigma** and **control charts** make sure what is made is consistently right. Together they aim at fast flow and few defects.

## The eight wastes (TIMWOODS)

- **T**ransport: moving materials unnecessarily.
- **I**nventory: more stock than needed.
- **M**otion: people reaching, walking, searching.
- **W**aiting: for parts, machines, information.
- **O**verproduction: making more or earlier than needed (the worst: it hides the others).
- **O**verprocessing: more work than the customer values.
- **D**efects: scrap and rework.
- **S**kills unused: people's ideas ignored.

## Lean tools

- **5S**: Sort, Set in order, Shine, Standardise, Sustain. A tidy, labelled workplace where anything missing is obvious.
- **Kanban**: a card or signal that authorises production only when the next step has used stock (**pull**).
- **Takt time** = available time / customer demand: the pace the line must keep. 480 min / 240 units = 2 min per unit.
- **Kaizen**: continuous small improvements by the people doing the work.

## Six Sigma and control charts

**Six Sigma** reduces variation using the **DMAIC** cycle: Define, Measure, Analyse, Improve, Control.

A **control chart** plots a measurement over time with a centre line (the mean) and **control limits** at mean ± 3 standard deviations. Points inside the limits are normal variation; a point outside (or a long run on one side) signals a special cause to investigate.

## Example

Bottles should hold 500 ml. The process mean is 501 ml with standard deviation 1.5 ml. Control limits: 501 ± 4.5 → 496.5 to 505.5 ml. A sample at 507 ml is outside: stop and look for a cause, such as a worn valve.

## Recap

- Lean: flow, pull, removing the eight wastes.
- 5S, kanban, takt time, kaizen.
- Six Sigma: DMAIC to reduce variation.
- Control limits = mean ± 3σ; outside points mean a special cause.

## Check yourself

### Which waste is often called the worst because it hides the others?
- [ ] Motion
- [x] Overproduction
- [ ] Transport
Why: Extra output creates inventory and covers up problems.

### What does a kanban card do?
- [x] Signals that the next step has used stock, so more may be made
- [ ] Records worker pay
- [ ] Lists defects
Why: It is the core of a pull system.

## Final test

### Available time is [[t]] min per shift and demand is [[d]] units per shift. What is the takt time?
Given: t = one of 420, 450, 480; d = one of 60, 90, 120, 150, 210, 240
- [x] [[round(t/d, 2)]] min per unit
- [ ] [[round(d/t, 3)]] min per unit
- [ ] [[t*d]] min per unit
- [ ] [[t - d]] min per unit
Why: Takt = $[[t]] / [[d]] \approx [[round(t/d, 2)]]$ min.

### The process mean is [[m]] and σ = [[s]]. What are the control limits?
Given: m = 50..500 step 10; s = one of 0.5, 1, 1.5, 2, 2.5
- [x] [[m - 3*s]] to [[m + 3*s]]
- [ ] [[m - s]] to [[m + s]]
- [ ] [[m - 2*s]] to [[m + 2*s]]
- [ ] 0 to [[m + 3*s]]
Why: Mean ± 3σ = [[m]] ± [[3*s]].

### Mean [[m]], σ = [[s]]. A sample reads [[x]]. Is it a signal of a special cause?
Given: m = 100..200 step 10; s = one of 1, 2, 3; k = -5..5; x = m + k*s
- [x] [[if(abs(k) > 3, "Yes, it is outside the control limits", "No, it is within the control limits")]]
- [ ] [[if(abs(k) > 3, "No, it is within the control limits", "Yes, it is outside the control limits")]]
- [ ] It can't be told without a Pareto chart
Why: Limits are [[m - 3*s]] to [[m + 3*s]]; [[x]] is [[if(abs(k) > 3, "outside", "inside")]].

### Which waste is [[pick(t, "a forklift carrying parts across the plant twice", "a month of stock in the warehouse", "an operator walking to fetch tools", "parts waiting for a machine to be repaired", "making 500 when 300 were ordered", "polishing a hidden surface", "a batch of cracked castings", "never asking operators for ideas")]]?
Given: t = 0..7
- [x] [[pick(t, "Transport", "Inventory", "Motion", "Waiting", "Overproduction", "Overprocessing", "Defects", "Skills unused")]]
- [ ] [[pick(t, "Motion", "Overproduction", "Transport", "Defects", "Inventory", "Defects", "Overprocessing", "Waiting")]]
- [ ] [[pick(t, "Inventory", "Waiting", "Waiting", "Motion", "Waiting", "Motion", "Inventory", "Transport")]]
Why: [[pick(t, "Moving materials", "Excess stock", "People moving", "Idle time", "Making more than needed", "Work the customer doesn't value", "Bad parts", "Wasted ideas")]].

### Demand rises from [[d1]] to [[d2]] units in a [[t]]-minute shift. How does takt time change?
Given: t = one of 420, 480; d1 = one of 60, 80, 120; d2 = one of 140, 160, 240
- [x] From [[round(t/d1, 2)]] to [[round(t/d2, 2)]] min
- [ ] From [[round(t/d2, 2)]] to [[round(t/d1, 2)]] min
- [ ] It stays at [[round(t/d1, 2)]] min
Why: Higher demand means a faster pace, so a shorter takt.

### What are the five S's?
- [x] Sort, Set in order, Shine, Standardise, Sustain
- [ ] Speed, Safety, Stock, Skill, Saving
- [ ] Start, Stop, Store, Ship, Sell
- [ ] Six Sigma steps
Why: They build an organised, visual workplace.

### What is a pull system?
- [ ] Making as much as possible and pushing it on
- [x] Producing only when the next step signals a need
- [ ] Pulling parts with a crane
- [ ] Ordering from the cheapest supplier
Why: Kanban signals pull work through.

### What does DMAIC stand for?
- [x] Define, Measure, Analyse, Improve, Control
- [ ] Design, Make, Assemble, Inspect, Correct
- [ ] Data, Model, Analysis, Implementation, Check
- [ ] Deliver, Monitor, Adjust, Improve, Close
Why: It is Six Sigma's improvement cycle.

### What is kaizen?
- [ ] A big one-off redesign
- [x] Continuous small improvements by the people doing the work
- [ ] A Japanese machine
- [ ] A type of control chart
Why: Many small steps add up.

### What does Six Sigma aim to reduce?
- [x] Process variation and defects
- [ ] The number of workers
- [ ] Prices
- [ ] Machine speed
Why: Less variation means fewer out-of-spec products.

### What does a point outside the control limits suggest?
- [ ] Normal variation
- [x] A special cause worth investigating
- [ ] The chart is wrong
- [ ] Nothing at all
Why: It is unlikely to be chance alone.

### Why is excess inventory a waste?
- [x] It ties up money and space and hides problems
- [ ] It makes customers happy
- [ ] It prevents all stoppages
- [ ] It is free to store
Why: Lean keeps stock low to expose problems.

### What is takt time?
- [ ] The time to repair a machine
- [x] The pace of production needed to meet customer demand
- [ ] The time a worker takes a break
- [ ] Lead time
Why: Available time / demand.

### Where did lean manufacturing originate?
- [x] The Toyota Production System
- [ ] Ford's first factory
- [ ] NASA
- [ ] The Gilbreths' lab
Why: Toyota developed it from the 1950s.

### What does the centre line of a control chart show?
- [x] The process mean
- [ ] The specification limit
- [ ] The maximum ever measured
- [ ] Zero
Why: Points vary around it.
