---
title: Unit testing and test-driven development
word: unit test
week: 9
topic: Testing levels, unit tests, test design and test-driven development
tier: full
minutes: 6
---
## Core idea

Testing is how a team gains confidence that software does what it should and keeps doing it after every change. Testing can show the presence of bugs, never prove their absence (Dijkstra), so good tests are chosen carefully and run automatically, thousands of times. The foundation is the **unit test**: a small, fast, automated check of one function or class in isolation.

## Levels of testing

- **Unit tests**: one function or class, with its collaborators replaced if needed. Fast (milliseconds), many of them.
- **Integration tests**: several components together, such as code with a real database or two services talking (week 10).
- **System tests**: the whole application, end to end, as a user would use it.
- **Acceptance tests**: check the requirements with the customer's acceptance criteria.

The **test pyramid**: many unit tests, fewer integration tests, and few slow end-to-end tests.

## Writing a unit test

```python
def test_total_with_discount():
    cart = Cart()                       # Arrange
    cart.add(Item("book", 20))
    total = cart.total(discount=0.1)    # Act
    assert total == 18                  # Assert
```

**Arrange–Act–Assert**: set up, do one thing, check the outcome. Good tests are fast, independent of each other, repeatable, and check one behaviour each, with a name saying which.

## Choosing test cases

You can't test every input, so pick representatives:

- **Equivalence partitioning**: split inputs into classes the code should treat the same (valid ages, too young, too old) and test one value from each.
- **Boundary value analysis**: bugs cluster at the edges, so for a valid range $lo \dots hi$ test $lo - 1$, $lo$, $hi$ and $hi + 1$.
- Also test special cases: empty lists, zero, null, very large values, and known tricky inputs (1900 is not a leap year; 2000 is).

## Test-driven development

**TDD** reverses the usual order, in a short cycle:

1. **Red**: write a small test for the next bit of behaviour; run it and watch it fail.
2. **Green**: write just enough code to make it pass.
3. **Refactor**: clean up the code and tests while keeping everything green.

TDD keeps code testable and designs small units, gives a safety net for refactoring, and documents behaviour through tests.

## Worked example

`is_leap(y)` is implemented as `y % 4 == 0`. Tests for 2024 (True) and 2023 (False) pass, but `is_leap(1900)` returns True although 1900 is not a leap year. The boundary-style special case catches the bug that ordinary values miss.

## Recap

- Unit → integration → system → acceptance; test pyramid.
- Arrange–Act–Assert; fast, independent, one behaviour per test.
- Equivalence partitions and boundaries $lo-1, lo, hi, hi+1$.
- TDD: red, green, refactor.

## Check yourself

### What does a unit test check?
- [x] One function or class in isolation
- [ ] The whole system end to end
- [ ] Only the user interface
Why: It should be small and fast.

### Which values does boundary value analysis test for a valid range 18–65?
- [ ] 30 and 40
- [x] 17, 18, 65 and 66
- [ ] 0 and 100
Why: Bugs cluster at the edges.

### What is the first step of the TDD cycle?
- [ ] Refactor
- [x] Write a failing test
- [ ] Write the full implementation
Why: Red, green, refactor.

## Final test

### Which level of testing is this: [[pick(t, "checking that calculate_tax() returns 10 for an income of 100", "checking that the API saves an order correctly in the real PostgreSQL database", "a script clicks through sign-up, login and checkout in a browser against the full app", "the client checks the delivered features against the agreed acceptance criteria", "testing the Cart class with its database replaced by a fake", "checking that the payment service and order service work together", "running the entire deployed app under realistic load", "a product owner confirms that a user story's Given–When–Then scenarios pass")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Unit test", "Integration test", "System test", "Acceptance test")]]
- [ ] [[pick((L + 1) % 4, "Unit test", "Integration test", "System test", "Acceptance test")]]
- [ ] [[pick((L + 2) % 4, "Unit test", "Integration test", "System test", "Acceptance test")]]
- [ ] [[pick((L + 3) % 4, "Unit test", "Integration test", "System test", "Acceptance test")]]
Why: Unit = one piece alone; integration = pieces together; system = whole application; acceptance = against the customer's criteria.

### A function accepts [[pick(t, "ages", "quantities", "percentages", "room numbers")]] from [[lo]] to [[hi]]. Which inputs best test the boundaries?
Given: t = 0..3; lo = 1..20; w = 20..80; hi = lo + w
- [x] [[lo - 1]], [[lo]], [[hi]], [[hi + 1]]
- [ ] [[lo]] and [[hi]] only
- [ ] [[lo + 1]], [[round((lo + hi)/2)]], [[hi - 1]]
- [ ] [[lo - 10]], [[hi + 10]]
Why: Test just outside and just inside each edge, where off-by-one errors hide.

