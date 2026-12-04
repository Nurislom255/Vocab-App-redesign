---
title: Introduction to software engineering
word: software engineering
week: 1
topic: The software crisis, the lifecycle, team roles and professional ethics
tier: full
minutes: 5
---
## Core idea

Writing a program alone for a weekend is programming. Building software that a team develops for years, that thousands rely on, and that must keep working while it changes, is **software engineering**: applying systematic, disciplined, measurable methods to the development, operation and maintenance of software.

## The software crisis

In the 1960s, projects were routinely late, over budget, unreliable and hard to change; the term "software engineering" was coined at a NATO conference in 1968 in response. Famous failures since then (the Ariane 5 rocket's overflow, Therac-25 radiation overdoses, failed government IT projects) show the stakes. Two lessons stuck:

- **Defects get more expensive the later they are found.** A rough rule of thumb: an error that costs 1 unit to fix during requirements costs about 5 in design, 10 in coding, 20 in testing and 100 or more after release.
- **Adding people to a late project makes it later** (Brooks's law). A team of $n$ has $n(n-1)/2$ communication paths, and newcomers need training.

## The software lifecycle

Every approach covers the same activities, in some order and rhythm:

1. **Requirements**: what should the system do?
2. **Design**: how will it be structured?
3. **Implementation**: writing the code.
4. **Testing**: does it work, and is it what was wanted?
5. **Deployment and maintenance**: running it, fixing and extending it. Maintenance is usually the largest share of a system's total cost.

## Roles

Typical roles: a **project or product manager** (priorities, schedule, stakeholders), a **software architect** (overall structure and technology choices), **developers**, **QA/test engineers**, and **operations/DevOps** engineers who run the system. In small teams one person wears several hats.

## Professional ethics

The ACM/IEEE Software Engineering Code of Ethics asks engineers to act in the **public interest**, in the best interests of their **client and employer** consistent with that, to ensure their **products** meet the highest professional standards, and to keep **integrity and independence** in their judgement. Examples: not hiding known safety defects, respecting privacy, being honest about estimates, not using an employer's code for personal gain.

## Worked example

A team of 5 has $5 \cdot 4/2 = 10$ communication paths. Adding 3 people makes 8, with $8 \cdot 7 / 2 = 28$ paths: almost three times the coordination for 60 % more people.

## Recap

- Software engineering = systematic methods for building and maintaining software.
- Late defects cost far more; adding people late slows projects.
- Lifecycle: requirements, design, implementation, testing, deployment and maintenance.
- Roles: manager, architect, developer, QA, operations. Ethics put the public first.

## Check yourself

### When is a defect cheapest to fix?
- [x] When it is found early, during requirements or design
- [ ] After release
- [ ] It costs the same at any time
Why: Later fixes must undo more work built on the mistake.

### What does Brooks's law say?
- [ ] Software always gets faster
- [x] Adding people to a late project makes it later
- [ ] Every program has a bug
Why: Training and communication overhead outweigh the extra hands at first.

### Which phase usually costs the most over a system's life?
- [ ] Requirements
- [ ] Implementation
- [x] Maintenance
Why: Successful systems are changed and fixed for many years.

## Final test

### A requirements mistake would cost [[c]] to fix during requirements. Using the rule of thumb 1 : 5 : 10 : 20 : 100, about how much will it cost if found [[pick(t, "during design", "during coding", "during testing", "after release")]]?
Given: t = 0..3; c = one of 100, 200, 500, 1000
- [x] [[c*pick(t, 5, 10, 20, 100)]]
- [ ] [[c*pick((t + 1) % 4, 5, 10, 20, 100)]]
- [ ] [[c*pick((t + 2) % 4, 5, 10, 20, 100)]]
- [ ] [[c]]
Why: The later the phase, the higher the multiplier: ×[[pick(t, 5, 10, 20, 100)]] here.

### Which lifecycle activity is this: [[pick(t, "interviewing users about what the system must do", "deciding to split the system into a web front end and an API", "writing the code for the login page", "checking that the checkout works with 1000 users at once", "fixing a bug reported by a customer last month", "writing down that reports must load in under 2 seconds", "drawing the class diagram for the order module", "adding a feature to a system that has run for three years")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 0, 1, 4)
- [x] [[pick(L, "Requirements", "Design", "Implementation", "Testing", "Maintenance")]]
- [ ] [[pick((L + 1) % 5, "Requirements", "Design", "Implementation", "Testing", "Maintenance")]]
- [ ] [[pick((L + 2) % 5, "Requirements", "Design", "Implementation", "Testing", "Maintenance")]]
- [ ] [[pick((L + 3) % 5, "Requirements", "Design", "Implementation", "Testing", "Maintenance")]]
Why: Requirements = what; design = how it's structured; implementation = code; testing = checking; maintenance = changing a running system.

### Whose job is this, typically: [[pick(t, "choosing the overall structure and main technologies", "deciding which features go into the next release", "writing automated tests and reporting defects", "keeping the production servers running and monitored", "agreeing the schedule with stakeholders", "designing how the services talk to each other", "running the regression test suite before release", "setting up alerts for when the site goes down")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 1, 0, 2, 3)
- [x] [[pick(L, "Software architect", "Product or project manager", "QA/test engineer", "Operations/DevOps engineer")]]
- [ ] [[pick((L + 1) % 4, "Software architect", "Product or project manager", "QA/test engineer", "Operations/DevOps engineer")]]
- [ ] [[pick((L + 2) % 4, "Software architect", "Product or project manager", "QA/test engineer", "Operations/DevOps engineer")]]
- [ ] [[pick((L + 3) % 4, "Software architect", "Product or project manager", "QA/test engineer", "Operations/DevOps engineer")]]
Why: Architects shape the structure, managers own priorities and schedule, QA tests, and operations run the system.

### Which principle of the ACM/IEEE code is most at stake: [[pick(t, "hiding a known safety defect in a medical device to meet a deadline", "secretly reusing an employer's code in your own start-up", "shipping code you know was never tested as if it were", "accepting a gift from a supplier while choosing between suppliers", "collecting users' locations without telling them", "giving an estimate you know is unrealistically low to win approval")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 3, 0, 3)
- [x] [[pick(L, "Act in the public interest", "Act in the best interests of client and employer", "Make products meet high professional standards", "Keep integrity and independence of judgement")]]
- [ ] [[pick((L + 1) % 4, "Act in the public interest", "Act in the best interests of client and employer", "Make products meet high professional standards", "Keep integrity and independence of judgement")]]
- [ ] [[pick((L + 2) % 4, "Act in the public interest", "Act in the best interests of client and employer", "Make products meet high professional standards", "Keep integrity and independence of judgement")]]
- [ ] [[pick((L + 3) % 4, "Act in the public interest", "Act in the best interests of client and employer", "Make products meet high professional standards", "Keep integrity and independence of judgement")]]
Why: Safety and privacy are about the public; misusing an employer's property harms the employer; untested work is a product standard; bribes and dishonest estimates compromise judgement.

### How many communication paths does a team of [[n]] people have?
Given: n = 3..15
- [x] [[n*(n - 1)/2]]
- [ ] [[n^2]]
- [ ] [[n - 1]]
- [ ] [[2*n]]
Why: Each pair is a path: $[[n]] \times [[n - 1]]/2 = [[n*(n - 1)/2]]$. Coordination grows much faster than team size.

### What was the "software crisis"?
- [ ] A shortage of computers in the 1960s
- [x] Projects that were routinely late, over budget, unreliable and hard to maintain
- [ ] A virus outbreak
- [ ] A drop in programmer salaries
Why: The term "software engineering" was coined in response, in 1968.

### What makes software engineering different from programming?
- [ ] It uses a different language
- [x] It covers the whole lifecycle of large systems built and maintained by teams
- [ ] It never involves writing code
- [ ] It is only about testing
Why: Programming is one activity within it.

### Why do late defects cost more?
- [ ] Programmers charge more later
- [x] More work has been built on the mistake and must be redone, and users may be affected
- [ ] Bugs grow over time
- [ ] Testing tools are expensive
Why: A wrong requirement may mean redesigning, recoding and retesting.

### What does the Ariane 5 failure illustrate?
- [ ] Rockets don't need software
- [x] Reusing code without checking its assumptions in a new context can be catastrophic
- [ ] Testing is always enough
- [ ] Hardware is more reliable than software
Why: A number overflow in reused code destroyed the rocket in 1996.

### Who should a software engineer put first, according to the code of ethics?
- [ ] Their manager
- [x] The public
- [ ] Themselves
- [ ] The client, whatever the consequences
Why: Client and employer interests must be consistent with the public interest.

### What is maintenance?
- [ ] Writing the first version
- [x] Fixing, adapting and extending software after it is released
- [ ] Buying new servers
- [ ] Deleting old code only
Why: It is usually most of a system's lifetime cost.

### Why does adding people to a late project often slow it down?
- [x] Newcomers need training and add communication overhead
- [ ] New people always write bugs
- [ ] Teams can't be larger than 5
- [ ] Computers can't handle more users
Why: Brooks's law.

### Which is a professional responsibility of a software engineer?
- [ ] Never estimating work
- [x] Being honest about risks, defects and estimates
- [ ] Shipping as fast as possible regardless of quality
- [ ] Avoiding documentation
Why: Stakeholders make decisions based on what engineers tell them.

### Which activity answers "how will the system be structured"?
- [ ] Requirements
- [x] Design
- [ ] Testing
- [ ] Deployment
Why: Requirements answer "what"; design answers "how".

### Is maintenance only about fixing bugs?
- [ ] Yes
- [x] No; it also includes adapting to new environments and adding features
- [ ] Only for web apps
- [ ] Only in the first year
Why: Week 14 looks at the types of maintenance.
