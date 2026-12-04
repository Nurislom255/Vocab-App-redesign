---
title: Code quality and refactoring
word: refactoring
week: 12
topic: Code smells, refactoring, static analysis, complexity and documentation
tier: full
minutes: 6
---
## Core idea

Most of a system's cost comes after release, when people must understand and change it. **Code quality** means code that is easy to read, test and change. Teams keep it high by spotting **code smells**, **refactoring** them away in small safe steps, and letting tools check the rest automatically.

## Code smells

A **smell** is a sign that the design may be weak (not necessarily a bug):

- **Long method** or **large class**: doing too much.
- **Duplicated code**: the same logic copied, so a fix must be made in several places.
- **Long parameter list**: hard to call correctly.
- **Magic numbers**: unexplained literals like `0.19` in the middle of a formula.
- **Feature envy**: a method that mostly uses another class's data.
- **Dead code**: never executed, yet must still be read.
- **Poor names**: `x`, `data2`, `doStuff()`.

## Refactoring

**Refactoring** changes the structure of code without changing its behaviour, protected by tests (week 9). Common refactorings: **Extract Method** (long method, duplication), **Rename** (poor names), **Replace Magic Number with Named Constant**, **Introduce Parameter Object** (long parameter lists), **Move Method** (feature envy), and deleting dead code. Make one small change, run the tests, commit, and repeat.

**Technical debt** is the future cost of shortcuts taken now. Like financial debt, it charges "interest": every change in messy code takes longer. Teams budget time to pay it back.

## Static analysis and complexity

**Linters** and **static analysers** (ESLint, Pylint, SonarQube) inspect code without running it, flagging style violations, likely bugs, security issues and complexity. **Formatters** (Prettier, Black) end style arguments by formatting automatically. All of them run in CI (week 11).

**Cyclomatic complexity** counts independent paths through a function: $M = \text{decision points} + 1$, where each `if`, `elif`, loop, `case` and each `and`/`or` in a condition counts once. On a control-flow graph, $M = E - N + 2$ ($E$ edges, $N$ nodes). Above about 10, a function is hard to test and should be split.

## Documentation

Good code explains *what* through clear names and small functions; **comments** explain *why* (a non-obvious decision, a workaround). Public APIs get **docstrings**, projects get a **README** (what it is, how to install, run and test it), and design decisions can be recorded in short architecture decision records.

## Worked example

```python
def price(q, t):
    if t == 1 and q > 10:
        return q * 9.5 * 0.9
    elif t == 2:
        return q * 9.5 * 0.8
    return q * 9.5
```

Decisions: `if`, its `and`, `elif` → $M = 3 + 1 = 4$. Smells: poor names, magic numbers. Refactor: rename to `price(quantity, customer_type)`, and introduce `UNIT_PRICE = 9.5`.

## Recap

- Smells: long method, duplication, long parameters, magic numbers, feature envy, dead code, poor names.
- Refactoring: same behaviour, better structure, small steps under tests.
- Linters, analysers and formatters in CI; cyclomatic complexity = decisions + 1.
- Comments explain why; README and docstrings.

## Check yourself

### What does refactoring change?
- [ ] The program's behaviour
- [x] The internal structure, while keeping behaviour the same
- [ ] Only comments
Why: Tests confirm the behaviour is unchanged.

### What is a magic number?
- [x] An unexplained literal value in the code
- [ ] A random number generator
- [ ] A prime used in hashing
Why: Replace it with a named constant.

### What should comments mainly explain?
- [ ] What each line does
- [x] Why the code does something non-obvious
- [ ] The author's name
Why: Clear names already say what.

## Final test

### A function has [[i]] `if` statement(s), [[w]] loop(s), and [[c]] condition(s) that contain an extra `and` or `or`. What is its cyclomatic complexity?
Given: i = 1..8; w = 0..4; c = 0..3
Require: c <= i
- [x] [[i + w + c + 1]]
- [ ] [[i + w + c]]
- [ ] [[i + w + 1]]
- [ ] [[2*(i + w + c)]]
Why: $M = \text{decisions} + 1 = [[i]] + [[w]] + [[c]] + 1 = [[i + w + c + 1]]$; each `and`/`or` adds a decision.

### A function's control-flow graph has [[e]] edges and [[n]] nodes. What is its cyclomatic complexity?
Given: n = 5..20; x = 0..8; e = n + x - 1
- [x] [[e - n + 2]]
- [ ] [[e - n]]
- [ ] [[e + n - 2]]
- [ ] [[e - n + 1]]
Why: $M = E - N + 2 = [[e]] - [[n]] + 2 = [[e - n + 2]]$.

