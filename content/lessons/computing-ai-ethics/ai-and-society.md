---
title: AI, society and the future of work
word: responsible innovation
week: 14
topic: AI, society and the future of work
tier: full
minutes: 5
---
## Core idea

AI is changing what jobs look like, what governments regulate and how much energy the world uses. Engineers who build it share responsibility for its effects: **responsible innovation** means thinking about them before, not after, launch.

## Automation and work

AI automates **tasks** more often than whole **jobs**. Four effects appear together:

- **Substitution**: some jobs shrink or disappear (ticket sellers replaced by machines).
- **Augmentation**: workers become more productive with AI tools (a doctor with an imaging assistant).
- **New jobs**: roles that didn't exist before (data annotator, AI auditor, prompt engineer).
- **Reskilling**: workers move to new tasks, which needs training and time.

Gains and losses are spread unevenly between workers, regions and countries, so education and social policy matter.

## Regulating AI: the EU AI Act

Adopted in 2024, the **EU AI Act** sorts AI systems by **risk**:

| Risk level | Examples | Rule |
|---|---|---|
| **Unacceptable** | social scoring of citizens by governments, manipulative AI exploiting vulnerable people | banned |
| **High** | CV screening, credit scoring, exam grading, medical devices, critical infrastructure | strict duties: risk management, data quality, human oversight, documentation |
| **Limited** | chatbots, deepfakes | **transparency**: tell people they are dealing with AI or AI-made content |
| **Minimal** | spam filters, game AI | no extra rules |

Fines reach **€35 million or 7 % of global turnover**, whichever is higher. Like the GDPR, it applies to anyone serving people in the EU.

## Sustainability

Training a large model can use hundreds to thousands of megawatt-hours of electricity, and data centres also use water for cooling. Running models for billions of users adds more. Efficient models, clean energy and asking "do we need AI here?" all help.

## Responsible innovation

- Assess impacts on all stakeholders **before** deployment.
- Keep **human oversight** for high-stakes decisions.
- Be **transparent** about what the system does and its limits.
- **Monitor** after launch, and be ready to fix or withdraw it.

## Worked example

A bank plans AI to screen loan applications. Under the AI Act this is high-risk: it needs quality, unbiased data, documentation, a human who can override decisions, and ongoing monitoring.

## Recap

- AI automates tasks: substitution, augmentation, new jobs, reskilling.
- EU AI Act: unacceptable (banned), high, limited (transparency), minimal.
- Fines up to €35M or 7 %.
- Count energy and water costs; oversee, explain, monitor.

## Check yourself

### Does AI usually automate whole jobs or tasks?
- [ ] Whole jobs
- [x] Tasks within jobs
- [ ] Neither
Why: Most jobs change rather than vanish.

### What does the AI Act require of chatbots?
- [x] Telling users they are talking to an AI
- [ ] A licence for every user
- [ ] Nothing
Why: Limited risk means transparency duties.

### Which AI uses are banned by the AI Act?
- [ ] Spam filters
- [x] Government social scoring of citizens
- [ ] Game AI
Why: They count as unacceptable risk.

## Final test

### Under the EU AI Act, what risk level is [[pick(t, "government social scoring of citizens", "an AI that screens job applicants' CVs", "a customer-service chatbot", "an email spam filter", "AI that diagnoses disease in a medical device", "a tool that generates deepfake videos", "enemy AI in a video game", "AI that grades university entrance exams")]]?
Given: t = 0..7
- [x] [[pick(t, "Unacceptable: banned", "High risk", "Limited risk: transparency duties", "Minimal risk", "High risk", "Limited risk: transparency duties", "Minimal risk", "High risk")]]
- [ ] [[pick(t, "High risk", "Limited risk: transparency duties", "Minimal risk", "Unacceptable: banned", "Limited risk: transparency duties", "Minimal risk", "Unacceptable: banned", "Limited risk: transparency duties")]]
- [ ] [[pick(t, "Limited risk: transparency duties", "Minimal risk", "Unacceptable: banned", "High risk", "Minimal risk", "Unacceptable: banned", "High risk", "Minimal risk")]]
- [ ] [[pick(t, "Minimal risk", "Unacceptable: banned", "High risk", "Limited risk: transparency duties", "Unacceptable: banned", "High risk", "Limited risk: transparency duties", "Unacceptable: banned")]]
Why: Banned uses, high-stakes decisions about people, AI people must be told about, and everything else.

