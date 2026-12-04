---
title: Pointers
word: pointer
week: 13
topic: Overview of Pointers
tier: hard
minutes: 6
---
## Core idea

Every variable lives at an **address** in memory. A **pointer** is a variable that stores an address: it "points to" another variable. Pointers let functions change the caller's variables, walk through arrays, and (later) manage memory.

## Address-of and dereference

```cpp
int x = 10;
int* p = &x;     // & gives the address of x; p now points to x
cout << *p;      // * follows the pointer: prints 10
*p = 25;         // changes x through the pointer
cout << x;       // 25
```

- `&x` is "the address of `x`".
- `int* p` declares a pointer to an `int`.
- `*p` is "the variable `p` points to". Reading or writing `*p` reads or writes `x` itself.

A pointer that points nowhere should be set to `nullptr`. Following a `nullptr` (or an uninitialised pointer) crashes the program.

## Pointers and functions

Last month's pass by value gave functions copies. Passing an **address** lets a function change the caller's variable:

```cpp
void addTen(int* n) { *n += 10; }
int score = 5;
addTen(&score);
cout << score;   // 15
```

The classic example swaps two variables: `void swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }`, called as `swap(&x, &y)`.

## Pointers and arrays

An array's name acts as a pointer to its first element. **Pointer arithmetic** moves by whole elements, not bytes:

```cpp
int a[4] = {10, 20, 30, 40};
int* p = a;          // points to a[0]
cout << *(p + 2);    // 30, the same as a[2]
p++;                 // now points to a[1]
cout << *p;          // 20
```

In general `a[i]` is the same as `*(a + i)`.

## Worked example

```cpp
int a = 3, b = 8;
int* p = &a;
*p = *p + b;     // a = 3 + 8 = 11
p = &b;          // now p points to b
*p = 0;          // b = 0
cout << a << " " << b;   // 11 0
```

## Recap

- `&x` gives the address; `int* p = &x;` stores it; `*p` is the variable pointed to.
- Changing `*p` changes the original variable.
- Pass `&x` to let a function change `x`.
- `p + i` moves `i` elements; `a[i]` equals `*(a + i)`.
- Never follow `nullptr` or an uninitialised pointer.

## Check yourself

### `int x = 10; int* p = &x; *p = 25;` What is `x` now?
- [ ] `10`
- [x] `25`
- [ ] The address of `x`
Why: `*p` is `x` itself, so writing to it changes `x`.

### `int a[4] = {10, 20, 30, 40}; int* p = a;` What is `*(p + 2)`?
- [ ] `20`
- [x] `30`
- [ ] `12`
Why: `p + 2` points to `a[2]`.

### What does `&x` give?
- [x] The address of `x`
- [ ] The value of `x`
- [ ] `x` times 2
Why: `&` is the address-of operator.

## Final test

### `int x = [[x]]; int* p = &x; *p = *p [[+k]];` What is `x`?
Given: x = 1..30; k = -9..9 not 0
- [x] `[[x + k]]`
- [ ] `[[x]]`
- [ ] `[[k]]`
- [ ] `[[x - k]]`
Why: `*p` is `x`, so the statement is `x = [[x]] [[+k]]` = [[x + k]].

### `int a[5] = {[[a]], [[b]], [[c]], [[d]], [[e]]}; int* p = a;` What is `*(p + [[i]])`?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39; e = 40..49; i = 1..4
- [x] `[[pick(i, a, b, c, d, e)]]`
- [ ] `[[a + i]]`
- [ ] `[[pick(i - 1, a, b, c, d, e)]]`
- [ ] The address of `a[[[i]]]`
Why: `p + [[i]]` points to `a[[[i]]]`, and `*` follows it: [[pick(i, a, b, c, d, e)]]. `*p + [[i]]` would be [[a + i]].

### `int a[4] = {[[a]], [[b]], [[c]], [[d]]}; int* p = a; p++; p++;` What is `*p`?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39
- [x] `[[c]]`
- [ ] `[[a + 2]]`
- [ ] `[[b]]`
- [ ] `[[a]]`
Why: Each `p++` moves to the next element: `a[0]` → `a[1]` → `a[2]`, which is [[c]].

### `void f(int* n) { *n *= [[k]]; }` What does `int v = [[v]]; f(&v); cout << v;` print?
Given: k = 2..6; v = 2..15
- [x] `[[v*k]]`
- [ ] `[[v]]`
- [ ] `[[k]]`
- [ ] `[[v + k]]`
Why: `f` gets the address of `v`, so `*n` is `v` itself: [[v]] × [[k]] = [[v*k]]. With pass by value, `v` would stay [[v]].

### `int x = [[x]], y = [[y]]; swap(&x, &y);` with the pointer `swap` from the lesson. Then `x -= y;` What is `x`?
Given: x = 1..30; y = 1..30
Require: x != y
- [x] `[[y - x]]`
- [ ] `[[x - y]]`
- [ ] `0`
- [ ] `[[x]]`
Why: After the swap `x` = [[y]] and `y` = [[x]], so `x -= y` gives [[y]] − [[x]] = [[y - x]].

### `int a = [[a]], b = [[b]]; int* p = &a; *p += b; p = &b; *p = [[c]];` What does `cout << a << " " << b;` print?
Given: a = 1..20; b = 1..20; c = 0..9
Require: a != b and c != b
- [x] `[[a + b]] [[c]]`
- [ ] `[[a]] [[c]]`
- [ ] `[[a + b]] [[b]]`
- [ ] `[[c]] [[a + b]]`
Why: First `p` points to `a`: `a` becomes [[a]] + [[b]] = [[a + b]]. Then `p` points to `b`, so `*p = [[c]]` sets `b` to [[c]].

### What is a pointer?
- [x] A variable that stores the address of another variable
- [ ] A very large integer type
- [ ] A copy of a variable
- [ ] An array of characters
Why: `int* p = &x;` stores where `x` lives.

### What does `*p` mean when `p` is a pointer?
- [ ] The address of `p`
- [x] The variable that `p` points to
- [ ] `p` times something
- [ ] A new pointer
Why: The `*` dereferences: it follows the address.

### How can a function change the caller's variable?
- [ ] By taking it by value
- [x] By taking its address (a pointer) and writing through it
- [ ] By returning nothing
- [ ] It can't
Why: With the address, `*n = ...` writes into the original variable.

### What is `a[i]` the same as?
- [x] `*(a + i)`
- [ ] `*a + i`
- [ ] `&a + i`
- [ ] `a * i`
Why: `a + i` points `i` elements past the start; `*` reads that element.

### How far does `p + 1` move an `int*`?
- [ ] One byte
- [x] One whole `int`, to the next element
- [ ] One kilobyte
- [ ] It doesn't move
Why: Pointer arithmetic counts in elements of the pointed-to type.

### What is `nullptr`?
- [x] A pointer value meaning "points to nothing"
- [ ] The number 0 stored in `x`
- [ ] An error message
- [ ] The end of a string
Why: Set unused pointers to `nullptr`, and never follow one.

### What happens when you follow an uninitialised pointer?
- [ ] You get 0
- [x] The program may crash or change random memory
- [ ] The compiler fixes it
- [ ] Nothing
Why: It holds a garbage address; reading or writing there is undefined behaviour.

### What does `int* p = &x;` declare?
- [ ] An `int` equal to `x`
- [x] A pointer to an `int`, set to the address of `x`
- [ ] A copy of `x`
- [ ] An array
Why: `int*` is the type "pointer to int".
