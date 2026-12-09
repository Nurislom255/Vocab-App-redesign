---
title: Queues, Little's law and simulation
word: Little's law
week: 12
topic: Queues and simulation
tier: full
minutes: 7
---
## Core idea

Wherever arrivals compete for a server, a **queue** forms: parts before a machine, trucks at a dock, patients at a clinic. Queueing theory predicts waits from two rates, and **Little's law** links the number in a system to the time spent there. When the maths gets hard, **simulation** imitates the system event by event.

## The basic quantities

- **Arrival rate** λ: arrivals per unit time (e.g. 10 per hour).
- **Service rate** μ: how many one server can finish per unit time (e.g. 12 per hour).
- **Utilisation** ρ = λ / μ: the fraction of time the server is busy. If ρ ≥ 1, the queue grows without limit.

## Little's law

$$L = \lambda W$$

- $L$: average number of items in the system,
- $\lambda$: average arrival (= throughput) rate,
- $W$: average time an item spends in the system.

It holds for almost any stable system. A warehouse ships 200 orders a day, and each order spends 3 days inside: there are about 600 orders in the warehouse. In factories it reads **WIP = throughput × lead time**.

## The single-server queue (M/M/1)

With random arrivals and random service times:

$$L = \frac{\rho}{1-\rho}, \qquad W = \frac{1}{\mu - \lambda}$$

At λ = 10, μ = 12 per hour: ρ = 0.83, $W = 1/(12 - 10) = 0.5$ h. At λ = 11: $W = 1$ h. Waits explode as ρ approaches 1, which is why busy resources need spare capacity.

## Example: a discrete-event simulation

A **discrete-event simulation** jumps from event to event (arrival, start of service, departure), updating the clock and the queue:

```python
import random
clock, free_at, waits = 0.0, 0.0, []
for i in range(1000):
    clock += random.expovariate(10)          # next arrival
    start = max(clock, free_at)              # wait if server busy
    waits.append(start - clock)
    free_at = start + random.expovariate(12) # service ends
print(sum(waits) / len(waits))               # average wait in queue (h)
```

Run it many times with different random seeds and compare with the formula.

## Recap

- λ arrivals, μ service rate, ρ = λ/μ must be < 1.
- Little's law: L = λW (WIP = throughput × lead time).
- M/M/1: W = 1/(μ − λ); waits explode near ρ = 1.
- Discrete-event simulation steps through events with random times.

## Check yourself

### λ = 8 per hour and μ = 10 per hour. What is ρ?
- [x] 0.8
- [ ] 1.25
- [ ] 2
Why: ρ = 8 / 10.

### What happens if the arrival rate is greater than the service rate?
- [ ] The queue stays short
- [x] The queue grows without limit
- [ ] The server speeds up
Why: Work arrives faster than it can be done.

## Final test

### A clinic sees [[l]] patients per hour, and each spends [[w]] h there on average. How many patients are in the clinic on average?
Given: l = 4..30; w = one of 0.5, 1, 1.5, 2, 2.5
- [x] [[l*w]]
- [ ] [[l/w]]
- [ ] [[l + w]]
- [ ] [[w/l]]
Why: Little's law: $L = \lambda W = [[l]] \times [[w]] = [[l*w]]$.

### A line has [[L]] units of WIP and a throughput of [[th]] units per day. What is the average lead time?
Given: th = one of 20, 25, 40, 50, 100; k = 2..10; L = th*k
- [x] [[k]] days
- [ ] [[L*th]] days
- [ ] [[th/L]] days
- [ ] [[L]] days
Why: $W = L / \lambda = [[L]] / [[th]] = [[k]]$ days.

### λ = [[l]] per hour and μ = [[m]] per hour. What is the utilisation ρ?
Given: m = 10..20; l = 5..19
Require: l < m
- [x] [[round(l/m, 3)]]
- [ ] [[round(m/l, 3)]]
- [ ] [[m - l]]
- [ ] [[round(l/(m + l), 3)]]
Why: $\rho = [[l]] / [[m]] \approx [[round(l/m, 3)]]$.

### In an M/M/1 queue, λ = [[l]] and μ = [[m]] per hour. What is W, the average time in the system?
Given: m = 10..20; d = one of 1, 2, 4, 5; l = m - d
- [x] [[1/d]] h
- [ ] [[1/m]] h
- [ ] [[l/m]] h
- [ ] [[d]] h
Why: $W = 1/(\mu - \lambda) = 1/[[d]] = [[1/d]]$ h.

### For an M/M/1 queue with ρ = [[r]], what is L, the average number in the system?
Given: r = one of 0.5, 0.6, 0.75, 0.8, 0.9
- [x] [[round(r/(1 - r), 2)]]
- [ ] [[round((1 - r)/r, 2)]]
- [ ] [[r]]
- [ ] [[round(1/r, 2)]]
Why: $L = \rho/(1 - \rho) = [[r]] / [[1 - r]] \approx [[round(r/(1 - r), 2)]]$.

### In the simulation, a part arrives at time [[a]] while the server is free at [[f]]. How long does it wait?
Given: a = 1..20; f = 1..30
- [x] [[max(f - a, 0)]]
- [ ] [[f - a]]
- [ ] [[a]]
- [ ] [[f + a]]
Why: `start = max([[a]], [[f]]) = [[max(a, f)]]`, so the wait is [[max(f - a, 0)]].

### What does Little's law state?
- [x] Average number in system = arrival rate × average time in system
- [ ] Queues always grow
- [ ] Service rate equals arrival rate
- [ ] Utilisation must be 100%
Why: L = λW.

### What is the arrival rate λ?
- [ ] The time each customer is served
- [x] The average number of arrivals per unit time
- [ ] The number of servers
- [ ] The queue length
Why: For example 10 per hour.

### Why do waits rise sharply as utilisation nears 100%?
- [x] Random bursts of arrivals have no spare capacity to absorb them
- [ ] Servers get tired
- [ ] Little's law stops working
- [ ] Arrivals stop
Why: W = 1/(μ − λ) blows up as λ → μ.

### What is a discrete-event simulation?
- [ ] A continuous physics model
- [x] A model that jumps from event to event, such as arrivals and departures
- [ ] A spreadsheet chart
- [ ] A linear programme
Why: The clock moves only when something happens.

### Why run a random simulation many times?
- [x] Each run differs by chance; averaging many runs gives a reliable estimate
- [ ] To make it slower
- [ ] Because the first run is always wrong
- [ ] It isn't needed
Why: Randomness causes run-to-run variation.

### What is WIP?
- [ ] Waste in production
- [x] Work in progress: items started but not finished
- [ ] Weekly inspection plan
- [ ] Worker information page
Why: Little's law links WIP, throughput and lead time.

### How can a manager cut lead time without changing throughput, by Little's law?
- [x] Reduce the WIP in the system
- [ ] Add more WIP
- [ ] Slow down the bottleneck
- [ ] Nothing can be done
Why: W = L / λ.

### What is the service rate μ?
- [ ] Arrivals per hour
- [x] How many items one server can finish per unit time
- [ ] The queue length
- [ ] The waiting time
Why: For example 12 per hour.

### What is a queue?
- [x] A line of items waiting for a server
- [ ] A type of machine
- [ ] A KPI chart
- [ ] A Python list only
Why: Queues form when arrivals compete for service.
