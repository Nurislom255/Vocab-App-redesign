---
title: Data structures for production data
word: dictionary
week: 9
topic: Data structures
tier: full
minutes: 9
---
## Core idea

Real data comes in collections: a day's orders, a machine's readings, a stock list. Python's built-in **data structures** hold them: **lists** for ordered sequences, **dictionaries** for lookups by key, **tuples** for fixed records and **sets** for unique items. A table of production data is naturally a **list of dictionaries**, one per row.

## Lists

```python
cycle = [42, 45, 41, 47]
cycle.append(44)          # add to the end
cycle[0]                  # 42 (first)
cycle[-1]                 # 44 (last)
cycle[1:3]                # [45, 41] (slice: from 1 up to 3)
len(cycle), sum(cycle), max(cycle)
sorted(cycle)             # new sorted list
```

**List comprehensions** build lists in one line: `[t for t in cycle if t > 44]`.

## Dictionaries

```python
stock = {"bolt": 1200, "nut": 950, "washer": 3000}
stock["nut"]              # 950
stock["pin"] = 400        # add a key
stock.get("gear", 0)      # 0 if missing (no error)
for part, qty in stock.items():
    ...
```

Keys are unique; looking up a key is fast however big the dict is. Counting is a classic use:

```python
counts = {}
for d in defects:
    counts[d] = counts.get(d, 0) + 1
```

## Tuples and sets

- **Tuple**: `(x, y, z)` coordinates, can't be changed after creation.
- **Set**: `{"A", "B"}`, unique items, fast membership tests (`"A" in s`), and set operations: `a & b` (in both), `a | b` (either), `a - b` (in a not b). Duplicates vanish: `len(set(ids))` counts distinct IDs.

## Tables as lists of dictionaries

```python
orders = [
    {"id": 1, "line": "L1", "qty": 120},
    {"id": 2, "line": "L2", "qty": 80},
]
total_L1 = sum(o["qty"] for o in orders if o["line"] == "L1")
by_line = {}
for o in orders:
    by_line[o["line"]] = by_line.get(o["line"], 0) + o["qty"]
```

This is exactly what `csv.DictReader` (week 10) produces, and what pandas DataFrames do faster for big data.

## Example

`sorted(orders, key=lambda o: o["qty"], reverse=True)[0]` gives the largest order.

## Recap

- Lists: ordered; index from 0; negative from the end; slices `[a:b]` exclude b; comprehensions.
- Dicts: key → value; `get` with default; `.items()`; counting pattern.
- Tuples: fixed; sets: unique, fast `in`, `& | -`.
- Tables = lists of dicts; group with a dict of totals.

## Check yourself

### What does `cycle[-1]` return?
- [x] The last item
- [ ] The first item
- [ ] An error
Why: Negative indexes count from the end.

### What does `stock.get("gear", 0)` return if "gear" isn't a key?
- [x] 0
- [ ] An error
- [ ] None always
Why: The default value.

## Final test

### `x = [[[a]], [[b]], [[c]], [[d]], [[e]]]`. What is `x[[[i]]:[[j]]]`?
Given: a = 10..99; b = 10..99; c = 10..99; d = 10..99; e = 10..99; i = 0..2; j = 3..4
- [x] `[[pick(i, if(j == 3, "[" + a + ", " + b + ", " + c + "]", "[" + a + ", " + b + ", " + c + ", " + d + "]"), if(j == 3, "[" + b + ", " + c + "]", "[" + b + ", " + c + ", " + d + "]"), if(j == 3, "[" + c + "]", "[" + c + ", " + d + "]"))]]`
- [ ] `[[pick(i, if(j == 3, "[" + a + ", " + b + ", " + c + ", " + d + "]", "[" + a + ", " + b + ", " + c + ", " + d + ", " + e + "]"), if(j == 3, "[" + b + ", " + c + ", " + d + "]", "[" + b + ", " + c + ", " + d + ", " + e + "]"), if(j == 3, "[" + c + ", " + d + "]", "[" + c + ", " + d + ", " + e + "]"))]]`
- [ ] `[[pick(i, if(j == 3, "[" + b + ", " + c + "]", "[" + b + ", " + c + ", " + d + "]"), if(j == 3, "[" + c + "]", "[" + c + ", " + d + "]"), if(j == 3, "[" + d + "]", "[" + d + ", " + e + "]"))]]`
Why: From index [[i]] up to but not including [[j]].

