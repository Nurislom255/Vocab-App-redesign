---
title: Loops and simulating a line
word: loop
week: 6
topic: Loops
tier: full
minutes: 6
---
## Core idea

A **loop** repeats a block of code. With loops you can **simulate** a production line day by day: each pass of the loop is one day, and variables carry the stock, output and backlog from one day to the next.

## for loops and range

```python
for day in range(1, 6):      # days 1, 2, 3, 4, 5
    print("Day", day)
```

`range(a, b)` counts from `a` up to but **not including** `b`; `range(n)` is 0 … n−1; `range(a, b, step)` jumps by `step`.

Looping over a list visits each item:

```python
output = [410, 395, 430, 388]
total = 0
for units in output:
    total += units           # total = total + units
print(total / len(output))   # average 405.75
```

## Simulating a line

```python
stock = 0            # parts waiting between machines A and B
for day in range(1, 6):
    made_by_A = 120
    used_by_B = 100
    stock = stock + made_by_A - used_by_B
    print(day, stock)    # stock grows by 20 a day: 20, 40, ... 100
```

The **state** (stock) is updated every pass. Change the rates and rerun: that's a what-if experiment without touching the real line.

## while loops

`while` repeats as long as a condition is true, useful when you don't know how many passes are needed:

```python
backlog = 1000
days = 0
while backlog > 0:
    backlog -= 240        # units shipped per day
    days += 1
print(days)               # 5
```

Something inside must change the condition, or the loop never ends.

## Example

Machine A makes 120 a day; B uses 100 a day; the buffer holds 70. On which day does it overflow? Stock after day *d* is 20*d*: 20, 40, 60, 80 → day 4.

## Recap

- `for x in range(...)` or over a list; `range` stops before the end.
- Accumulators: initialise before, update inside.
- Simulation: one pass = one time step; variables hold the state.
- `while` for "until" problems; make sure the condition changes.

## Check yourself

### How many times does `for d in range(1, 6):` run?
- [ ] 6
- [x] 5
- [ ] 4
Why: 1, 2, 3, 4, 5; it stops before 6.

### In the simulation, why is `stock = 0` set before the loop?
- [x] So it starts once and carries over from day to day
- [ ] Python requires all variables to be 0
- [ ] To make the loop run faster
Why: Inside the loop it would reset every day.

## Final test

### A makes [[a]] per day and B uses [[b]] per day, starting with 0 in between. What is the stock after day [[n]]?
Given: a = 100..200 step 10; b = 80..190 step 10; n = 2..10
Require: a > b
- [x] [[(a - b)*n]]
- [ ] [[(a - b)*(n - 1)]]
- [ ] [[a*n]]
- [ ] [[(a + b)*n]]
Why: Stock grows by [[a - b]] per day: $[[a - b]] \times [[n]] = [[(a - b)*n]]$.

### A backlog of [[B]] units falls by [[s]] per day in a `while backlog > 0` loop. What is `days` at the end?
Given: B = 500..3000 step 100; s = one of 150, 200, 240, 250, 300, 400
- [x] [[ceil(B/s)]]
- [ ] [[floor(B/s)]]
- [ ] [[B - s]]
- [ ] [[ceil(B/s) + 1]]
Why: After [[ceil(B/s)]] days the backlog first drops to 0 or below; $[[B]] / [[s]] \approx [[round(B/s, 2)]]$, rounded up.

### What does this print?
```
total = 0
for units in [[[p]], [[q]], [[r]]]:
    total += units
print(total)
```
Given: p = 300..450; q = 300..450; r = 300..450
- [x] `[[p + q + r]]`
- [ ] `[[r]]`
- [ ] `[[(p + q + r)/3]]`
- [ ] `[[p]]`
Why: The accumulator adds each value: [[p + q + r]].

### A buffer holds [[cap]] parts. It gains [[g]] per day from 0. On which day does it first exceed the limit?
Given: g = 10..40 step 5; cap = 50..200 step 10
- [x] Day [[floor(cap/g) + 1]]
- [ ] Day [[floor(cap/g)]]
- [ ] Day [[ceil(cap/g) + 2]]
- [ ] Day [[cap - g]]
Why: After day d the stock is [[g]]d; it first exceeds [[cap]] when d = [[floor(cap/g) + 1]] ([[g*(floor(cap/g) + 1)]] parts).

### How many times does `print` run in `for i in range([[a]], [[b]], [[s]]):`?
Given: a = 0..4; s = 2..5; b = 15..30
- [x] [[ceil((b - a)/s)]]
- [ ] [[floor((b - a)/s) + 2]]
- [ ] [[b - a]]
- [ ] [[ceil((b - a)/s) - 1]]
Why: From [[a]] in steps of [[s]] up to, not including, [[b]]: [[ceil((b - a)/s)]] values.

### What does `range(4)` give?
- [x] 0, 1, 2, 3
- [ ] 1, 2, 3, 4
- [ ] 0, 1, 2, 3, 4
- [ ] 4
Why: It starts at 0 and stops before 4.

### What is the state in a simulation?
- [ ] The loop counter only
- [x] The variables that describe the system at each step, like stock or backlog
- [ ] The printed output
- [ ] The programming language
Why: State carries over from one step to the next.

### Why simulate a production line in code?
- [x] To test what-if changes without disturbing the real line
- [ ] Simulations are always exact
- [ ] Python requires it
- [ ] To replace all machines
Why: Experiments in code are cheap and safe.

### When is a `while` loop better than `for`?
- [ ] When you know the number of repeats
- [x] When you repeat until a condition changes and don't know how many passes
- [ ] Never
- [ ] Only for lists
Why: For example, until the backlog is cleared.

### What causes an infinite loop?
- [x] A `while` condition that never becomes false
- [ ] Using `range`
- [ ] Printing in a loop
- [ ] A list with many items
Why: Nothing changes the condition.

### What does `total += units` mean?
- [ ] `total = units`
- [x] `total = total + units`
- [ ] Compare total and units
- [ ] `units = total`
Why: It is a shortcut for adding to a variable.

### How do you get the average of a list `out` after summing in `total`?
- [x] `total / len(out)`
- [ ] `total * len(out)`
- [ ] `len(out) / total`
- [ ] `max(out)`
Why: Sum divided by count.

### What does `for units in output:` do?
- [x] Visits each value of the list in turn
- [ ] Counts the list
- [ ] Sorts the list
- [ ] Deletes items
Why: `units` takes each item once.

### What does `range(1, 10, 3)` give?
- [x] 1, 4, 7
- [ ] 1, 4, 7, 10
- [ ] 3, 6, 9
- [ ] 1, 3, 10
Why: Start 1, step 3, stop before 10.

### In the line simulation, what does one pass of the `for day` loop represent?
- [x] One day of production
- [ ] One unit
- [ ] One machine
- [ ] The whole year
Why: Each pass is one time step.
