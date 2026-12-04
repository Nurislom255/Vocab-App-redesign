---
title: Classes and objects
word: class
week: 14
topic: Introduction to OOP
tier: hard
minutes: 6
---
## Core idea

A struct groups data. A **class** groups data **and** the functions that work on it. Object-oriented programming (OOP) builds programs from **objects**: each object is one instance of a class, with its own values. The class is the blueprint; objects are the houses built from it.

## A first class

```cpp
class Counter {
private:
    int count;                 // data member, hidden
public:
    Counter() { count = 0; }   // constructor
    void click() { count++; }  // member functions
    int value() { return count; }
};

Counter a, b;      // two objects, each with its own count
a.click(); a.click(); b.click();
cout << a.value() << " " << b.value();   // 2 1
```

- **Data members** (`count`) hold each object's state.
- **Member functions** (`click`, `value`) are called on an object with the dot: `a.click()`.
- Each object has its own copy of the data members: clicking `a` doesn't change `b`. Copying an object (`Counter b = a;`) makes a separate object that starts with the same values.

## Encapsulation: public and private

- `private` members can only be used **inside** the class's own member functions.
- `public` members can be used from anywhere.

Writing `a.count = 100;` in `main` is a **compile error**, because `count` is private. Other code must go through the public functions. This is **encapsulation**: the class protects its data, so it can't be put into an invalid state (a click counter can never go negative if only `click` changes it). In a `class`, members are private unless you say otherwise; in a `struct`, they are public.

## Constructors

A **constructor** has the class's name and no return type. It runs automatically when an object is created, so the object starts in a valid state. Constructors can take parameters and can be overloaded:

```cpp
class Rectangle {
private:
    int w, h;
public:
    Rectangle(int width, int height) { w = width; h = height; }
    int area() { return w * h; }
};

Rectangle r(3, 4);
cout << r.area();   // 12
```

## Worked example

```cpp
class Account {
private:
    double balance;
public:
    Account(double start) { balance = start; }
    void deposit(double x) { if (x > 0) balance += x; }
    double get() { return balance; }
};
Account acc(100);
acc.deposit(50);
acc.deposit(-30);        // ignored: deposit checks x > 0
cout << acc.get();       // 150
```

## Recap

- Class = data members + member functions; objects are instances.
- `obj.function()` calls a member function on that object; each object has its own data.
- `private`: only inside the class; `public`: anywhere. Encapsulation protects the data.
- Constructors: class name, no return type, run on creation.

## Check yourself

### Two `Counter` objects: `a` is clicked twice and `b` once. What is `a.value()`?
- [ ] `3`
- [x] `2`
- [ ] `1`
Why: Each object has its own `count`.

### What happens with `a.count = 100;` in `main` when `count` is private?
- [x] A compile error
- [ ] `count` becomes 100
- [ ] Nothing
Why: Private members can only be used inside the class.

### When does a constructor run?
- [ ] When you call it by name later
- [x] Automatically when an object is created
- [ ] At the end of `main`
Why: That's what makes every new object start in a valid state.

## Final test

### Using the `Counter` class, what does `Counter a, b; [[pick(t, "a.click(); ", "a.click(); a.click(); ", "a.click(); a.click(); a.click(); ")]]b.click(); b.click(); cout << a.value() + [[k]] * b.value();` print?
Given: t = 0..2; k = 2..5
- [x] `[[(t + 1) + 2*k]]`
- [ ] `[[(t + 3)*k]]`
- [ ] `[[(t + 1) + k]]`
- [ ] `[[t + 3]]`
Why: `a` was clicked [[t + 1]] time[[if(t > 0, "s", "")]] and `b` twice, each with its own count: [[t + 1]] + [[k]] × 2 = [[(t + 1) + 2*k]].

### With the `Rectangle` class, what does `Rectangle r([[w]], [[h]]); cout << r.area();` print?
Given: w = 2..12; h = 2..12
Require: w != h
- [x] `[[w*h]]`
- [ ] `[[2*(w + h)]]`
- [ ] `[[w + h]]`
- [ ] `[[w]]`
Why: The constructor stores `w` = [[w]] and `h` = [[h]]; `area()` returns [[w]] × [[h]] = [[w*h]].

