---
title: Programming review: variables, conditions, loops
word: loop
week: 5
topic: Programming review
tier: full
minutes: 8
---
## Core idea

A spreadsheet is great for one table; a **program** is better when the same steps must run on many files, many times, or with logic too tangled for formulas. Python reads almost like English and runs the same everywhere. This lesson reviews the three building blocks: **variables**, **conditions** and **loops**.

## Variables and types

```python
part = "Bracket-A"     # str (text)
qty = 120              # int (whole number)
cycle_time = 42.5      # float (decimal), seconds
ok = True              # bool
```

- `=` assigns. Names are lowercase with underscores.
- `//` integer division, `%` remainder, `**` power: `125 // 12` is 10, `125 % 12` is 5.
- `int("42")`, `float("3.5")`, `str(7)` convert types; `input()` always returns text.
- f-strings format output: `f"{qty} parts in {qty*cycle_time/60:.1f} min"`.

## Conditions

```python
if temp > 80:
    status = "Stop"
elif temp > 70:
    status = "Warning"
else:
    status = "OK"
```

Comparison: `==`, `!=`, `<`, `<=`, `>`, `>=`. Combine with `and`, `or`, `not`. Indentation (4 spaces) marks the block. The first true branch wins.

## Loops

- `for` repeats over a sequence:

```python
total = 0
for q in [120, 95, 130]:
    total += q
```

- `range(n)` gives 0 … n−1; `range(a, b, s)` from a up to (not including) b in steps of s.
- `while` repeats while a condition holds; make sure something changes, or it never stops.
- `break` leaves a loop early; `continue` skips to the next pass.

## Python vs VBA

VBA (Visual Basic for Applications) is built into Excel and drives it directly: `For i = 1 To 10 ... Next i`, `If ... Then ... End If`. Python is more general and has better libraries for data; both can automate spreadsheets (week 7).

## Example

Count batches over a limit:

```python
weights = [498, 503, 510, 495, 507]
over = 0
for w in weights:
    if w > 505:
        over += 1
print(over)   # 2
```

## Recap

- Types: str, int, float, bool; `//`, `%`, `**`; convert with int/float/str.
- `if`/`elif`/`else`; first true branch wins; indentation matters.
- `for` over sequences and `range`; `while` with a changing condition; `break`, `continue`.
- VBA lives in Excel; Python is general-purpose.

## Check yourself

### What does `125 % 12` give?
- [x] 5
- [ ] 10
- [ ] 10.42
Why: The remainder after 10 × 12 = 120.

### What type does `input()` return?
- [x] Text (str)
- [ ] int
- [ ] float
Why: Convert it with int() or float().

## Final test

### What does `[[a]] // [[b]]` give, and what does `[[a]] % [[b]]` give?
Given: a = 50..300; b = 6..24
- [x] [[floor(a/b)]] and [[a - b*floor(a/b)]]
- [ ] [[round(a/b, 2)]] and [[a - b*floor(a/b)]]
- [ ] [[a - b*floor(a/b)]] and [[floor(a/b)]]
- [ ] [[ceil(a/b)]] and [[b - (a - b*floor(a/b))]]
Why: [[b]] × [[floor(a/b)]] = [[b*floor(a/b)]], remainder [[a - b*floor(a/b)]].

### What does this print?
```
temp = [[t]]
if temp > [[h]]:
    status = "Stop"
elif temp > [[w]]:
    status = "Warning"
else:
    status = "OK"
print(status, temp)
```
Given: t = 55..95; h = 80..85; w = 65..75
- [x] `[[if(t > h, "Stop", if(t > w, "Warning", "OK"))]] [[t]]`
- [ ] `[[if(t > h, "Warning", if(t > w, "OK", "Stop"))]] [[t]]`
- [ ] `[[if(t > h, "OK", if(t > w, "Stop", "Warning"))]] [[t]]`
Why: [[t]] is checked against [[h]] first, then [[w]].

