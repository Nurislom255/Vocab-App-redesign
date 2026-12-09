---
title: Requirements engineering
word: requirement
week: 3
topic: Stakeholders, functional and non-functional requirements, user stories and acceptance criteria
tier: full
minutes: 6
---
## Core idea

Most failed projects don't fail because the code was bad, but because they built the wrong thing. **Requirements engineering** finds out what the system must do and how well, writes it down clearly, and keeps it up to date as understanding grows.

## Stakeholders and elicitation

**Stakeholders** are everyone affected by the system: users, customers, managers, operators, regulators, other systems' owners. Their needs differ and can conflict (students want flexible deadlines; lecturers want fewer late submissions). **Elicitation** techniques include interviews, workshops, questionnaires, observing users at work, studying existing systems, and prototypes.

## Functional and non-functional

- **Functional requirements** say what the system does: "a student can submit an assignment as a PDF".
- **Non-functional requirements** (quality attributes) say how well: **performance** ("search returns in under 1 s for 95 % of queries"), **security** ("passwords are stored hashed"), **usability** ("a new user can submit within 3 minutes without help"), **reliability** ("99.9 % availability"), plus maintainability, portability and legal constraints.

Good requirements are **testable**: "the system should be fast" can't be checked; "pages load in under 2 s on 4G" can.

## User stories

Agile teams write requirements as **user stories**:

> As a **student**, I want **to get a reminder a day before a deadline**, so that **I don't miss submissions**.

The parts are the **role**, the **goal** and the **benefit**. Good stories follow **INVEST**: Independent, Negotiable, Valuable, Estimable, Small and Testable. Big stories ("epics") are split into smaller ones.

## Acceptance criteria

Each story has **acceptance criteria** that define when it is done, often written in the **Given–When–Then** form:

- **Given** a student with an assignment due tomorrow (context),
- **When** the clock reaches 9:00 today (action or event),
- **Then** they receive an email reminder (expected result).

These become acceptance tests. **Use cases** (week 4) are a more detailed alternative, describing step-by-step interactions between an actor and the system.

## Worked example

Vague: "The app must be secure and easy to use." Better: "Users must log in with two-factor authentication" (security, testable) and "80 % of first-time users complete registration in under 2 minutes" (usability, testable).

## Recap

- Stakeholders have different, sometimes conflicting needs.
- Functional = what; non-functional = how well (performance, security, usability, reliability…).
- Requirements must be clear and testable.
- User story: As a role, I want goal, so that benefit; INVEST; Given–When–Then criteria.

## Check yourself

### Which is a non-functional requirement?
- [ ] Users can reset their password
- [x] The page loads in under 2 seconds
- [ ] Admins can delete accounts
Why: It describes how well, not what.

### What does the "so that" part of a user story give?
- [ ] The role
- [x] The benefit or reason
- [ ] The acceptance test
Why: It explains why the goal matters.

### Why must requirements be testable?
- [x] So everyone can check objectively whether they are met
- [ ] Because testers write them
- [ ] To make them longer
Why: "Fast" means different things to different people.

## Final test

### What kind of requirement is this: "[[pick(t, "A student can upload an assignment as a PDF", "Search results appear within 1 second for 95 % of queries", "All passwords are stored as salted hashes", "A first-time user can book a room in under 3 minutes without help", "Lecturers can export grades to a spreadsheet", "The system handles 2000 simultaneous users without slowing down", "Only logged-in staff can see students' grades", "Error messages explain in plain language how to fix the problem")]]"?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Functional", "Non-functional: performance", "Non-functional: security", "Non-functional: usability")]]
- [ ] [[pick((L + 1) % 4, "Functional", "Non-functional: performance", "Non-functional: security", "Non-functional: usability")]]
- [ ] [[pick((L + 2) % 4, "Functional", "Non-functional: performance", "Non-functional: security", "Non-functional: usability")]]
- [ ] [[pick((L + 3) % 4, "Functional", "Non-functional: performance", "Non-functional: security", "Non-functional: usability")]]
Why: Functional requirements say what the system does; non-functional ones say how fast, how secure or how usable it is.

### "As a [[pick(t, "student", "lecturer", "librarian", "shop owner")]], I want [[pick(t, "a reminder before each deadline", "to export grades as a spreadsheet", "to see which books are overdue", "a daily sales report")]], so that [[pick(t, "I don't miss submissions", "I can upload them to the university system", "I can contact borrowers", "I can reorder popular items")]]." What is the [[pick(u, "role", "goal", "benefit")]]?
Given: t = 0..3; u = 0..2
- [x] [[pick(u, pick(t, "student", "lecturer", "librarian", "shop owner"), pick(t, "a reminder before each deadline", "to export grades as a spreadsheet", "to see which books are overdue", "a daily sales report"), pick(t, "I don't miss submissions", "I can upload them to the university system", "I can contact borrowers", "I can reorder popular items"))]]
- [ ] [[pick((u + 1) % 3, pick(t, "student", "lecturer", "librarian", "shop owner"), pick(t, "a reminder before each deadline", "to export grades as a spreadsheet", "to see which books are overdue", "a daily sales report"), pick(t, "I don't miss submissions", "I can upload them to the university system", "I can contact borrowers", "I can reorder popular items"))]]
- [ ] [[pick((u + 2) % 3, pick(t, "student", "lecturer", "librarian", "shop owner"), pick(t, "a reminder before each deadline", "to export grades as a spreadsheet", "to see which books are overdue", "a daily sales report"), pick(t, "I don't miss submissions", "I can upload them to the university system", "I can contact borrowers", "I can reorder popular items"))]]
- [ ] It isn't stated in the story
Why: As a (role), I want (goal), so that (benefit).

