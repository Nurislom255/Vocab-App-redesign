---
title: Exceptions, RAII and smart pointers
word: RAII
week: 13
topic: Exception handling, RAII and smart pointers
tier: full
minutes: 5
---
## Core idea

Things go wrong: a file is missing, a value is out of range. **Exceptions** separate the code that detects a problem from the code that knows how to handle it. And because an exception can jump out of a function at any point, C++ relies on **RAII** to make sure resources are always cleaned up, with **smart pointers** doing it for memory.

## throw, try, catch

```cpp
double safeDiv(double a, double b) {
    if (b == 0) throw invalid_argument("divide by zero");
    return a / b;
}
try {
    cout << safeDiv(6, 3);        // 2
    cout << safeDiv(1, 0);        // throws: the rest of the try block is skipped
    cout << "never printed";
} catch (const invalid_argument& e) {
    cout << "Error: " << e.what();
}
```

- `throw` leaves the function immediately and searches outward for a matching `catch`.
- `catch` blocks are tried **in order**; the first matching type wins. Catch by `const&`.
- Standard exceptions derive from `std::exception`, so `catch (const exception& e)` catches all of them. Put more specific catches **first**.
- An exception nobody catches ends the program.

## Custom exceptions

```cpp
class InsufficientFunds : public runtime_error {
public:
    InsufficientFunds(int need) : runtime_error("need " + to_string(need) + " more") {}
};
```

## RAII: resource acquisition is initialisation

While an exception travels outward, every local object in the functions it leaves is **destroyed** (stack unwinding). RAII uses that: wrap every resource in an object whose **constructor acquires** it and whose **destructor releases** it. Then cleanup happens no matter how the function exits. `ifstream` closes its file, `lock_guard` unlocks a mutex, `vector` frees its memory.

A raw `new` is not safe: if an exception is thrown before the matching `delete`, the memory leaks.

## Smart pointers

```cpp
#include <memory>
unique_ptr<Shape> a = make_unique<Circle>(2);    // sole owner, deletes automatically
unique_ptr<Shape> b = move(a);                    // ownership moves; a is now empty
shared_ptr<Shape> s1 = make_shared<Rect>(2, 3);
shared_ptr<Shape> s2 = s1;                        // both own it; use_count() == 2
```

- `unique_ptr`: exactly one owner; can't be copied, only moved. Use it by default.
- `shared_ptr`: shared ownership with a **reference count**; the object is deleted when the last `shared_ptr` goes away.
- With smart pointers you never write `delete`, and the Rule of Three (week 6) often becomes unnecessary.

## Worked example

`try { Logger log; throw 7; } catch (int x) { cout << x; }` where `~Logger` prints "closed": output `closed7`. The destructor runs during unwinding, before the catch block.

## Recap

- `throw` → nearest matching `catch` outward; specific catches first.
- Stack unwinding destroys locals → RAII cleans up automatically.
- `unique_ptr` (one owner, move only), `shared_ptr` (counted).
- Avoid raw `new`/`delete`.

## Check yourself

### What happens to the rest of a try block after an exception is thrown?
- [x] It is skipped
- [ ] It runs after the catch
- [ ] It runs before the catch
Why: Control jumps straight to the matching catch.

### What does RAII tie a resource's release to?
- [ ] A `catch` block
- [x] An object's destructor
- [ ] The end of `main`
Why: Destructors run automatically, even during exceptions.

### Can a `unique_ptr` be copied?
- [ ] Yes
- [x] No, only moved
- [ ] Only into a shared_ptr
Why: It must remain the only owner.

## Final test

### `try { cout << "[[pick(u, "A", "P")]]"; [[pick(t, "throw 1;", "")]] cout << "[[pick(u, "B", "Q")]]"; } catch (int) { cout << "[[pick(u, "C", "R")]]"; } cout << "[[pick(u, "D", "S")]]";` What is printed?
Given: t = 0..1; u = 0..1
- [x] `[[pick(2*t + u, "ACD", "PRS", "ABD", "PQS")]]`
- [ ] `[[pick(u, "ABCD", "PQRS")]]`
- [ ] `[[pick(2*t + u, "ABD", "PQS", "ACD", "PRS")]]`
- [ ] `[[pick(2*t + u, "AC", "PR", "AB", "PQ")]]`
Why: [[pick(t, "After the throw, the rest of the try block is skipped and the catch runs; then execution continues after it", "Nothing is thrown, so the whole try block runs, the catch is skipped, then execution continues")]].

