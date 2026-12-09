---
title: Loops
word: loop
week: 6
topic: Loops
tier: full
minutes: 6
---
## Core idea

A **loop** repeats a block. To **iterate** means to go through items one by one. Loops let a few lines handle 10 or 10 million patient readings.

## for loops

```python
readings = [72, 75, 90, 68]
for hr in readings:      # hr takes each value in turn
    print(hr)
```

`range` gives a sequence of whole numbers: `range(5)` is 0, 1, 2, 3, 4; `range(2, 6)` is 2, 3, 4, 5; `range(0, 10, 3)` is 0, 3, 6, 9. The end value is **not** included.

## Simple statistics with a loop

```python
total = 0
count = 0
highest = readings[0]
for hr in readings:
    total = total + hr        # running sum
    count = count + 1
    if hr > highest:
        highest = hr
print(total / count, highest)   # 76.25 90
```

The pattern: start an **accumulator** before the loop, update it inside, use it after.

## while loops

A `while` loop repeats as long as its condition is true:

```python
dose = 100
hours = 0
while dose > 25:          # half-life of 4 hours
    dose = dose / 2
    hours = hours + 4
print(hours)              # 8
```

Something inside must change the condition, or the loop never ends (an **infinite loop**).

## Example

Count abnormal readings:

```python
abnormal = 0
for hr in [55, 72, 104, 99, 120]:
    if hr < 60 or hr > 100:
        abnormal += 1      # same as abnormal = abnormal + 1
print(abnormal)            # 3
```

## Recap

- `for x in sequence:` visits each item.
- `range(a, b, step)` stops before `b`.
- Accumulators: set before, update inside, use after.
- `while condition:` repeats until the condition is false; make sure it changes.

## Check yourself

### What numbers does `range(3)` give?
- [x] 0, 1, 2
- [ ] 1, 2, 3
- [ ] 0, 1, 2, 3
Why: It starts at 0 and stops before 3.

### What causes an infinite loop?
- [ ] Using `for`
- [x] A `while` condition that never becomes false
- [ ] Printing inside a loop
Why: Nothing changes the condition, so it repeats forever.

## Final test

### What does this print?
```
total = 0
for i in range([[n]]):
    total += i
print(total)
```
Given: n = 3..12
- [x] `[[n*(n - 1)/2]]`
- [ ] `[[n*(n + 1)/2]]`
- [ ] `[[n]]`
- [ ] `[[n - 1]]`
Why: It adds 0 + 1 + … + [[n - 1]] = [[n*(n - 1)/2]]; `range([[n]])` stops before [[n]].

### How many times does `print` run in `for i in range([[a]], [[b]], [[s]]):`?
Given: a = 0..5; s = 1..3; b = 10..20
- [x] [[ceil((b - a)/s)]]
- [ ] [[floor((b - a)/s) + 1]]
- [ ] [[b - a]]
- [ ] [[ceil((b - a)/s) - 1]]
Why: Values start at [[a]], step [[s]], stop before [[b]]: [[ceil((b - a)/s)]] values.

### A dose of [[d]] mg halves every [[h]] hours. The loop `while dose > [[lim]]:` halves it and adds [[h]] to `hours`. What is `hours` at the end?
Given: k = 1..4; lim = one of 10, 20, 25; d = lim*2^k; h = 2..8
- [x] [[k*h]]
- [ ] [[(k + 1)*h]]
- [ ] [[k]]
- [ ] [[(k - 1)*h]]
Why: [[d]] needs [[k]] halvings to reach [[lim]]; the loop stops when `dose > [[lim]]` is false. $[[k]] \times [[h]] = [[k*h]]$ hours.

### Readings: [[a]], [[b]], [[c]], [[d]]. The loop counts values below 60 or above 100. What is printed?
Given: a = 40..130; b = 40..130; c = 40..130; d = 40..130
- [x] `[[(a < 60 or a > 100) + (b < 60 or b > 100) + (c < 60 or c > 100) + (d < 60 or d > 100)]]`
- [ ] `[[4 - ((a < 60 or a > 100) + (b < 60 or b > 100) + (c < 60 or c > 100) + (d < 60 or d > 100))]]`
- [ ] `[[(a > 100) + (b > 100) + (c > 100) + (d > 100) + 5]]`
Why: Check each value against both limits and count the ones outside 60–100.

### The "highest" loop runs over [[a]], [[b]], [[c]], starting with `highest = [[a]]`. What is printed?
Given: a = 50..120; b = 50..120; c = 50..120
Require: a != b or b != c
- [x] `[[max(a, b, c)]]`
- [ ] `[[min(a, b, c)]]`
- [ ] `[[a + b + c]]`
Why: `highest` is replaced each time a bigger value appears: [[max(a, b, c)]].

### What does "iterate" mean?
- [x] Go through items one by one
- [ ] Stop a program
- [ ] Convert a type
- [ ] Define a function
Why: A for loop iterates over a sequence.

### What is an accumulator?
- [ ] A type of loop
- [x] A variable that collects a running result, such as a total
- [ ] A list of numbers
- [ ] An error
Why: Set before the loop, updated inside.

### What does `x += 1` do?
- [x] Adds 1 to `x`
- [ ] Sets `x` to 1
- [ ] Compares `x` with 1
- [ ] Prints `x`
Why: It is shorthand for `x = x + 1`.

### What does `range(2, 6)` give?
- [ ] 2, 3, 4, 5, 6
- [x] 2, 3, 4, 5
- [ ] 3, 4, 5, 6
- [ ] 2, 6
Why: The end value is not included.

### When should you use a `while` loop rather than `for`?
- [x] When you don't know in advance how many repeats are needed
- [ ] Always
- [ ] Never
- [ ] Only with lists
Why: It repeats until a condition changes, like a dose falling below a limit.

### To compute an average with a loop, what two things do you track?
- [ ] The first and last values
- [x] The total and the count
- [ ] The highest and the lowest
- [ ] Nothing; loops can't average
Why: average = total / count.

### Where should `total = 0` go when summing in a loop?
- [x] Before the loop
- [ ] Inside the loop
- [ ] After the loop
- [ ] It isn't needed
Why: Inside, it would reset on every pass.

### What does `range(0, 10, 3)` give?
- [ ] 0, 3, 6, 9, 12
- [x] 0, 3, 6, 9
- [ ] 3, 6, 9
- [ ] 0, 10, 3
Why: Start 0, step 3, stop before 10.

### In `for hr in readings:`, what is `hr`?
- [x] Each value of the list in turn
- [ ] The length of the list
- [ ] The whole list
- [ ] An index number
Why: The loop variable takes one item per pass.

### What does `for i in range(4): print("x")` print?
- [x] `x` four times
- [ ] `x` three times
- [ ] `x` five times
- [ ] Nothing
Why: `range(4)` has four values: 0, 1, 2, 3.
