---
title: The engineering design process
word: design process
week: 2
topic: Engineering design in medicine
tier: full
minutes: 5
---
## Core idea

Good medical devices don't start with a clever gadget; they start with a **need**. The **engineering design process** is a loop of steps that takes a team from a clinical problem to a safe, tested product, going back to earlier steps whenever testing shows a flaw.

## The steps

1. **Needs finding**: watch clinicians and patients, find a real problem and write a **need statement**: *a way to ___ for ___ so that ___*.
2. **Requirements**: turn the need into measurable targets (battery life ≥ 7 years, weight < 30 g, works from 30 to 180 beats per minute).
3. **Concepts**: brainstorm many ideas, then compare them against the requirements (a scoring table or decision matrix).
4. **Prototype**: build a rough version to learn quickly; early prototypes can be cardboard, 3D prints or code.
5. **Test**: bench tests, then animal or simulated tests, then **clinical trials** with people.
6. **Iterate**: change the design, then test again. Most designs go round the loop many times.

## Verification and validation

- **Verification**: *did we build it right?* Does the device meet each written requirement?
- **Validation**: *did we build the right thing?* Does it actually solve the user's need in real use?

## Case studies

- **Pacemaker** (1958): the need was patients whose heart beat too slowly. Early versions were bulky and external; the need for an implanted, long-life device drove lithium batteries and sealed titanium cases.
- **Prosthetic limb**: the need is not just "a leg" but a leg that is light, comfortable, affordable and lets the user walk on stairs. Users' feedback drives many iterations of socket shape and joint design.

## Example

Need: *a way to monitor heart rhythm at home for older patients so that dangerous episodes are caught early.* Requirements: weight under 50 g, 14-day battery, no gel electrodes. Concepts: chest patch, wristband, smart shirt. The scoring table favours the patch. The first prototype falls off after a shower, so the team iterates on the adhesive and tests again.

## Recap

- Start from a need, not a solution.
- Requirements make the need measurable.
- Prototype, test and iterate in a loop.
- Verification: meets the specs. Validation: solves the real need.

## Check yourself

### What should the design process start with?
- [x] A clearly stated need
- [ ] A finished prototype
- [ ] A clinical trial
Why: Needs finding comes first, so the team solves a real problem.

### "Does the device meet requirement 4.2?" is a question of:
- [x] Verification
- [ ] Validation
- [ ] Needs finding
Why: Checking against written specs is verification.

## Final test

### A team scores concepts out of 5 on two requirements, weighted [[w1]] and [[w2]]. Concept A scores [[a1]] and [[a2]]. What is its weighted score?
Given: w1 = 1..5; w2 = 1..5; a1 = 1..5; a2 = 1..5
- [x] [[w1*a1 + w2*a2]]
- [ ] [[a1 + a2]]
- [ ] [[(w1 + w2)*(a1 + a2)]]
- [ ] [[w1*a2 + w2*a1]]
Why: Multiply each score by its weight and add: $[[w1]] \times [[a1]] + [[w2]] \times [[a2]] = [[w1*a1 + w2*a2]]$.

### Concept A scores [[a]] and concept B scores [[b]] in the decision matrix. Which goes forward?
Given: a = 10..40; b = 10..40
Require: a != b
- [x] [[if(a > b, "Concept A", "Concept B")]]
- [ ] [[if(a > b, "Concept B", "Concept A")]]
- [ ] Neither; scores don't matter
Why: The higher weighted score ([[max(a, b)]]) wins.

