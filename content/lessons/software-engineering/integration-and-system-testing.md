---
title: Integration testing, test doubles and coverage
word: test double
week: 10
topic: Integration and system testing, mocks and stubs, coverage and test automation
tier: hard
minutes: 8
---
## Core idea

Units that pass their own tests can still fail together: one sends dates as text, the other expects numbers; a query works on a fake database but not on the real one. **Integration tests** check that components work together, and **system tests** check the whole application end to end. To keep unit tests fast and focused, collaborators are replaced by **test doubles**; to know what the tests miss, teams measure **coverage**.

## Integration strategies

- **Big bang**: integrate everything at once, then test. Simple, but when it fails it is hard to tell where.
- **Incremental**: add one component at a time. **Top-down** starts from the UI or main module and uses **stubs** for lower parts not yet built; **bottom-up** starts from low-level modules and uses **drivers** (test code that calls them) in place of the upper parts.

Modern integration tests typically run the code against real infrastructure started just for the test (a database in a Docker container, say), and **contract tests** check that a service still provides what its consumers expect.

## System testing

System tests treat the application as a **black box** and check functional requirements end to end (often by automating a browser with Selenium, Playwright or Cypress) plus non-functional ones: **performance and load** tests (response times under many users), **security** tests, **usability** and **compatibility** tests. **Regression testing** reruns the existing suite after each change. Black-box tests are derived from the specification; **white-box** tests are designed from the code's structure.

## Test doubles

| Double | What it does |
|---|---|
| **Dummy** | passed only to fill a parameter; never used |
| **Stub** | returns canned answers (`get_rate()` always returns 1.1) |
| **Fake** | a working but simplified implementation (an in-memory database) |
| **Mock** | records calls so the test can verify the *interaction* ("was `send_email` called once with this address?") |
| **Spy** | wraps a real object and records how it was used |

```python
def test_order_sends_confirmation():
    mailer = Mock()
    shop = Shop(mailer=mailer)          # dependency injection (week 6)
    shop.place_order("ann@x.com", item="book")
    mailer.send.assert_called_once_with("ann@x.com", "Order confirmed")
```

Doubles make tests fast and deterministic, and let you simulate failures (a timeout, a full disk) that are hard to produce for real. Overused, they test the mocks rather than the system, so integration tests are still needed.

## Coverage

**Statement coverage** = statements executed by the tests ÷ total statements. **Branch coverage** = branch outcomes taken ÷ all outcomes (each `if` has a true and a false outcome). Branch coverage is stronger: `if x > 0: y = 1` is fully statement-covered by one test with $x = 5$, but the false branch is never taken.

For $k$ independent `if` statements in sequence, 2 well-chosen tests can reach 100 % branch coverage, but there are $2^k$ **paths**, so full path coverage explodes. And 100 % coverage only shows that code ran, not that its results were checked.

**Mutation testing** checks the tests themselves: it makes small changes (**mutants**) to the code, such as `<` to `<=`. A good suite fails, **killing** the mutant. Mutation score = killed ÷ (total − equivalent mutants that behave identically).

**Flaky tests** pass and fail without code changes (timing, test order, network, randomness). They erode trust and must be fixed or quarantined.

## Worked example

A function has 80 statements and 24 branch outcomes. The tests execute 68 statements and 18 outcomes: statement coverage $68/80 = 85\%$, branch coverage $18/24 = 75\%$. Of 50 mutants, 5 are equivalent and 36 are killed: score $36/45 = 80\%$.

## Recap

- Big bang vs incremental; top-down uses stubs, bottom-up uses drivers.
- System tests: functional end to end, performance, security, usability; regression.
- Dummy, stub, fake, mock, spy.
- Statement < branch < path coverage; mutation score; avoid flaky tests.

## Check yourself

### Which test double verifies that a method was called with certain arguments?
- [ ] Stub
- [x] Mock
- [ ] Dummy
Why: Mocks check interactions; stubs only return answers.

### What does top-down integration use for lower modules that aren't ready?
- [x] Stubs
- [ ] Drivers
- [ ] Spies
Why: Bottom-up uses drivers for missing upper modules.

### Why is branch coverage stronger than statement coverage?
- [ ] It counts lines twice
- [x] It requires both the true and false outcome of each decision
- [ ] It ignores if statements
Why: A missing else-case can hide with 100 % statement coverage.

## Final test

### Which test double is this: [[pick(t, "an object passed to a constructor only because a parameter is required; the test never uses it", "an exchange-rate service replacement that always returns 1.1", "an in-memory dictionary that implements the same repository interface as the real database", "an object that lets the test assert that send_email was called exactly once with ann@x.com", "a wrapper around the real logger that records every message it receives", "a payment gateway replacement that always answers “declined”", "a lightweight SQLite database used instead of the production Oracle server", "a replacement notifier the test checks was never called when the order failed")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 1, 2, 3)
- [x] [[pick(L, "Dummy", "Stub", "Fake", "Mock", "Spy")]]
- [ ] [[pick((L + 1) % 5, "Dummy", "Stub", "Fake", "Mock", "Spy")]]
- [ ] [[pick((L + 2) % 5, "Dummy", "Stub", "Fake", "Mock", "Spy")]]
- [ ] [[pick((L + 4) % 5, "Dummy", "Stub", "Fake", "Mock", "Spy")]]
Why: Dummy = unused filler; stub = canned answers; fake = simplified working implementation; mock = verifies interactions; spy = records use of a real object.

