---
title: Templates and generic programming
word: template
week: 11
topic: Templates and generic programming
tier: full
minutes: 5
---
## Core idea

A function that finds the larger of two `int`s looks exactly like one for `double`s or `string`s. Instead of copying it for every type, write it once as a **template**: a blueprint with a **type parameter** `T`. The compiler generates a real function or class for each type you use. This is **generic programming**, and the whole standard library (next week) is built on it.

## Function templates

```cpp
template <typename T>
T biggest(T a, T b) { return (a > b) ? a : b; }

biggest(3, 7);              // T = int    → 7
biggest(2.5, 1.5);          // T = double → 2.5
biggest<string>("pear", "apple");   // "pear" (later alphabetically)
```

- The compiler **deduces** `T` from the arguments. `biggest(3, 2.5)` fails: is `T` int or double? Write `biggest<double>(3, 2.5)`.
- The template works for any type that supports what the body uses, here `>`. For a type without `>`, you get a compile error when it is used.

## Class templates

```cpp
template <typename T>
class Pair {
    T first, second;
public:
    Pair(T a, T b) : first(a), second(b) {}
    T sum() const { return first + second; }
    void swap() { T t = first; first = second; second = t; }
    T getFirst() const { return first; }
};
Pair<int> p(3, 4);               // p.sum() == 7
Pair<string> s("ab", "cd");      // s.sum() == "abcd"
```

For class templates you usually write the type in angle brackets. `Pair<int>` and `Pair<string>` are two completely separate classes generated from one template. Templates can take several parameters, including numbers: `template <typename T, int N> class Array { T data[N]; };`.

## Templates live in headers

The compiler needs the template's full code to generate each version, so templates are written entirely in **header files**, not split into `.h` and `.cpp` like ordinary classes (week 2).

## Worked example

```cpp
template <typename T>
T total(const vector<T>& v) { T s = T(); for (const T& x : v) s = s + x; return s; }
total(vector<int>{1, 2, 3});            // 6
total(vector<string>{"a", "b", "c"});   // "abc"
```

`T()` is a "zero" of type `T`: 0 for numbers, `""` for strings.

## Recap

- `template <typename T>` before a function or class makes it generic.
- The compiler generates one version per type used (instantiation).
- Function templates deduce `T`; class templates usually need `<T>`.
- Templates go in headers.

## Check yourself

### What does `template <typename T>` declare?
- [x] A type parameter `T` for the following function or class
- [ ] A variable named T
- [ ] A base class
Why: `T` is replaced by a real type when the template is used.

### Are `Pair<int>` and `Pair<double>` the same class?
- [ ] Yes
- [x] No, they are two separate classes generated from one template
- [ ] Only if they have the same members
Why: Each instantiation is its own type.

### Where are templates usually written?
- [x] Completely in header files
- [ ] Split into .h and .cpp
- [ ] Only in main.cpp
Why: The compiler needs the full code wherever it generates a version.

## Final test

### Using `biggest`, what does `cout << biggest([[a]], [[b]]) [[pick(t, "+", "-", "*")]] biggest([[c]], [[d]]);` print?
Given: a = 1..20; b = 1..20; c = 1..20; d = 1..20; t = 0..2
Require: a != b and c != d
- [x] `[[pick(t, max(a, b) + max(c, d), max(a, b) - max(c, d), max(a, b)*max(c, d))]]`
- [ ] `[[pick(t, min(a, b) + min(c, d), min(a, b) - min(c, d), min(a, b)*min(c, d))]]`
- [ ] `[[pick(t, a + c, a - c, a*c)]]`
- [ ] `[[pick(t, max(a, b) + min(c, d), max(a, b) - min(c, d), max(a, b)*min(c, d))]]`
Why: `biggest` returns the larger argument each time: [[max(a, b)]] and [[max(c, d)]].

### Using `Pair`, what does `Pair<int> p([[a]], [[b]]); p.swap(); cout << p.getFirst() * 10 + p.sum();` print?
Given: a = 1..9; b = 1..9
Require: a != b
- [x] `[[10*b + a + b]]`
- [ ] `[[10*a + a + b]]`
- [ ] `[[10*b]]`
- [ ] `[[a + b]]`
Why: After `swap`, `first` is [[b]]; `sum` is still [[a + b]]: [[b]] × 10 + [[a + b]] = [[10*b + a + b]].

