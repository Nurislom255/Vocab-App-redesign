---
title: Arrays and dynamic arrays
word: dynamic array
week: 2
topic: Arrays and dynamic arrays
tier: full
minutes: 5
---
## Core idea

An **array** stores elements side by side in memory, so element $i$ is found instantly by arithmetic. A plain (static) array has a fixed size. A **dynamic array**, like C++'s `vector`, grows as needed by occasionally moving to a bigger block, and analysis shows this costs only $O(1)$ per insertion **on average**.

## Static arrays

`int a[100];` reserves 100 ints in one block. The address of `a[i]` is

$$\text{address} = \text{base} + i \times \text{sizeof(element)}$$

so indexing is $O(1)$. Inserting or erasing in the middle shifts all later elements: $O(n)$.

## Dynamic arrays

A dynamic array keeps a **size** (elements in use) and a **capacity** (space reserved).

```cpp
void push_back(int x) {
    if (size == capacity) {                 // full: grow
        capacity = (capacity == 0) ? 1 : 2 * capacity;
        int* bigger = new int[capacity];
        for (int i = 0; i < size; i++) bigger[i] = data[i];   // copy
        delete[] data;
        data = bigger;
    }
    data[size++] = x;
}
```

## Amortised analysis

One `push_back` that triggers a resize copies every element: $O(n)$. But resizes are rare. Starting from capacity 1 and doubling, the copies over $n$ pushes are $1 + 2 + 4 + \dots < 2n$, so the **amortised** cost is $O(1)$ per push. Growing by a fixed amount (say +10) instead would copy about $n^2/20$ elements: quadratic.

## Costs in a vector

| Operation | Cost |
|---|---|
| `v[i]` | $O(1)$ |
| `push_back`, `pop_back` | $O(1)$ amortised |
| `insert` / `erase` at position $p$ | $O(n - p)$: later elements shift |
| search unsorted | $O(n)$ |

## Worked example

Pushing 10 items starting from capacity 1: resizes at sizes 1, 2, 4 and 8 give capacities 2, 4, 8, 16. That's 4 resizes and $1 + 2 + 4 + 8 = 15$ copies, and the final capacity is 16.

## Recap

- Address = base + $i \times$ element size: $O(1)$ indexing.
- Dynamic array: size ≤ capacity; double when full.
- Doubling gives $O(1)$ amortised `push_back`.
- Middle insert or erase shifts elements.

## Check yourself

### Why is `a[i]` $O(1)$?
- [x] Its address is computed directly from the base address
- [ ] The array is sorted
- [ ] The CPU caches everything
Why: Elements are contiguous and equally sized.

### What does amortised $O(1)$ mean?
- [ ] Every single call is $O(1)$
- [x] The average cost over a long sequence of calls is $O(1)$
- [ ] It never resizes
Why: Rare expensive resizes are paid for by many cheap pushes.

### What is the difference between size and capacity?
- [x] Size is elements in use; capacity is space reserved
- [ ] They are the same
- [ ] Capacity is always smaller
Why: Capacity ≥ size.

## Final test

### A vector starts with capacity 1 and doubles when full. After [[n]] `push_back`s, what is its capacity?
Given: n = one of 5, 9, 17, 20, 33, 50, 65, 100, 129, 300, 513, 1000
- [x] $[[2^ceil(log10(n)/log10(2))]]$
- [ ] $[[n]]$
- [ ] $[[2*n]]$
- [ ] $[[2^(ceil(log10(n)/log10(2)) - 1)]]$
Why: Capacities go 1, 2, 4, …; the first power of 2 at least [[n]] is [[2^ceil(log10(n)/log10(2))]].

### Starting from capacity 1 and doubling, how many resizes happen during [[n]] `push_back`s?
Given: n = one of 5, 9, 17, 20, 33, 50, 65, 100, 129, 300, 513, 1000
- [x] $[[ceil(log10(n)/log10(2))]]$
- [ ] $[[n - 1]]$
- [ ] $[[ceil(log10(n)/log10(2)) + 1]]$
- [ ] $[[floor(n/2)]]$
Why: One resize each time the capacity doubles from 1 up to [[2^ceil(log10(n)/log10(2))]].

