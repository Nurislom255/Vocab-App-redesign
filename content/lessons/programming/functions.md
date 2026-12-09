---
title: Functions
word: function
week: 7
topic: Functions: Basics
tier: full
minutes: 5
---
## Core idea

A **function** is a named block of code that does one job. You write it once and **call** it as often as you need. Functions keep `main` short, avoid copy-pasting, and let you test each piece on its own.

```cpp
int square(int x) {      // return type, name, parameter
    return x * x;        // send a value back
}

int main() {
    cout << square(5);   // call: x becomes 5, prints 25
}
```

## The parts

- **Return type**: the type of value it sends back (`int`, `double`, ...). `void` means it returns nothing.
- **Name**: how you call it.
- **Parameters**: the inputs, each with a type, in parentheses. The values you pass in a call are the **arguments**.
- **Body**: the code in braces. `return` ends the function and sends the value back to the caller.

## Declaration and definition

The compiler reads top to bottom, so a function must be known before it is called. Either define it above `main`, or put a **declaration** (prototype) above `main` and the full **definition** below:

```cpp
int add(int a, int b);            // declaration: ends with ;
int main() { cout << add(2, 3); }
int add(int a, int b) { return a + b; }   // definition
```

## Pass by value

Parameters get **copies** of the arguments. Changing a parameter inside the function does **not** change the caller's variable:

```cpp
void addOne(int n) { n = n + 1; }
int x = 5;
addOne(x);
cout << x;     // still 5
```

To get a result out, `return` it: `x = addOne(x)` with an `int` version.

## Worked example

```cpp
int twice(int n) { return 2 * n; }
int plus3(int n) { return n + 3; }
cout << twice(plus3(4));   // plus3(4) = 7, twice(7) = 14
```

The inner call runs first; its result is the argument of the outer call.

## Recap

- A function: return type, name, parameters, body; `return` sends a value back.
- `void` functions return nothing.
- Declare (prototype) before use, or define above `main`.
- Parameters are copies: changing them doesn't change the caller's variables.

## Check yourself

### What does `cout << square(4);` print, with `square` returning `x * x`?
- [ ] `8`
- [x] `16`
- [ ] `4`
Why: `x` becomes 4 and `4 * 4 = 16` is returned.

### What does a `void` function return?
- [x] Nothing
- [ ] `0`
- [ ] `true`
Why: `void` means no value is sent back.

### `void addOne(int n) { n++; }` is called with `x = 5`. What is `x` afterwards?
- [x] `5`
- [ ] `6`
- [ ] `0`
Why: `n` is a copy; only the copy changes.

## Final test

### `int f(int x) { return [[a]] * x [[+b]]; }` What does `cout << f([[n]]);` print?
Given: a = 2..9; b = -9..9 not 0; n = 1..9
- [x] `[[a*n + b]]`
- [ ] `[[a*(n + b)]]`
- [ ] `[[a + n + b]]`
- [ ] `[[n]]`
Why: `x` becomes [[n]], so it returns `[[a]] * [[n]] [[+b]]` = [[a*n + b]].

### `int f(int x) { return x [[+a]]; }` and `int g(int x) { return [[k]] * x; }`. What does `cout << g(f([[n]]));` print?
Given: a = 1..9; k = 2..5; n = 1..9
- [x] `[[k*(n + a)]]`
- [ ] `[[k*n + a]]`
- [ ] `[[n + a]]`
- [ ] `[[k*n]]`
Why: The inner call runs first: `f([[n]])` = [[n + a]]. Then `g([[n + a]])` = [[k]] × [[n + a]] = [[k*(n + a)]].

### `void change(int n) { n = n * [[k]]; }` What does `int x = [[x]]; change(x); cout << x;` print?
Given: k = 2..9; x = 2..20
- [x] `[[x]]`
- [ ] `[[x*k]]`
- [ ] `0`
- [ ] `[[k]]`
Why: `n` is a copy of `x`. Multiplying the copy by [[k]] leaves `x` at [[x]].

### `int big(int a, int b) { if (a > b) return a; return b; }` What does `cout << big([[a]], [[b]]) + 1;` print?
Given: a = 1..50; b = 1..50
Require: a != b
- [x] `[[max(a, b) + 1]]`
- [ ] `[[min(a, b) + 1]]`
- [ ] `[[max(a, b)]]`
- [ ] `[[a + b + 1]]`
Why: `big` returns the larger argument, [[max(a, b)]]; then 1 is added: [[max(a, b) + 1]].

### `int sq(int x) { return x * x; }` What does `cout << sq([[a]]) + sq([[b]]);` print?
Given: a = 2..9; b = 2..9
Require: a != b
- [x] `[[a^2 + b^2]]`
- [ ] `[[(a + b)^2]]`
- [ ] `[[2*a + 2*b]]`
- [ ] `[[a*b]]`
Why: Each call returns a square: [[a^2]] + [[b^2]] = [[a^2 + b^2]].

### `int f(int n) { cout << n; return n + [[k]]; }` What does `int r = f([[n]]); cout << " " << r;` print?
Given: k = 1..9; n = 1..20
- [x] `[[n]] [[n + k]]`
- [ ] `[[n + k]] [[n + k]]`
- [ ] ` [[n + k]]`
- [ ] `[[n]] [[n]]`
Why: The call first prints `n` ([[n]]), then returns [[n + k]], which is stored in `r` and printed after the space.

### What is a function's return type?
- [x] The type of the value it sends back
- [ ] The type of its first parameter
- [ ] The name of the function
- [ ] The number of lines in it
Why: `int square(int x)` returns an `int`; `void` means it returns nothing.

### What is the difference between a parameter and an argument?
- [ ] There is none
- [x] A parameter is the variable in the definition; an argument is the value passed in a call
- [ ] Arguments are in the definition; parameters in the call
- [ ] Parameters are always `int`
Why: In `square(5)`, 5 is the argument and `x` is the parameter that receives it.

### What does `return` do?
- [x] Ends the function and sends a value back to the caller
- [ ] Prints a value
- [ ] Restarts the function
- [ ] Declares a variable
Why: Any code after a `return` in the same path doesn't run.

### Why put a function declaration (prototype) above `main`?
- [ ] To make it faster
- [x] So the compiler knows the function before it is called, while the definition is below
- [ ] It is required for every variable
- [ ] To call it automatically
Why: The compiler reads top to bottom and must see a function's name and types before its first call.

### How does a declaration differ from a definition?
- [x] The declaration has no body and ends with `;`; the definition includes the body
- [ ] They are identical
- [ ] The declaration has the body
- [ ] Declarations go inside `main`
Why: `int add(int a, int b);` only announces the function; the definition gives its code.

### What does "pass by value" mean?
- [ ] The function gets the original variable
- [x] The function gets a copy of the argument
- [ ] The function returns nothing
- [ ] Only numbers can be passed
Why: Changes to the copy don't affect the caller's variable.

### Why use functions?
- [ ] They make programs slower but shorter
- [x] To reuse code, keep `main` short, and test each piece separately
- [ ] C++ requires at least five
- [ ] To avoid using variables
Why: Writing a job once and calling it many times avoids copy-paste mistakes.

### What happens to code after `return` in the same block?
- [ ] It runs afterwards
- [x] It doesn't run; the function has already ended
- [ ] It runs first
- [ ] It causes a compile error always
Why: `return` leaves the function immediately and goes back to the caller.
