---
title: Classes, headers and source files
word: member function
week: 2
topic: Classes and objects
tier: full
minutes: 5
---
## Core idea

Real programs split each class into two files. The **header** (`.h`) says **what** the class offers: its members and function declarations. The **source file** (`.cpp`) says **how** the functions work. Other code includes only the header. This keeps big projects organised and lets the compiler build each file separately.

## Access specifiers

- `public:` members can be used anywhere: this is the class's **interface**.
- `private:` members can be used only by the class's own member functions (default in a `class`).
- `protected:` like private, but also visible to derived classes (week 8).

## Splitting a class

```cpp
// point.h
#pragma once                 // include this file only once
class Point {
private:
    int x, y;
public:
    void set(int nx, int ny);
    void move(int dx, int dy);
    int manhattan();         // |x| + |y|
};
```

```cpp
// point.cpp
#include "point.h"
#include <cstdlib>           // abs
void Point::set(int nx, int ny) { x = nx; y = ny; }
void Point::move(int dx, int dy) { x += dx; y += dy; }
int Point::manhattan() { return abs(x) + abs(y); }
```

`Point::` is the **scope resolution operator**: it says the function belongs to `Point`. Inside a member function, `x` and `y` are the data members of the object the function was called on. `#pragma once` (or the older `#ifndef ... #define ... #endif` **include guard**) stops the header from being included twice.

`main.cpp` includes `point.h` and uses the class. The compiler turns each `.cpp` into an object file, and the **linker** joins them into one program.

## Member functions in use

```cpp
Point p;
p.set(3, -4);
p.move(1, 2);              // now (4, -2)
cout << p.manhattan();     // 6
```

