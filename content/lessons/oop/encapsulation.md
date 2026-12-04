---
title: Encapsulation in depth
word: encapsulation
week: 4
topic: Encapsulation in depth
tier: full
minutes: 5
---
## Core idea

Making data private is only the start. Good encapsulation means the class keeps an **invariant**, a rule that is true for every object at all times, such as "a percentage is between 0 and 100". The tools for this are **getters and setters** that check their input, **const member functions** that promise not to change anything, **static members** shared by all objects, and the occasional trusted **friend**.

## Getters, setters and invariants

```cpp
class Volume {
    int level = 50;                       // invariant: 0 ≤ level ≤ 100
public:
    int get() const { return level; }
    void set(int v) {
        if (v < 0) v = 0;
        if (v > 100) v = 100;             // clamp: never break the rule
        level = v;
    }
};
```

A setter can **clamp** a bad value (as here), **ignore** it, or **throw** an exception (week 13). Either way, no object can ever hold an invalid level. Don't write a getter and setter for every member by reflex: expose only what users of the class really need.

## const member functions

A member function marked `const` promises not to change the object:

```cpp
int get() const { return level; }
```

On a `const` object (or a `const&` parameter), **only** const member functions can be called. Calling a non-const function such as `set` on it is a compile error. Mark every function that only reads as `const`.

## static members

A **static** data member belongs to the **class**, not to any one object: there is a single copy shared by all objects.

```cpp
class Ticket {
    static int issued;        // one counter for all tickets
    int number;
public:
    Ticket() { issued++; number = issued; }
    int num() const { return number; }
    static int count() { return issued; }
};
int Ticket::issued = 0;       // defined once, in a .cpp file
```

After creating 3 tickets, `Ticket::count()` is 3, and the tickets have numbers 1, 2, 3. A static member function has no `this` and can only use static members.

## friend functions

A class can declare a function as its **friend**, giving it access to private members:

```cpp
class Wallet {
    int cash;
public:
    Wallet(int c) : cash(c) {}
    friend int total(const Wallet& a, const Wallet& b);
};
int total(const Wallet& a, const Wallet& b) { return a.cash + b.cash; }
```

Use friends sparingly. They are mainly useful for operators like `<<` (next week).

## Worked example

`Volume v; v.set(130); v.set(v.get() - 40);` → the first call clamps to 100, the second sets 60.

## Recap

- Invariant: a rule every object always satisfies; setters enforce it.
- `const` member functions only read; only they can be called on const objects.
- `static` members: one copy per class; static functions have no `this`.
- `friend` functions may access private members; use rarely.

## Check yourself

### What is a class invariant?
- [x] A rule that holds for every object at all times
- [ ] A constant variable
- [ ] A static member
Why: Setters and constructors keep it true.

### How many copies of a static data member exist?
- [ ] One per object
- [x] One for the whole class
- [ ] None until you call it
Why: It belongs to the class and is shared.

### What does `const` after a member function's parameter list promise?
- [ ] The function returns a constant
- [x] The function does not change the object
- [ ] The function is static
Why: It can be called on const objects.

## Final test

### Using `Volume`, what does `Volume v; v.set([[a]]); cout << v.get();` print?
Given: t = 0..1; j = 1..6; a = pick(t, -5*j, 100 + 10*j)
- [x] `[[min(max(a, 0), 100)]]`
- [ ] `[[a]]`
- [ ] `50`
- [ ] `[[pick(t, 100, 0)]]`
Why: `set` clamps values below 0 to 0 and above 100 to 100: [[a]] becomes [[min(max(a, 0), 100)]].

### Using `Volume`, what does `Volume v; v.set([[a]]); v.set(v.get() [[+b]]); cout << v.get();` print?
Given: a = 20..90 step 10; b = -60..60 step 10
Require: b != 0
- [x] `[[min(max(a + b, 0), 100)]]`
- [ ] `[[a + b]]`
- [ ] `[[a]]`
- [ ] `[[50 + b]]`
Why: After `set([[a]])` the level is [[a]]; then [[a]] [[+b]] = [[a + b]] is clamped to [[min(max(a + b, 0), 100)]].

