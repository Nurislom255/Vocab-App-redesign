---
title: Software project management
word: estimation
week: 13
topic: Estimation, sprint planning, risk management and project metrics
tier: hard
minutes: 8
---
## Core idea

Most failed software projects don't fail for technical reasons: they run out of time or money, build the wrong thing, or collapse under unmanaged risks. **Project management** keeps scope, time, cost and quality in balance (the "iron triangle": fix any two and the third must give) through estimation, planning, risk management and honest measurement of progress.

## Estimation

Estimates are uncertain, so good techniques make the uncertainty explicit.

- **Three-point (PERT) estimate**: from an optimistic $O$, most likely $M$ and pessimistic $P$ duration, the expected duration is $E = \dfrac{O + 4M + P}{6}$ with standard deviation $\sigma = \dfrac{P - O}{6}$.
- **Story points and planning poker**: agile teams estimate relative size (1, 2, 3, 5, 8, 13…) together; each person reveals a card at once, and big differences are discussed.
- **Expert judgment and analogy**: compare with similar past projects.

**Brooks's law**: adding people to a late project makes it later. Newcomers need training, and communication grows fast: $n$ people have $\dfrac{n(n-1)}{2}$ possible communication channels.

## Sprint planning and tracking

In Scrum, the team pulls the highest-priority backlog items into a sprint up to its **velocity**, the story points it actually completes per sprint, averaged over recent sprints. A backlog of $B$ points at velocity $v$ needs about $\lceil B / v \rceil$ sprints. A **burndown chart** plots remaining work against time; a line above the ideal diagonal means the team is behind.

## Risk management

A **risk** is an uncertain event that would hurt the project: a key developer leaves, a third-party API changes, requirements shift. The process: **identify** risks, **analyse** them, **plan** responses, and **monitor** them all project long.

**Risk exposure** = probability × impact (e.g. in days or money). Rank risks by exposure and respond: **avoid** (change the plan to remove the risk), **mitigate** (reduce probability or impact, like cross-training), **transfer** (insurance, a contract) or **accept** (with a contingency reserve).

## Earned value

To see whether a project is on schedule and on budget, compare **planned value** (PV, budgeted cost of work scheduled so far), **earned value** (EV, budgeted cost of work actually done) and **actual cost** (AC):

- Schedule performance index $SPI = EV / PV$ (below 1: behind schedule).
- Cost performance index $CPI = EV / AC$ (below 1: over budget).

## Worked example

$O = 4$, $M = 6$, $P = 14$ days: $E = (4 + 24 + 14)/6 = 7$ days, $\sigma = 10/6 \approx 1.67$. PV = 50 000, EV = 40 000, AC = 45 000: SPI $= 0.8$ (behind), CPI $\approx 0.89$ (over budget).

## Recap

- Iron triangle: scope, time, cost (quality).
- PERT $E = (O + 4M + P)/6$; story points, planning poker; Brooks's law, $n(n-1)/2$ channels.
- Velocity, $\lceil B/v \rceil$ sprints, burndown charts.
- Risk exposure = probability × impact; avoid, mitigate, transfer, accept.
- SPI = EV/PV, CPI = EV/AC.

## Check yourself

### What does Brooks's law say?
- [x] Adding people to a late project makes it later
- [ ] Projects always finish early
- [ ] Every team needs exactly seven people
Why: Training and communication overhead grow.

### What is a team's velocity?
- [ ] Its typing speed
- [x] The story points it completes per sprint
- [ ] The number of meetings
Why: It is used to plan how much fits in a sprint.

### How is risk exposure calculated?
- [ ] Probability + impact
- [x] Probability × impact
- [ ] Impact ÷ probability
Why: A likely, costly risk ranks highest.

## Final test

