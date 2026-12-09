---
title: Operators and input
word: operator
week: 4
topic: Operators and input
tier: full
minutes: 6
---
## Core idea

An **operator** combines values: `+ - * /` for arithmetic, `<` `==` for comparisons, `and` `or` `not` for logic. With **input** you can ask the user for values, and with **type conversion** you turn the typed text into numbers. Together they make small medical calculators.

## Arithmetic

| Operator | Meaning | `7 ? 2` |
|---|---|---|
| `+ - *` | add, subtract, multiply | 9, 5, 14 |
| `/` | divide (always a float) | 3.5 |
| `//` | whole-number division | 3 |
| `%` | remainder | 1 |
| `**` | power | 49 |

Order: `**` first, then `* / // %`, then `+ -`. Use brackets to be clear.

## Comparisons and logic

`==` (equal), `!=`, `<`, `<=`, `>`, `>=` give `True` or `False`. `and` is true only if both sides are; `or` if at least one is; `not` flips.

## Input and type conversion

`input()` always returns a **string**. Convert it before doing maths:

```python
weight = float(input("Weight in kg: "))
height = float(input("Height in m: "))
```

`int("72")` → 72, `float("1.75")` → 1.75, `str(72)` → `"72"`. Adding strings joins them: `"7" + "2"` is `"72"`, not 9.

## Example: BMI and dosage

**Body mass index**: $BMI = \dfrac{\text{mass (kg)}}{\text{height (m)}^2}$.

```python
bmi = weight / height ** 2
print(round(bmi, 1))         # 70 kg, 1.75 m → 22.9
```

A drug **dosage** of 5 mg per kg for a 20 kg child: `dose = 5 * 20` → 100 mg. Tablets of 30 mg: `100 // 30` = 3 whole tablets, `100 % 30` = 10 mg left over.

## Recap

- `/` gives a float; `//` whole division; `%` remainder; `**` power.
- Comparisons give `True`/`False`; combine with `and`, `or`, `not`.
- `input()` returns text; convert with `int()` or `float()`.
- BMI = mass / height².

## Check yourself

### What is `17 // 5`?
- [x] `3`
- [ ] `3.4`
- [ ] `2`
Why: `//` keeps the whole part of the division.

### What type does `input()` return?
- [ ] `int`
- [ ] `float`
- [x] `str`
Why: Typed input is always text until you convert it.

## Final test

### What is `[[a]] // [[b]]` and `[[a]] % [[b]]`?
Given: a = 20..99; b = 3..9
- [x] `[[floor(a/b)]]` and `[[a % b]]`
- [ ] `[[a % b]]` and `[[floor(a/b)]]`
- [ ] `[[round(a/b, 2)]]` and `[[a % b]]`
- [ ] `[[floor(a/b)]]` and `0`
Why: [[b]] goes into [[a]] [[floor(a/b)]] whole times, leaving [[a % b]].

### A patient weighs [[m]] kg and is [[h]] m tall. What is the BMI, rounded to 1 decimal?
Given: m = 45..110; h = one of 1.5, 1.6, 1.7, 1.8, 1.9
- [x] [[round(m/h^2, 1)]]
- [ ] [[round(m/h, 1)]]
- [ ] [[round(m*h^2, 1)]]
- [ ] [[round(m/(2*h), 1)]]
Why: $BMI = [[m]] / [[h]]^2 = [[m]] / [[round(h^2, 2)]] \approx [[round(m/h^2, 1)]]$.

### A drug is dosed at [[d]] mg per kg. A child weighs [[w]] kg. How many mg is the dose?
Given: d = 2..15; w = 8..40
- [x] [[d*w]] mg
- [ ] [[d + w]] mg
- [ ] [[round(w/d, 1)]] mg
- [ ] [[d*w*10]] mg
Why: $[[d]] \times [[w]] = [[d*w]]$ mg.

### What does `print("[[a]]" + "[[b]]")` show?
Given: a = 1..9; b = 1..9
- [x] `[[a]][[b]]`
- [ ] `[[a + b]]`
- [ ] `[[a*b]]`
- [ ] An error
Why: Both are strings, so `+` joins them.

### What is `[[a]] ** 2 + [[b]] * [[c]]`?
Given: a = 2..9; b = 2..9; c = 2..9
- [x] `[[a^2 + b*c]]`
- [ ] `[[(a^2 + b)*c]]`
- [ ] `[[2*a + b*c]]`
- [ ] `[[a*2 + b + c]]`
Why: Power first ([[a^2]]), then multiplication ([[b*c]]), then addition.

### What does `hr > [[lo]] and hr < [[hi]]` give when `hr = [[h]]`?
Given: lo = 50..60; hi = 95..105; h = 40..120
- [x] `[[if(h > lo and h < hi, "True", "False")]]`
- [ ] `[[if(h > lo and h < hi, "False", "True")]]`
- [ ] `[[h]]`
Why: `and` needs both: [[h]] > [[lo]] is [[if(h > lo, "True", "False")]], [[h]] < [[hi]] is [[if(h < hi, "True", "False")]].

### What does `/` always return in Python 3?
- [x] A float
- [ ] An int
- [ ] A string
- [ ] A bool
Why: `6 / 3` is `2.0`.

### What does `%` give?
- [ ] The percentage
- [x] The remainder of a division
- [ ] The power
- [ ] The whole-number division
Why: `7 % 2` is 1.

### What does `float("1.75")` return?
- [x] The number 1.75
- [ ] The text "1.75"
- [ ] An error
- [ ] 2
Why: It converts text to a decimal number.

### What does `==` do?
- [ ] Assigns a value
- [x] Checks whether two values are equal
- [ ] Adds two values
- [ ] Prints a value
Why: `=` assigns, `==` compares.

### When is `a or b` True?
- [ ] Only when both are True
- [x] When at least one is True
- [ ] Only when both are False
- [ ] Never
Why: `or` needs just one.

### What does `not True` give?
- [x] `False`
- [ ] `True`
- [ ] `0.5`
- [ ] An error
Why: `not` flips a boolean.

### Why must you convert `input()` before calculating?
- [ ] Python forbids input
- [x] Input is text, and text can't be used in arithmetic like a number
- [ ] Input is always zero
- [ ] To make it faster
Why: `"70" * 2` gives `"7070"`, not 140.

### What is the formula for BMI?
- [x] Mass in kg divided by height in metres squared
- [ ] Height divided by mass
- [ ] Mass times height
- [ ] Mass divided by age
Why: $BMI = m / h^2$.

### What is `2 ** 3`?
- [ ] 6
- [x] 8
- [ ] 5
- [ ] 9
Why: `**` is power: $2^3 = 8$.

### What does `str(72)` return?
- [x] The text "72"
- [ ] The number 72
- [ ] 72.0
- [ ] True
Why: `str()` turns a value into text.
