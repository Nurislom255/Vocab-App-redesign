---
title: Hashing
word: hash table
week: 8
topic: Hash functions, chaining, open addressing and load factor
tier: full
minutes: 5
---
## Core idea

A **hash table** stores keys in an array and uses a **hash function** to compute where each key goes. Looking up a key then takes $O(1)$ on average, regardless of how many keys there are. `unordered_map`, Python's `dict` and database indexes all rely on hashing.

## Hash functions

A hash function turns a key into an index from 0 to $m - 1$ (the table size). For integers, $h(k) = k \bmod m$, often with $m$ prime. For strings, combine the characters: $h = (h \cdot 31 + c) \bmod m$. A good hash function is fast and spreads keys evenly.

Two keys with the same index are a **collision**. With more keys than slots, collisions are certain (pigeonhole), so tables must handle them.

## Separate chaining

Each slot holds a linked list of the keys that hash there. Insert at the list's head; search the one list. With $n$ keys in $m$ slots, the **load factor** $\alpha = n/m$ is the average list length, so search costs $O(1 + \alpha)$.

## Open addressing

All keys live in the array itself. On a collision, **probe** other slots in a fixed sequence:

- **Linear probing**: try $h, h+1, h+2, \dots \pmod m$. Simple and cache-friendly, but keys form clusters.
- **Quadratic probing**: $h, h+1, h+4, h+9, \dots$, so the $i$-th probe is $(h + i^2) \bmod m$.
- **Double hashing**: the $i$-th probe is $(h_1(k) + i \cdot h_2(k)) \bmod m$.

Deleting needs a "deleted" marker so later searches don't stop early. Open addressing must keep $\alpha < 1$, and gets slow as $\alpha$ approaches 1.

## Resizing

When $\alpha$ passes a threshold (often 0.75), allocate a table about twice as big and **rehash** every key into it. As with dynamic arrays, the cost is amortised $O(1)$ per insert.

## Worked example

$m = 7$, linear probing, insert 10, 17, 3: $10 \bmod 7 = 3$ → slot 3. $17 \bmod 7 = 3$ is taken → slot 4. $3 \bmod 7 = 3$ is taken, so is 4 → slot 5.

## Recap

- $h(k) = k \bmod m$; collisions are unavoidable.
- Chaining: lists per slot, cost $O(1 + \alpha)$.
- Open addressing: linear $h + i$, quadratic $h + i^2$, double $h_1 + i h_2$.
- Resize and rehash when $\alpha$ gets large.

## Check yourself

### What is the load factor?
- [x] The number of keys divided by the number of slots
- [ ] The number of collisions
- [ ] The size of the largest chain
Why: $\alpha = n/m$.

### Why must deleted slots be marked in open addressing?
- [ ] To save memory
- [x] So searches for keys placed after them don't stop early
- [ ] To speed up inserts
Why: An empty slot would end the probe sequence.

### What is clustering in linear probing?
- [x] Runs of filled slots that make new collisions slower
- [ ] Keys sorted together
- [ ] Tables split into parts
Why: Each collision extends the run.

## Final test

### With $h(k) = k \bmod [[m]]$, which slot does key [[k]] go to?
Given: m = one of 7, 11, 13, 17; k = 20..200
- [x] [[k % m]]
- [ ] [[floor(k/m)]]
- [ ] [[(k + 1) % m]]
- [ ] [[m - k % m]]
Why: $[[k]] = [[floor(k/m)]] \times [[m]] + [[k % m]]$.

### Linear probing with $m = [[m]]$. Keys [[a]], [[b]] and [[c]] are inserted in that order into an empty table. Where does [[c]] go?
Given: m = one of 7, 11, 13; r = 0..4; i = 1..5; j = 1..5; a = r + 1; b = a + m*i; c = a + 1 + m*j
- [x] Slot [[(a + 2) % m]]
- [ ] Slot [[(a + 1) % m]]
- [ ] Slot [[a % m]]
- [ ] Slot [[(a + 3) % m]]
Why: [[a]] takes slot [[a % m]]; [[b]] collides there and moves to [[(a + 1) % m]]; [[c]] hashes to [[(a + 1) % m]], which is taken, so it moves on to [[(a + 2) % m]].

