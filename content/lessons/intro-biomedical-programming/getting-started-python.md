---
title: Getting started with Python
word: variable
week: 3
topic: Getting started with Python
tier: full
minutes: 5
---
## Core idea

Python is the language this course uses for biomedical data. You type instructions; Python runs them top to bottom. A **variable** is a name that refers to a value, so you can store a patient's heart rate once and use it many times.

```python
heart_rate = 72          # create a variable
print(heart_rate)        # 72
heart_rate = 80          # give it a new value
print("HR:", heart_rate) # HR: 80
```

## Running code

Install Python, then use **Jupyter** notebooks: each cell holds code, and running it shows the output right below. `print()` shows values; separate items with commas and Python puts a space between them.

## Data types

Every value has a **type**:

| Type | Example | Meaning |
|---|---|---|
| `int` | `72` | whole number (an **integer**) |
| `float` | `36.6` | number with a decimal point |
| `str` | `"Aisha"` | text (a **string**), in quotes |
| `bool` | `True` | `True` or `False` |

`type(36.6)` tells you the type: `<class 'float'>`.

## Naming rules

Names use letters, digits and `_`, can't start with a digit, and are case-sensitive (`Age` and `age` differ). Use clear names: `systolic` beats `s`.

## Example

```python
name = "Patient 7"
temp = 38.2
fever = True
print(name, temp, fever)   # Patient 7 38.2 True
```

Assignment copies the value on the right into the name on the left. `x = 5` then `y = x` then `x = 9`: `y` is still 5.

## Recap

- A variable is a name for a value; `=` assigns.
- Types: `int`, `float`, `str`, `bool`.
- `print(a, b)` shows values separated by a space.
- Reassigning a variable changes it from then on.

## Check yourself

### What is the type of `36.6`?
- [ ] `int`
- [x] `float`
- [ ] `str`
Why: It has a decimal point.

### Which name is not allowed?
- [ ] `heart_rate`
- [x] `2nd_reading`
- [ ] `reading2`
Why: Names can't start with a digit.

## Final test

### What does this print?
```
hr = [[a]]
hr = [[b]]
print(hr)
```
Given: a = 50..90; b = 91..140
- [x] `[[b]]`
- [ ] `[[a]]`
- [ ] `[[a]] [[b]]`
- [ ] `[[a + b]]`
Why: The second assignment replaces the value; `hr` is [[b]].

### What does this print?
```
x = [[a]]
y = x
x = [[b]]
print(y)
```
Given: a = 1..50; b = 51..99
- [x] `[[a]]`
- [ ] `[[b]]`
- [ ] `x`
- [ ] `[[a + b]]`
Why: `y` got the value [[a]]; changing `x` later doesn't change `y`.

### What does `print("HR:", [[a]])` show?
Given: a = 40..180
- [x] `HR: [[a]]`
- [ ] `"HR:" [[a]]`
- [ ] `HR: a`
- [ ] `HR`
Why: Items separated by commas are printed with one space between them, and quotes aren't shown.

### What is the type of `[[pick(t, "72", "36.6", "'72'", "True", "-5", "0.5")]]`?
Given: t = 0..5
- [x] `[[pick(t, "int", "float", "str", "bool", "int", "float")]]`
- [ ] `[[pick(t, "float", "int", "int", "str", "float", "int")]]`
- [ ] `[[pick(t, "str", "str", "float", "int", "str", "str")]]`
- [ ] `[[pick(t, "bool", "bool", "bool", "float", "bool", "bool")]]`
Why: [[pick(t, "Whole number", "Has a decimal point", "Quotes, single or double, make it text", "True/False is a bool", "Whole number, negative", "Has a decimal point")]].

### What is a variable?
- [x] A name that refers to a value
- [ ] A type of loop
- [ ] A Python error
- [ ] A file
Why: You store a value under a name and use the name later.

### What does `=` do in Python?
- [ ] Checks if two values are equal
- [x] Assigns the value on the right to the name on the left
- [ ] Prints a value
- [ ] Adds two numbers
Why: `=` is assignment.

### What is a string?
- [x] Text in quotes
- [ ] A whole number
- [ ] A True/False value
- [ ] A list of numbers
Why: `"Aisha"` is a `str`.

### What values can a `bool` hold?
- [ ] Any number
- [x] `True` or `False`
- [ ] Only 0
- [ ] Any text
Why: Booleans are the two truth values.

### Are `Age` and `age` the same variable?
- [ ] Yes
- [x] No; Python is case-sensitive
- [ ] Only in Jupyter
- [ ] Only for numbers
Why: Upper and lower case letters differ.

### What is Jupyter?
- [x] A notebook where you run code in cells and see the output below each
- [ ] A Python data type
- [ ] A medical device
- [ ] A kind of variable
Why: It is the common tool for data work in Python.

### What does `type(5)` return?
- [x] `<class 'int'>`
- [ ] `<class 'float'>`
- [ ] `5`
- [ ] `<class 'str'>`
Why: 5 is a whole number.

### In which order does Python run lines in a cell?
- [ ] Bottom to top
- [x] Top to bottom
- [ ] Randomly
- [ ] Shortest first
Why: Each line runs after the one above it.

### Which is the clearest variable name for systolic pressure?
- [ ] `s`
- [ ] `x1`
- [x] `systolic`
- [ ] `var`
Why: Clear names make code readable.

### What is an integer?
- [x] A whole number such as 72
- [ ] A number with decimals
- [ ] A piece of text
- [ ] True or False
Why: `int` holds whole numbers.

### What does `print(1, 2, 3)` show?
- [x] `1 2 3`
- [ ] `123`
- [ ] `1,2,3`
- [ ] `6`
Why: Commas in `print` become single spaces.

### Which of these is a valid variable name?
- [ ] `my-rate`
- [ ] `1rate`
- [x] `rate_1`
- [ ] `my rate`
Why: Letters, digits and underscores only, not starting with a digit.
