---
title: Functions and modular programs
word: function
week: 7
topic: Functions
tier: full
minutes: 5
---
## Core idea

A **function** packages one calculation under a name. You define it once with `def`, then **call** it wherever needed. A program built from small functions is **modular**: each piece is easy to read, test and reuse across projects.

```python
def units_per_shift(cycle_s, shift_h=8):
    return shift_h * 3600 // cycle_s

print(units_per_shift(45))        # 640
print(units_per_shift(45, 10))    # 800
```

## Parts of a function

- `def`, a name, **parameters** in brackets, a colon.
- An indented **body**.
- `return` sends a **return value** back and ends the call. Without it, the function returns `None`.

The values you pass in a call are **arguments**. They fill the parameters in order, or by name: `units_per_shift(shift_h=10, cycle_s=45)`.

**Default** parameters (`shift_h=8`) are used when the caller leaves them out.

## Local scope

Variables created inside a function are **local**: they exist only during that call. A function should take what it needs as parameters and give back its result with `return`, rather than reading or changing outside variables.

## Building a modular program

```python
def availability(planned, downtime):
    return (planned - downtime) / planned

def performance(ideal_cycle, count, run_time):
    return ideal_cycle * count / run_time

def quality(good, count):
    return good / count

a = availability(480, 60)            # 0.875
p = performance(1.0, 380, 420)       # ≈ 0.905
q = quality(370, 380)                # ≈ 0.974
print(round(a * p * q * 100, 1))     # 77.1
```

Each function does one job and can be checked on its own with known numbers.

## Example

`def cost(units, unit_cost, fixed=500): return fixed + units * unit_cost`. `cost(200, 3)` = 500 + 600 = 1100; `cost(200, 3, 0)` = 600.

## Recap

- `def name(params):`, body, `return value`.
- Arguments fill parameters by position or by name; defaults are optional.
- Locals live only inside the call.
- Small, single-purpose functions make programs modular.

## Check yourself

### What does a function without `return` give back?
- [ ] 0
- [x] `None`
- [ ] Its last variable
Why: Python returns `None` by default.

### What is `units_per_shift(60)` with the definition above?
- [x] 480
- [ ] 60
- [ ] 8
Why: 8 × 3600 // 60 = 480.

## Final test

### `def cost(units, unit_cost, fixed=[[F]]): return fixed + units * unit_cost`. What is `cost([[u]], [[c]])`?
Given: F = 100..1000 step 100; u = 10..500 step 10; c = 2..20
- [x] [[F + u*c]]
- [ ] [[u*c]]
- [ ] [[(F + u)*c]]
- [ ] [[F + u + c]]
Why: Default fixed cost [[F]] + [[u]] × [[c]] = [[F + u*c]].

### Using `units_per_shift(cycle_s, shift_h=8)`, what is `units_per_shift([[c]], [[h]])`?
Given: c = one of 20, 30, 40, 45, 60, 90; h = one of 6, 7, 10, 12
- [x] [[floor(h*3600/c)]]
- [ ] [[floor(8*3600/c)]]
- [ ] [[floor(h*60/c)]]
- [ ] [[h*c]]
Why: $[[h]] \times 3600 // [[c]] = [[floor(h*3600/c)]]$.

### `availability(planned, downtime)` returns `(planned - downtime) / planned`. What is `availability([[p]], [[d]])`?
Given: p = one of 400, 480, 500; d = 20..100 step 20
- [x] [[(p - d)/p]]
- [ ] [[d/p]]
- [ ] [[p - d]]
- [ ] [[(p - d)/d]]
Why: $([[p]] - [[d]]) / [[p]] = [[(p - d)/p]]$.

### `def f(x): return x * [[k]]` and `def g(x): return x - [[a]]`. What is `f(g([[n]]))`?
Given: k = 2..6; a = 1..9; n = 10..30
- [x] [[(n - a)*k]]
- [ ] [[n*k - a]]
- [ ] [[n - a]]
- [ ] [[n*k]]
Why: Inner first: g([[n]]) = [[n - a]], then × [[k]] = [[(n - a)*k]].

### What does this print?
```
rate = [[a]]
def change(rate):
    rate = rate * 2
    return rate
new = change(rate)
print(rate, new)
```
Given: a = 10..60
- [x] `[[a]] [[2*a]]`
- [ ] `[[2*a]] [[2*a]]`
- [ ] `[[a]] [[a]]`
- [ ] `[[2*a]] [[a]]`
Why: The parameter is local; the outer `rate` stays [[a]], and the returned value is [[2*a]].

### What keyword starts a function definition?
- [x] `def`
- [ ] `function`
- [ ] `return`
- [ ] `call`
Why: `def name(params):`

### What does `return` do?
- [ ] Prints the result
- [x] Sends a value back to the caller and ends the call
- [ ] Repeats the function
- [ ] Defines a variable
Why: Code after it in that call doesn't run.

### What is a default parameter?
- [x] A parameter with a value used when the caller doesn't give one
- [ ] The first parameter
- [ ] A parameter that can't be changed
- [ ] The return value
Why: `shift_h=8`.

### What is a modular program?
- [ ] One very long function
- [x] A program built from small, single-purpose functions
- [ ] A program with no functions
- [ ] A program with many global variables
Why: Each piece can be read and tested alone.

### What are arguments?
- [x] The values passed to a function when it is called
- [ ] The names in the definition
- [ ] Errors in a function
- [ ] Return values
Why: Parameters receive the arguments.

### Can arguments be given by name?
- [x] Yes, like `units_per_shift(shift_h=10, cycle_s=45)`
- [ ] No, only by position
- [ ] Only for the first parameter
- [ ] Only in loops
Why: Keyword arguments can be in any order.

### Where does a local variable exist?
- [ ] Everywhere in the program
- [x] Only inside the function call that created it
- [ ] Only in loops
- [ ] Only in the first line
Why: It disappears when the call ends.

### How should a function get the data it needs?
- [x] Through its parameters
- [ ] By changing global variables
- [ ] By asking with `input()` every time
- [ ] It doesn't need data
Why: Parameters make functions reusable and testable.

### How can you check a function is correct?
- [ ] Trust it
- [x] Call it with inputs whose answer you already know
- [ ] Make it longer
- [ ] Remove its return
Why: Known cases reveal mistakes.

### In `print(f(3))`, which runs first?
- [x] `f(3)`
- [ ] `print`
- [ ] Both together
- [ ] Neither
Why: `print` needs the value first.
