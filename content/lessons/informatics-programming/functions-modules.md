---
title: Functions and modules
word: module
week: 6
topic: Functions and modules
tier: full
minutes: 8
---
## Core idea

A **function** packages steps under a name so you can reuse them, test them on their own and change them in one place. A **module** is a file of functions you can **import** into other programs. Python's huge set of **libraries** (modules written by others) is the main reason engineers use it.

## Defining functions

```python
def oee(availability, performance, quality):
    """Overall equipment effectiveness, 0-1."""
    return availability * performance * quality

print(oee(0.9, 0.95, 0.98))   # 0.8379
```

- `def` names the function; **parameters** go in brackets; `return` sends a result back (without it the function returns `None`).
- The text in triple quotes is a **docstring**: what the function does.
- **Default values**: `def cost(qty, unit=4.5):` lets callers skip `unit`.
- **Keyword arguments**: `cost(qty=100, unit=5)` makes calls clear.

## Scope

Variables created inside a function are **local**: they vanish when it returns and don't clash with names outside. Pass data in as arguments and get it out with `return`, rather than relying on global variables.

## Modules and imports

```python
import math
from statistics import mean, stdev
import pandas as pd
```

- Standard library (built in): `math`, `statistics`, `datetime`, `csv`, `json`, `pathlib`, `random`.
- Installed with `pip install ...`: `pandas` (tables), `numpy` (arrays), `matplotlib` (charts), `openpyxl` (Excel).
- Your own: put functions in `tools.py`, then `from tools import oee` in another file in the same folder.
- `if __name__ == "__main__":` runs code only when the file is run directly, not when imported.

## Good functions

Do one thing, have a clear name (a verb: `load_orders`, `calc_takt`), take inputs as parameters, return outputs, and are short enough to read at once. Test them with a known case: `assert round(oee(1, 1, 1), 3) == 1`.

## Example

```python
def takt_time(available_min, demand):
    return available_min * 60 / demand   # seconds per unit

takt_time(450, 900)   # 30.0
```

## Recap

- `def name(params):` … `return value`; docstrings; defaults; keyword arguments.
- Local scope; pass in, return out.
- `import module`, `from module import name`, `import x as y`; standard library vs pip packages.
- Your own modules; `if __name__ == "__main__":`.
- Small, single-purpose, tested functions.

## Check yourself

### What does a function return if it has no `return` statement?
- [x] `None`
- [ ] 0
- [ ] An error
Why: Python's "nothing" value.

### Where do you get `pandas`?
- [x] Install it with pip
- [ ] It's built into Python
- [ ] It's part of Excel
Why: It's a third-party library.

## Final test

### What does `oee([[a]], [[p]], [[q]])` return if it multiplies its three arguments?
Given: a = one of 0.8, 0.85, 0.9, 0.95; p = one of 0.8, 0.9, 0.95; q = one of 0.95, 0.98, 0.99
- [x] [[round(a*p*q, 4)]]
- [ ] [[round((a + p + q)/3, 4)]]
- [ ] [[round(a*p, 4)]]
- [ ] [[round(a + p + q, 2)]]
Why: [[a]] × [[p]] × [[q]].

### `def takt_time(available_min, demand): return available_min * 60 / demand`. What does `takt_time([[m]], [[d]])` return?
Given: m = one of 420, 450, 480, 900; d = one of 300, 450, 600, 900, 1200
- [x] [[round(m*60/d, 2)]]
- [ ] [[round(m/d, 3)]]
- [ ] [[round(d/(m*60), 4)]]
- [ ] [[round(m*d/60, 1)]]
Why: [[m]] × 60 ÷ [[d]] seconds per unit.

### `def cost(qty, unit=[[u]], setup=[[s]]): return setup + qty * unit`. What does `[[pick(t, "cost(" + q + ")", "cost(" + q + ", unit=" + u2 + ")", "cost(" + q + ", setup=0)")]]` return?
Given: u = one of 2.5, 4, 5; s = one of 50, 100, 150; q = 10..60; t = 0..2; u2 = one of 3, 6
- [x] [[pick(t, s + q*u, s + q*u2, q*u)]]
- [ ] [[pick(t, q*u, q*u2 + s + u, s + q*u)]]
- [ ] [[pick(t, s + u, s + u2, q + u)]]
Why: Unspecified arguments use their defaults.

### What does this print?
```
def scale(values, k):
    return [v * k for v in values]

r = scale([[[a]], [[b]], [[c]]], [[k]])
print(r[[[i]]])
```
Given: a = 2..9; b = 2..9; c = 2..9; k = 2..5; i = 0..2
- [x] `[[pick(i, a, b, c)*k]]`
- [ ] `[[pick(i, a, b, c)]]`
- [ ] `[[pick(i, b, c, a)*k]]`
- [ ] `[[(a + b + c)*k]]`
Why: Index [[i]] of the scaled list.

### What does this print?
```
x = [[x]]
def f(x):
    x = x + [[d]]
    return x * 2
y = f(x)
print(x, y)
```
Given: x = 1..20; d = 1..9
- [x] `[[x]] [[(x + d)*2]]`
- [ ] `[[x + d]] [[(x + d)*2]]`
- [ ] `[[x]] [[x*2]]`
- [ ] `[[x + d]] [[x*2 + d]]`
Why: The `x` inside the function is local; the outer `x` stays [[x]].

### What is a module?
- [x] A Python file of functions and variables you can import
- [ ] A single function
- [ ] A loop
- [ ] An Excel sheet
Why: e.g. `math`, or your own `tools.py`.

### What does `import pandas as pd` do?
- [x] Imports pandas and lets you refer to it as `pd`
- [ ] Installs pandas
- [ ] Renames the pandas file
- [ ] Imports only one function
Why: A short alias.

### What is a docstring?
- [x] A string right after `def` that describes the function
- [ ] A comment at the end of a file
- [ ] A variable name
- [ ] An error message
Why: Shown by `help()`.

### What are local variables?
- [x] Variables created inside a function that exist only during its call
- [ ] Variables shared by all files
- [ ] Variables in a module
- [ ] Constants
Why: They don't clash with outside names.

### What does `if __name__ == "__main__":` do?
- [x] Runs the block only when the file is run directly, not when imported
- [ ] Runs on import only
- [ ] Defines the main function automatically
- [ ] Imports a module
Why: Lets a file be both a module and a script.

### Which module is part of Python's standard library?
- [x] `statistics`
- [ ] `pandas`
- [ ] `openpyxl`
- [ ] `matplotlib`
Why: The others are installed with pip.

### Why prefer return values over global variables?
- [x] Functions stay independent, testable and easy to reuse
- [ ] Globals are faster
- [ ] Python forbids globals
- [ ] Returns use less memory
Why: Clear inputs and outputs.

### What is a keyword argument?
- [x] An argument passed by name, like `unit=5`
- [ ] A reserved Python word
- [ ] A default value
- [ ] A docstring
Why: Makes calls clear and order-independent.

### What does `assert` do in a quick test?
- [x] Raises an error if the condition is false
- [ ] Prints the result
- [ ] Imports a test module
- [ ] Returns a value
Why: Simple checks for known cases.

### What makes a good function name?
- [x] A verb phrase that says what it does, like `load_orders`
- [ ] A single letter
- [ ] A random number
- [ ] The author's name
Why: Readable code.