### In TDD, you have just [[pick(t, "written a new test and watched it fail", "made the failing test pass with the simplest code", "cleaned up the code with all tests still passing", "added a test for an empty cart, and it fails as expected", "hard-coded the return value so the new test turns green", "renamed variables and removed duplication; the suite is still green")]]. What do you do next?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "Write just enough code to make that test pass", "Refactor the code and tests while keeping them green", "Write the next small failing test")]]
- [ ] [[pick((L + 1) % 3, "Write just enough code to make that test pass", "Refactor the code and tests while keeping them green", "Write the next small failing test")]]
- [ ] [[pick((L + 2) % 3, "Write just enough code to make that test pass", "Refactor the code and tests while keeping them green", "Write the next small failing test")]]
- [ ] Deploy the code to production
Why: The cycle is red → green → refactor → red again.

### In the Arrange–Act–Assert pattern, which part is `[[pick(t, "cart = Cart()", "total = cart.total()", "assert total == 18", "user = User(name='Ann')", "user.rename('Bo')", "assert user.name == 'Bo'")]]`?
Given: t = 0..5; L = pick(t, 0, 1, 2, 0, 1, 2)
- [x] [[pick(L, "Arrange", "Act", "Assert", "Teardown")]]
- [ ] [[pick((L + 1) % 4, "Arrange", "Act", "Assert", "Teardown")]]
- [ ] [[pick((L + 2) % 4, "Arrange", "Act", "Assert", "Teardown")]]
- [ ] [[pick((L + 3) % 4, "Arrange", "Act", "Assert", "Teardown")]]
Why: Arrange sets up objects, Act performs the behaviour being tested, Assert checks the result.

### `is_leap(y)` is implemented as `return y % 4 == 0`. Which test reveals the bug?
Given: t = 0..3
- [x] `assert is_leap([[pick(t, 1900, 1800, 2100, 1700)]]) == False`
- [ ] `assert is_leap(2024) == True`
- [ ] `assert is_leap(2023) == False`
- [ ] `assert is_leap(2000) == True`
Why: Century years are leap years only if divisible by 400, so [[pick(t, 1900, 1800, 2100, 1700)]] isn't one, but the code says it is. The other tests pass with the buggy code.

### What is the test pyramid?
- [ ] A ranking of testers
- [x] Many unit tests, fewer integration tests, and few end-to-end tests
- [ ] Only end-to-end tests
- [ ] A diagram of test failures
Why: Lower levels are faster and cheaper to run and maintain.

### What is equivalence partitioning?
- [x] Dividing inputs into groups the program should treat the same, and testing one from each
- [ ] Testing every possible input
- [ ] Splitting the team into equal parts
- [ ] Running tests in parallel
Why: It reduces the number of tests while still covering each kind of input.

### Why should unit tests be independent of each other?
- [ ] To make them slower
- [x] So they can run in any order and a failure points to one cause
- [ ] Because frameworks forbid shared code
- [ ] To use more memory
Why: Tests that depend on each other fail confusingly.

### What did Dijkstra say about testing?
- [ ] Testing is unnecessary
- [x] It can show the presence of bugs, but never their absence
- [ ] Testing proves correctness
- [ ] Only manual testing works
Why: Tests sample behaviour; they don't cover every input.

### What is a benefit of TDD?
- [ ] It removes the need for design
- [x] Code is testable by construction and refactoring has a safety net
- [ ] Tests are written after release
- [ ] There is no need for assertions
Why: Every behaviour has a test from the start.

### What makes a good unit test name?
- [ ] test1
- [x] One that says what behaviour is being checked, like test_total_with_discount
- [ ] The developer's name
- [ ] A random string
Why: A failing test's name should explain what broke.

### Why are unit tests run automatically?
- [ ] Because nobody reads them
- [x] So they can run after every change, catching regressions immediately
- [ ] To replace code reviews
- [ ] Because they are slow
Why: Week 11 runs them in CI on every push.

### What is a regression?
- [x] A bug in behaviour that used to work
- [ ] A statistics method only
- [ ] A new feature
- [ ] A test that passes
Why: Automated tests guard against regressions.

### Which special cases are worth testing?
- [ ] Only typical values
- [x] Empty inputs, zero, null, very large values and known tricky cases
- [ ] Only values from the documentation
- [ ] None
Why: Edge cases are where bugs hide.

### What does "green" mean in TDD?
- [ ] The code is environmentally friendly
- [x] All tests pass
- [ ] The test is new
- [ ] The code is refactored
Why: Red = a failing test; green = passing.
