---
title: The Standard Template Library
word: STL
week: 12
topic: STL containers, iterators and algorithms
tier: hard
minutes: 6
---
## Core idea

You rarely need to write your own list or search function: the **Standard Template Library (STL)** gives tested, fast ones. It has three parts that fit together: **containers** that hold data, **iterators** that walk through them, and **algorithms** like sort and find that work with any container through iterators.

## Containers

| Container | What it is | Typical use |
|---|---|---|
| `vector<T>` | growable array | the default choice; fast index `v[i]` |
| `list<T>` | doubly linked list | fast insert/erase in the middle |
| `map<K, V>` | sorted key → value pairs | look up by key: names → grades |
| `set<T>` | sorted, no duplicates | unique items |
| `unordered_map<K, V>` | hash table | faster lookup, no order |

```cpp
vector<int> v = {5, 2, 8};
v.push_back(1);              // {5, 2, 8, 1}, v.size() == 4
map<string, int> age;
age["Ali"] = 20;              // insert or update
age["Ali"]++;                 // 21
set<int> s = {3, 1, 3, 2};    // {1, 2, 3}: sorted, duplicate dropped
```

Careful: `age["Zed"]` on a missing key **inserts** it with value 0. Use `age.count("Zed")` or `find` just to check.

## Iterators

An **iterator** is a generalised pointer into a container. `begin()` points to the first element, `end()` **one past the last**. `*it` reads the element, `++it` moves on.

```cpp
for (auto it = v.begin(); it != v.end(); ++it) cout << *it;
for (int x : v) cout << x;          // range-for does the same
for (auto& [name, a] : age) cout << name << a;   // maps iterate in key order
```

## Algorithms

From `<algorithm>`, working on a range `[first, last)`:

```cpp
sort(v.begin(), v.end());                 // {1, 2, 5, 8}
auto it = find(v.begin(), v.end(), 5);    // iterator to 5, or v.end() if absent
int n = count(v.begin(), v.end(), 2);
sort(v.begin(), v.end(), [](int a, int b) { return a > b; });   // descending, with a lambda
```

`[](int a, int b) { return a > b; }` is a **lambda**: a small unnamed function written in place.

## Costs to remember

| | `vector` | `list` | `map`/`set` | `unordered_map` |
|---|---|---|---|---|
| access/find | index O(1), search O(n) | O(n) | O(log n) | O(1) average |
| insert in middle | O(n) | O(1) | O(log n) | O(1) average |

## Worked example

Count word frequencies: `map<string, int> f; for (auto& w : words) f[w]++;`. For `{"to", "be", "or", "not", "to", "be"}` it prints `be 2, not 1, or 1, to 2`: keys in alphabetical order.

## Recap

- Containers + iterators + algorithms.
- `vector` by default; `map`/`set` sorted; `unordered_map` hashed.
- `end()` is one past the last; `find` returns `end()` when nothing is found.
- `m[key]` inserts missing keys.

## Check yourself

### What does `v.end()` point to?
- [ ] The last element
- [x] One position past the last element
- [ ] The first element
Why: Ranges are half-open: `[begin, end)`.

### Which container keeps unique values in sorted order?
- [ ] vector
- [x] set
- [ ] list
Why: Inserting a duplicate does nothing.

### What does `find` return if the value isn't there?
- [ ] -1
- [ ] nullptr
- [x] The end iterator
Why: Compare the result with `end()`.

## Final test

### `vector<int> v = {[[c]], [[a]], [[d]]}; v.push_back([[b]]); sort(v.begin(), v.end());` What is `v[[[i]]]`?
Given: a = 1..12; b = 13..25; c = 26..38; d = 39..50; i = 0..3
- [x] `[[pick(i, a, b, c, d)]]`
- [ ] `[[pick(i, c, a, d, b)]]`
- [ ] `[[pick(i, d, c, b, a)]]`
- [ ] `[[a + b + c + d]]`
Why: Sorted ascending, `v` is {[[a]], [[b]], [[c]], [[d]]}; index [[i]] is [[pick(i, a, b, c, d)]].

### `set<int> s;` then `[[n]]` inserts of the values `i % [[k]]` for `i = 0 .. [[n - 1]]`. What is `s.size()`?
Given: n = 6..30; k = 2..5
- [x] `[[k]]`
- [ ] `[[n]]`
- [ ] `[[n - k]]`
- [ ] `1`
Why: `i % [[k]]` only takes the values 0 to [[k - 1]], and a set drops duplicates: [[k]] elements.