### Which code smell is this: [[pick(t, "a 300-line processOrder() function", "the same tax calculation pasted into five classes", "createUser(name, email, phone, street, city, zip, country, birthday)", "total = price * 1.19 with no explanation of 1.19", "Invoice.compute() reads eight fields of Customer and none of its own", "a function that no code calls any more", "variables named a, tmp2 and dataX", "the same validation loop copied into the web and mobile handlers")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 5, 6, 1)
- [x] [[pick(L, "Long method", "Duplicated code", "Long parameter list", "Magic number", "Feature envy", "Dead code", "Poor names")]]
- [ ] [[pick((L + 1) % 7, "Long method", "Duplicated code", "Long parameter list", "Magic number", "Feature envy", "Dead code", "Poor names")]]
- [ ] [[pick((L + 3) % 7, "Long method", "Duplicated code", "Long parameter list", "Magic number", "Feature envy", "Dead code", "Poor names")]]
- [ ] [[pick((L + 5) % 7, "Long method", "Duplicated code", "Long parameter list", "Magic number", "Feature envy", "Dead code", "Poor names")]]
Why: Each smell points to a specific weakness: size, copies, too many parameters, unexplained literals, misplaced logic, unused code or unclear names.

### Which refactoring best fixes this: [[pick(t, "a 200-line function with clearly separate parts", "a variable named d that holds the delivery date", "the literal 86400 used for seconds per day", "a function taking start_date, end_date, start_time and end_time everywhere", "a method in Order that only works with Customer's data", "the same 12 lines of formatting in three functions", "a class called Mgr", "if (status == 3) appears throughout the code")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 0, 1, 2)
- [x] [[pick(L, "Extract Method", "Rename", "Replace Magic Number with Named Constant", "Introduce Parameter Object", "Move Method")]]
- [ ] [[pick((L + 1) % 5, "Extract Method", "Rename", "Replace Magic Number with Named Constant", "Introduce Parameter Object", "Move Method")]]
- [ ] [[pick((L + 2) % 5, "Extract Method", "Rename", "Replace Magic Number with Named Constant", "Introduce Parameter Object", "Move Method")]]
- [ ] [[pick((L + 4) % 5, "Extract Method", "Rename", "Replace Magic Number with Named Constant", "Introduce Parameter Object", "Move Method")]]
Why: Extract Method splits long or duplicated code; Rename clarifies names; constants explain literals; a parameter object groups data; Move Method puts logic next to its data.

### Which tool fits: [[pick(t, "automatically rewrite every file to the team's indentation and line-length style", "warn about an unused variable and a possible null dereference without running the code", "check that refactored code still behaves the same", "rewrite Python files to one standard style on save", "flag functions with cyclomatic complexity above 10", "confirm the total price is still computed correctly after renaming")]]?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "A formatter (Prettier, Black)", "A linter or static analyser", "The automated test suite")]]
- [ ] [[pick((L + 1) % 3, "A formatter (Prettier, Black)", "A linter or static analyser", "The automated test suite")]]
- [ ] [[pick((L + 2) % 3, "A formatter (Prettier, Black)", "A linter or static analyser", "The automated test suite")]]
- [ ] A debugger
Why: Formatters fix style, static analysers find likely problems without running code, and tests check behaviour.

### What is technical debt?
- [ ] Money owed for software licences
- [x] The future cost of shortcuts taken now, paid as slower changes later
- [ ] The number of open bugs
- [ ] Unpaid developer salaries
Why: Messy code charges "interest" on every change.

### Why refactor in small steps?
- [ ] To make more commits for statistics
- [x] Each step can be checked by the tests, so a mistake is found immediately
- [ ] Because large changes are forbidden
- [ ] To avoid running tests
Why: A big rewrite that breaks something is hard to debug.

### What should a README contain?
- [x] What the project is and how to install, run and test it
- [ ] The full source code
- [ ] Only the licence
- [ ] Private passwords
Why: It's the first thing a new developer reads.

### Why is high cyclomatic complexity a problem?
- [ ] The code runs slower
- [x] There are many paths, so the function is hard to understand and test
- [ ] It uses more memory
- [ ] Compilers reject it
Why: Each independent path needs a test.

### Is a code smell always a bug?
- [ ] Yes
- [x] No; it's a hint that the design may be weak and worth a closer look
- [ ] Only in Java
- [ ] Only when tests fail
Why: Smelly code can still work today.

### What does static analysis mean?
- [ ] Testing on a stopped server
- [x] Examining code without running it
- [ ] Measuring network traffic
- [ ] Running code in production
Why: Dynamic analysis observes running code.

### Why is duplicated code harmful?
- [ ] It makes files smaller
- [x] A fix or change must be made in every copy, and some get missed
- [ ] It's faster to run
- [ ] Compilers can't handle it
Why: Don't Repeat Yourself (DRY).

### What makes a good name?
- [ ] As short as possible
- [x] It tells the reader what the thing is or does, like unit_price or send_invoice()
- [ ] It includes the type, like strName
- [ ] A random word
Why: Names are the cheapest documentation.

### Why run linters in CI?
- [ ] To slow down merges
- [x] So every change is checked consistently and automatically
- [ ] Because they replace tests
- [ ] Linters can only run in CI
Why: Problems are caught before code is merged.

### What is a docstring?
- [x] Documentation attached to a function, class or module describing how to use it
- [ ] A string constant
- [ ] A log message
- [ ] A Git commit
Why: Tools and editors show it to callers.
