---
title: Conditional statements
word: conditional statement
week: 5
topic: Conditional statements
tier: full
minutes: 5
---
## Core idea

A **conditional statement** runs code only when a condition is true. On a production line that means automatic decisions: does this part pass inspection? Which shift does this hour belong to? Does the order need overtime?

```python
diameter = 25.08
if 24.95 <= diameter <= 25.05:
    print("PASS")
else:
    print("FAIL")        # 25.08 is outside the tolerance
```

The condition ends with `:` and the block is indented.

## if, elif, else

```python
if hour < 6:
    shift = "Night"
elif hour < 14:
    shift = "Morning"
elif hour < 22:
    shift = "Afternoon"
else:
    shift = "Night"
```

Python checks top to bottom and runs only the **first** true branch. Because `hour < 6` already failed, `elif hour < 14` means 6 ≤ hour < 14.

## Combining tests

- `and`: both must be true. `if length_ok and weight_ok:`
- `or`: at least one. `if late or damaged:`
- `not`: flips.
- Chained: `lo <= x <= hi`.

## Quality checks

A part passes if its measurement is within **tolerance**: nominal ± allowed deviation. A 25.00 ± 0.05 mm shaft passes from 24.95 to 25.05 mm inclusive.

```python
nominal, tol = 25.00, 0.05
ok = abs(d - nominal) <= tol
```

`abs` gives the size of the deviation whatever its sign.

## Example: overtime rule

```python
hours_needed = demand / rate
if hours_needed > 8:
    print("Overtime:", hours_needed - 8, "h")
else:
    print("Fits in one shift")
```

## Recap

- `if`/`elif`/`else`; only the first true branch runs.
- Order the tests carefully.
- `and`, `or`, `not`, chained comparisons.
- Tolerance check: `abs(x - nominal) <= tol`.

## Check yourself

### A shaft is 25.00 ± 0.05 mm. Does 24.96 mm pass?
- [x] Yes
- [ ] No
- [ ] Only with `or`
Why: It deviates by 0.04 mm, within 0.05.

### Using the shift code, what is the shift at hour 14?
- [ ] Morning
- [x] Afternoon
- [ ] Night
Why: 14 is not < 14, but it is < 22.

## Final test

### Using the shift code above, what is the shift at hour [[h]]?
Given: h = 0..23
- [x] [[if(h < 6, "Night", if(h < 14, "Morning", if(h < 22, "Afternoon", "Night")))]]
- [ ] [[if(h < 6, "Morning", if(h < 14, "Afternoon", if(h < 22, "Night", "Morning")))]]
- [ ] [[if(h < 6, "Afternoon", if(h < 14, "Night", if(h < 22, "Morning", "Afternoon")))]]
Why: The first true test decides; hour [[h]] gives [[if(h < 6, "Night", if(h < 14, "Morning", if(h < 22, "Afternoon", "Night")))]].

### A part's nominal size is [[n]] mm with tolerance ± [[t]] mm. It measures [[m]] mm. Pass or fail?
Given: n = one of 10, 20, 25, 50; t = one of 0.05, 0.1, 0.2; j = -6..6; e = j*0.05; m = round(n + e, 2)
- [x] [[if(abs(e) <= t + 0.0001, "PASS", "FAIL")]]
- [ ] [[if(abs(e) <= t + 0.0001, "FAIL", "PASS")]]
- [ ] It can't be decided without the part's weight
Why: The deviation is [[round(abs(e), 2)]] mm, [[if(abs(e) <= t + 0.0001, "within", "outside")]] ± [[t]].

### Demand is [[d]] units at [[r]] units/hour. What does the overtime code print?
Given: r = one of 50, 60, 80, 100; k = one of 6, 7, 8, 9, 10, 11; d = r*k
- [x] [[if(k > 8, "Overtime: " + (k - 8) + " h", "Fits in one shift")]]
- [ ] [[if(k > 8, "Fits in one shift", "Overtime: " + (k + 1) + " h")]]
- [ ] Overtime: [[k]] h
Why: [[d]] / [[r]] = [[k]] hours, which is [[if(k > 8, "more than", "not more than")]] 8.

### What does `[[a]] > [[b]] and [[c]] > [[b]]` give?
Given: a = 1..20; b = 1..20; c = 1..20
- [x] `[[if(a > b and c > b, "True", "False")]]`
- [ ] `[[if(a > b and c > b, "False", "True")]]`
- [ ] `[[if(a > b or c > b, "True", "False")]] (same as or)`
Why: [[a]] > [[b]] is [[if(a > b, "True", "False")]]; [[c]] > [[b]] is [[if(c > b, "True", "False")]]; `and` needs both.

### What does `abs(-0.03)` return?
- [x] `0.03`
- [ ] `-0.03`
- [ ] `0`
- [ ] `3`
Why: `abs` gives the size without the sign.

### How many branches of one if/elif/else chain run?
- [ ] All the true ones
- [x] At most one
- [ ] Exactly two
- [ ] None
Why: Python stops at the first true condition.

### When does `else` run?
- [x] When none of the earlier conditions was true
- [ ] Always
- [ ] Before the `if`
- [ ] Never
Why: It catches everything left.

### What does `or` need to be True?
- [ ] Both sides True
- [x] At least one side True
- [ ] Both sides False
- [ ] Exactly one side False
Why: One true side is enough.

### What marks the block that belongs to an `if`?
- [ ] Brackets
- [x] Indentation
- [ ] A semicolon
- [ ] The word `then`
Why: Indented lines belong to the `if`.

### What is a tolerance?
- [x] The allowed deviation from a nominal size
- [ ] The nominal size itself
- [ ] A type of loop
- [ ] The number of failed parts
Why: 25.00 ± 0.05 mm allows 0.05 either way.

### Why does the order of `elif` tests matter?
- [ ] Python sorts them anyway
- [x] Only the first true branch runs
- [ ] Later tests run first
- [ ] It doesn't matter
Why: A broad early test can hide later ones.

### What does `not True` give?
- [x] `False`
- [ ] `True`
- [ ] `None`
- [ ] An error
Why: `not` flips a boolean.

### Is `else` required after every `if`?
- [ ] Yes
- [x] No
- [ ] Only with numbers
- [ ] Only in loops
Why: An `if` can stand alone.

### Which expression checks that `x` is between 10 and 20 inclusive?
- [x] `10 <= x <= 20`
- [ ] `10 < x < 20`
- [ ] `x == 10 or 20`
- [ ] `x >= 20 and x <= 10`
Why: `<=` includes the ends.

### What does `x != 5` mean?
- [x] `x` is not equal to 5
- [ ] `x` is set to 5
- [ ] `x` is less than 5
- [ ] `x` is about 5
Why: `!=` is "not equal".

### What is wrong with `if x > 3` with no colon?
- [ ] Nothing
- [x] It is a syntax error; the condition line must end with `:`
- [ ] It runs twice
- [ ] It runs as `else`
Why: Python needs the colon to start the block.
