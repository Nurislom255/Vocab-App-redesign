---
title: Systems, processes and productivity
word: productivity
week: 2
topic: Systems and processes
tier: full
minutes: 6
---
## Core idea

A **system** turns **inputs** (materials, labour, energy, information) into **outputs** (products, services) through a **process**. **Productivity** measures how well it does that: output per unit of input. Improving a process means more good output from the same or fewer inputs.

$$\text{Productivity} = \frac{\text{output}}{\text{input}}$$

## Systems thinking

Look at the whole, not one part. Speeding up one machine is useless if the next one can't keep up: the slowest step, the **bottleneck**, sets the pace of the whole line. Systems also have **feedback**: measurements of the output are used to adjust the inputs.

## Measuring productivity

- **Labour productivity**: units per worker-hour. 400 units by 5 workers in 8 h = 400 / 40 = 10 units per worker-hour.
- **Machine productivity**: units per machine-hour.
- **Multifactor productivity**: output value / (labour + material + energy + capital cost).

A change in productivity: $\dfrac{\text{new} - \text{old}}{\text{old}} \times 100\%$.

## Process flow charts

A **flow chart** shows every step of a process with standard symbols (ASME):

| Symbol | Activity | Adds value? |
|---|---|---|
| ○ | Operation | yes |
| ⇨ | Transport | no |
| □ | Inspection | no |
| D | Delay | no |
| ▽ | Storage | no |

Mapping a process often shows that most time is spent waiting and moving, not working.

## Throughput and the bottleneck

In a line of steps, each takes some time per unit. The line can produce at most one unit every (longest step time). Steps of 2, 5 and 3 minutes give one unit every 5 minutes: 12 units an hour, whatever the other steps do.

## Example

A sandwich shop makes 240 sandwiches in an 8-hour day with 3 staff: 240 / 24 = 10 per staff-hour. Re-arranging the counter to remove walking lets them make 300: 12.5 per staff-hour, a 25% rise.

## Recap

- System: inputs → process → outputs, with feedback.
- Productivity = output / input.
- The bottleneck (slowest step) limits throughput.
- Flow charts: operation, transport, inspection, delay, storage.

## Check yourself

### Steps take 4, 7 and 5 minutes per unit. Which is the bottleneck?
- [ ] The 4-minute step
- [x] The 7-minute step
- [ ] The 5-minute step
Why: The slowest step limits the whole line.

### Which flow-chart activity adds value?
- [x] Operation
- [ ] Transport
- [ ] Delay
Why: Only operations change the product.

## Final test

### [[w]] workers make [[u]] units in an [[h]]-hour shift. What is the labour productivity?
Given: w = 2..10; h = one of 4, 8; k = 2..15; u = w*h*k
- [x] [[k]] units per worker-hour
- [ ] [[u/h]] units per worker-hour
- [ ] [[u/w]] units per worker-hour
- [ ] [[u]] units per worker-hour
Why: $[[u]] / ([[w]] \times [[h]]) = [[k]]$.

### Productivity rises from [[a]] to [[b]] units per hour. What is the percentage increase?
Given: a = one of 10, 20, 25, 40, 50; d = one of 2, 5, 10; b = a + d
- [x] [[round(100*d/a, 1)]] %
- [ ] [[round(100*d/b, 1)]] %
- [ ] [[d]] %
- [ ] [[round(100*b/a, 1)]] %
Why: $([[b]] - [[a]]) / [[a]] = [[round(100*d/a, 1)]]\%$.

### A line has steps of [[p]], [[q]] and [[r]] minutes per unit. How many units per hour can it make?
Given: p = 1..6; q = 1..6; r = 1..6
Require: p != q or q != r
- [x] [[round(60/max(p, q, r), 1)]]
- [ ] [[round(60/(p + q + r), 1)]]
- [ ] [[round(60/min(p, q, r), 1)]]
- [ ] [[60*3]]
Why: The bottleneck is [[max(p, q, r)]] min, so $60 / [[max(p, q, r)]] \approx [[round(60/max(p, q, r), 1)]]$ per hour.