### Starting from capacity 1 and doubling, how many element copies do the resizes make in total during [[n]] `push_back`s?
Given: n = one of 5, 9, 17, 20, 33, 50, 65, 100, 129, 300, 513, 1000
- [x] $[[2^ceil(log10(n)/log10(2)) - 1]]$
- [ ] $[[n*(n - 1)/2]]$
- [ ] $[[n]]$
- [ ] $[[2^ceil(log10(n)/log10(2))]]$
Why: The copies are $1 + 2 + 4 + \dots + [[2^(ceil(log10(n)/log10(2)) - 1)]] = [[2^ceil(log10(n)/log10(2)) - 1]]$, less than $2 \times [[n]]$.

### An array of `[[pick(t, "char", "int", "double")]]` starts at address [[b]]. What is the address of element [[i]]?
Given: t = 0..2; b = 1000..9000 step 1000; i = 3..50
- [x] [[b + pick(t, 1, 4, 8)*i]]
- [ ] [[b + i]]
- [ ] [[b + pick(t, 1, 4, 8)*(i + 1)]]
- [ ] [[b*pick(t, 1, 4, 8) + i]]
Why: base + $i \times$ sizeof = $[[b]] + [[i]] \times [[pick(t, 1, 4, 8)]]$.

### A vector holds [[n]] elements. How many elements must shift when you [[pick(t, "insert a new element at index " + p, "erase the element at index " + p)]]?
Given: n = 10..100; p = 0..9; t = 0..1
- [x] [[pick(t, n - p, n - p - 1)]]
- [ ] [[pick(t, p, p + 1)]]
- [ ] [[n]]
- [ ] [[pick(t, n - p + 1, n - p + 1)]]
Why: Every element after index [[p]] moves by one place.

### `vector<int> v([[n]], [[x]]); v.push_back([[y]]); v.insert(v.begin(), [[z]]); v.pop_back();` What does `cout << v.size() << " " << v.front() << " " << v.back();` print?
Given: n = 2..9; x = 1..9; y = 10..19; z = 20..29
- [x] `[[n + 1]] [[z]] [[x]]`
- [ ] `[[n + 2]] [[z]] [[y]]`
- [ ] `[[n + 1]] [[x]] [[y]]`
- [ ] `[[n]] [[z]] [[x]]`
Why: [[n]] copies of [[x]], then [[y]] at the back, [[z]] at the front, then the back ([[y]]) is removed: size [[n + 1]].

### Why does doubling the capacity give $O(1)$ amortised push_back?
- [x] The total copying over $n$ pushes is less than $2n$
- [ ] It never copies
- [ ] Doubling is free in C++
- [ ] Because $\log n$ is small
Why: $1 + 2 + 4 + \dots + n < 2n$.

### What happens if a dynamic array grows by a fixed +10 instead?
- [ ] It is faster
- [x] Total copying becomes quadratic
- [ ] It uses less memory and is equally fast
- [ ] It can't grow
Why: About $n/10$ resizes copying up to $n$ elements each.

### Why does inserting at the front of a vector cost $O(n)$?
- [ ] It must resize every time
- [x] All existing elements shift one place right
- [ ] The front is read-only
- [ ] It searches first
Why: The array must stay contiguous.

### What is a static array's main limitation?
- [ ] Slow indexing
- [x] Its size is fixed when it is created
- [ ] It can't store ints
- [ ] It isn't contiguous
Why: Dynamic arrays remove this limit.

### What does `reserve(n)` on a vector do?
- [x] Allocates capacity for $n$ elements up front, avoiding resizes
- [ ] Adds $n$ elements
- [ ] Sorts the vector
- [ ] Shrinks it to $n$
Why: Useful when you know the final size.

### Why must a resize copy the elements?
- [ ] To sort them
- [x] The new, bigger block is at a different place in memory
- [ ] To check for errors
- [ ] It doesn't
Why: The old block can't usually be extended in place.

### Which operation is $O(1)$ on a vector?
- [x] `v.back()`
- [ ] `v.insert(v.begin(), x)`
- [ ] Finding a value
- [ ] `v.erase(v.begin())`
Why: Access to a known position is instant.

### Which is cache-friendlier: a vector or a linked list?
- [x] A vector, since its elements are contiguous
- [ ] A linked list
- [ ] They are the same
- [ ] Neither uses the cache
Why: The CPU loads neighbouring elements together.
