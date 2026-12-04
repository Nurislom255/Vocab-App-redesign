---
title: Scope, overloading and default arguments
word: scope
week: 8
topic: Functions: Scope and Overloading
tier: full
minutes: 5
---
## Core idea

The **scope** of a variable is the part of the program where its name can be used. Knowing scope tells you which variable a name refers to. This lesson also shows two ways to make functions more flexible: **overloading** and **default arguments**.

## Local and global scope

- A **local** variable is declared inside a function or a block `{ }`. It exists only there, from its declaration to the closing brace. Each call of a function gets fresh local variables.
- A **global** variable is declared outside all functions. Every function can read and change it.

```cpp
int count = 0;              // global
void tick() { count++; }    // changes the global
int main() {
    tick(); tick();
    cout << count;          // 2
}
```

Globals are easy to change by accident from anywhere, so keep them rare.

**Shadowing:** a local variable with the same name as a global hides it inside its scope:

```cpp
int x = 10;
void show() { int x = 3; cout << x; }   // prints 3: the local x
```

The same happens with a block: a variable declared inside `{ }` (for example in a loop) disappears after the closing brace.

## Function overloading

Several functions can share a name if their **parameter lists differ** (in number or types). The compiler picks the one that matches the arguments:

```cpp
int    area(int side)          { return side * side; }       // square
int    area(int w, int h)      { return w * h; }             // rectangle
double area(double r)          { return 3.14 * r * r; }      // circle
area(4);      // 16, the int version
area(2, 5);   // 10
area(1.0);    // 3.14
```

The return type alone is not enough to tell overloads apart.

## Default arguments

A parameter can have a default value, used when the caller leaves it out. Defaults must come at the **end** of the parameter list:

```cpp
int power(int base, int exp = 2) { ... }
power(5);      // exp = 2: 25
power(2, 3);   // exp = 3: 8
```

## Worked example

```cpp
int total = 100;
void spend(int amount = 10) { total -= amount; }
int main() { spend(); spend(30); cout << total; }   // 100 - 10 - 30 = 60
```

## Recap

- Local: inside a function or block, gone after `}`. Global: outside all functions, visible everywhere.
- A local name shadows a global with the same name.
- Overloads share a name but differ in parameters; the call's arguments choose one.
- Default arguments fill in missing trailing arguments.

## Check yourself

### `int x = 10; void show() { int x = 3; cout << x; }` What does `show()` print?
- [ ] `10`
- [x] `3`
- [ ] `13`
Why: The local `x` shadows the global one inside `show`.

### `int power(int b, int e = 2)`. What does `power(5)` use for `e`?
- [x] `2`
- [ ] `0`
- [ ] `5`
Why: The missing argument takes its default.

### What must differ between two overloaded functions?
- [ ] Only the return type
- [x] The parameter list (number or types)
- [ ] The function name
Why: The compiler chooses by the arguments, so the parameters must differ.

## Final test

### `int c = [[c]]; void tick() { c += [[k]]; }` What does `tick(); tick(); cout << c;` print in `main`?
Given: c = 0..20; k = 1..9
- [x] `[[c + 2*k]]`
- [ ] `[[c + k]]`
- [ ] `[[c]]`
- [ ] `[[2*k]]`
Why: `c` is global, so each call changes the same variable: [[c]] + [[k]] + [[k]] = [[c + 2*k]].

### `int x = [[g]]; void f() { int x = [[l]]; x++; }` What does `f(); cout << x;` print in `main`?
Given: g = 1..20; l = 1..20
Require: g != l and g != l + 1
- [x] `[[g]]`
- [ ] `[[l + 1]]`
- [ ] `[[g + 1]]`
- [ ] `[[l]]`
Why: Inside `f`, `x` is a local that shadows the global; only the local changes. In `main`, `x` is still the global [[g]].