### A function multiplies a running total by [[m]] and throws when the total exceeds [[lim]]. Starting at 1, how many multiplications succeed before it throws?
Given: m = 2..5; lim = 50..500 step 50
- [x] [[floor(log10(lim)/log10(m))]]
- [ ] [[floor(log10(lim)/log10(m)) + 1]]
- [ ] [[floor(lim/m)]]
- [ ] [[m]]
Why: After n steps the total is [[m]]ⁿ; the largest power not over [[lim]] is [[m]]^[[floor(log10(lim)/log10(m))]] = [[m^floor(log10(lim)/log10(m))]], and the next step throws.

### `struct G { char c; G(char x) : c(x) { cout << c; } ~G() { cout << char(c + 32); } };` What does `try { G a('[[pick(u, "A", "P", "X")]]'); G b('[[pick(u, "B", "Q", "Y")]]'); throw [[pick(t, "0", "'x'", "1.5")]]; } catch ([[pick(t, "int", "char", "double")]]) { cout << "!"; }` print?
Given: t = 0..2; u = 0..2
- [x] `[[pick(u, "ABba!", "PQqp!", "XYyx!")]]`
- [ ] `[[pick(u, "AB!ba", "PQ!qp", "XY!yx")]]`
- [ ] `[[pick(u, "ABab!", "PQpq!", "XYxy!")]]`
- [ ] `[[pick(u, "AB!", "PQ!", "XY!")]]`
Why: Stack unwinding destroys `b` then `a` (lowercase letters, reverse order) before the catch block runs.

### `shared_ptr<int> p = make_shared<int>(5);` then `[[n]]` more `shared_ptr`s are copied from `p`, and [[k]] of them later go out of scope. What is `p.use_count()`?
Given: n = 2..8; k = 0..8
Require: k <= n
- [x] [[1 + n - k]]
- [ ] [[1 + n]]
- [ ] 1
- [ ] [[n - k]]
Why: The count is 1 (`p`) + [[n]] copies − [[k]] destroyed = [[1 + n - k]].

### Which catch runs for `throw [[pick(u, "out_of_range", "invalid_argument", "length_error")]]("x");` with `catch (const [[pick(t, "exception", "logic_error")]]& e) { A } catch (const [[pick(u, "out_of_range", "invalid_argument", "length_error")]]& e) { B }`?
Given: t = 0..1; u = 0..2
- [x] `A`: the first matching catch wins, and [[pick(u, "out_of_range", "invalid_argument", "length_error")]] is a kind of [[pick(t, "exception", "logic_error")]]
- [ ] `B`: the most specific catch always wins
- [ ] Both, in order
- [ ] Neither: the program ends
Why: Catches are tried in order, so the specific catch should come first.

### A function does `int* p = new int[[[n]]];` then calls `g()`, which throws, before `delete[] p;`. How many ints leak per call, and what fixes it?
Given: n = 10..90 step 10
- [x] [[n]]; use a `vector<int>` or `unique_ptr<int[]>` instead
- [ ] 0; the exception frees it
- [ ] [[n]]; add a second `delete[]` after the catch in main
- [ ] 1; use `delete` instead of `delete[]`
Why: The jump skips `delete[]`, and a raw pointer has no destructor. An RAII object frees the memory during unwinding.

### What does `e.what()` return?
- [x] The message describing the exception
- [ ] The line number
- [ ] The exception's type
- [ ] An error code
Why: It's the string passed to the constructor.

### Why put more specific catch blocks first?
- [ ] They run faster
- [x] Catches are tried in order, so a general one would swallow everything first
- [ ] The compiler requires alphabetical order
- [ ] It doesn't matter
Why: `catch (exception&)` matches all standard exceptions.

### What is stack unwinding?
- [ ] Deleting the heap
- [x] Destroying local objects in each function an exception leaves
- [ ] Undoing variable changes
- [ ] Restarting the program
Why: It's what makes RAII cleanup automatic.

### What happens to an exception that nobody catches?
- [x] The program terminates
- [ ] It is ignored
- [ ] It is printed and the program continues
- [ ] It is caught by the destructor
Why: `std::terminate` is called.

### When is an object owned by `shared_ptr`s deleted?
- [ ] When the first owner goes away
- [x] When the last owner goes away (count reaches 0)
- [ ] Never
- [ ] At the end of main
Why: The reference count tracks owners.

### Which smart pointer should you use by default?
- [x] `unique_ptr`
- [ ] `shared_ptr`
- [ ] A raw pointer
- [ ] `auto_ptr`
Why: It has no counting overhead and makes ownership clear.

### Which is an example of RAII from the standard library?
- [ ] `int`
- [x] `ifstream`, which closes its file in its destructor
- [ ] `cout`
- [ ] `throw`
Why: Constructor acquires, destructor releases.

### How do you make your own exception type?
- [ ] Use a macro
- [x] Derive a class from `std::exception` or one of its subclasses
- [ ] Throw a string
- [ ] It's impossible
Why: Then `catch (const exception&)` still catches it.
