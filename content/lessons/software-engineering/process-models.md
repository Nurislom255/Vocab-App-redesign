---
title: Software process models
word: Scrum
week: 2
topic: Waterfall, V-model, iterative development, Agile, Scrum and Kanban
tier: full
minutes: 6
---
## Core idea

A **process model** says in what order a team does the lifecycle activities, and how often. Plan everything first and build once? Or build a little, show it, learn, and repeat? The right answer depends on how well the requirements are known, how costly change is, and how safety-critical the system is.

## Plan-driven models

- **Waterfall**: requirements → design → implementation → testing → deployment, each phase finished and signed off before the next. Clear documents and milestones; but working software appears only at the end, and late changes are expensive. Suits stable, well-understood requirements and fixed contracts.
- **V-model**: a waterfall in which every development phase is paired with a test phase (requirements ↔ acceptance tests, design ↔ integration tests, code ↔ unit tests). Common in safety-critical and regulated fields such as automotive and medical software.

## Iterative and Agile

**Iterative** development builds the system in repeated cycles, each delivering a working increment and feedback. The 2001 **Agile Manifesto** values individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan.

## Scrum

The most popular Agile framework. Work happens in **sprints** of 1–4 weeks.

- **Roles**: the **Product Owner** orders the **product backlog** and decides what to build; the **Scrum Master** coaches the process and removes impediments; the **Developers** build the increment.
- **Events**: **sprint planning** (choose backlog items for the sprint), the 15-minute **daily scrum** (stand-up), the **sprint review** (demo the increment to stakeholders), and the **retrospective** (how can the team work better?).
- **Artefacts**: product backlog, sprint backlog, and the **increment**, which must meet the **definition of done**.

**Velocity** is the number of story points a team completes per sprint; averaging recent sprints helps forecast how many sprints a backlog needs.

## Kanban

**Kanban** has no sprints: work items flow across a board (To do → In progress → Review → Done) and each column has a **work-in-progress (WIP) limit**. Limiting WIP exposes bottlenecks and shortens lead time. **Little's law**: average lead time = WIP ÷ throughput. Kanban suits continuous streams of work such as support and operations.

## Worked example

Velocities 18, 22, 20: average 20 points per sprint. A backlog of 130 points needs $\lceil 130/20 \rceil = 7$ sprints. A Kanban board with 12 items in progress finishing 3 per day has an average lead time of 4 days.

## Recap

- Waterfall: sequential phases; V-model pairs each phase with tests.
- Agile: short iterations, working software, embrace change.
- Scrum: PO, Scrum Master, Developers; planning, daily scrum, review, retrospective.
- Kanban: continuous flow with WIP limits; lead time = WIP / throughput.

## Check yourself

### When is waterfall a reasonable choice?
- [x] When requirements are stable and well understood
- [ ] When requirements change weekly
- [ ] When nobody knows what to build
Why: Its weakness is the cost of late change.

### Who orders the product backlog in Scrum?
- [ ] The Scrum Master
- [x] The Product Owner
- [ ] The Developers
Why: The PO decides what is most valuable to build next.

### What is a WIP limit in Kanban?
- [ ] A deadline
- [x] A maximum number of items allowed in a column at once
- [ ] The sprint length
Why: Limiting work in progress improves flow.

## Final test

### Which process fits best: [[pick(t, "a fixed-price contract with stable, fully specified requirements", "software for a car's braking system that must be certified", "a start-up app whose features change after every user test", "a support team handling a steady stream of tickets", "migrating a payroll system whose rules are fully documented", "a pacemaker's firmware, where every requirement needs a matching test", "a new social feature the team wants to try out with users in small steps", "an operations team fixing incidents as they arrive")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Waterfall", "V-model", "Scrum", "Kanban")]]
- [ ] [[pick((L + 1) % 4, "Waterfall", "V-model", "Scrum", "Kanban")]]
- [ ] [[pick((L + 2) % 4, "Waterfall", "V-model", "Scrum", "Kanban")]]
- [ ] [[pick((L + 3) % 4, "Waterfall", "V-model", "Scrum", "Kanban")]]
Why: Stable requirements suit waterfall; safety-critical verification suits the V-model; changing products suit Scrum; continuous streams of work suit Kanban.

### Which Scrum event is this: [[pick(t, "the team chooses which backlog items to complete in the next two weeks", "a 15-minute meeting each morning to coordinate the day's work", "the team demonstrates the finished increment to stakeholders", "the team discusses what went well and what to improve in how it works", "the team agrees a sprint goal", "developers raise blockers that stop their progress", "stakeholders give feedback on new features at the end of the sprint", "the team decides to start writing tests before code from now on")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Sprint planning", "Daily scrum", "Sprint review", "Sprint retrospective")]]
- [ ] [[pick((L + 1) % 4, "Sprint planning", "Daily scrum", "Sprint review", "Sprint retrospective")]]
- [ ] [[pick((L + 2) % 4, "Sprint planning", "Daily scrum", "Sprint review", "Sprint retrospective")]]
- [ ] [[pick((L + 3) % 4, "Sprint planning", "Daily scrum", "Sprint review", "Sprint retrospective")]]
Why: Planning picks the work, the daily scrum coordinates, the review shows the product, and the retrospective improves the process.