### `int scale(int v, int k = [[d]]) { return v * k; }` What does `cout << scale([[v]])[[pick(t, "", " + scale(" + v + ", " + m + ")")]];` print?
Given: d = 2..5; v = 2..9; m = 2..6; t = 0..1
Require: m != d
- [x] `[[v*d + t*v*m]]`
- [ ] `[[v + t*v*m]]`
- [ ] `[[v*m + t*v*d]]`
- [ ] `[[v*d*(1 + t) + 1]]`
Why: Without a second argument `k` takes its default [[d]]: `scale([[v]])` = [[v*d]].[[pick(t, "", " With an explicit " + m + ", scale(" + v + ", " + m + ") = " + v*m + ", total " + (v*d + v*m) + ".")]]

### Overloads: `int f(int x) { return x * [[a]]; }` and `int f(int x, int y) { return x + y; }`. What does `cout << f([[p]]) + f([[p]], [[q]]);` print?
Given: a = 2..5; p = 2..9; q = 2..9
Require: p != q
- [x] `[[p*a + p + q]]`
- [ ] `[[p*a + p*a]]`
- [ ] `[[(p + q)*a]]`
- [ ] `[[2*(p + q)]]`
Why: One argument picks the first version: [[p*a]]. Two arguments pick the second: [[p + q]]. Total [[p*a + p + q]].

### `int total = [[t]]; void spend(int amount = [[d]]) { total -= amount; }` What is `total` after `spend(); spend([[s]]);`?
Given: t = 50..200 step 10; d = 5..20 step 5; s = 10..40 step 10
Require: s != d
- [x] `[[t - d - s]]`
- [ ] `[[t - s]]`
- [ ] `[[t - 2*s]]`
- [ ] `[[t - 2*d]]`
Why: The first call uses the default [[d]]; the second passes [[s]]: [[t]] − [[d]] − [[s]] = [[t - d - s]].

### `for (int i = 0; i < [[n]]; i++) { int sq = i * i; }` What happens to `cout << sq;` right after the loop?
Given: n = 3..9
- [x] A compile error: `sq` doesn't exist outside the loop's block
- [ ] It prints `[[(n - 1)^2]]`
- [ ] It prints `[[n^2]]`
- [ ] It prints `0`
Why: `sq` is local to the loop body's block; after the closing brace its name is out of scope.

### What is the scope of a variable?
- [x] The part of the program where its name can be used
- [ ] Its type
- [ ] Its value
- [ ] How much memory it uses
Why: A local's scope ends at the closing brace of its block.

### Where is a global variable declared?
- [ ] Inside `main`
- [x] Outside all functions
- [ ] Inside a loop
- [ ] In a parameter list
Why: Declared outside any function, it can be used by every function in the file.

### Why should globals be used rarely?
- [ ] They are slower
- [x] Any function can change them, so bugs are hard to trace
- [ ] They can't hold numbers
- [ ] The compiler forbids more than one
Why: When something changes a global unexpectedly, every function is a suspect.

### What is shadowing?
- [x] A local variable hiding a global (or outer) variable with the same name
- [ ] Two functions with the same name
- [ ] A variable that has no value
- [ ] A comment that hides code
Why: Inside the inner scope the name refers to the local one.

### How does the compiler choose between overloaded functions?
- [ ] By the return type
- [x] By the number and types of the arguments in the call
- [ ] It picks the first one written
- [ ] Randomly
Why: Each overload has a different parameter list, and the call's arguments match exactly one.

### Where can default arguments go?
- [ ] Anywhere in the parameter list
- [x] At the end of the parameter list
- [ ] Only first
- [ ] Only in `main`
Why: Arguments are matched left to right, so only trailing ones can be left out.

### Do two calls of the same function share their local variables?
- [ ] Yes, locals keep their values between calls
- [x] No, each call gets fresh local variables
- [ ] Only if they are `int`
- [ ] Only in `main`
Why: Locals are created when the call starts and destroyed when it returns.

### Can two overloads differ only in their return type?
- [ ] Yes
- [x] No; their parameter lists must differ
- [ ] Only for `void`
- [ ] Only with default arguments
Why: The call `f(3)` doesn't say which return type it wants, so the compiler couldn't choose.