### `map<string, int> m; string k = "c"; m["a"] = [[x]]; m["b"] = [[y]]; m["a"] += [[z]]; [[pick(t, "", "int q = m[k]; ", "m.count(k); ")]]` What are `m["a"]` and `m.size()` afterwards?
Given: x = 1..20; y = 1..20; z = 1..20; t = 0..2
- [x] `[[x + z]]` and `[[pick(t, 2, 3, 2)]]`
- [ ] `[[x]]` and `[[pick(t, 2, 3, 2)]]`
- [ ] `[[x + z]]` and `[[pick(t, 3, 2, 3)]]`
- [ ] `[[z]]` and `[[pick(t, 3, 2, 3)]]`
Why: `+=` updates "a" to [[x + z]]. [[pick(t, "Only a and b exist.", "m[k] inserted the key c with value 0, so there are 3 keys.", "count only checks; it inserts nothing.")]]

### `vector<int> v = {[[a]], [[b]], [[c]], [[b]], [[d]], [[b]]};` What does `count(v.begin(), v.end(), [[b]])` return, and does `find(v.begin(), v.end(), [[e]]) == v.end()` hold?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39; t = 0..1; e = pick(t, c, 40)
- [x] [[3]], [[pick(t, "false", "true")]]
- [ ] [[1]], [[pick(t, "false", "true")]]
- [ ] [[3]], [[pick(t, "true", "false")]]
- [ ] [[6]], [[pick(t, "true", "false")]]
Why: [[b]] appears 3 times. `find` returns `end()` only when the value is missing: [[e]] is [[pick(t, "present", "absent")]].

### Searching for a key in a `map` of [[n]] entries takes about how many steps, compared with a linear search of an unsorted `vector`?
Given: n = one of 1024, 4096, 65536, 1048576
- [x] About [[round(log10(n)/log10(2), 0)]] versus up to [[n]]
- [ ] About [[n]] versus [[round(log10(n)/log10(2), 0)]]
- [ ] Both about [[n/2]]
- [ ] Both about 1
Why: A `map` is a balanced tree: O(log n) = log₂ [[n]] ≈ [[round(log10(n)/log10(2), 0)]]. A vector search is O(n).

### `vector<int> v = {[[a]], [[b]], [[c]]}; sort(v.begin(), v.end(), [](int x, int y) { return x > y; });` What is `v.front()`?
Given: t = 0..2; x = 1..20; y = 21..40; z = 41..60; a = pick(t, y, x, z); b = pick(t, z, y, x); c = pick(t, x, z, y)
- [x] `[[z]]`
- [ ] `[[x]]`
- [ ] `[[y]]`
- [ ] A compile error: `sort` can't take a lambda
Why: The lambda `x > y` sorts in descending order, so the largest value comes first.

### Which container is the usual default choice?
- [x] `vector`
- [ ] `list`
- [ ] `map`
- [ ] `set`
Why: Contiguous memory makes it fast for most jobs.

### What is an iterator?
- [ ] A loop counter
- [x] An object that points into a container and can move to the next element
- [ ] A kind of container
- [ ] A sorting algorithm
Why: Algorithms use iterators so they work with any container.

### In what order does a `map` iterate?
- [ ] Insertion order
- [x] Sorted by key
- [ ] Random
- [ ] Sorted by value
Why: It is a balanced binary search tree.

### What is the danger of `m["key"]` on a map?
- [ ] It crashes when the key is missing
- [x] It silently inserts the key with a default value if missing
- [ ] It is O(n)
- [ ] It deletes the key
Why: Use `count` or `find` to just check.

### When is `list` better than `vector`?
- [ ] For random access by index
- [x] For many inserts and erases in the middle when you already have an iterator there
- [ ] Always
- [ ] Never
Why: A linked list relinks nodes without moving others.

### What is a lambda?
- [x] A small unnamed function written in place
- [ ] A Greek letter variable
- [ ] A container
- [ ] A template parameter
Why: Like `[](int a, int b) { return a > b; }`.

### How is `unordered_map` different from `map`?
- [ ] It keeps keys sorted
- [x] It uses hashing: O(1) average lookup, but no order
- [ ] It allows duplicate keys
- [ ] It is slower
Why: Choose it when order doesn't matter.

### What does `sort` need from the container?
- [ ] Nothing
- [x] Random-access iterators, like those of `vector`
- [ ] A map
- [ ] Unique values
Why: That's why `list` has its own `list.sort()`.