### Using `Ticket`, what does `Ticket a, b, c; Ticket d; cout << d.num() << " " << Ticket::count();` print after [[k]] other tickets were created earlier?
Given: k = 0..20
- [x] `[[k + 4]] [[k + 4]]`
- [ ] `4 [[k + 4]]`
- [ ] `1 4`
- [ ] `[[k + 4]] 4`
Why: `issued` is shared by all tickets. Before `d` it was [[k + 3]]; `d` makes it [[k + 4]] and takes that number.

### Using `Ticket`, what is `Ticket::count()` after `for (int i = 0; i < [[n]]; i++) { Ticket t; }` (starting from 0)?
Given: n = 2..15
- [x] `[[n]]`
- [ ] `1`
- [ ] `0`
- [ ] `[[n - 1]]`
Why: Each loop pass creates a ticket and `issued++` runs; the counter is static, so it is not lost when `t` is destroyed.

### Using `Wallet` and the friend `total`, what does `Wallet a([[x]]), b([[y]]); cout << total(a, b);` print?
Given: x = 1..100; y = 1..100
- [x] `[[x + y]]`
- [ ] A compile error: `cash` is private
- [ ] `[[x]]`
- [ ] `[[x*y]]`
Why: `total` is a friend of `Wallet`, so it may read the private `cash`: [[x]] + [[y]] = [[x + y]].

### `void show(const Volume& v) { [[pick(t, "cout << v.get();", "v.set(10);", "int x = v.get() + 1;", "v.set(v.get());")]] }` Does this compile?
Given: t = 0..3
- [x] [[pick(t % 2, "Yes: get is a const member function", "No: set is not const, and v is a const reference")]]
- [ ] [[pick(t % 2, "No: get can't be called on a const reference", "Yes: any function can be called on a reference")]]
- [ ] No: const references can't be used at all
- [ ] Yes: const is ignored for references
Why: On a const object or const reference only const member functions can be called.

### Why should a setter check its argument?
- [x] To keep the class invariant true, so no object holds an invalid value
- [ ] To make the program slower
- [ ] Because setters must return a bool
- [ ] It shouldn't
Why: Otherwise making the member private would protect nothing.

### Can a static member function use `this`?
- [ ] Yes, always
- [x] No, it isn't called on an object
- [ ] Only in a constructor
- [ ] Only if it is const
Why: It belongs to the class, so there is no current object.

### Where is a static data member like `Ticket::issued` defined (given its storage)?
- [ ] In every constructor
- [x] Once, outside the class, usually in the `.cpp` file
- [ ] In `main` only
- [ ] It needs no definition
Why: `int Ticket::issued = 0;` creates the single shared variable.

### What does a friend declaration give a function?
- [ ] Membership in the class
- [x] Access to the class's private and protected members
- [ ] A `this` pointer
- [ ] Static storage
Why: The function stays outside the class but is trusted.

### Should every private member get a public getter and setter?
- [ ] Yes, always
- [x] No: expose only what users of the class need
- [ ] Only if it is an int
- [ ] Only static members
Why: A setter for everything would let users break the invariants.

### Which functions should be marked `const`?
- [x] Every member function that does not change the object
- [ ] Only constructors
- [ ] Only static functions
- [ ] None
Why: Then they also work on const objects and const references.

### What are three ways a setter can handle an invalid value?
- [ ] Crash, print, or ignore
- [x] Clamp it, ignore it, or throw an exception
- [ ] Store it anyway, log it, or return it
- [ ] Make it static, const, or friend
Why: Each keeps the invariant intact.

### What can a static member function access directly?
- [ ] All members of any object
- [x] Only static members of its class
- [ ] Only private members
- [ ] Nothing
Why: Without an object there are no non-static members to use.
