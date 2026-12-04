---
title: Ethical frameworks and professional codes
word: ethics
week: 10
topic: Ethical frameworks
tier: full
minutes: 5
---
## Core idea

Engineers make choices that affect many people: what data to collect, when to ship, whether to report a flaw. **Ethics** gives structured ways to decide what is right, and **professional codes** turn those ideas into concrete duties for computing professionals.

## Three classic frameworks

- **Utilitarianism** (Bentham, Mill): judge actions by their **consequences**. The right choice produces the greatest total good (or least harm) for everyone affected. Weakness: it can sacrifice a minority for the majority.
- **Deontology** (Kant): some actions are right or wrong in themselves, whatever the result. Follow **duties and rules**: don't lie, keep promises. Kant's tests: act only on rules you could want **everyone** to follow, and never treat people **merely as a means**. Weakness: duties can conflict.
- **Virtue ethics** (Aristotle): ask what a person of **good character** would do: honest, fair, courageous, careful. Weakness: it gives less precise guidance.

The frameworks often agree; when they disagree, that is a sign the case needs careful thought.

## Professional codes

The **ACM Code of Ethics** (2018) asks computing professionals to:

- contribute to society and human well-being, and **avoid harm**;
- be **honest** and trustworthy;
- be fair and take action not to discriminate;
- respect the work needed to produce new ideas (give **credit**);
- **respect privacy** and honour confidentiality.

The **IEEE Code of Ethics** asks engineers to hold paramount the **safety, health and welfare of the public**, to disclose **conflicts of interest**, to reject bribery, and to be honest in claims and estimates.

## Analysing a case

1. State the **facts**.
2. Identify the **stakeholders**: everyone affected.
3. List the possible **options**.
4. **Evaluate** each option with the frameworks and codes.
5. **Decide** and justify your choice.

## Worked example

A manager asks you to ship a medical app with a known bug that rarely shows wrong doses. Utilitarian: the rare harm is severe, and a delay harms few. Deontology: you have a duty not to deceive users. Virtue: an honest, careful engineer would speak up. The IEEE code puts public safety first. Every framework says: report it and delay.

## Recap

- Utilitarianism: consequences, greatest total good.
- Deontology: duties and rules; universalisable; people never merely as means.
- Virtue ethics: good character.
- ACM: avoid harm, honesty, fairness, credit, privacy. IEEE: public safety first, disclose conflicts.

## Check yourself

### Which framework judges actions by their results?
- [x] Utilitarianism
- [ ] Deontology
- [ ] Virtue ethics
Why: The greatest good for the greatest number.

### What does the IEEE code hold paramount?
- [ ] Company profit
- [x] The safety, health and welfare of the public
- [ ] Speed of delivery
Why: Public safety comes first.

### What is a weakness of utilitarianism?
- [x] It can justify harming a minority for the majority's benefit
- [ ] It ignores consequences
- [ ] It only applies to engineers
Why: Totals can hide unfairness.

## Final test

### Option A gives [[a]] people a benefit of [[x]] each. Option B gives [[b]] people a benefit of [[y]] each. Which does a strict utilitarian choose?
Given: a = 10..100 step 10; x = 1..9; b = 10..100 step 10; y = 1..9
Require: a*x != b*y
- [x] [[if(a*x > b*y, "Option A", "Option B")]], with a total benefit of [[max(a*x, b*y)]]
- [ ] [[if(a*x > b*y, "Option B", "Option A")]], with a total benefit of [[min(a*x, b*y)]]
- [ ] They are morally equal
- [ ] Utilitarianism can't compare them
Why: A totals $[[a]] \times [[x]] = [[a*x]]$; B totals $[[b]] \times [[y]] = [[b*y]]$. Utilitarianism picks the larger total.

### Which framework does this argument use: "[[pick(t, "Lying to customers is wrong, even if it saves the company money", "Ship the update: it helps millions, though a few users lose a feature", "What would an honest, careful engineer do here?", "We must never treat users merely as a way to make profit", "Choose the design that causes the least total harm", "Build the courage to speak up about safety")]]"?
Given: t = 0..5
- [x] [[pick(t, "Deontology", "Utilitarianism", "Virtue ethics", "Deontology", "Utilitarianism", "Virtue ethics")]]
- [ ] [[pick(t, "Utilitarianism", "Virtue ethics", "Deontology", "Utilitarianism", "Virtue ethics", "Deontology")]]
- [ ] [[pick(t, "Virtue ethics", "Deontology", "Utilitarianism", "Virtue ethics", "Deontology", "Utilitarianism")]]
- [ ] Cultural relativism
Why: Duties and rules → deontology; consequences → utilitarianism; character → virtue ethics.