### A task's optimistic estimate is [[o]] days, most likely [[m]] days and pessimistic [[p]] days. What is the PERT [[pick(t, "expected duration", "standard deviation")]]?
Given: t = 0..1; o = 2..8; dm = 1..6; dp = 3..20; m = o + dm; p = m + dp
- [x] [[pick(t, round((o + 4*m + p)/6, 2), round((p - o)/6, 2))]] days
- [ ] [[pick(t, round((o + m + p)/3, 2), round((p - o)/2, 2))]] days
- [ ] [[pick(t, m, round((p - m)/6, 2))]] days
- [ ] [[pick(t, round((o + 2*m + p)/4, 2), round((p - o)/3, 2))]] days
Why: [[pick(t, "E = (O + 4M + P)/6 = (" + o + " + " + (4*m) + " + " + p + ")/6", "σ = (P − O)/6 = (" + p + " − " + o + ")/6")]] ≈ [[pick(t, round((o + 4*m + p)/6, 2), round((p - o)/6, 2))]].

### The product backlog holds [[b]] story points. The team's last three sprints completed [[v1]], [[v2]] and [[v3]] points. How many sprints will the backlog take at the average velocity?
Given: v1 = 15..40; v2 = 15..40; v3 = 15..40; b = 100..400
Require: (v1 + v2 + v3) % 3 == 0 and b % ((v1 + v2 + v3)/3) != 0
- [x] [[ceil(b/((v1 + v2 + v3)/3))]]
- [ ] [[floor(b/((v1 + v2 + v3)/3))]]
- [ ] [[ceil(b/max(v1, max(v2, v3)))]]
- [ ] [[ceil(b/(v1 + v2 + v3))]]
Why: Average velocity = $[[v1 + v2 + v3]]/3 = [[(v1 + v2 + v3)/3]]$; $[[b]] / [[(v1 + v2 + v3)/3]] \approx [[round(b/((v1 + v2 + v3)/3), 2)]]$, rounded up to [[ceil(b/((v1 + v2 + v3)/3))]] sprints.

### A late project's team grows from [[n]] to [[n + k]] people. How many possible communication channels are there now?
Given: n = 3..10; k = 1..6
- [x] [[(n + k)*(n + k - 1)/2]]
- [ ] [[n*(n - 1)/2]]
- [ ] [[(n + k)*(n + k - 1)]]
- [ ] [[2*(n + k)]]
Why: $n(n-1)/2 = [[n + k]] \cdot [[n + k - 1]]/2 = [[(n + k)*(n + k - 1)/2]]$, up from [[n*(n - 1)/2]]. This overhead is part of Brooks's law.

### Risk A has probability [[pa]] % and would cost [[ia]] days. Risk B has probability [[pb]] % and would cost [[ib]] days. Which has the higher exposure, and how much is it?
Given: pa = 10..80; pb = 10..80; ia = 5..60; ib = 5..60
Require: abs(pa*ia - pb*ib) > 50 and (pa - pb)*(ia - ib) < 0
- [x] [[if(pa*ia > pb*ib, "Risk A", "Risk B")]], [[max(pa*ia, pb*ib)/100]] days
- [ ] [[if(pa*ia > pb*ib, "Risk B", "Risk A")]], [[min(pa*ia, pb*ib)/100]] days
- [ ] [[if(pa > pb, "Risk A", "Risk B")]], [[if(pa > pb, ia, ib)]] days
- [ ] [[if(ia > ib, "Risk A", "Risk B")]], [[if(ia > ib, pa + ia, pb + ib)]] days
Why: Exposure = probability × impact: A = [[pa/100]] × [[ia]] = [[pa*ia/100]] days, B = [[pb/100]] × [[ib]] = [[pb*ib/100]] days.

