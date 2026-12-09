---
title: Lists
word: list
week: 8
topic: Lists
tier: full
minutes: 5
---
## Core idea

A **list** holds many values in order under one name, written in square brackets: a day of heart-rate readings, a ward's patient names. Each item has an **index**, its position, counting from **0**.

```python
hr = [72, 75, 90, 68, 81]
print(hr[0])      # 72  (first)
print(hr[-1])     # 81  (last)
print(len(hr))    # 5
```

## Indexing and slicing

- `hr[i]` gets the item at index `i`; negative indices count from the end (`-1` is the last).
- A **slice** `hr[a:b]` gives the items from index `a` up to **but not including** `b`: `hr[1:3]` is `[75, 90]`.
- `hr[:2]` is the first two, `hr[2:]` everything from index 2.
- Asking for `hr[5]` in a 5-item list is an `IndexError`.

## Changing lists

```python
hr.append(77)      # add to the end
hr[0] = 70         # replace an item
hr.remove(90)      # remove the first 90
hr.sort()          # sort in place, smallest first
```

## Useful built-ins

`len`, `sum`, `min`, `max` work on lists of numbers: the average is `sum(hr) / len(hr)`. `x in hr` is `True` if `x` is in the list.

## Example

```python
temps = [36.8, 37.1, 38.4, 38.9, 37.5]
fever = []
for t in temps:
    if t >= 38:
        fever.append(t)
print(fever, len(fever))     # [38.4, 38.9] 2
print(max(temps) - min(temps))   # range ≈ 2.1
```

Building a new list with a loop and `append` is a pattern you will use constantly.

## Recap

- Lists: ordered, in `[ ]`, indexed from 0; `-1` is the last.
- `a[i:j]` includes `i`, excludes `j`.
- `append`, `remove`, `sort`, assignment by index.
- `len`, `sum`, `min`, `max`, `in`.

## Check yourself

### In `hr = [72, 75, 90]`, what is `hr[1]`?
- [ ] 72
- [x] 75
- [ ] 90
Why: Indexing starts at 0, so index 1 is the second item.

### What does `hr[-1]` give?
- [x] The last item
- [ ] The first item
- [ ] An error
Why: Negative indices count from the end.

## Final test

### `a = [[[p]], [[q]], [[r]], [[s]], [[u]]]`. What is `a[[[i]]]`?
Given: p = 10..99; q = 10..99; r = 10..99; s = 10..99; u = 10..99; i = 0..4
Require: p != q and q != r and r != s and s != u and p != r and p != s and p != u and q != s and q != u and r != u
- [x] `[[pick(i, p, q, r, s, u)]]`
- [ ] `[[pick(i, q, r, s, u, p)]]`
- [ ] `[[pick(i, u, p, q, r, s)]]`
- [ ] `[[i]]`
Why: Index [[i]] is item number [[i + 1]] counting from 1.

### A list has [[n]] items. Which index is the last one?
Given: n = 3..20
- [x] [[n - 1]] (or -1)
- [ ] [[n]]
- [ ] [[n + 1]]
- [ ] 1
Why: Indices run from 0 to [[n - 1]].

### `a = [[[p]], [[q]], [[r]], [[s]]]`. What is `sum(a) / len(a)`?
Given: p = 60..100; q = 60..100; r = 60..100; s = 60..100
- [x] `[[(p + q + r + s)/4]]`
- [ ] `[[p + q + r + s]]`
- [ ] `[[(p + q + r + s)/3]]`
- [ ] `[[(max(p, q, r, s) + min(p, q, r, s))/2]]`
Why: Sum [[p + q + r + s]] divided by 4 items.

### `a = [[[p]], [[q]], [[r]], [[s]], [[u]]]`. What is `a[1:[[j]]]`?
Given: p = 1..9; q = 10..19; r = 20..29; s = 30..39; u = 40..49; j = 2..5
- [x] `[[pick(j - 2, "[" + q + "]", "[" + q + ", " + r + "]", "[" + q + ", " + r + ", " + s + "]", "[" + q + ", " + r + ", " + s + ", " + u + "]")]]`
- [ ] `[[pick(j - 2, "[" + p + ", " + q + "]", "[" + p + ", " + q + ", " + r + "]", "[" + p + ", " + q + ", " + r + ", " + s + "]", "[" + p + ", " + q + ", " + r + ", " + s + ", " + u + "]")]]`
- [ ] `[[pick(j - 2, "[" + q + ", " + r + "]", "[" + q + ", " + r + ", " + s + "]", "[" + q + ", " + r + ", " + s + ", " + u + "]", "[" + r + ", " + s + ", " + u + "]")]]`
Why: The slice starts at index 1 ([[q]]) and stops before index [[j]].

### `temps = [[[a]], [[b]], [[c]], [[d]]]` (in tenths, e.g. 384 means 38.4 °C). How many are 380 or more?
Given: a = 360..395; b = 360..395; c = 360..395; d = 360..395
- [x] [[(a >= 380) + (b >= 380) + (c >= 380) + (d >= 380)]]
- [ ] [[4 - ((a >= 380) + (b >= 380) + (c >= 380) + (d >= 380))]]
- [ ] [[(a > 380) + (b > 380) + (c > 380) + (d > 380) + 4]]
Why: Count the readings at or above 380.

### What does `len([3, 8, 1])` return?
- [ ] 1
- [x] 3
- [ ] 12
- [ ] 8
Why: `len` counts items.

### What does `append` do?
- [x] Adds an item to the end of a list
- [ ] Removes the last item
- [ ] Sorts the list
- [ ] Returns the length
Why: `hr.append(77)`.

### What happens with `hr[10]` when `hr` has 5 items?
- [ ] It returns 0
- [x] An IndexError
- [ ] It returns the last item
- [ ] It adds an item
Why: Index 10 doesn't exist.

### What does `hr.sort()` do?
- [x] Puts the items in order, smallest first, changing the list
- [ ] Returns the largest item
- [ ] Removes duplicates
- [ ] Reverses the list
Why: `sort` works in place.

### What does `75 in [72, 75, 90]` give?
- [x] `True`
- [ ] `False`
- [ ] 1
- [ ] An error
Why: 75 is in the list.

### How do you change the first item of `hr` to 70?
- [ ] `hr.append(70)`
- [x] `hr[0] = 70`
- [ ] `hr[1] = 70`
- [ ] `hr = 70`
Why: Assign to index 0.

### What does `hr[:2]` give for `[72, 75, 90]`?
- [x] `[72, 75]`
- [ ] `[72, 75, 90]`
- [ ] `[90]`
- [ ] `[75, 90]`
Why: From the start up to (not including) index 2.

### How do you compute the range (max minus min) of a list `a`?
- [ ] `len(a)`
- [x] `max(a) - min(a)`
- [ ] `sum(a) / len(a)`
- [ ] `a[-1] - a[0]` always
Why: `a[-1] - a[0]` only works if the list is sorted.

### What does `hr.remove(90)` remove?
- [x] The first item equal to 90
- [ ] The item at index 90
- [ ] All items
- [ ] The last item
Why: `remove` searches by value.

### What does `sum([2, 4, 6])` return?
- [ ] 3
- [x] 12
- [ ] 6
- [ ] `[2, 4, 6]`
Why: It adds all the items.
