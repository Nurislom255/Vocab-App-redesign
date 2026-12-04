---
title: Deployment, operations and maintenance
word: maintenance
week: 14
topic: Deployment strategies, monitoring, reliability, maintenance types and security
tier: full
minutes: 6
---
## Core idea

Release is not the end of a software project; it's the start of its longest phase. A system may run for years, and most of its lifetime cost (often well over half) is spent keeping it working, adapting it and improving it. Good teams deploy safely, watch the running system, respond to incidents and keep security part of every step.

## Deployment strategies

- **Recreate**: stop the old version, start the new one. Simple, but with downtime.
- **Rolling**: replace servers a few at a time, so the service stays up.
- **Blue–green**: run the new version (green) beside the old (blue), then switch all traffic at once; switching back is instant.
- **Canary**: send a small share of users (say 5 %) to the new version, watch the metrics, then widen it.

**Feature flags** separate deploying code from releasing a feature, and every strategy needs a **rollback** plan.

## Monitoring and reliability

**Monitoring** collects **logs**, **metrics** (latency, error rate, CPU) and **traces** of requests across services, with **alerts** when something crosses a threshold. After an incident, teams write a **blameless postmortem**: what happened, why, and how to prevent it.

Reliability is measured by **availability** $= \dfrac{MTBF}{MTBF + MTTR}$, with mean time between failures and mean time to repair. Each extra "nine" cuts allowed downtime tenfold: 99.9 % allows about 8.8 hours a year; 99.99 % about 53 minutes.

## Types of maintenance

- **Corrective**: fixing bugs found in use.
- **Adaptive**: adapting to a changed environment (new OS, new law, a changed external API).
- **Perfective**: improving or adding features and performance that users ask for.
- **Preventive**: making future changes easier (refactoring, updating libraries, better docs).

Perfective work is usually the largest share. **Legacy systems** that are old, poorly documented and business-critical are often modernised step by step rather than rewritten from scratch.

## Security across the lifecycle

Security is designed in, not added at the end: threat modelling during design, input validation and parameterised queries against **injection**, safe password hashing, least privilege, dependency scanning for known vulnerabilities, secrets kept out of code, and prompt patching. The **OWASP Top 10** lists the most critical web risks.

## Worked example

A service fails on average every 500 hours and takes 2 hours to repair: availability $= 500/502 \approx 99.6\%$. Halving repair time to 1 hour gives $500/501 \approx 99.8\%$.

## Recap

- Recreate, rolling, blue–green, canary; feature flags and rollback.
- Logs, metrics, traces, alerts; blameless postmortems.
- Availability $= MTBF/(MTBF + MTTR)$; each nine = 10× less downtime.
- Corrective, adaptive, perfective, preventive maintenance.
- Security in every phase; OWASP Top 10.

## Check yourself

### What is a canary release?
- [x] Sending a small share of users to the new version first
- [ ] Releasing at night only
- [ ] Deleting the old version immediately
Why: Problems affect few users and are caught early.

### Updating an app because a payment provider changed its API is which maintenance type?
- [ ] Corrective
- [x] Adaptive
- [ ] Perfective
Why: The environment changed, not the requirements.

### What is a blameless postmortem?
- [ ] Firing whoever caused the outage
- [x] An analysis of an incident focused on causes and prevention, not on blaming people
- [ ] A backup procedure
Why: People share what happened honestly when they aren't blamed.

## Final test

### Which type of maintenance is this: [[pick(t, "fixing a crash when a user uploads an empty file", "updating the app because Android changed its permission system", "adding an export-to-Excel feature that users requested", "upgrading outdated libraries and refactoring before problems appear", "correcting a wrong tax calculation reported by a customer", "changing data storage to comply with a new privacy law", "making search results load twice as fast", "improving documentation and tests so future changes are safer")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Corrective", "Adaptive", "Perfective", "Preventive")]]
- [ ] [[pick((L + 1) % 4, "Corrective", "Adaptive", "Perfective", "Preventive")]]
- [ ] [[pick((L + 2) % 4, "Corrective", "Adaptive", "Perfective", "Preventive")]]
- [ ] [[pick((L + 3) % 4, "Corrective", "Adaptive", "Perfective", "Preventive")]]
Why: Corrective fixes faults; adaptive follows a changed environment; perfective improves features or performance; preventive makes future maintenance easier.

### Which deployment strategy is described: [[pick(t, "all servers are stopped, the new version is installed, and they start again", "servers are updated two at a time while the rest keep serving users", "a full copy of the new version runs beside the old one; the router switches all traffic at once", "5 % of users get the new version while error rates are watched", "the site shows a maintenance page during the upgrade", "the cluster's 20 nodes are replaced one by one with the new image", "traffic flips from the blue environment to the green one, and can flip back instantly", "users in one small region try the new version first, and it expands if all is well")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Recreate", "Rolling", "Blue–green", "Canary")]]
- [ ] [[pick((L + 1) % 4, "Recreate", "Rolling", "Blue–green", "Canary")]]
- [ ] [[pick((L + 2) % 4, "Recreate", "Rolling", "Blue–green", "Canary")]]
- [ ] [[pick((L + 3) % 4, "Recreate", "Rolling", "Blue–green", "Canary")]]
Why: Recreate has downtime; rolling replaces gradually; blue–green switches between two full environments; canary tries the release on a small share of users.