### With the `Account` class, what does `Account acc([[s]]); acc.deposit([[a]]); acc.deposit([[-b]]); acc.deposit([[c]]); cout << acc.get();` print?
Given: s = 0..200 step 10; a = 10..90 step 10; b = 10..50 step 10; c = 5..50 step 5
- [x] `[[s + a + c]]`
- [ ] `[[s + a - b + c]]`
- [ ] `[[s]]`
- [ ] `[[a + c]]`
Why: The constructor starts the balance at [[s]]. `deposit` ignores [[-b]] because it is not above 0, so the balance is [[s]] + [[a]] + [[c]] = [[s + a + c]].

### `class Box { public: int v; Box(int x) { v = x * [[k]]; } };` What does `Box b([[n]]); b.v += 1; cout << b.v;` print?
Given: k = 2..5; n = 2..12
- [x] `[[n*k + 1]]`
- [ ] `[[n + 1]]`
- [ ] `[[(n + 1)*k]]`
- [ ] A compile error: `v` is private
Why: The constructor sets `v` to [[n]] × [[k]] = [[n*k]]; `v` is public here, so `main` can add 1: [[n*k + 1]].

### `Counter c;` then `for (int i = 0; i < [[n]]; i++) c.click();` What is `c.value()`?
Given: n = 2..20
- [x] `[[n]]`
- [ ] `[[n - 1]]`
- [ ] `[[n + 1]]`
- [ ] `0`
Why: The constructor starts `count` at 0 and each of the [[n]] clicks adds 1.

### `Counter a;` is clicked [[p]] times, then `Counter b = a;` and `b` is clicked [[q]] more times. What does `cout << a.value() << " " << b.value();` print?
Given: p = 1..5; q = 1..5
- [x] `[[p]] [[p + q]]`
- [ ] `[[p + q]] [[p + q]]`
- [ ] `[[p]] [[q]]`
- [ ] `[[p + q]] [[p]]`
Why: `Counter b = a;` makes a separate copy that starts with count [[p]]; clicking `b` changes only `b`: [[p + q]]. `a` stays at [[p]].

### What is the difference between a class and an object?
- [x] A class is the blueprint; an object is one instance built from it
- [ ] They are the same
- [ ] An object is the blueprint; a class is an instance
- [ ] A class is a function
Why: `Counter` is the class; `a` and `b` are objects of it.

### What is encapsulation?
- [ ] Putting all code in `main`
- [x] Hiding data as private and allowing access only through public member functions
- [ ] Using many global variables
- [ ] Copying objects
Why: The class controls how its data can change, keeping it valid.

### Who can use a `private` member?
- [ ] Any code
- [x] Only the class's own member functions
- [ ] Only `main`
- [ ] Nobody
Why: Code outside the class gets a compile error.

### What does a constructor look like?
- [x] It has the class's name and no return type
- [ ] It returns `void`
- [ ] It must be called `init`
- [ ] It is private always
Why: `Rectangle(int width, int height) { ... }` inside `class Rectangle`.

### How do you call a member function on an object `r`?
- [ ] `area(r)`
- [x] `r.area()`
- [ ] `r->area` always
- [ ] `Rectangle.area()`
Why: The dot picks the member of that object.

### In a `class`, what are members by default?
- [x] Private
- [ ] Public
- [ ] Global
- [ ] Constant
Why: Unlike a `struct`, a class hides its members unless you write `public:`.

### Do two objects of the same class share their data members?
- [ ] Yes, always
- [x] No, each object has its own copy
- [ ] Only if they are created on the same line
- [ ] Only for `int` members
Why: Clicking one counter doesn't change another.

### Why give a class a constructor?
- [ ] To delete objects
- [x] So every object starts in a valid state automatically
- [ ] To make the class public
- [ ] It is never useful
Why: Without one, `count` could start as garbage.