The dot calls a member function on a specific object. A member function defined inside the class body (like last term's `Counter`) works the same; defining it in the `.cpp` just keeps the header short.

## Worked example

A `Temperature` class stores Celsius privately and offers `setC(double)` and `getF()`, returning `c * 1.8 + 32`. After `t.setC(25)`, `t.getF()` is 77. Code using it never needs to know whether Celsius or Fahrenheit is stored inside.

## Recap

- Header `.h`: class definition and declarations; source `.cpp`: definitions with `ClassName::`.
- `public` interface, `private` data; a `class` is private by default.
- `#pragma once` / include guards prevent double inclusion.
- `obj.f()` calls a member function on that object.

## Check yourself

### What does `Point::move` mean in `point.cpp`?
- [x] The `move` function that belongs to class `Point`
- [ ] A static variable
- [ ] A pointer to `move`
Why: `::` is the scope resolution operator.

### Which file do other parts of the program `#include`?
- [ ] The `.cpp` file
- [x] The `.h` header
- [ ] Both
Why: The header declares what the class offers.

### What is the default access in a `class`?
- [x] private
- [ ] public
- [ ] protected
Why: Unlike a `struct`, a class hides its members unless you say `public:`.

## Final test

### Using the `Point` class, what does `Point p; p.set([[x]], [[y]]); p.move([[dx]], [[dy]]); cout << p.manhattan();` print?
Given: x = -9..9; y = -9..9; dx = -5..5; dy = -5..5
Require: abs(x + dx) + abs(y + dy) != abs(x) + abs(y)
- [x] `[[abs(x + dx) + abs(y + dy)]]`
- [ ] `[[abs(x) + abs(y)]]`
- [ ] `[[x + dx + y + dy]]`
- [ ] `[[abs(dx) + abs(dy)]]`
Why: After the move the point is ([[x + dx]], [[y + dy]]); |[[x + dx]]| + |[[y + dy]]| = [[abs(x + dx) + abs(y + dy)]].

### `p.set(0, 0);` then `p.move([[a]], [[b]])` is called [[n]] times. What is `p.manhattan()`?
Given: a = -4..4; b = -4..4; n = 2..6
Require: a != 0 or b != 0
- [x] `[[n*(abs(a) + abs(b))]]`
- [ ] `[[abs(a) + abs(b)]]`
- [ ] `[[n*(a + b)]]`
- [ ] `[[n + abs(a) + abs(b)]]`
Why: After [[n]] moves the point is ([[n*a]], [[n*b]]), so the distance is [[abs(n*a)]] + [[abs(n*b)]] = [[n*(abs(a) + abs(b))]].

### The `Temperature` class returns `c * 1.8 + 32`. What does `t.setC([[c]]); cout << t.getF();` print?
Given: c = -20..40 step 5
- [x] `[[c*1.8 + 32]]`
- [ ] `[[c*1.8]]`
- [ ] `[[(c - 32)/1.8]]`
- [ ] `[[c + 32]]`
Why: [[c]] × 1.8 + 32 = [[c*1.8 + 32]].

### `class Box { int w; public: int h; };` In `main`, which line compiles: `b.[[pick(t, "w", "h")]] = [[v]];`?
Given: t = 0..1; v = 1..20
- [x] [[pick(t, "No: w is private, because class members are private by default", "Yes: h is public")]]
- [ ] [[pick(t, "Yes: w is public", "No: h is private")]]
- [ ] Yes: every member of a class can be set from `main`
- [ ] No: data members can never be set from outside
Why: Members before any specifier in a `class` are private; `h` comes after `public:`.

### `class Acc { double bal = [[s]]; public: void dep(double x) { bal += x; } double get() { return bal; } };` What does `Acc a; a.dep([[x]]); a.dep([[y]]); cout << a.get();` print?
Given: s = 0..100 step 10; x = 5..50 step 5; y = 5..50 step 5
- [x] `[[s + x + y]]`
- [ ] `[[x + y]]`
- [ ] `[[s]]`
- [ ] `[[s + y]]`
Why: `bal` starts at [[s]] and each deposit adds to it: [[s]] + [[x]] + [[y]] = [[s + x + y]].

### A project has [[n]] classes, each split into a header and a source file, plus `main.cpp`. How many `.cpp` files does the compiler compile?
Given: n = 2..9
- [x] [[n + 1]]
- [ ] [[2*n + 1]]
- [ ] [[n]]
- [ ] 1
Why: Headers are not compiled on their own; they are included. There are [[n]] class `.cpp` files plus `main.cpp`.

### What belongs in a class's header file?
- [x] The class definition: data members and member function declarations
- [ ] Only `main`
- [ ] The compiled machine code
- [ ] The function bodies only
Why: The header says what the class offers; the source file says how.

### What does `#pragma once` do?
- [ ] Runs the file once
- [x] Makes the compiler include the header only once per source file
- [ ] Makes a function run faster
- [ ] Defines a constant
Why: Including a class definition twice would be an error.

### What joins the compiled object files into one program?
- [ ] The preprocessor
- [x] The linker
- [ ] The header
- [ ] `main`
Why: Each `.cpp` is compiled separately; the linker connects the calls to their definitions.

### What is a class's public interface?
- [ ] Its private data
- [x] The public member functions that other code may call
- [ ] Its header guard
- [ ] Its file name
Why: Users of the class depend only on these.

### Inside `void Point::move(int dx, int dy)`, what does `x` refer to?
- [x] The `x` data member of the object `move` was called on
- [ ] A global variable `x`
- [ ] The first parameter
- [ ] Nothing: it doesn't compile
Why: Member functions work on the object they are called on.

### Why split a class into `.h` and `.cpp`?
- [ ] C++ requires every class to be split
- [x] Other files only need the declarations, and each file can be compiled separately
- [ ] It makes the program run faster
- [ ] To hide the class from the compiler
Why: It keeps projects organised and speeds up rebuilding.

### What is the older alternative to `#pragma once`?
- [ ] `#define once`
- [x] An include guard: `#ifndef POINT_H`, `#define POINT_H`, ..., `#endif`
- [ ] `using namespace std;`
- [ ] `#include <once>`
Why: The macro is defined on the first inclusion, so the second one is skipped.

### Where must `#include "point.h"` appear for `main.cpp` to use `Point`?
- [x] In `main.cpp`, before `Point` is used
- [ ] Only in `point.cpp`
- [ ] Nowhere; the linker finds it
- [ ] At the end of `main.cpp`
Why: The compiler must see the class definition before code uses it.