### Which Scrum role is responsible for this: [[pick(t, "deciding which feature is most valuable to build next", "removing an impediment that blocks the team", "building and testing the increment", "accepting whether a backlog item meets the product's needs", "coaching the team on Scrum practices", "estimating the effort of backlog items")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 1, 2)
- [x] [[pick(L, "Product Owner", "Scrum Master", "Developers", "Project sponsor")]]
- [ ] [[pick((L + 1) % 4, "Product Owner", "Scrum Master", "Developers", "Project sponsor")]]
- [ ] [[pick((L + 2) % 4, "Product Owner", "Scrum Master", "Developers", "Project sponsor")]]
- [ ] [[pick((L + 3) % 4, "Product Owner", "Scrum Master", "Developers", "Project sponsor")]]
Why: The PO owns the backlog, the Scrum Master owns the process, and the Developers own the work. "Project sponsor" is not a Scrum role.

### A team's last three velocities were [[m - d]], [[m]] and [[m + d]] points. [[pick(t, "What is its average velocity?", "About how many sprints will a backlog of " + B + " points take?")]]
Given: t = 0..1; m = 15..40; d = 1..5; B = 100..400
Require: B % m != 0
- [x] [[pick(t, m, ceil(B/m))]]
- [ ] [[pick(t, m + d, floor(B/m))]]
- [ ] [[pick(t, 3*m, ceil(B/(m + d)))]]
- [ ] [[pick(t, d, B - m)]]
Why: Average $= [[3*m]]/3 = [[m]]$; sprints $= \lceil [[B]]/[[m]] \rceil = [[ceil(B/m)]]$ (a partial sprint still counts).

### A Kanban board has [[w]] items in progress, and the team finishes [[r]] items per day. What is the average lead time?
Given: r = 2..6; q = 2..8; w = r*q
- [x] [[q]] days
- [ ] [[w*r]] days
- [ ] [[round(r/w, 3)]] days
- [ ] [[w + r]] days
Why: Little's law: lead time = WIP ÷ throughput $= [[w]]/[[r]] = [[q]]$ days.

### What is the main weakness of the waterfall model?
- [ ] Too many meetings
- [x] Working software appears late, so late changes are expensive
- [ ] It has no documentation
- [ ] It can't be used by large teams
Why: Feedback from users comes only at the end.

### Which value is part of the Agile Manifesto?
- [x] Working software over comprehensive documentation
- [ ] Contracts over collaboration
- [ ] Following a plan over responding to change
- [ ] Tools over people
Why: The items on the left are valued more, though the right still matters.

### What is a sprint?
- [ ] A race to finish a project in a day
- [x] A fixed time-box of 1–4 weeks that delivers a usable increment
- [ ] A bug-fixing session
- [ ] A type of test
Why: Sprints give a regular rhythm of delivery and feedback.

### What is velocity used for?
- [ ] Measuring code speed
- [x] Forecasting how much work a team can complete in future sprints
- [ ] Comparing developers' salaries
- [ ] Ranking teams against each other
Why: It is a planning tool for one team, not a performance score.

### What does the V-model pair each development phase with?
- [ ] A meeting
- [x] A corresponding testing phase
- [ ] A release
- [ ] A sprint
Why: Requirements ↔ acceptance tests, design ↔ integration tests, code ↔ unit tests.

### What is the "definition of done"?
- [ ] The project deadline
- [x] A shared checklist an increment must meet, such as tested, reviewed and documented
- [ ] The final release notes
- [ ] The product backlog
Why: It prevents "almost done" work from piling up.

### What is the main difference between Scrum and Kanban?
- [ ] Kanban has a Product Owner
- [x] Scrum works in fixed sprints; Kanban is a continuous flow with WIP limits
- [ ] Scrum has no meetings
- [ ] Kanban requires waterfall
Why: Both are Agile approaches.

### What is the purpose of the sprint retrospective?
- [ ] To demo features to customers
- [x] To improve how the team works
- [ ] To assign blame for bugs
- [ ] To plan the next release date
Why: The review looks at the product; the retrospective at the process.

### What does iterative development deliver in each cycle?
- [ ] Only documents
- [x] A working, tested increment of the product
- [ ] A complete final system
- [ ] Nothing until the end
Why: Each increment brings feedback.

### What happens when a Kanban column reaches its WIP limit?
- [ ] More work is added anyway
- [x] The team helps finish items in that column before starting new ones
- [ ] The column is deleted
- [ ] The sprint ends
Why: It stops work from piling up at a bottleneck.