### A module has [[s]] statements and [[2*b]] branch outcomes. The tests execute [[e]] statements and take [[k]] branch outcomes. What is the [[pick(t, "statement", "branch")]] coverage?
Given: t = 0..1; s = 40..120; e = 20..119; b = 6..20; k = 4..39
Require: e < s and k < 2*b and abs(100*e/s - 100*k/(2*b)) > 3
- [x] [[pick(t, round(100*e/s, 1), round(100*k/(2*b), 1))]] %
- [ ] [[pick(1 - t, round(100*e/s, 1), round(100*k/(2*b), 1))]] %
- [ ] [[pick(t, round(100*(s - e)/s, 1), round(100*(2*b - k)/(2*b), 1))]] %
- [ ] [[pick(t, round(100*e/(s + 2*b), 1), round(100*k/b, 1))]] %
Why: Coverage = covered ÷ total: [[pick(t, e + "/" + s, k + "/" + (2*b))]] ≈ [[pick(t, round(100*e/s, 1), round(100*k/(2*b), 1))]] %.

### A function contains [[k]] independent `if` statements in sequence (no `else` code, no loops). What is the minimum number of tests for 100 % [[pick(t, "branch coverage", "path coverage")]]?
Given: t = 0..1; k = 3..9
- [x] [[pick(t, 2, 2^k)]]
- [ ] [[pick(t, 2^k, 2)]]
- [ ] [[pick(t, k, 2*k)]]
- [ ] [[pick(t, 2*k, k)]]
Why: [[pick(t, "One test can make every condition true and another every condition false, taking all " + (2*k) + " outcomes.", "Every combination of true/false is a different path: 2^" + k + " = " + (2^k) + ".")]]

### Mutation testing created [[m]] mutants. [[q]] are equivalent (they behave exactly like the original) and the tests killed [[d]]. What is the mutation score?
Given: m = 40..200; q = 2..12; d = 20..180
Require: d <= m - q - 2 and d > (m - q)/3
- [x] [[round(100*d/(m - q), 1)]] %
- [ ] [[round(100*d/m, 1)]] %
- [ ] [[round(100*(m - q - d)/(m - q), 1)]] %
- [ ] [[round(100*(d + q)/m, 1)]] %
Why: Equivalent mutants can't be killed, so they are excluded: $[[d]] / ([[m]] - [[q]]) \approx [[round(100*d/(m - q), 1)]]\%$.

### Which kind of testing is this: [[pick(t, "500 simulated users browse the shop at once to measure response times", "a tool tries SQL injection and cross-site scripting on every form", "the whole suite is rerun after a bug fix to check nothing else broke", "five students try to enrol in a course while observers note where they get confused", "the API is hammered with 10,000 requests per second until it slows down", "an external firm attempts to break into the system to find vulnerabilities", "every night, all existing tests run against the latest main branch", "users attempt tasks with the new checkout while their clicks and hesitations are recorded")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Performance/load testing", "Security testing", "Regression testing", "Usability testing")]]
- [ ] [[pick((L + 1) % 4, "Performance/load testing", "Security testing", "Regression testing", "Usability testing")]]
- [ ] [[pick((L + 2) % 4, "Performance/load testing", "Security testing", "Regression testing", "Usability testing")]]
- [ ] [[pick((L + 3) % 4, "Performance/load testing", "Security testing", "Regression testing", "Usability testing")]]
Why: Load = speed under many users; security = attacks; regression = rerun old tests after changes; usability = real people using it.

### In [[pick(t, "top-down", "bottom-up", "top-down", "bottom-up")]] integration of a [[pick(u, "shop", "banking app", "school portal")]], the [[pick(t, "lower-level modules are", "upper-level modules are", "data-access layer is", "user interface is")]] not built yet. What replaces it during testing?
Given: t = 0..3; u = 0..2
- [x] [[pick(t % 2, "Stubs", "Drivers")]]
- [ ] [[pick(1 - t % 2, "Stubs", "Drivers")]]
- [ ] Nothing; integration waits until everything is built
- [ ] The production database
Why: Top-down tests from the top and stubs out what lies below; bottom-up tests from the bottom and uses drivers to call the modules.

### What is a flaky test?
- [ ] A test that always fails
- [x] A test that passes or fails without any code change
- [ ] A test without assertions
- [ ] A very slow test
Why: Timing, ordering, randomness and networks are common causes.

### What is the main weakness of big-bang integration?
- [ ] It needs stubs
- [x] When something fails, it's hard to locate the faulty component
- [ ] It is too incremental
- [ ] It can't be automated
Why: Everything was combined at once.

### Does 100 % statement coverage prove the code is correct?
- [ ] Yes
- [x] No; it only shows each statement ran, not that the results were checked
- [ ] Yes, if the tests are fast
- [ ] Only in Python
Why: A test without assertions still adds coverage.

### What is black-box testing?
- [x] Designing tests from the specification without looking at the code
- [ ] Testing with the screen turned off
- [ ] Testing from the code's structure
- [ ] Testing only the database
Why: White-box testing uses the internal structure.

### Why use test doubles?
- [ ] To make tests slower
- [x] To isolate the unit, keep tests fast and deterministic, and simulate hard-to-produce failures
- [ ] To avoid writing assertions
- [ ] To replace integration testing entirely
Why: A stub can simulate a network timeout on demand.

### What do contract tests check?
- [ ] Legal agreements
- [x] That a service still provides the requests and responses its consumers rely on
- [ ] The UI layout
- [ ] Database backups
Why: They catch breaking API changes between services.

### What is a risk of using mocks everywhere?
- [ ] Tests become slower
- [x] Tests pass while the real components fail to work together
- [ ] Coverage drops to zero
- [ ] Mocks can't return values
Why: Integration tests are still needed.

### What does a mutant "killed" mean?
- [ ] The mutant crashed the computer
- [x] At least one test failed on the mutated code
- [ ] The mutant was deleted
- [ ] All tests passed on it
Why: A surviving mutant shows a gap in the tests.
