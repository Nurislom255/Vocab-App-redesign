---
title: Project proposals and planning
word: scope
week: 8
topic: The requirements document, scope, prioritisation, feasibility and the project plan
tier: full
minutes: 6
---
## Core idea

Before a team project starts, the team writes a **proposal**: what problem it solves, what exactly will (and won't) be built, how, by when, and what could go wrong. It gets everyone, including the client or lecturer, to agree on the same picture, and it becomes the yardstick for the final product.

## What a proposal contains

1. **Problem statement and background**: who has the problem, and why it matters.
2. **Objectives and scope**: what the product will do, and explicitly what is **out of scope**. Unclear scope leads to **scope creep**: features keep being added until the deadline is missed.
3. **Requirements**: user stories or use cases, plus key non-functional requirements (week 3).
4. **Design sketch**: architecture, main technologies, data model.
5. **Plan**: tasks, milestones, who does what, and a schedule.
6. **Risks**: what could go wrong and how to respond (week 13).

## Prioritising with MoSCoW

With fixed time, not everything fits. **MoSCoW** sorts requirements into:

- **Must have**: without it the product is useless or unacceptable.
- **Should have**: important, but a workaround exists or it can slip slightly.
- **Could have**: nice to have if time allows.
- **Won't have (this time)**: agreed to be out of scope for now.

## Feasibility

Before committing, check that the project is **technically** feasible (can we build it with the skills and tools we have?), **economically** feasible (do benefits justify the cost?), feasible on **schedule** (can it be done by the deadline?) and **operationally/legally** feasible (will people use it, and is it allowed, e.g. under data-protection law?).

Effort and cost estimates are rough at this stage: a team of $p$ people for $w$ weeks costs about $p \cdot w$ person-weeks.

## Scheduling

Break the work into tasks with durations and **dependencies**, then draw a **Gantt chart** (bars along a timeline) and mark **milestones** (requirements signed off, first demo, release). The **critical path** is the longest chain of dependent tasks: it fixes the shortest possible project duration, and any delay on it delays the whole project. Tasks off the critical path have **slack**: they can slip that much without harm.

## Worked example

Task A (design, 5 days), then B (backend, 10) and C (frontend, 7) in parallel, then D (integration, 3) after both. Duration $= 5 + \max(10, 7) + 3 = 18$ days. Critical path A–B–D; C has $10 - 7 = 3$ days of slack.

## Recap

- Proposal: problem, scope (in and out), requirements, design, plan, risks.
- MoSCoW: Must, Should, Could, Won't.
- Feasibility: technical, economic, schedule, operational/legal.
- Gantt charts, milestones; the critical path sets the duration; others have slack.

## Check yourself

### What is scope creep?
- [x] Features keep being added beyond the agreed scope
- [ ] The team gets smaller
- [ ] Bugs grow over time
Why: Stating what is out of scope helps prevent it.

### What does "Won't have" mean in MoSCoW?
- [ ] The feature is impossible
- [x] It is agreed to be out of scope for this release
- [ ] Nobody wants it
Why: It may come later.

### What is the critical path?
- [ ] The most difficult task
- [x] The longest chain of dependent tasks, which sets the project's duration
- [ ] The path through the code that crashes
Why: Any delay on it delays the whole project.

## Final test

### How would you prioritise this requirement with MoSCoW: [[pick(t, "users must log in, or no personal data can be shown at all", "export to PDF is important, but users can print from the browser for now", "a dark mode would be nice if there's time left", "the team agreed a mobile app is not part of this semester's release", "the shop can't take orders without a checkout", "email notifications matter, but a dashboard message can replace them for a while", "animated transitions would be a pleasant extra", "multi-language support is explicitly postponed to next year")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Must have", "Should have", "Could have", "Won't have (this time)")]]
- [ ] [[pick((L + 1) % 4, "Must have", "Should have", "Could have", "Won't have (this time)")]]
- [ ] [[pick((L + 2) % 4, "Must have", "Should have", "Could have", "Won't have (this time)")]]
- [ ] [[pick((L + 3) % 4, "Must have", "Should have", "Could have", "Won't have (this time)")]]
Why: Must = essential; Should = important but has a workaround; Could = nice extra; Won't = agreed out of scope for now.

### Task A takes [[a]] days. Then B ([[b]] days) and C ([[c]] days) run in parallel, both starting after A. Task D ([[d]] days) starts when both B and C are done. What is [[pick(t, "the shortest project duration", "the slack of the shorter of B and C")]]?
Given: t = 0..1; a = 2..8; b = 3..15; c = 3..15; d = 1..6
Require: b != c
- [x] [[pick(t, a + max(b, c) + d, abs(b - c))]] days
- [ ] [[pick(t, a + b + c + d, min(b, c))]] days
- [ ] [[pick(t, a + min(b, c) + d, 0)]] days
- [ ] [[pick(t, max(max(a, b), max(c, d)), max(b, c))]] days
Why: The critical path is A, the longer of B and C, then D: $[[a]] + [[max(b, c)]] + [[d]] = [[a + max(b, c) + d]]$. The shorter parallel task can slip by $[[abs(b - c)]]$ days.

### Which proposal section should contain this: [[pick(t, "who struggles with booking study rooms today, and why it matters", "a statement that payment processing will not be built", "user stories with acceptance criteria", "milestones for the first demo and the final release", "what to do if the team's only backend developer gets ill", "a list of features included in the first release", "a Gantt chart of tasks and dependencies", "the chance that the external API changes, and a fallback")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 1, 3, 4)
- [x] [[pick(L, "Problem statement", "Scope", "Requirements", "Plan and schedule", "Risks")]]
- [ ] [[pick((L + 1) % 5, "Problem statement", "Scope", "Requirements", "Plan and schedule", "Risks")]]
- [ ] [[pick((L + 2) % 5, "Problem statement", "Scope", "Requirements", "Plan and schedule", "Risks")]]
- [ ] [[pick((L + 3) % 5, "Problem statement", "Scope", "Requirements", "Plan and schedule", "Risks")]]
Why: Each section answers one question: why, what is in or out, what exactly, when, and what could go wrong.

### Which kind of feasibility does this question check: [[pick(t, "can our team build real-time video calls with the skills and tools we have?", "will the savings be larger than the development cost?", "can it be finished before the end of the semester?", "is it legal to store students' grades on this foreign cloud service?", "do we know any library that can parse these PDF files?", "will the project pay for itself within two years?", "is ten weeks enough for four people to build it?", "will the staff actually change how they work to use it?")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Technical", "Economic", "Schedule", "Operational or legal")]]
- [ ] [[pick((L + 1) % 4, "Technical", "Economic", "Schedule", "Operational or legal")]]
- [ ] [[pick((L + 2) % 4, "Technical", "Economic", "Schedule", "Operational or legal")]]
- [ ] [[pick((L + 3) % 4, "Technical", "Economic", "Schedule", "Operational or legal")]]
Why: Technical = can we build it; economic = is it worth it; schedule = can it be done in time; operational/legal = will it be used and is it allowed.

### A team of [[p]] works for [[w]] weeks, and one person-week costs [[r]]. About what does the project cost?
Given: p = 3..8; w = 4..16; r = one of 500, 1000, 1500, 2000
- [x] [[p*w*r]]
- [ ] [[p*r]]
- [ ] [[w*r]]
- [ ] [[(p + w)*r]]
Why: $[[p]] \times [[w]] = [[p*w]]$ person-weeks, at [[r]] each: [[p*w*r]].

### What is a milestone?
- [ ] A long task
- [x] A significant point in the schedule, such as a demo or a sign-off
- [ ] A bug
- [ ] A team member
Why: It has no duration; it marks progress.

### What does a Gantt chart show?
- [x] Tasks as bars along a timeline, with their dependencies
- [ ] The class structure
- [ ] Test coverage
- [ ] Server load
Why: It makes the schedule visible.

### Why state explicitly what is out of scope?
- [ ] To make the document longer
- [x] To prevent misunderstandings and scope creep
- [ ] Because lecturers require it for no reason
- [ ] So the team does less work
Why: Unstated assumptions differ between people.

### What happens if a task on the critical path is delayed by 2 days?
- [ ] Nothing
- [x] The whole project finishes 2 days later, unless something else is sped up
- [ ] Only that task is late
- [ ] The critical path disappears
Why: There is no slack on the critical path.

### What is slack (float)?
- [ ] Time wasted by the team
- [x] How long a task can be delayed without delaying the project
- [ ] Extra budget
- [ ] Unassigned work
Why: Tasks on the critical path have zero slack.

### Why prioritise requirements?
- [ ] To avoid writing them
- [x] Time and people are limited, so the most important features must be built first
- [ ] Because every requirement is equally important
- [ ] To impress the client
Why: If time runs out, only low-priority items are dropped.

### What belongs in a problem statement?
- [ ] The source code
- [x] Who has the problem, what it is, and why solving it matters
- [ ] The test results
- [ ] The final grade
Why: It motivates everything else in the proposal.

### Why are early estimates rough?
- [ ] Teams can't count
- [x] Little is known yet about the details, so uncertainty is high
- [ ] Estimates are never needed
- [ ] They are always exact
Why: Estimates improve as the work becomes clearer.

### Who should agree to the proposal?
- [ ] Only the developers
- [x] The team and the client or supervisor
- [ ] Nobody
- [ ] Only the testers
Why: It is a shared agreement on what will be delivered.

### Which MoSCoW category is the minimum usable product made of?
- [x] Must have
- [ ] Should have
- [ ] Could have
- [ ] Won't have
Why: Without the Must-haves the product isn't acceptable at all.