### A service fails on average every [[f]] hours (MTBF), and repairs take [[r]] hours (MTTR) on average. What is its availability?
Given: f = 100..2000; r = 1..12
Require: f % 10 == 0
- [x] [[round(100*f/(f + r), 2)]] %
- [ ] [[round(100*(1 - r/100), 2)]] %
- [ ] [[round(100*r/(f + r), 2)]] %
- [ ] [[round(100*(f - r)/(f + r), 2)]] %
Why: Availability $= MTBF/(MTBF + MTTR) = [[f]]/[[f + r]] \approx [[round(100*f/(f + r), 2)]]\%$.

### A service promises [[a]] % availability. About how much downtime is allowed per [[pick(t, "year (365 days)", "30-day month")]]?
Given: t = 0..1; a = one of 99, 99.5, 99.9, 99.95, 99.99
- [x] [[round((100 - a)/100*pick(t, 8760, 720)*60, 0)]] minutes
- [ ] [[round((100 - a)/100*pick(t, 8760, 720), 1)]] minutes
- [ ] [[round((100 - a)/10*pick(t, 8760, 720)*60, 0)]] minutes
- [ ] [[round((100 - a)/1000*pick(t, 8760, 720)*60, 1)]] minutes
Why: Allowed downtime = $(1 - [[a/100]]) \times [[pick(t, 8760, 720)]]$ hours ≈ [[round((100 - a)/100*pick(t, 8760, 720), 2)]] hours ≈ [[round((100 - a)/100*pick(t, 8760, 720)*60, 0)]] minutes.

### Which practice best addresses this security problem: [[pick(t, "a login form builds SQL by concatenating the username", "passwords are stored in plain text in the database", "an API key is committed to the public GitHub repository", "a library with a known critical vulnerability is still used", "every service runs with full administrator rights", "user comments are inserted into pages without escaping")]]?
Given: t = 0..5
- [x] [[pick(t, "Use parameterised queries", "Store salted hashes with a slow algorithm such as bcrypt", "Revoke the key and move secrets to a secrets store", "Scan dependencies and update the library", "Apply least privilege", "Escape or sanitise output to prevent cross-site scripting")]]
- [ ] [[pick((t + 1) % 6, "Use parameterised queries", "Store salted hashes with a slow algorithm such as bcrypt", "Revoke the key and move secrets to a secrets store", "Scan dependencies and update the library", "Apply least privilege", "Escape or sanitise output to prevent cross-site scripting")]]
- [ ] [[pick((t + 2) % 6, "Use parameterised queries", "Store salted hashes with a slow algorithm such as bcrypt", "Revoke the key and move secrets to a secrets store", "Scan dependencies and update the library", "Apply least privilege", "Escape or sanitise output to prevent cross-site scripting")]]
- [ ] [[pick((t + 4) % 6, "Use parameterised queries", "Store salted hashes with a slow algorithm such as bcrypt", "Revoke the key and move secrets to a secrets store", "Scan dependencies and update the library", "Apply least privilege", "Escape or sanitise output to prevent cross-site scripting")]]
Why: Each OWASP-style risk has a standard defence; security is part of design, coding and operations.

### Which phase usually takes most of a long-lived system's total cost?
- [ ] Requirements
- [ ] Initial development
- [x] Maintenance
- [ ] Testing before release
Why: Systems run, change and grow for years.

### What do feature flags allow?
- [x] Deploying code with a feature switched off, and turning it on separately
- [ ] Skipping tests
- [ ] Deleting users
- [ ] Encrypting data
Why: Release becomes a configuration change, not a deployment.

### What is the main advantage of blue–green deployment?
- [ ] It needs only one environment
- [x] Switching back to the old version is instant
- [ ] No monitoring is needed
- [ ] Users test it first
Why: The old environment keeps running until you're sure.

### What are the three main kinds of monitoring data?
- [ ] Emails, chats and calls
- [x] Logs, metrics and traces
- [ ] Commits, branches and tags
- [ ] Tests, mocks and stubs
Why: Together they show what happened, how much, and where.

### Why should alerts be chosen carefully?
- [ ] Alerts are expensive
- [x] Too many noisy alerts make people ignore the important ones
- [ ] They slow the system
- [ ] They are illegal
Why: Alert fatigue hides real incidents.

### What is a legacy system?
- [ ] A new prototype
- [x] An old, business-critical system that is hard to change, often poorly documented
- [ ] A test environment
- [ ] A backup copy
Why: It's usually modernised step by step.

### Why is a big-bang rewrite of a legacy system risky?
- [ ] Rewrites are always faster
- [x] It takes long, hidden behaviour gets lost, and nothing is delivered until the end
- [ ] Old code can't be read
- [ ] Rewrites need no testing
Why: Incremental replacement delivers value and reduces risk.

### What does "security by design" mean?
- [ ] Adding a firewall at the end
- [x] Considering threats and defences in every phase, starting with design
- [ ] Hiring a security team after release
- [ ] Only using HTTPS
Why: Fixing security flaws late is costly.

### What is the principle of least privilege?
- [ ] Every user is an administrator
- [x] Each user or service gets only the permissions it needs
- [ ] Nobody has any permissions
- [ ] Only managers can log in
Why: It limits the damage of a compromise.

### What is a rollback?
- [x] Returning to the previous working version after a bad release
- [ ] Deleting the database
- [ ] A type of test
- [ ] A Git merge
Why: Every deployment should have a tested rollback plan.