### What does this print?
```
stock = {"bolt": [[b]], "nut": [[n]]}
stock["nut"] -= [[u]]
stock["pin"] = stock.get("pin", 0) + [[p]]
print(sum(stock.values()))
```
Given: b = 100..900; n = 100..900; u = 10..90; p = 10..90
- [x] `[[b + n - u + p]]`
- [ ] `[[b + n - u]]`
- [ ] `[[b + n + p]]`
- [ ] `[[b + n]]`
Why: [[b]] + ([[n]] − [[u]]) + [[p]].

### What does this print?
```
defects = ["scratch"] * [[x]] + ["dent"] * [[y]] + ["scratch"] * [[z]]
counts = {}
for d in defects:
    counts[d] = counts.get(d, 0) + 1
print(counts["scratch"], len(counts))
```
Given: x = 1..9; y = 1..9; z = 1..9
- [x] `[[x + z]] 2`
- [ ] `[[x]] 2`
- [ ] `[[x + z]] [[x + y + z]]`
- [ ] `[[z]] 3`
Why: "scratch" appears [[x]] + [[z]] times; there are 2 distinct keys.

### Orders: L1 has [[a]] and [[b]] units, L2 has [[c]] units, L3 has [[d]] and [[e]] units. After the `by_line` grouping loop, what is `by_line["[[pick(t, "L1", "L2", "L3")]]"]`?
Given: a = 10..200; b = 10..200; c = 10..200; d = 10..200; e = 10..200; t = 0..2
- [x] [[pick(t, a + b, c, d + e)]]
- [ ] [[pick(t, a, c + d, d)]]
- [ ] [[a + b + c + d + e]]
- [ ] [[pick(t, b, b + c, e)]]
Why: The totals add every order of that line.

### `ids = [[pick(t, "[3, 5, 3, 7, 5, 3]", "[1, 2, 2, 2, 9]", "[4, 4, 4, 4]", "[8, 1, 6, 1, 8, 2, 6]")]]`. What is `len(set(ids))`?
Given: t = 0..3
- [x] [[pick(t, 3, 3, 1, 4)]]
- [ ] [[pick(t, 6, 5, 4, 7)]]
- [ ] [[pick(t, 2, 4, 0, 3)]]
Why: A set keeps one copy of each value.

### What does `cycle.append(44)` do?
- [x] Adds 44 to the end of the list
- [ ] Adds 44 to the start
- [ ] Replaces the first item
- [ ] Sorts the list
Why: Lists grow at the end.

### Why use a dictionary instead of a list for stock levels?
- [x] You can look up a part's quantity directly by its name
- [ ] Dictionaries are always sorted
- [ ] Lists can't store numbers
- [ ] Dictionaries use less memory always
Why: Fast key lookup.

### What is a tuple?
- [x] An ordered collection that can't be changed after creation
- [ ] A changeable list
- [ ] A key-value store
- [ ] A set of unique items
Why: Good for fixed records like coordinates.

### What does `a & b` give for two sets?
- [x] Items in both sets
- [ ] Items in either set
- [ ] Items only in a
- [ ] The sizes added
Why: Intersection.

### What does `[t for t in cycle if t > 44]` produce?
- [x] A new list of the values above 44
- [ ] The count of values above 44
- [ ] True or False
- [ ] The largest value
Why: A list comprehension with a filter.

### What does `sorted(x)` do compared with `x.sort()`?
- [x] Returns a new sorted list, leaving x unchanged
- [ ] Sorts x in place
- [ ] Reverses x
- [ ] Removes duplicates
Why: `x.sort()` changes x and returns None.

### Why is a list of dictionaries a natural form for a table?
- [x] Each dictionary is a row with named columns
- [ ] It's the only structure Python has
- [ ] It's faster than pandas for big data
- [ ] It sorts automatically
Why: It's what csv.DictReader gives.

### What does `for part, qty in stock.items():` give you?
- [x] Each key and its value in turn
- [ ] Only the keys
- [ ] Only the values
- [ ] The number of items
Why: Unpacks each pair.

### What happens with `stock["gear"]` if "gear" is missing?
- [x] A KeyError
- [ ] It returns 0
- [ ] It returns None
- [ ] It adds the key
Why: Use `.get` for a default.

### What does `x[1:3]` return?
- [x] The items at index 1 and 2
- [ ] The items at index 1, 2 and 3
- [ ] Items 1 to 3 counting from 1
- [ ] One item
Why: The end index is excluded.