### A company with global turnover of €[[T]] billion commits the most serious kind of AI Act violation. What is the maximum fine?
Given: T = one of 0.1, 0.2, 0.4, 1, 2, 5, 10
- [x] €[[max(35, 70*T)]] million
- [ ] €[[7*T]] million
- [ ] €[[35 + 70*T]] million
- [ ] €[[max(20, 40*T)]] million
Why: The higher of €35M and 7 % × €[[T]] billion = €[[70*T]] million.

### Training a model used [[E]] MWh. A household uses about [[H]] MWh per year. How many household-years of electricity is that?
Given: E = one of 500, 1000, 1300, 5000; H = one of 2, 4, 5
- [x] [[E/H]]
- [ ] [[E*H]]
- [ ] [[round(E/(12*H), 1)]]
- [ ] [[E/1000]]
Why: $[[E]] / [[H]] = [[E/H]]$ household-years.

### A support agent handles [[c]] cases a day. An AI assistant raises productivity by [[p]] %. How many cases a day now?
Given: c = one of 20, 40, 60, 80, 100; p = 10..50 step 5
- [x] [[c*(1 + p/100)]]
- [ ] [[c + p]]
- [ ] [[c*p/100]]
- [ ] [[c*(1 - p/100)]]
Why: $[[c]] \times [[1 + p/100]] = [[c*(1 + p/100)]]$. That's augmentation; whether jobs shrink depends on demand.

### Which effect of AI on work is this: [[pick(t, "ticket machines replace station ticket sellers", "a radiologist reviews scans faster with an AI that flags suspicious areas", "companies hire AI auditors to check models for bias", "truck drivers train to become remote fleet operators")]]?
Given: t = 0..3
- [x] [[pick(t, "Substitution", "Augmentation", "New jobs", "Reskilling")]]
- [ ] [[pick(t, "Augmentation", "New jobs", "Reskilling", "Substitution")]]
- [ ] [[pick(t, "New jobs", "Reskilling", "Substitution", "Augmentation")]]
- [ ] [[pick(t, "Reskilling", "Substitution", "Augmentation", "New jobs")]]
Why: Replacing, assisting, creating new roles, and moving people to new tasks are different effects.

### What does human oversight mean in the AI Act?
- [x] A person can monitor, understand and override a high-risk system
- [ ] A human writes every output
- [ ] Humans test the system once before launch
- [ ] The system watches humans
Why: Required for high-risk systems.

### What is responsible innovation?
- [ ] Innovating slowly
- [x] Considering a technology's effects on people and society throughout its design and use
- [ ] Only following the law
- [ ] Avoiding AI
Why: Before, during and after launch.

### Why is AI's environmental cost a concern?
- [ ] AI uses no energy
- [x] Training and running large models uses large amounts of electricity and water
- [ ] Data centres are noisy
- [ ] Computers produce paper waste
Why: Multiplied by billions of uses.

### Who does the EU AI Act apply to?
- [ ] Only EU companies
- [x] Anyone placing AI systems on the EU market or affecting people in the EU
- [ ] Only governments
- [ ] Only big tech
Why: Like the GDPR, it follows the users.

### Why are the gains and losses of automation a policy issue?
- [x] They fall unevenly between workers, regions and countries
- [ ] Everyone gains equally
- [ ] Nobody is affected
- [ ] Only engineers are affected
Why: Education and social policy can soften the transition.

### What duty applies to deepfakes under the AI Act?
- [ ] They are banned
- [x] They must be disclosed as AI-generated
- [ ] None
- [ ] Only governments may make them
Why: Limited-risk transparency.

### What should happen after an AI system is launched?
- [ ] Nothing more
- [x] Monitor it and be ready to fix or withdraw it
- [ ] Delete the documentation
- [ ] Stop collecting feedback
Why: Problems often appear only in real use.

### Which question belongs to responsible innovation?
- [x] Do we need AI here at all?
- [ ] How can we hide the AI from users?
- [ ] How fast can we skip testing?
- [ ] How do we avoid documentation?
Why: Sometimes a simpler solution is better.

### Why are CV-screening systems classed as high risk?
- [ ] They are expensive
- [x] They make important decisions about people's lives and can discriminate
- [ ] They are new
- [ ] They use a lot of energy
Why: High-stakes decisions need strict safeguards.

### What does "augmentation" mean for workers?
- [ ] Their jobs disappear
- [x] AI tools make them more productive in their existing work
- [ ] They get physical implants
- [ ] They work longer hours
Why: The human stays, with better tools.
