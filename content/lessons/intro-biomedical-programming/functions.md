---
title: Functions
word: function
week: 7
topic: Functions
tier: full
minutes: 5
---
## Core idea

A **function** is a named block of code that does one job. You **define** it once with `def` and **call** it whenever you need it. Functions make code modular: each piece is short, tested on its own and reused.

```python
def bmi(mass, height):          # parameters
    return mass / height ** 2   # send a result back

print(round(bmi(70, 1.75), 1))  # call with arguments → 22.9
```

## The parts

- `def`, the name, then **parameters** in brackets and a colon.
- The indented **body**.
- `return` ends the function and sends a **return value** back. Without `return`, the function returns `None`.

The values in a call are **arguments**: in `bmi(70, 1.75)`, 70 goes to `mass` and 1.75 to `height`, by position.

## Default and keyword arguments

```python
def dose(weight, mg_per_kg=5):
    return weight * mg_per_kg

dose(20)                  # 100, uses the default 5
dose(20, mg_per_kg=10)    # 200
```

## Local variables

Variables made inside a function are **local**: they exist only during that call and don't change variables outside with the same name.

## Example: modular code

```python
def celsius(f):
    return (f - 32) * 5 / 9

def has_fever(temp_c):
    return temp_c >= 38

print(has_fever(celsius(101.3)))   # 38.5 → True
```

The inner call runs first; its return value becomes the argument of the outer call.

## Recap

- `def name(params):` + indented body; `return` sends a value back.
- Arguments fill parameters by position or by name.
- Defaults make parameters optional.
- Local variables live only inside the call.

## Check yourself

### What does a function return if it has no `return` line?
- [ ] 0
- [x] `None`
- [ ] An error
Why: Python returns `None` by default.

### In `bmi(70, 1.75)`, what is 70?
- [x] An argument
- [ ] A parameter
- [ ] A return value
Why: Values passed in a call are arguments; `mass` is the parameter.

## Final test

### `def f(x): return [[a]] * x [[+b]]`. What is `f([[n]])`?
Given: a = 2..9; b = -9..9 not 0; n = 1..10
- [x] `[[a*n + b]]`
- [ ] `[[a*(n + b)]]`
- [ ] `[[a + n + b]]`
- [ ] `[[a*n]]`
Why: $[[a]] \times [[n]] [[+b]] = [[a*n + b]]$.

### Using `dose(weight, mg_per_kg=5)`, what is `dose([[w]])` and `dose([[w]], [[k]])`?
Given: w = 5..40; k = 2..12
Require: k != 5
- [x] `[[5*w]]` and `[[k*w]]`
- [ ] `[[w]]` and `[[k*w]]`
- [ ] `[[5*w]]` and `[[5*w]]`
- [ ] `[[k*w]]` and `[[5*w]]`
Why: Without a second argument the default 5 is used; with [[k]] it replaces the default.

### `def g(x): return x + [[a]]` and `def h(x): return x * [[k]]`. What is `h(g([[n]]))`?
Given: a = 1..9; k = 2..5; n = 1..9
- [x] `[[(n + a)*k]]`
- [ ] `[[n*k + a]]`
- [ ] `[[n + a]]`
- [ ] `[[n*k]]`
Why: Inner first: `g([[n]])` = [[n + a]], then `h([[n + a]])` = [[(n + a)*k]].

### `def celsius(f): return (f - 32) * 5 / 9`. What is `celsius([[F]])`?
Given: c = 0..45; F = c*9/5 + 32
- [x] `[[c]]` (shown as [[c]].0)
- [ ] `[[F - 32]]`
- [ ] `[[round(F*5/9, 1)]]`
- [ ] `[[F]]`
Why: $([[F]] - 32) \times 5 / 9 = [[c]]$.

### What does this print?
```
x = [[a]]
def change():
    x = [[b]]
change()
print(x)
```
Given: a = 1..50; b = 51..99
- [x] `[[a]]`
- [ ] `[[b]]`
- [ ] `None`
- [ ] An error
Why: The `x` inside the function is local; the outer `x` stays [[a]].

### Which keyword starts a function definition?
- [x] `def`
- [ ] `func`
- [ ] `function`
- [ ] `return`
Why: `def name(params):`

### What does `return` do?
- [ ] Prints a value
- [x] Ends the function and sends a value back to the caller
- [ ] Restarts the function
- [ ] Defines a variable
Why: Code after `return` in that call doesn't run.

### What is a parameter?
- [x] A name in the definition that receives a value when the function is called
- [ ] The value passed in a call
- [ ] The function's result
- [ ] A loop counter
Why: `mass` and `height` are parameters.

### Why write functions?
- [ ] They make code slower
- [x] To reuse code and keep programs modular and testable
- [ ] Python requires them
- [ ] To avoid variables
Why: One job, written once, called many times.

### What is a local variable?
- [x] A variable created inside a function, existing only during the call
- [ ] A variable used everywhere
- [ ] A constant
- [ ] A parameter default
Why: It doesn't affect variables outside.

### What is a default argument?
- [ ] An argument that is always ignored
- [x] A value a parameter takes when the caller doesn't give one
- [ ] The first argument
- [ ] The return value
Why: `mg_per_kg=5`.

### In `dose(20, mg_per_kg=10)`, what is `mg_per_kg=10` called?
- [x] A keyword argument
- [ ] A local variable
- [ ] A return value
- [ ] A loop
Why: The argument is passed by name.

### In a nested call like `f(g(x))`, which runs first?
- [ ] `f`
- [x] `g`
- [ ] Both at once
- [ ] Neither
Why: Python needs `g`'s result to call `f`.

### What does `print(has_fever(37.0))` show, with `has_fever` returning `temp_c >= 38`?
- [ ] `True`
- [x] `False`
- [ ] `37.0`
- [ ] `None`
Why: 37.0 is less than 38.

### What does `def f(x):` followed by `print(x)` (and no return) give for `y = f(3)`?
- [x] It prints 3, and `y` is `None`
- [ ] `y` is 3
- [ ] Nothing is printed
- [ ] An error
Why: Printing is not returning; with no `return`, the result is `None`.