### A chained hash table has [[m]] slots and [[n]] keys. What is the load factor, and roughly how many keys does a search look at on average?
Given: m = one of 100, 200, 500, 1000; f = 1..8; n = m*f/2
- [x] $\alpha = [[f/2]]$, about $1 + [[f/2]]$ keys
- [ ] $\alpha = [[2/f]]$, about [[2/f]] keys
- [ ] $\alpha = [[n]]$, about [[n]] keys
- [ ] $\alpha = [[f/2]]$, about [[n/2]] keys
Why: $\alpha = [[n]]/[[m]] = [[f/2]]$, the average chain length.

### A table with [[m]] slots resizes when the load factor would exceed 0.75. Which insertion (counting from 1) triggers the resize?
Given: m = one of 16, 32, 64, 100, 128, 200
- [x] The [[floor(0.75*m) + 1]]th
- [ ] The [[m]]th
- [ ] The [[floor(0.75*m)]]th
- [ ] The [[m/2 + 1]]th
Why: $0.75 \times [[m]] = [[0.75*m]]$ keys are allowed; one more would exceed it.

### Quadratic probing with $m = [[m]]$ and home slot [[h]]: which slot is the [[i]][[pick(i - 1, "st", "nd", "rd", "th", "th")]] probe after the home slot?
Given: m = one of 11, 13, 17, 19; h = 0..10; i = 1..5
- [x] [[(h + i*i) % m]]
- [ ] [[(h + i) % m]]
- [ ] [[(h + 2*i) % m]]
- [ ] [[(h + i*i + 1) % m]]
Why: $(h + i^2) \bmod m = ([[h]] + [[i*i]]) \bmod [[m]] = [[(h + i*i) % m]]$.

### Double hashing with $m = [[m]]$, $h_1(k) = [[h1]]$ and $h_2(k) = [[h2]]$. Which slot is probe number $i = [[i]]$?
Given: m = one of 11, 13, 17; h1 = 0..10; h2 = 1..7; i = 1..4
- [x] [[(h1 + i*h2) % m]]
- [ ] [[(h1 + i) % m]]
- [ ] [[(h1*i + h2) % m]]
- [ ] [[(h1 + h2) % m]]
Why: $(h_1 + i \cdot h_2) \bmod m = ([[h1]] + [[i*h2]]) \bmod [[m]]$.

### What is the average-case cost of a hash table lookup with a good hash function and bounded load factor?
- [x] $O(1)$
- [ ] $O(\log n)$
- [ ] $O(n)$
- [ ] $O(n \log n)$
Why: The worst case (all keys colliding) is still $O(n)$.

### What makes a good hash function?
- [ ] It returns the key itself
- [x] It is fast and spreads keys evenly over the table
- [ ] It always returns 0
- [ ] It sorts the keys
Why: Even spread keeps chains short.

### Why is the table size often prime for $k \bmod m$?
- [x] It spreads keys with common patterns (like multiples of 10) more evenly
- [ ] Primes are faster to divide by
- [ ] It's required by C++
- [ ] To make $\alpha = 1$
Why: Patterns in keys don't line up with $m$.

### What must happen when a hash table resizes?
- [ ] Nothing: keys keep their slots
- [x] Every key is rehashed into the new table
- [ ] Only new keys use the new table
- [ ] Keys are sorted
Why: Positions depend on $m$.

### Can the load factor exceed 1 with separate chaining?
- [x] Yes, chains just get longer
- [ ] No, never
- [ ] Only for strings
- [ ] Only with linear probing
Why: Open addressing needs $\alpha < 1$; chaining doesn't.

### What is a collision?
- [ ] Two equal keys
- [x] Two different keys hashing to the same slot
- [ ] A full table
- [ ] A deleted key
Why: Inevitable once keys outnumber slots.

### What doesn't a hash table support efficiently?
- [ ] Insert
- [ ] Lookup by key
- [x] Listing keys in sorted order or finding the minimum
- [ ] Delete
Why: Hashing scatters keys; use a balanced tree for order.

### Why is linear probing cache-friendly?
- [x] It checks neighbouring slots, which are next to each other in memory
- [ ] It never collides
- [ ] It uses linked lists
- [ ] It stores keys sorted
Why: Neighbouring slots load together.