### What does this print?
```
over = 0
for w in [[[a]], [[b]], [[c]], [[d]], [[e]]]:
    if w > [[lim]]:
        over += 1
print(over)
```
Given: a = 490..515; b = 490..515; c = 490..515; d = 490..515; e = 490..515; lim = 498..508
- [x] `[[if(a > lim, 1, 0) + if(b > lim, 1, 0) + if(c > lim, 1, 0) + if(d > lim, 1, 0) + if(e > lim, 1, 0)]]`
- [ ] `[[5 - (if(a > lim, 1, 0) + if(b > lim, 1, 0) + if(c > lim, 1, 0) + if(d > lim, 1, 0) + if(e > lim, 1, 0))]]`
- [ ] `[[if(a >= lim, 1, 0) + if(b >= lim, 1, 0) + if(c >= lim, 1, 0) + if(d >= lim, 1, 0) + if(e >= lim, 1, 0) + 1]]`
- [ ] `5`
Why: Count the values strictly above [[lim]].

### How many times does the loop body run in `for i in range([[a]], [[b]], [[s]]):`?
Given: a = 0..5; b = 20..40; s = 2..6
- [x] [[ceil((b - a)/s)]]
- [ ] [[floor((b - a)/s)]] + 1
- [ ] [[b - a]]
- [ ] [[ceil((b - a)/s) + 1]]
Why: From [[a]] in steps of [[s]] up to but not including [[b]].

### What does this print?
```
stock = [[s]]
days = 0
while stock > [[m]]:
    stock -= [[u]]
    days += 1
print(days)
```
Given: s = 200..500 step 10; m = 0..50 step 10; u = 15..45 step 5
- [x] `[[ceil((s - m)/u)]]`
- [ ] `[[floor((s - m)/u)]]`
- [ ] `[[ceil(s/u)]]`
- [ ] `[[ceil((s - m)/u) + 1]]`
Why: It stops once stock ≤ [[m]], after [[ceil((s - m)/u)]] withdrawals of [[u]].

### What does `==` do in Python?
- [x] Tests whether two values are equal
- [ ] Assigns a value
- [ ] Adds two values
- [ ] Compares types only
Why: `=` assigns.

### What marks the body of an `if` or loop in Python?
- [x] Indentation
- [ ] Curly braces
- [ ] The word `end`
- [ ] Semicolons
Why: Usually 4 spaces.

### What does `break` do?
- [x] Leaves the loop immediately
- [ ] Skips to the next pass
- [ ] Stops the program
- [ ] Pauses for input
Why: `continue` skips one pass.

### What is the danger of a `while` loop?
- [x] If the condition never becomes false, it runs forever
- [ ] It can only run once
- [ ] It can't use variables
- [ ] It's slower than `for`
Why: Something inside must change the condition.

### What does `f"{x:.1f}"` do?
- [x] Formats x with one decimal place
- [ ] Converts x to an integer
- [ ] Multiplies x by 1
- [ ] Rounds x to a whole number
Why: f-string format specifier.

### What is VBA?
- [x] A programming language built into Excel and other Office apps
- [ ] A Python library
- [ ] A spreadsheet function
- [ ] A database
Why: Visual Basic for Applications.

### What does `range(5)` produce?
- [x] 0, 1, 2, 3, 4
- [ ] 1, 2, 3, 4, 5
- [ ] 0 to 5
- [ ] 5 only
Why: Up to but not including 5.

### Which branch runs when several `elif` conditions are true?
- [x] Only the first true one
- [ ] All the true ones
- [ ] The last one
- [ ] None
Why: The chain stops at the first match.

### What does `int("42") + 1` give?
- [x] 43
- [ ] "421"
- [ ] An error
- [ ] 42.1
Why: The text is converted to a number first.

### When is a program better than a spreadsheet?
- [x] When the same steps must run on many files or many times
- [ ] For a single small table
- [ ] When no logic is needed
- [ ] Never
Why: Automation and complex logic.