### Which step is this: [[pick(t, "watching nurses in a ward to find problems", "writing 'battery life of at least 7 years'", "building a quick 3D-printed model", "testing the device in patients", "changing the design after a failed test", "sketching ten different ideas")]]?
Given: t = 0..5
- [x] [[pick(t, "Needs finding", "Requirements", "Prototype", "Clinical trial (testing)", "Iterate", "Concepts")]]
- [ ] [[pick(t, "Prototype", "Needs finding", "Requirements", "Needs finding", "Requirements", "Prototype")]]
- [ ] [[pick(t, "Iterate", "Prototype", "Clinical trial (testing)", "Concepts", "Needs finding", "Requirements")]]
- [ ] [[pick(t, "Requirements", "Iterate", "Needs finding", "Prototype", "Concepts", "Clinical trial (testing)")]]
Why: [[pick(t, "Observing users finds needs", "A measurable target is a requirement", "A quick model is a prototype", "Testing in people is a clinical trial", "Going round again is iteration", "Many ideas are concepts")]].

### Is this verification or validation: [[pick(t, "measuring that the patch weighs 42 g against a 50 g limit", "patients say the patch is comfortable enough to wear for two weeks", "a battery test shows 15 days against a 14-day spec", "doctors find the device actually catches dangerous rhythms at home")]]?
Given: t = 0..3
- [x] [[pick(t, "Verification", "Validation", "Verification", "Validation")]]
- [ ] [[pick(t, "Validation", "Verification", "Validation", "Verification")]]
- [ ] Needs finding
Why: [[pick(t, "Checking a written spec is verification", "Solving the real user need is validation", "Checking a written spec is verification", "Solving the real user need is validation")]].

### What does a need statement describe?
- [x] Who has a problem, what is needed and why it matters
- [ ] The final product's price
- [ ] The materials to use
- [ ] The test results
Why: "A way to ___ for ___ so that ___".

### Why are requirements written as numbers where possible?
- [ ] Regulators dislike words
- [x] So the design can be checked against them objectively
- [ ] To make the document shorter
- [ ] Numbers never change
Why: "Under 30 g" can be measured; "light" cannot.

### What is a prototype for?
- [ ] Selling to hospitals
- [x] Learning quickly what works and what doesn't
- [ ] Replacing clinical trials
- [ ] Writing the need statement
Why: Early prototypes are cheap ways to test ideas.

### What does "iterate" mean in design?
- [x] Go round the loop again: change the design and retest
- [ ] Stop the project
- [ ] Skip testing
- [ ] Start a new company
Why: Most designs need many cycles.

### What question does validation answer?
- [ ] Did we build it right?
- [x] Did we build the right thing?
- [ ] How much does it cost?
- [ ] Who invented it?
Why: Validation checks the real need is met.

### What was the original need behind the pacemaker?
- [x] Patients whose heart beat too slowly
- [ ] Patients with broken bones
- [ ] Doctors who needed better X-rays
- [ ] Patients with poor eyesight
Why: The pacemaker drives the heart when its own rhythm is too slow.

### Why are prosthetic limbs iterated with users?
- [ ] Users design them alone
- [x] Comfort, weight and fit only show up in real use
- [ ] Regulators require exactly ten versions
- [ ] They are never tested
Why: Feedback on sockets and joints drives improvements.

### What is a decision matrix?
- [x] A table that scores concepts against weighted requirements
- [ ] A list of patients
- [ ] A type of prototype
- [ ] A clinical trial
Why: It makes concept choice explicit and comparable.

### Which comes before prototyping?
- [ ] Clinical trials
- [x] Generating and choosing concepts
- [ ] Selling the device
- [ ] Iterating after trials
Why: You prototype the chosen concept.

### What kind of test comes last before a device reaches patients widely?
- [ ] Cardboard prototype
- [ ] Brainstorming
- [x] Clinical trials in people
- [ ] Needs finding
Why: Bench and simulated tests come first, then trials.

### A requirement says "works from 30 to 180 beats per minute". What kind of statement is that?
- [x] A measurable requirement
- [ ] A need statement
- [ ] A concept
- [ ] A validation result
Why: It gives a range that can be tested.

### Why start from a need rather than a gadget?
- [ ] Gadgets are illegal
- [x] So the result solves a real problem people have
- [ ] Needs are cheaper to build
- [ ] It skips testing
Why: Clever devices nobody needs fail in practice.
