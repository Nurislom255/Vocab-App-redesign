---
title: Lists and dictionaries
word: dictionary
week: 8
topic: Lists and dictionaries
tier: full
minutes: 6
---
## Core idea

A **list** keeps many values in order: a week of daily output. A **dictionary** stores **key–value pairs** so you can look a value up by name: the stock of each part number, the rate of each machine.

```python
output = [410, 395, 430, 388, 402]     # list
stock = {"P-101": 250, "P-102": 40}    # dictionary
print(output[0], stock["P-102"])       # 410 40
```

## Lists

- Index from 0: `output[0]` first, `output[-1]` last; `len(output)` items.
- Slice `output[1:3]` → items at 1 and 2 (`[395, 430]`).
- `append(x)` adds to the end; `sum`, `min`, `max`, `sorted`.
- `x in output` tests membership.

## Dictionaries

```python
rate = {"cutting": 60, "welding": 45, "painting": 80}   # units/hour
rate["welding"]            # 45
rate["drilling"] = 70      # add a new key
rate["cutting"] += 5       # update: 65
"painting" in rate         # True (checks keys)
len(rate)                  # 4
```

Keys are unique; a key that doesn't exist raises a `KeyError`. `rate.get("sanding", 0)` returns 0 instead of an error.

## Looping over a dictionary

```python
for station, r in rate.items():
    print(station, r)

slowest = min(rate, key=rate.get)      # key with the smallest value
```

`min(rate, key=rate.get)` finds the **bottleneck** station.

## Example: reorder check

```python
stock = {"P-101": 250, "P-102": 40, "P-103": 15}
reorder_point = 50
for part, qty in stock.items():
    if qty < reorder_point:
        print("Reorder", part)
# Reorder P-102
# Reorder P-103
```

## Recap

- Lists: ordered, indexed from 0, slices exclude the end.
- Dictionaries: key → value; `d[key]`, add or update by assigning.
- `.items()` gives key–value pairs to loop over.
- `.get(key, default)` avoids KeyError.

## Check yourself

### What is `rate["welding"]` in the example?
- [x] 45
- [ ] "welding"
- [ ] 60
Why: Look up the value stored under that key.

### What happens with `rate["sanding"]` if that key doesn't exist?
- [ ] It returns 0
- [x] A KeyError
- [ ] It returns None
Why: Use `.get` to avoid the error.

## Final test

### `rate = {"A": [[a]], "B": [[b]], "C": [[c]]}` (units/hour). What does `min(rate, key=rate.get)` return?
Given: a = 30..90; b = 30..90; c = 30..90
Require: a != b and b != c and a != c
- [x] `"[[if(a < b and a < c, "A", if(b < c, "B", "C"))]]"`
- [ ] `"[[if(a > b and a > c, "A", if(b > c, "B", "C"))]]"`
- [ ] `[[min(a, b, c)]]`
- [ ] `"A"` always
Why: It returns the key with the smallest value, [[min(a, b, c)]].

### `stock = {"P1": [[p]], "P2": [[q]], "P3": [[r]], "P4": [[s]]}` and the reorder point is [[k]]. How many parts are reordered?
Given: p = 0..200; q = 0..200; r = 0..200; s = 0..200; k = one of 25, 50, 75, 100
- [x] [[(p < k) + (q < k) + (r < k) + (s < k)]]
- [ ] [[4 - ((p < k) + (q < k) + (r < k) + (s < k))]]
- [ ] [[(p < k) + (q < k) + (r < k) + (s < k) + 4]]
Why: Count the parts with stock below [[k]].

### `output = [[[a]], [[b]], [[c]], [[d]], [[e]]]`. What is `sum(output[[[i]]:[[j]]])`?
Given: a = 300..450; b = 300..450; c = 300..450; d = 300..450; e = 300..450; i = 0..2; j = 3..5
- [x] [[pick(i, a, 0, 0) + pick(i, b, b, 0) + pick(i, c, c, c) + if(j > 3, d, 0) + if(j > 4, e, 0)]]
- [ ] [[a + b + c + d + e]]
- [ ] [[pick(i, a, b, c) + pick(j - 3, d, e, 0)]]
Why: The slice takes indices [[i]] up to [[j - 1]], then `sum` adds them.

### `r = {"cut": [[a]]}`. After `r["cut"] += [[b]]` and `r["weld"] = [[c]]`, what is `len(r)` and `r["cut"]`?
Given: a = 20..80; b = 1..20; c = 20..80
- [x] `2` and `[[a + b]]`
- [ ] `1` and `[[a + b]]`
- [ ] `2` and `[[a]]`
- [ ] `3` and `[[a + b + c]]`
Why: Updating keeps one "cut" key ([[a + b]]); adding "weld" makes 2 keys.

### `out = [[[a]], [[b]], [[c]], [[d]]]`. What is `out[-1] - out[0]`?
Given: a = 300..450; b = 300..450; c = 300..450; d = 300..450
- [x] [[d - a]]
- [ ] [[a - d]]
- [ ] [[max(a, b, c, d) - min(a, b, c, d) + 1000]]
- [ ] [[c - b]]
Why: `out[-1]` is the last ([[d]]) and `out[0]` the first ([[a]]).

### What is a dictionary?
- [x] A collection of key–value pairs looked up by key
- [ ] An ordered list of numbers only
- [ ] A text file
- [ ] A type of loop
Why: `{"P-101": 250}`.

### Can a dictionary have two identical keys?
- [ ] Yes
- [x] No; keys are unique
- [ ] Only for numbers
- [ ] Only for strings
Why: Assigning to an existing key replaces its value.

### What does `stock.get("X", 0)` return if "X" isn't a key?
- [x] 0
- [ ] A KeyError
- [ ] None always
- [ ] "X"
Why: The second argument is the default.

### What does `.items()` give?
- [ ] Only the keys
- [ ] Only the values
- [x] Key–value pairs
- [ ] The length
Why: Loop as `for k, v in d.items():`.

### What does `"painting" in rate` check?
- [x] Whether "painting" is a key
- [ ] Whether "painting" is a value
- [ ] The rate of painting
- [ ] Nothing
Why: `in` on a dictionary checks keys.

### What is the index of the first item in a list?
- [x] 0
- [ ] 1
- [ ] -1
- [ ] It depends on the list
Why: Python counts from 0.

### What does `append` do to a list?
- [ ] Removes the first item
- [x] Adds an item at the end
- [ ] Sorts it
- [ ] Empties it
Why: `output.append(415)`.

### When is a dictionary better than a list?
- [x] When you look values up by a name such as a part number
- [ ] When order is all that matters
- [ ] Never
- [ ] Only for numbers
Why: Lookup by key is direct.

### How do you add a new key "drilling" with value 70?
- [x] `rate["drilling"] = 70`
- [ ] `rate.append("drilling", 70)`
- [ ] `rate + {"drilling": 70}` always
- [ ] `rate[70] = "drilling"`
Why: Assigning to a new key adds it.

### What does `sorted([3, 1, 2])` return?
- [x] `[1, 2, 3]`
- [ ] `[3, 2, 1]`
- [ ] `3`
- [ ] `None`
Why: A new list, smallest first.
