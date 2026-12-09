---
title: Arrays
word: array
week: 9
topic: One-Dimensional Arrays
tier: full
minutes: 5
---
## Core idea

An **array** stores many values of the same type under one name, side by side in memory. Instead of `mark1`, `mark2`, ... `mark30`, you write `int marks[30];` and reach each one by its **index**.

## Declaring and initialising

```cpp
int a[5];                       // 5 ints, values not set yet
int b[5] = {4, 8, 15, 16, 23};  // set all 5
int c[5] = {1, 2};              // the rest become 0: {1, 2, 0, 0, 0}
const int N = 10;
double d[N];                    // the size must be a constant
```

## Indexing

Indices start at **0**. An array of size `n` has indices `0` to `n - 1`:

```cpp
cout << b[0];   // 4, the first element
cout << b[4];   // 23, the last element
b[2] = 99;      // change the third element
```

Reading `b[5]` is **out of bounds**: C++ does not stop you, but you read garbage or crash. This is one of the most common bugs.

## Looping through an array

The standard loop visits every element once:

```cpp
int sum = 0;
for (int i = 0; i < 5; i++) {
    sum += b[i];
}
double avg = (double)sum / 5;
```

The same pattern finds a maximum (keep the biggest seen so far), counts elements that pass a test, or prints the array backwards (`for (int i = 4; i >= 0; i--)`).

## Worked example: the largest value

```cpp
int big = b[0];                 // start with the first element
for (int i = 1; i < 5; i++)
    if (b[i] > big) big = b[i];
```

Starting `big` at `0` would be wrong for an array of negative numbers; starting at the first element always works.

## Recap

- `type name[size];` with a constant size; `{...}` initialises; missing values become 0.
- Indices run from `0` to `size - 1`; going past is out of bounds.
- Loop with `for (int i = 0; i < size; i++)` to sum, count, or find the max.

## Check yourself

### `int b[5] = {4, 8, 15, 16, 23};` What is `b[1]`?
- [ ] `4`
- [x] `8`
- [ ] `15`
Why: Indices start at 0, so `b[1]` is the second element.

### What are the valid indices of `int a[10];`?
- [ ] 1 to 10
- [x] 0 to 9
- [ ] 0 to 10
Why: Ten elements, numbered from 0, so the last is 9.

### `int c[4] = {7, 3};` What is `c[3]`?
- [x] `0`
- [ ] `3`
- [ ] Garbage
Why: Missing initial values are filled with 0.

## Final test

### `int a[5] = {[[a]], [[b]], [[c]], [[d]], [[e]]};` What is `a[[[i]]]`?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39; e = 40..49; i = 1..4
- [x] `[[pick(i, a, b, c, d, e)]]`
- [ ] `[[pick(i - 1, a, b, c, d, e)]]`
- [ ] `[[i]]`
- [ ] `[[pick(i, b, c, d, e, a)]]`
Why: Indices start at 0, so `a[[[i]]]` is element number [[i + 1]]: [[pick(i, a, b, c, d, e)]].

### `int a[4] = {[[a]], [[b]], [[c]], [[d]]};` What is `sum` after `int sum = 0; for (int i = 0; i < 4; i++) sum += a[i];`?
Given: a = 1..20; b = 1..20; c = 1..20; d = 1..20
- [x] `[[a + b + c + d]]`
- [ ] `[[a + b + c]]`
- [ ] `[[b + c + d]]`
- [ ] `[[d]]`
Why: The loop visits indices 0 to 3, all four elements: [[a]] + [[b]] + [[c]] + [[d]] = [[a + b + c + d]].