### Using `Pair`, what is `Pair<string>("[[pick(t, "ab", "x", "hi", "C")]]", "[[pick(u, "cd", "y", "!", "++")]]").sum()`?
Given: t = 0..3; u = 0..3
- [x] `"[[pick(t, "ab", "x", "hi", "C") + pick(u, "cd", "y", "!", "++")]]"`
- [ ] `"[[pick(u, "cd", "y", "!", "++") + pick(t, "ab", "x", "hi", "C")]]"`
- [ ] `"[[pick(t, "ab", "x", "hi", "C")]]"`
- [ ] A compile error: strings can't be summed
Why: For `string`, `+` concatenates in order, first then second.

### A program uses `biggest` with `int`, `double`, `[[pick(t, "string", "char", "long", "bool", "float")]]` and `int` again, and `Pair` with `int` and `double`. How many distinct functions/classes does the compiler generate?
Given: t = 0..4
- [x] 5: 3 versions of `biggest` and 2 of `Pair`
- [ ] 2: one per template
- [ ] 6: one per use
- [ ] 4
Why: One version per distinct type: `biggest<int>`, `<double>`, `<[[pick(t, "string", "char", "long", "bool", "float")]]>`; `Pair<int>`, `Pair<double>`.

### `template <typename T, int N> T sumN(T x) { T s = T(); for (int i = 0; i < N; i++) s = s + x; return s; }` What is `sumN<[[pick(t, "int", "double")]], [[n]]>([[x]])`?
Given: t = 0..1; n = 2..9; x = 2..12
- [x] `[[n*x]]`
- [ ] `[[x]]`
- [ ] `[[n + x]]`
- [ ] `[[x^n]]`
Why: `N` = [[n]] is a compile-time number; the loop adds [[x]] that many times: [[n*x]].

### Using the worked example `total`, what is `total(vector<int>{[[a]], [[b]], [[c]]})`?
Given: a = 1..30; b = 1..30; c = 1..30
- [x] `[[a + b + c]]`
- [ ] `[[a*b*c]]`
- [ ] `0`
- [ ] `[[c]]`
Why: `s` starts at `int()` = 0 and adds every element.

### Why does `biggest(3, 2.5)` fail to compile?
- [ ] Doubles can't be compared
- [x] The compiler can't decide whether `T` is int or double
- [ ] Templates only work with ints
- [ ] 2.5 is too small
Why: Both arguments must give the same `T`, or you must write `biggest<double>`.

### What is template instantiation?
- [x] The compiler generating a real function or class for a specific type
- [ ] Creating an object with `new`
- [ ] Copying a template file
- [ ] Inheriting from a template
Why: `Pair<int>` is an instantiation of `Pair`.

### What happens if `T` doesn't support an operation the template uses?
- [ ] It works anyway
- [x] A compile error when that version is generated
- [ ] A run-time crash
- [ ] The operation is skipped
Why: The generated code must compile for that type.

### What does `T()` give for `T = int`?
- [x] 0
- [ ] 1
- [ ] An uninitialised value
- [ ] A compile error
Why: Value-initialisation gives zero for numbers and empty for strings.

### What is the main benefit of templates?
- [ ] Faster compile times
- [x] One piece of code works for many types without copying it
- [ ] Smaller programs
- [ ] Run-time type checks
Why: Write once, use with int, double, string, your own classes...

### Which is a class template from the standard library?
- [x] `vector<T>`
- [ ] `cout`
- [ ] `main`
- [ ] `#include`
Why: `vector<int>`, `vector<string>`, ... are all generated from it.

### Can a template take a number as a parameter?
- [ ] No, only types
- [x] Yes, like `template <typename T, int N>`
- [ ] Only in C
- [ ] Only for functions
Why: The number must be known at compile time.

### Why can't you just use `void*` or a base class instead of templates?
- [ ] You can't use pointers in C++
- [x] You'd lose type safety and need casts; templates check types at compile time
- [ ] Templates are slower
- [ ] Base classes can't have functions
Why: `Pair<int>` knows its members are ints.