### Which code principle applies most directly: [[pick(t, "you discover your app leaks users' locations", "your manager asks you to report that tests passed when they didn't", "you evaluate a supplier's bid while owning shares in that supplier", "you present a colleague's algorithm as your own", "you read customers' private messages out of curiosity")]]?
Given: t = 0..4
- [x] [[pick(t, "Avoid harm", "Be honest and trustworthy", "Disclose conflicts of interest", "Give proper credit for others' work", "Respect privacy")]]
- [ ] [[pick(t, "Be honest and trustworthy", "Disclose conflicts of interest", "Give proper credit for others' work", "Respect privacy", "Avoid harm")]]
- [ ] [[pick(t, "Disclose conflicts of interest", "Give proper credit for others' work", "Respect privacy", "Avoid harm", "Be honest and trustworthy")]]
- [ ] [[pick(t, "Give proper credit for others' work", "Respect privacy", "Avoid harm", "Be honest and trustworthy", "Disclose conflicts of interest")]]
Why: Each situation matches one ACM or IEEE duty most closely.

### In the case-analysis method, what comes right after "[[pick(k, "state the facts", "identify the stakeholders", "list the options", "evaluate the options with frameworks and codes")]]"?
Given: k = 0..3
- [x] [[pick(k, "Identify the stakeholders", "List the options", "Evaluate the options with frameworks and codes", "Decide and justify the choice")]]
- [ ] [[pick(k, "List the options", "Evaluate the options with frameworks and codes", "Decide and justify the choice", "State the facts")]]
- [ ] [[pick(k, "Decide and justify the choice", "State the facts", "State the facts", "Identify the stakeholders")]]
- [ ] [[pick(k, "Evaluate the options with frameworks and codes", "Decide and justify the choice", "Identify the stakeholders", "List the options")]]
Why: Facts → stakeholders → options → evaluation → decision.

### Kant's universalisability test asks about [[pick(t, "breaking a promise when it suits you", "copying software without paying", "lying on a CV", "skipping safety tests to meet a deadline")]]: what if everyone did it?
Given: t = 0..3
- [x] [[pick(t, "Promises would mean nothing, so the rule defeats itself: it's wrong", "Nobody could sell software, so the rule defeats itself: it's wrong", "CVs would be worthless, so the rule defeats itself: it's wrong", "Safety testing would mean nothing, so the rule defeats itself: it's wrong")]]
- [ ] It's fine as long as you aren't caught
- [ ] It's right if the total benefit is positive
- [ ] The test only applies to governments
Why: A rule that can't work when everyone follows it fails Kant's test.

### What does deontology focus on?
- [ ] Consequences
- [x] Duties and rules that hold whatever the result
- [ ] Character traits
- [ ] Laws of the country only
Why: Some acts are wrong in themselves.

### What does virtue ethics ask?
- [x] What would a person of good character do?
- [ ] Which option gives the most total good?
- [ ] Which rule applies?
- [ ] What does the law say?
Why: Honesty, fairness, courage, care.

### What is a stakeholder?
- [ ] Only a company shareholder
- [x] Anyone affected by a decision
- [ ] The person who decides
- [ ] A lawyer
Why: Users, workers, the public, even future generations.

### What does "never treat people merely as a means" forbid?
- [ ] Hiring people
- [x] Using people only as tools for your goals, ignoring their own interests
- [ ] Selling products
- [ ] Working in teams
Why: Kant's respect for persons.

### Which ACM principle covers giving credit for others' ideas?
- [ ] Avoid harm
- [x] Respect the work required to produce new ideas
- [ ] Respect privacy
- [ ] Be fair
Why: Credit, licences and intellectual property.

### What does disclosing a conflict of interest mean?
- [x] Telling those affected when your personal interests could bias your judgement
- [ ] Avoiding all disagreements
- [ ] Refusing to work with competitors
- [ ] Hiding your shares
Why: Required by the IEEE code.

### Is something ethical just because it is legal?
- [ ] Yes, always
- [x] No: laws lag behind technology and some legal acts are still harmful
- [ ] Only in Europe
- [ ] Only for engineers
Why: Ethics often asks more than the law.

### Why use more than one framework on a case?
- [x] Where they agree you can be confident; where they disagree, the case needs care
- [ ] One is always wrong
- [ ] Exams require it
- [ ] To delay a decision
Why: Each framework highlights different things.

### What is a weakness of deontology?
- [ ] It ignores rules
- [x] Duties can conflict, such as honesty versus protecting someone
- [ ] It only counts consequences
- [ ] It has no rules
Why: Then you must decide which duty wins.

### Which document sets duties for computing professionals worldwide?
- [ ] The GDPR
- [x] The ACM Code of Ethics and Professional Conduct
- [ ] The EU AI Act
- [ ] The Budapest Convention
Why: Updated in 2018; the IEEE has its own code too.
