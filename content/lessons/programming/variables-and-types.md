---
title: Variables and data types
word: variable
week: 3
topic: Variables, Data Types and I/O
tier: full
minutes: 5
---
## Core idea

A **variable** is a named box in memory that holds one value. Every variable has a **type** that says what kind of value fits in it. You **declare** a variable once (type and name), and you can **initialise** it with a first value at the same time:

```cpp
int count = 0;        // whole number
double price = 9.99;  // number with a decimal point
char grade = 'A';     // one character, in single quotes
bool passed = true;   // true or false
string name = "Ali";  // text, in double quotes (needs #include <string>)
```

Using a variable before giving it a value is a bug: it holds leftover garbage.

## Built-in types

| Type | Holds | Example |
|---|---|---|
| `int` | whole numbers | `42`, `-7` |
| `double` | decimals | `3.14`, `-0.5` |
| `char` | one character | `'x'`, `'7'` |
| `bool` | `true` / `false` | prints as `1` / `0` |

## Integer division and conversions

When **both** numbers are `int`, division drops the fraction: `7 / 2` is `3`, not `3.5`. If at least one is a `double`, you get a decimal: `7.0 / 2` is `3.5`.

Putting a `double` into an `int` **cuts off** the decimal part (no rounding): `int n = 3.9;` stores `3`.

## Constants

`const` makes a variable that can't change after initialisation:

```cpp
const double PI = 3.14159;
PI = 3;        // compile error: PI is const
```

Use constants for fixed values so they have a name and are set in one place.

## Formatted output

`#include <iomanip>` gives tools to control how numbers print:

```cpp
cout << fixed << setprecision(2) << 3.14159;   // 3.14
cout << setw(5) << 42;                         // "   42" (5 characters wide)
```

`fixed << setprecision(n)` prints exactly `n` digits after the decimal point, rounding the last one.

## Worked example

```cpp
int a = 17, b = 5;
cout << a / b << " " << a % b << " " << (double)a / b;   // 3 2 3.4
```

`17 / 5` is `3` (both ints); `(double)a` turns `a` into `17.0`, so the last one is `3.4`. (`%` is the remainder; more next week.)

## Recap

- Declare with a type: `int`, `double`, `char`, `bool`, `string`.
- `int / int` drops the fraction; `double` into `int` cuts off the decimals.
- `const` values can't change.
- `fixed << setprecision(n)` for `n` decimal places; `setw(n)` for width.

## Check yourself

### What is `7 / 2` in C++?
- [ ] `3.5`
- [x] `3`
- [ ] `4`
Why: Both are `int`, so the fraction is dropped.

### What does `int n = 3.9;` store?
- [x] `3`
- [ ] `4`
- [ ] `3.9`
Why: The decimal part is cut off, not rounded.

### Which type fits the value `'A'`?
- [ ] `string`
- [x] `char`
- [ ] `bool`
Why: Single quotes hold one character: a `char`.

## Final test

### What does `cout << [[a]] / [[b]];` print?
Given: b = 2..9; a = 10..60
Require: a % b != 0
- [x] `[[floor(a/b)]]`
- [ ] `[[round(a/b, 3)]]`
- [ ] `[[floor(a/b) + 1]]`
- [ ] `[[a % b]]`
Why: Both numbers are `int`, so the fraction is dropped: [[a]] / [[b]] = [[floor(a/b)]].

### What does `cout << [[a]].0 / [[b]];` print?
Given: b = one of 2, 4, 5, 8; a = 10..60
Require: a % b != 0
- [x] `[[a/b]]`
- [ ] `[[floor(a/b)]]`
- [ ] `[[a % b]]`
- [ ] `[[ceil(a/b)]]`
Why: `[[a]].0` is a `double`, so the division keeps the fraction: [[a/b]].

### What does `int n = [[x]]; cout << n;` print?
Given: w = 2..40; f = one of 0.1, 0.25, 0.5, 0.75, 0.9; x = w + f
- [x] `[[w]]`
- [ ] `[[w + 1]]`
- [ ] `[[x]]`
- [ ] A compile error: an `int` can't hold a decimal
Why: Storing a `double` in an `int` cuts off the decimal part: [[x]] becomes [[w]][[if(f >= 0.5, " (not rounded up to " + (w + 1) + ")", "")]].

### What does `cout << fixed << setprecision([[p]]) << [[v]];` print?
Given: p = 1..2; w = 1..20; d = 1..9; v = w + d/10 + 0.04 + 0.003
- [x] `[[round(v, p)]]`
- [ ] `[[v]]`
- [ ] `[[round(v, 3 - p)]]`
- [ ] `[[w]]`
Why: `fixed << setprecision([[p]])` prints exactly [[p]] digit[[if(p > 1, "s", "")]] after the decimal point, rounding the last one.

### What does `int a = [[a]], b = [[b]]; double r = a / b; cout << r;` print?
Given: b = 2..6; a = 7..30
Require: a % b != 0
- [x] `[[floor(a/b)]]`
- [ ] `[[round(a/b, 3)]]`
- [ ] `[[a % b]]`
- [ ] `[[floor(a/b) + 1]]`
Why: `a / b` is worked out first with two `int`s, giving [[floor(a/b)]]; only then is it stored in the `double`. Writing `(double)a / b` would keep the fraction.

### What does `bool ok = [[a]] > [[b]]; cout << ok;` print?
Given: a = 1..20; b = 1..20
Require: a != b
- [x] `[[if(a > b, 1, 0)]]`
- [ ] `[[if(a > b, "true", "false")]]`
- [ ] `[[if(a > b, 0, 1)]]`
- [ ] `[[a - b]]`
Why: [[a]] > [[b]] is [[if(a > b, "true", "false")]], and `cout` prints a `bool` as [[if(a > b, "1", "0")]].

### What is a variable?
- [x] A named place in memory that holds a value of a given type
- [ ] A fixed number that never changes
- [ ] A line of output
- [ ] A comment
Why: The type decides what values fit; the value can change while the program runs.

### What is the difference between declaring and initialising?
- [ ] There is none
- [x] Declaring creates the variable; initialising gives it its first value
- [ ] Initialising creates it; declaring prints it
- [ ] Declaring is only for constants
Why: `int x;` declares; `int x = 5;` declares and initialises.

### Which type would you use for a student's average mark like 72.5?
- [ ] `int`
- [x] `double`
- [ ] `char`
- [ ] `bool`
Why: It has a decimal part; an `int` would cut it off.

### What does `const` do?
- [x] Makes a variable that can't be changed after it is initialised
- [ ] Makes a variable faster
- [ ] Prints a value
- [ ] Converts a `double` to an `int`
Why: Changing a `const` is a compile error, which protects fixed values like $\pi$.

### What does `setw(6)` do?
- [ ] Prints 6 decimal places
- [x] Prints the next value in a field 6 characters wide
- [ ] Multiplies by 6
- [ ] Sets a variable to 6
Why: Short values are padded with spaces, which lines up columns of numbers.

### What is wrong with `int x; cout << x;`?
- [ ] Nothing
- [x] `x` has no value yet, so it prints garbage
- [ ] It is a syntax error
- [ ] It prints 0 always
Why: A declared but uninitialised variable holds whatever was left in memory.

### Which header gives `setprecision` and `setw`?
- [ ] `<iostream>`
- [x] `<iomanip>`
- [ ] `<string>`
- [ ] `<cmath>`
Why: "io manipulators": tools that change how values are printed.

### Which literal is a `string`?
- [ ] `'hi'`
- [x] `"hi"`
- [ ] `hi`
- [ ] `5`
Why: Strings use double quotes; single quotes are for one `char`.