### `int a[5] = {[[a]], [[b]], [[c]], [[d]], [[e]]};` How many elements does `for (int i = 0; i < 5; i++) if (a[i] > [[k]]) count++;` count?
Given: a = 1..30; b = 1..30; c = 1..30; d = 1..30; e = 1..30; k = 8..22
Require: a != k and b != k and c != k and d != k and e != k
- [x] `[[(a > k) + (b > k) + (c > k) + (d > k) + (e > k)]]`
- [ ] `[[5 - ((a > k) + (b > k) + (c > k) + (d > k) + (e > k))]]`
- [ ] `5`
- [ ] `[[k]]`
Why: Check each element against [[k]]: [[(a > k) + (b > k) + (c > k) + (d > k) + (e > k)]] of them are bigger.

### `int a[5] = {[[a]], [[b]], [[c]], [[d]], [[e]]};` What does the "largest value" loop leave in `big`?
Given: a = -20..20; b = -20..20; c = -20..20; d = -20..20; e = -20..20
Require: max(a, b, c, d, e) != a and min(a, b, c, d, e) != max(a, b, c, d, e)
- [x] `[[max(a, b, c, d, e)]]`
- [ ] `[[min(a, b, c, d, e)]]`
- [ ] `[[a]]`
- [ ] `[[e]]`
Why: `big` starts at `a[0]` = [[a]] and is replaced whenever a bigger element appears, ending at [[max(a, b, c, d, e)]].

### What does `int a[[[n]]]; ... for (int i = [[n - 1]]; i >= 0; i--) cout << i << " ";` print first and last?
Given: n = 4..12
- [x] First `[[n - 1]]`, last `0`
- [ ] First `[[n]]`, last `1`
- [ ] First `0`, last `[[n - 1]]`
- [ ] First `[[n - 1]]`, last `1`
Why: It counts down through the valid indices, from [[n - 1]] to 0.

### `int a[[[n]]];` Which of these reads out of bounds?
Given: n = 3..12
- [x] `a[[[n]]]`
- [ ] `a[[[n - 1]]]`
- [ ] `a[0]`
- [ ] `a[[[floor(n/2)]]]`
Why: The valid indices are 0 to [[n - 1]]; index [[n]] is one past the end.

### What is an array?
- [x] Many values of the same type stored under one name, reached by index
- [ ] A single number
- [ ] A function that returns many values
- [ ] Values of different types in one variable
Why: All elements share one type and sit side by side in memory.

### What is the index of the first element of an array?
- [ ] 1
- [x] 0
- [ ] -1
- [ ] It depends on the size
Why: C++ counts from 0.

### What happens if you read past the end of an array?
- [ ] C++ stops with a clear error message
- [x] You read garbage or the program crashes
- [ ] The array grows automatically
- [ ] You get 0
Why: C++ doesn't check indices, so out-of-bounds bugs are silent and dangerous.

### Why start the "largest value" search at `a[0]` and not at `0`?
- [x] If every element is negative, starting at 0 gives a wrong answer
- [ ] Because 0 is not allowed in arrays
- [ ] It is faster
- [ ] It doesn't matter
Why: A start of 0 would never be replaced by negative elements.

### Which loop header visits every element of `int a[8];` once?
- [ ] `for (int i = 1; i <= 8; i++)`
- [x] `for (int i = 0; i < 8; i++)`
- [ ] `for (int i = 0; i <= 8; i++)`
- [ ] `for (int i = 1; i < 8; i++)`
Why: Indices 0 to 7 are exactly `i = 0` while `i < 8`.

### What must the size in `int a[size];` be?
- [ ] Any variable
- [x] A constant known when compiling
- [ ] Zero
- [ ] A `double`
Why: Plain arrays have a fixed size, so it must be a number or a `const`.

### How do you change the third element of `a` to 7?
- [ ] `a[3] = 7;`
- [x] `a[2] = 7;`
- [ ] `a = 7;`
- [ ] `a(2) = 7;`
Why: The third element has index 2.

### Why compute an average as `(double)sum / n`?
- [x] Otherwise `int / int` drops the fraction
- [ ] Arrays can't hold `double`
- [ ] To make it an integer
- [ ] It isn't needed
Why: Integer division would turn an average like 7.5 into 7.