### Which INVEST quality does this story lack: [[pick(t, "“As a user, I want the whole online banking system”", "“As a user, I want the app to be nice”", "“As a developer, I want to refactor the database layer” (no user benefit given)", "a story that can only be built after three other unfinished stories", "a story no one can estimate because the technology is unknown", "“The UI must use exactly this layout, and nothing may be changed”")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 3, 4, 5)
- [x] [[pick(L, "Small", "Testable", "Valuable", "Independent", "Estimable", "Negotiable")]]
- [ ] [[pick((L + 1) % 6, "Small", "Testable", "Valuable", "Independent", "Estimable", "Negotiable")]]
- [ ] [[pick((L + 2) % 6, "Small", "Testable", "Valuable", "Independent", "Estimable", "Negotiable")]]
- [ ] [[pick((L + 4) % 6, "Small", "Testable", "Valuable", "Independent", "Estimable", "Negotiable")]]
Why: INVEST: Independent, Negotiable, Valuable, Estimable, Small, Testable.

### In the acceptance criterion below, which part is "[[pick(t, "a logged-in student with an assignment due tomorrow", "the clock reaches 9:00", "the student receives an email reminder", "an empty shopping cart", "the user adds a book to the cart", "the cart shows 1 item and the book's price")]]"?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 1, 2)
- [x] [[pick(L, "Given (the context)", "When (the action or event)", "Then (the expected result)", "As a (the role)")]]
- [ ] [[pick((L + 1) % 4, "Given (the context)", "When (the action or event)", "Then (the expected result)", "As a (the role)")]]
- [ ] [[pick((L + 2) % 4, "Given (the context)", "When (the action or event)", "Then (the expected result)", "As a (the role)")]]
- [ ] [[pick((L + 3) % 4, "Given (the context)", "When (the action or event)", "Then (the expected result)", "As a (the role)")]]
Why: Given sets up the situation, When is what happens, Then is what must be observed.

### Which is a testable version of "the system should be [[pick(t, "fast", "easy to use", "reliable", "secure")]]"?
Given: t = 0..3
- [x] [[pick(t, "95 % of pages load in under 2 seconds on a 4G connection", "80 % of new users complete sign-up in under 2 minutes without help", "The service is available 99.9 % of each month", "Accounts lock for 15 minutes after 5 failed logins")]]
- [ ] [[pick(t, "The system should be very fast", "The system should be user-friendly", "The system should rarely fail", "The system should be safe")]]
- [ ] [[pick(t, "Pages should load quickly for most users", "Users should find it intuitive", "Downtime should be minimal", "Hackers should not get in")]]
- [ ] [[pick(t, "Use the fastest database available", "Use a modern design", "Use good servers", "Use strong security")]]
Why: A testable requirement has a measurable condition that can be checked objectively.

### What is a stakeholder?
- [ ] Only the paying customer
- [x] Anyone affected by or with an interest in the system
- [ ] Only the development team
- [ ] A database table
Why: Users, operators, managers and regulators are all stakeholders.

### Which is an elicitation technique?
- [x] Observing users doing their work
- [ ] Writing unit tests
- [ ] Refactoring code
- [ ] Deploying to production
Why: Users often can't describe what they do until you watch them.

### What is an epic?
- [ ] A bug report
- [x] A large user story that must be split into smaller ones
- [ ] A finished sprint
- [ ] A type of test
Why: Small stories fit in a sprint and can be estimated.

### What are acceptance criteria for?
- [ ] Choosing team members
- [x] Defining the conditions under which a story is considered done
- [ ] Measuring velocity
- [ ] Describing the architecture
Why: They become acceptance tests.

### Which requirement is functional?
- [ ] The app works on Android 12 and later
- [x] Users can filter products by price
- [ ] The app responds within 200 ms
- [ ] The code follows the company style guide
Why: It describes a behaviour of the system.

### Why can stakeholder requirements conflict?
- [ ] They never do
- [x] Different groups have different goals, which must be negotiated and prioritised
- [ ] Because requirements are written by developers
- [ ] Because of bugs
Why: Students and lecturers may want opposite deadline rules.

### What is a use case?
- [ ] A test result
- [x] A step-by-step description of an interaction between an actor and the system
- [ ] A class diagram
- [ ] A deployment script
Why: It is more detailed than a user story.

### What does "Negotiable" mean in INVEST?
- [ ] The price can be negotiated
- [x] The story's details can be discussed and refined with the team
- [ ] The story is optional
- [ ] The deadline can move
Why: A story is a placeholder for a conversation, not a fixed contract.

### Which non-functional category does "99.9 % availability" belong to?
- [ ] Usability
- [ ] Security
- [x] Reliability
- [ ] Portability
Why: It is about how dependably the system keeps working.

### Why write requirements down at all in Agile teams?
- [ ] Agile teams never write requirements
- [x] Shared, clear stories and criteria avoid building the wrong thing
- [ ] Only to satisfy managers
- [ ] To replace all conversation
Why: Stories plus conversation plus acceptance criteria work together.