### A process map shows [[op]] min of operations, [[tr]] min of transport, [[dl]] min of delays and [[ins]] min of inspection. What share of time adds value?
Given: op = 5..20; tr = 5..30; dl = 10..60; ins = 2..10
- [x] [[round(100*op/(op + tr + dl + ins), 1)]] %
- [ ] [[round(100*(op + ins)/(op + tr + dl + ins), 1)]] %
- [ ] [[round(100*op/(tr + dl + ins), 1)]] %
- [ ] [[op]] %
Why: Only operations add value: $[[op]] / [[op + tr + dl + ins]] \approx [[round(100*op/(op + tr + dl + ins), 1)]]\%$.

### Which symbol fits [[pick(t, "drilling a hole", "a forklift moving parts to the next area", "checking a part's size", "parts waiting for a machine to be free", "finished goods kept in the warehouse", "painting a panel")]]?
Given: t = 0..5
- [x] [[pick(t, "Operation (○)", "Transport (⇨)", "Inspection (□)", "Delay (D)", "Storage (▽)", "Operation (○)")]]
- [ ] [[pick(t, "Transport (⇨)", "Operation (○)", "Delay (D)", "Storage (▽)", "Delay (D)", "Inspection (□)")]]
- [ ] [[pick(t, "Inspection (□)", "Storage (▽)", "Operation (○)", "Operation (○)", "Transport (⇨)", "Transport (⇨)")]]
Why: [[pick(t, "It changes the part", "It moves the part", "It checks the part", "It is unplanned waiting", "It is planned keeping", "It changes the part")]].

### What is productivity?
- [x] Output divided by input
- [ ] Input divided by output
- [ ] Total output only
- [ ] Number of workers
Why: More output from the same input means higher productivity.

### What is a bottleneck?
- [ ] The fastest step
- [x] The slowest step, which limits the whole process
- [ ] A broken machine only
- [ ] The first step
Why: Everything waits for it.

### What is systems thinking?
- [x] Looking at how all parts of a system interact, not just one part
- [ ] Buying more computers
- [ ] Studying one machine in detail
- [ ] Ignoring feedback
Why: Local improvements can be wasted if the whole isn't considered.

### What is feedback in a system?
- [ ] A customer complaint only
- [x] Using measurements of the output to adjust the inputs or process
- [ ] An extra input of material
- [ ] A type of delay
Why: It keeps the system on target.

### Why does speeding up a non-bottleneck step usually not help?
- [x] The bottleneck still limits output
- [ ] It always breaks the machine
- [ ] It reduces quality
- [ ] It does help a lot
Why: Work just piles up before the slow step.

### Which is an input to a production system?
- [x] Labour
- [ ] Finished goods
- [ ] Customer satisfaction
- [ ] Profit
Why: Inputs are resources used.

### What does a process flow chart show?
- [ ] The company's organisation
- [x] Every step of a process in order, with symbols for each kind of activity
- [ ] Sales by month
- [ ] Machine wiring
Why: It makes waste visible.

### What is multifactor productivity?
- [ ] Output per worker only
- [x] Output compared with the combined cost of several inputs
- [ ] The number of factors in a factory
- [ ] Machine speed
Why: It counts labour, materials, energy and capital together.

### Transport in a process flow chart:
- [x] Moves items but adds no value
- [ ] Always adds value
- [ ] Is the same as an operation
- [ ] Is not shown
Why: Customers don't pay for movement.

### What is throughput?
- [ ] The number of workers
- [x] The rate at which a system produces output
- [ ] The time a unit waits
- [ ] The size of the factory
Why: For example units per hour.

### Why map a process before improving it?
- [ ] It is required by law
- [x] To see where time and effort really go
- [ ] To make it longer
- [ ] To hire more staff
Why: Waiting and moving often dominate.
