---
title: Getting started with Python
word: variable
week: 4
topic: Getting started with Python
tier: full
minutes: 6
---
## Core idea

Python lets an engineer turn a calculation done by hand into a few lines that can run on a whole day's data. A **variable** is a name for a value: store the cycle time once, then use it everywhere.

```python
cycle_time = 45          # seconds per unit
shift = 8 * 3600         # seconds in a shift
units = shift // cycle_time
print("Units per shift:", units)   # Units per shift: 640
```

Run code in **Jupyter** cells; the output appears below each cell. Lines run top to bottom.

## Types

| Type | Example | Use |
|---|---|---|
| `int` | `640` | counts |
| `float` | `0.85` | rates, times |
| `str` | `"Line A"` | names |
| `bool` | `True` | yes/no |

## Arithmetic

`+ - *`, `/` (always gives a float), `//` (whole-number division), `%` (remainder), `**` (power). Powers come first, then `* / // %`, then `+ -`; use brackets when unsure.

`1000 // 64` is 15 full boxes; `1000 % 64` is 40 parts left over.

## Input and output

```python
demand = int(input("Units ordered: "))
rate = float(input("Units per hour: "))
print("Hours needed:", demand / rate)
```

`input()` always returns **text**; convert it with `int()` or `float()` before doing maths. `print` separates its items with a space. `round(x, 2)` rounds to 2 decimals.

## Example

```python
planned = 480          # minutes
downtime = 60
run = planned - downtime
availability = run / planned
print(round(availability * 100, 1), "%")   # 87.5 %
```

## Recap

- Variables name values; `=` assigns.
- Types: `int`, `float`, `str`, `bool`.
- `/` float division, `//` whole, `%` remainder.
- `input()` gives text; convert before calculating.

## Check yourself

### What is `1000 // 64`?
- [x] 15
- [ ] 15.625
- [ ] 40
Why: `//` keeps only the whole part.

### What does `input()` return?
- [ ] An int
- [x] A string
- [ ] A float
Why: Always text, until you convert it.

## Final test

### A cycle time is [[c]] s. How many whole units does `[[h]] * 3600 // [[c]]` give?
Given: c = one of 20, 30, 40, 45, 50, 60, 75, 90; h = one of 7, 8
- [x] [[floor(h*3600/c)]]
- [ ] [[h*3600]]
- [ ] [[round(h*3600/c/60, 1)]]
- [ ] [[floor(h*60/c)]]
Why: $[[h]] \times 3600 = [[h*3600]]$ s; $[[h*3600]] // [[c]] = [[floor(h*3600/c)]]$.

### Parts are packed [[b]] per box. For [[n]] parts, what are `n // b` and `n % b`?
Given: n = 100..1000; b = one of 12, 24, 25, 48, 50, 64
- [x] `[[floor(n/b)]]` and `[[n % b]]`
- [ ] `[[n % b]]` and `[[floor(n/b)]]`
- [ ] `[[round(n/b, 2)]]` and `0`
- [ ] `[[floor(n/b) + 1]]` and `[[n % b]]`
Why: [[floor(n/b)]] full boxes, [[n % b]] parts left over.

### A shift plans [[p]] min with [[d]] min of downtime. What does `round((p - d) / p * 100, 1)` print?
Given: p = one of 420, 450, 480; d = 10..120 step 10
- [x] [[round((p - d)/p*100, 1)]]
- [ ] [[round(d/p*100, 1)]]
- [ ] [[p - d]]
- [ ] [[round((p - d)/d*100, 1)]]
Why: Run time [[p - d]] / [[p]] = [[round((p - d)/p*100, 1)]] %.

### What does this print?
```
x = [[a]]
y = x
x = x + [[b]]
print(x, y)
```
Given: a = 1..50; b = 1..50
- [x] `[[a + b]] [[a]]`
- [ ] `[[a + b]] [[a + b]]`
- [ ] `[[a]] [[a]]`
- [ ] `[[a]] [[a + b]]`
Why: `y` got [[a]]; only `x` changes afterwards.

### What is `[[a]] + [[b]] * [[c]] ** 2`?
Given: a = 1..9; b = 2..5; c = 2..5
- [x] `[[a + b*c^2]]`
- [ ] `[[(a + b)*c^2]]`
- [ ] `[[(a + b*c)^2]]`
- [ ] `[[a + 2*b*c]]`
Why: Power first ([[c^2]]), then × [[b]] = [[b*c^2]], then + [[a]].

### What is the type of `0.85`?
- [ ] `int`
- [x] `float`
- [ ] `str`
- [ ] `bool`
Why: It has a decimal point.

### What does `/` always return?
- [x] A float
- [ ] An int
- [ ] A string
- [ ] A bool
Why: `10 / 2` is `5.0`.

### What does `round(87.456, 1)` give?
- [ ] 87
- [x] 87.5
- [ ] 87.4
- [ ] 87.46
Why: One decimal place, rounded.

### What is `"Line" + "A"`?
- [x] `"LineA"`
- [ ] `"Line A"`
- [ ] An error
- [ ] `2`
Why: `+` joins strings with no space.

### Why convert `input()` with `int()`?
- [ ] To print it
- [x] So it can be used in arithmetic as a number
- [ ] To make it shorter
- [ ] It is never needed
Why: `"10" * 3` gives `"101010"`.

### What does `%` give?
- [x] The remainder after division
- [ ] A percentage
- [ ] Whole-number division
- [ ] A power
Why: `17 % 5` is 2.

### What does `print("Units:", 640)` show?
- [x] `Units: 640`
- [ ] `Units:640`
- [ ] `"Units:" 640`
- [ ] `640`
Why: Items are separated by one space.

### Which name is valid in Python?
- [ ] `cycle-time`
- [ ] `2line`
- [x] `cycle_time`
- [ ] `cycle time`
Why: Letters, digits and underscores; no leading digit.

### What value can a `bool` have?
- [ ] Any number
- [x] `True` or `False`
- [ ] Any text
- [ ] Only 1
Why: Booleans are truth values.

### What is `2 ** 3`?
- [ ] 6
- [x] 8
- [ ] 9
- [ ] 5
Why: `**` is a power: $2^3 = 8$.