### A project has planned value [[pv]], earned value [[ev]] and actual cost [[ac]] (thousand $). What is the [[pick(t, "schedule performance index (SPI)", "cost performance index (CPI)")]], and what does it mean?
Given: t = 0..1; pv = 40..120; ev = 30..120; ac = 30..120
Require: ev != pv and ev != ac and ac != pv and abs(ev - pv) > 3 and abs(ev - ac) > 3
- [x] [[pick(t, round(ev/pv, 2), round(ev/ac, 2))]]: [[pick(t, if(ev < pv, "behind schedule", "ahead of schedule"), if(ev < ac, "over budget", "under budget"))]]
- [ ] [[pick(t, round(pv/ev, 2), round(ac/ev, 2))]]: [[pick(t, if(ev < pv, "ahead of schedule", "behind schedule"), if(ev < ac, "under budget", "over budget"))]]
- [ ] [[pick(t, round(ev/ac, 2), round(ev/pv, 2))]]: [[pick(t, if(ev < ac, "over budget", "under budget"), if(ev < pv, "behind schedule", "ahead of schedule"))]]
- [ ] [[pick(t, round(ev/pv, 2), round(ev/ac, 2))]]: [[pick(t, if(ev < pv, "ahead of schedule", "behind schedule"), if(ev < ac, "under budget", "over budget"))]]
Why: [[pick(t, "SPI = EV/PV = " + ev + "/" + pv, "CPI = EV/AC = " + ev + "/" + ac)]]; below 1 is [[pick(t, "behind schedule", "over budget")]], above 1 is [[pick(t, "ahead of schedule", "under budget")]].

### Which risk response is this: [[pick(t, "dropping the experimental database so its risk disappears", "cross-training two developers so nobody is a single point of failure", "buying insurance against hardware theft", "keeping two weeks of contingency time for a possible API change", "choosing a proven framework instead of a brand-new one", "adding automated backups to reduce the impact of data loss", "signing a contract that makes the vendor pay for late delivery", "noting a minor risk and doing nothing unless it happens")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Avoid", "Mitigate", "Transfer", "Accept")]]
- [ ] [[pick((L + 1) % 4, "Avoid", "Mitigate", "Transfer", "Accept")]]
- [ ] [[pick((L + 2) % 4, "Avoid", "Mitigate", "Transfer", "Accept")]]
- [ ] [[pick((L + 3) % 4, "Avoid", "Mitigate", "Transfer", "Accept")]]
Why: Avoid removes the risk; mitigate reduces probability or impact; transfer moves it to someone else; accept lives with it, perhaps with a reserve.

### What is the iron triangle?
- [ ] Three team roles
- [x] Scope, time and cost: changing one forces changes in the others or in quality
- [ ] A design pattern
- [ ] Three testing levels
Why: Fixing all three at once usually sacrifices quality.

### Why does planning poker have everyone reveal cards at once?
- [x] So estimates aren't anchored by the first person who speaks
- [ ] To save time
- [ ] Because cards are secret
- [ ] To pick a winner
Why: Big differences reveal different understandings worth discussing.

### What does a burndown line above the ideal line mean?
- [ ] The team is ahead
- [x] More work remains than planned at this point: the team is behind
- [ ] The sprint is over
- [ ] Velocity is zero
Why: Remaining work should fall to zero by the sprint's end.

### Why are story points relative rather than in hours?
- [ ] Hours are illegal
- [x] People compare sizes more reliably than they predict absolute time
- [ ] Points are more precise
- [ ] Managers prefer them
Why: Velocity converts points into time empirically.

### What are the four steps of risk management?
- [ ] Ignore, hope, panic, blame
- [x] Identify, analyse, plan responses, monitor
- [ ] Design, code, test, deploy
- [ ] Plan, do, check, act only once
Why: Risks change, so monitoring continues all project.

### Why does adding people to a late project slow it down?
- [ ] New people are always worse programmers
- [x] They need training, and communication overhead grows quickly
- [ ] Computers run slower
- [ ] Contracts forbid it
Why: Channels grow as $n(n-1)/2$.

### What does a CPI of 0.8 mean?
- [ ] 20 % ahead of schedule
- [x] For every dollar spent, only 80 cents of planned work was done: over budget
- [ ] The project is finished
- [ ] Under budget
Why: CPI = EV/AC.

### Why should estimates include uncertainty?
- [ ] To look professional
- [x] Single numbers hide risk; ranges let people plan for likely outcomes
- [ ] Because estimates are always wrong
- [ ] To avoid estimating
Why: PERT gives both an expected value and a standard deviation.
