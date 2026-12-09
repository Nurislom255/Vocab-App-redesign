---
title: Conditional statements
word: conditional statement
week: 5
topic: Conditional statements
tier: full
minutes: 5
---
## Core idea

A **conditional statement** lets a program choose: run this block only *if* a condition is true. That's how software classifies a reading as normal, high or dangerous.

```python
hr = 115
if hr > 100:
    print("Tachycardia")     # runs only if hr > 100
print("Done")                # always runs
```

The indented lines (4 spaces) belong to the `if`. The colon `:` ends the condition line.

## if, elif, else

```python
if hr < 60:
    label = "Bradycardia"
elif hr <= 100:
    label = "Normal"
else:
    label = "Tachycardia"
```

Python tests the conditions **top to bottom** and runs only the **first** block whose condition is true. `else` catches everything left. Because earlier tests already failed, `elif hr <= 100` here means 60 ≤ hr ≤ 100.

## Combining conditions

`and`, `or`, `not` join tests: `if sys >= 140 or dia >= 90:`. Python also allows chained comparisons: `60 <= hr <= 100`.

## Example: blood pressure

A simplified adult classification (mmHg):

| Category | Systolic | | Diastolic |
|---|---|---|---|
| Normal | < 120 | and | < 80 |
| Elevated | 120–129 | and | < 80 |
| High | ≥ 130 | or | ≥ 80 |

```python
if sys >= 130 or dia >= 80:
    print("High")
elif sys >= 120:
    print("Elevated")
else:
    print("Normal")
```

Order matters: test the most serious case first, so a reading of 135/70 isn't caught as "Elevated".

## Recap

- `if condition:` then an indented block.
- `elif` and `else` give more branches; only the first true branch runs.
- Order the tests carefully.
- Combine with `and`, `or`, `not`, or chain `a <= x <= b`.

## Check yourself

### `hr = 55`. Which label does the if/elif/else above give?
- [x] Bradycardia
- [ ] Normal
- [ ] Tachycardia
Why: 55 < 60, so the first branch runs.

### How many branches of one if/elif/else chain can run?
- [x] At most one
- [ ] All the true ones
- [ ] Exactly two
Why: Python stops at the first true condition.

## Final test

### Using the heart-rate rule (< 60 Bradycardia, ≤ 100 Normal, else Tachycardia), what is the label for hr = [[h]]?
Given: h = 35..150
- [x] [[if(h < 60, "Bradycardia", if(h <= 100, "Normal", "Tachycardia"))]]
- [ ] [[if(h < 60, "Normal", if(h <= 100, "Tachycardia", "Bradycardia"))]]
- [ ] [[if(h < 60, "Tachycardia", if(h <= 100, "Bradycardia", "Normal"))]]
Why: [[h]] is [[if(h < 60, "below 60", if(h <= 100, "between 60 and 100", "above 100"))]].

### Using the blood-pressure code above, what is printed for [[s]]/[[d]] mmHg?
Given: s = 100..150; d = 60..95
- [x] [[if(s >= 130 or d >= 80, "High", if(s >= 120, "Elevated", "Normal"))]]
- [ ] [[if(s >= 130 or d >= 80, "Elevated", if(s >= 120, "Normal", "High"))]]
- [ ] [[if(s >= 130 or d >= 80, "Normal", if(s >= 120, "High", "Elevated"))]]
Why: Systolic [[s]] [[if(s >= 130, "≥ 130", "< 130")]], diastolic [[d]] [[if(d >= 80, "≥ 80", "< 80")]].

### What does this print when `t = [[t]]`?
```
if t >= 38:
    print("fever")
else:
    print("ok")
print("end")
```
Given: t = one of 36.5, 37.2, 37.9, 38, 38.4, 39.1
- [x] [[if(t >= 38, "fever end", "ok end")]]
- [ ] [[if(t >= 38, "ok end", "fever end")]]
- [ ] [[if(t >= 38, "fever", "ok")]]
- [ ] end
Why: [[t]] [[if(t >= 38, "≥ 38, so the if branch runs", "< 38, so the else branch runs")]]; then `end` always prints (each on its own line).

### What does `[[a]] <= x <= [[b]]` give when `x = [[x]]`?
Given: a = 10..30; b = 40..60; x = 0..70
- [x] `[[if(x >= a and x <= b, "True", "False")]]`
- [ ] `[[if(x >= a and x <= b, "False", "True")]]`
- [ ] `[[x]]`
Why: [[x]] is [[if(x >= a and x <= b, "inside", "outside")]] the range [[a]] to [[b]].

### What ends the condition line of an `if`?
- [ ] A semicolon
- [x] A colon
- [ ] A bracket
- [ ] Nothing
Why: `if hr > 100:`

### How does Python know which lines belong to an `if`?
- [ ] Curly braces
- [x] Indentation
- [ ] The word `end`
- [ ] Line numbers
Why: The indented block (usually 4 spaces) belongs to the `if`.

### When does the `else` block run?
- [x] When none of the earlier conditions is true
- [ ] Always
- [ ] When the first condition is true
- [ ] Never
Why: `else` catches what is left.

### What does `elif` mean?
- [ ] End the if
- [x] "Else if": test another condition if the earlier ones failed
- [ ] Repeat
- [ ] Print
Why: It adds another branch.

### Why test "High" before "Elevated" in the BP code?
- [x] So a high reading isn't caught by the milder test first
- [ ] Python requires alphabetical order
- [ ] It runs faster
- [ ] There is no reason
Why: Only the first true branch runs.

### Is `else` required after `if`?
- [ ] Yes, always
- [x] No, it is optional
- [ ] Only with `elif`
- [ ] Only for numbers
Why: An `if` alone is fine.

### What does `if not done:` run?
- [x] The block when `done` is False
- [ ] The block when `done` is True
- [ ] Nothing ever
- [ ] Both blocks
Why: `not` flips the value.

### Which condition means "systolic at least 140 or diastolic at least 90"?
- [ ] `sys > 140 and dia > 90`
- [x] `sys >= 140 or dia >= 90`
- [ ] `sys == 140 or dia == 90`
- [ ] `not sys >= 140`
Why: "At least" is `>=`, and either one is enough, so `or`.

### What happens to a line after the `if` block that isn't indented?
- [ ] It runs only if the condition is true
- [x] It always runs
- [ ] It never runs
- [ ] It causes an error
Why: It is outside the block.

### What does tachycardia mean?
- [x] A heart rate above normal (over 100 at rest)
- [ ] A heart rate below 60
- [ ] Normal heart rate
- [ ] High blood pressure
Why: Bradycardia is slow, tachycardia fast.

### Can an `if` be inside another `if`?
- [x] Yes; it is called nesting
- [ ] No
- [ ] Only inside `else`
- [ ] Only in Jupyter
Why: Each extra level is indented further.

### What is the value of `100 > 90 and 50 > 60`?
- [ ] True
- [x] False
- [ ] 100
- [ ] An error
Why: The second part is False, so `and` is False.
