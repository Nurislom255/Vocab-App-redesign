---
title: Constructors, destructors and object lifetime
word: constructor
week: 3
topic: Constructors and destructors
tier: hard
minutes: 6
---
## Core idea

An object should be valid from the moment it exists until the moment it disappears. A **constructor** runs automatically when an object is created and sets it up; a **destructor** runs automatically when it is destroyed and cleans up. Between them is the object's **lifetime**. C++ gives you several kinds of constructor and a precise rule for when each runs.

## Kinds of constructor

```cpp
class Box {
    int w, h;
public:
    Box() : w(1), h(1) {}                     // default constructor
    Box(int s) : w(s), h(s) {}                 // parameterised (a square)
    Box(int w, int h) : w(w), h(h) {}          // parameterised
    Box(const Box& o) : w(o.w), h(o.h) {}      // copy constructor
    int area() const { return w * h; }
};
Box a;           // 1 × 1
Box b(3);        // 3 × 3
Box c(2, 5);     // 2 × 5
Box d = c;       // copy: 2 × 5
```

- The part after `:` is the **initialiser list**. It sets members before the body runs, and it is the only way to set `const` members and references. `w(w)` is fine: the member `w` gets the parameter `w`.
- Parameters can have **defaults**: `Box(int w = 1, int h = 1)` covers all three of `Box()`, `Box(4)` and `Box(4, 2)`.
- If you write no constructor at all, the compiler provides a default one (which leaves `int` members uninitialised!). If you write any constructor, it no longer does.
- The **copy constructor** runs when an object is created from another one: `Box d = c;`, `Box d(c);`, or when passing by value. If you don't write one, the compiler copies each member.

## The `this` pointer

Inside a member function, `this` points to the object the function was called on. It helps when names clash (`this->w = w;`) and lets functions return the object itself for **chaining**:

```cpp
class Sum {
    int total = 0;
public:
    Sum& add(int x) { total += x; return *this; }
    int get() const { return total; }
};
Sum s;
s.add(2).add(5).add(1);   // total is 8
```

## Destructors and lifetime

The destructor is named `~Box()`, takes no parameters, and runs automatically:

- for a local object, when its block `{ }` ends;
- for an object made with `new`, at `delete` (week 6).

Local objects are destroyed in the **reverse** order of creation: `Box a; Box b;` destroys `b` first, then `a`. An object created inside a loop body is created and destroyed on every pass.

## Worked example

```cpp
struct Loud {
    char n;
    Loud(char c) : n(c) { cout << "+" << n; }
    ~Loud() { cout << "-" << n; }
};
int main() {
    Loud a('A');
    { Loud b('B'); }
    Loud c('C');
}   // prints +A+B-B+C-C-A
```

`b` dies at the end of its inner block; `c` and `a` die at the end of `main`, newest first.

## Recap

- Constructors: default, parameterised, copy; use initialiser lists and default arguments.
- `this` points to the current object; `return *this` enables chaining.
- Destructor `~Name()` runs when the object's lifetime ends; locals die in reverse order.

## Check yourself

### When does a constructor run?
- [x] Automatically, when the object is created
- [ ] When you call it by name later
- [ ] At the end of the program
Why: That guarantees every object starts valid.

### `Box d = c;` where `c` is a `Box`. Which constructor runs?
- [ ] The default constructor
- [x] The copy constructor
- [ ] No constructor
Why: `d` is being created from an existing `Box`.

### What is the destructor of class `Box` called?
- [ ] `Box()`
- [x] `~Box()`
- [ ] `delete Box()`
Why: A tilde and the class name, no parameters.

## Final test

### `class R { int w, h; public: R(int a = [[d1]], int b = [[d2]]) : w(a), h(b) {} int area() const { return w * h; } };` What does `R r([[x]]); cout << r.area();` print?
Given: d1 = 1..6; d2 = 2..9; x = 2..12
Require: x != d1 and d1 != d2
- [x] `[[x*d2]]`
- [ ] `[[d1*d2]]`
- [ ] `[[x*d1]]`
- [ ] `[[x*x]]`
Why: `R r([[x]])` gives `a = [[x]]` and uses the default `b = [[d2]]`: area [[x]] × [[d2]] = [[x*d2]].

### `class T { int id; public: T(int i) : id(i) {} T(const T& o) : id(o.id + [[k]]) {} int get() const { return id; } };` What does `T a([[n]]); T b = a; T c = b; cout << c.get();` print?
Given: n = 1..50; k = 1..10
- [x] `[[n + 2*k]]`
- [ ] `[[n + k]]`
- [ ] `[[n]]`
- [ ] `[[n + 3*k]]`
Why: Each copy runs the copy constructor, which adds [[k]]: `b` gets [[n + k]] and `c` gets [[n + 2*k]].

### Using `Sum`, what does `Sum s; s.add([[a]]).add([[b]]).add([[c]]); cout << s.get();` print?
Given: a = -9..20; b = -9..20; c = -9..20
- [x] `[[a + b + c]]`
- [ ] `[[a]]`
- [ ] `[[c]]`
- [ ] `0`
Why: `add` returns a reference to the same object (`*this`), so all three calls add to one `total`: [[a + b + c]].

### `struct L { L() { cout << "C"; } ~L() { cout << "D"; } };` How many times does `D` appear when `for (int i = 0; i < [[n]]; i++) { L x; }` runs?
Given: n = 2..12
- [x] [[n]]
- [ ] 1
- [ ] 0
- [ ] [[2*n]]
Why: `x` is created and destroyed on every pass of the loop: [[n]] destructions.

### Using the `Loud` struct from the lesson, what does `int main() { Loud a('[[p]]'); Loud b('[[q]]'); Loud c('[[r]]'); }` print?
Given: t = 0..3; p = pick(t, "A", "X", "P", "K"); q = pick(t, "B", "Y", "Q", "L"); r = pick(t, "C", "Z", "R", "M")
- [x] `+[[p]]+[[q]]+[[r]]-[[r]]-[[q]]-[[p]]`
- [ ] `+[[p]]+[[q]]+[[r]]-[[p]]-[[q]]-[[r]]`
- [ ] `+[[p]]-[[p]]+[[q]]-[[q]]+[[r]]-[[r]]`
- [ ] `+[[p]]+[[q]]+[[r]]`
Why: All three live until the end of `main`, and local objects are destroyed in reverse order of creation.

### `class Box { int w, h; public: Box() : w([[a]]), h([[b]]) {} Box(int s) : w(s), h(s) {} int area() const { return w * h; } };` What does `Box p; Box q([[s]]); cout << p.area() + q.area();` print?
Given: a = 1..6; b = 1..6; s = 2..9
- [x] `[[a*b + s*s]]`
- [ ] `[[a*b + s]]`
- [ ] `[[s*s]]`
- [ ] `[[(a + s)*(b + s)]]`
Why: `p` uses the default constructor ([[a]] × [[b]] = [[a*b]]); `q` is a [[s]] × [[s]] square ([[s*s]]). Sum: [[a*b + s*s]].

### What does an initialiser list do?
- [x] Sets data members before the constructor body runs
- [ ] Lists all objects of a class
- [ ] Calls the destructor
- [ ] Declares the class
Why: `Box(int s) : w(s), h(s) {}` initialises `w` and `h` directly.

### When is the copy constructor called?
- [ ] When an object is destroyed
- [x] When a new object is created from an existing one, e.g. `T b = a;` or passing by value
- [ ] When two objects are compared
- [ ] Only when you call it by name
Why: It builds the new object as a copy.

### You write `Box(int s)` and no other constructor. Does `Box b;` compile?
- [ ] Yes, the compiler adds a default constructor anyway
- [x] No: once you write any constructor, no default one is generated
- [ ] Yes, `s` becomes 0
- [ ] Only in a header file
Why: Add `Box()` or a default argument to allow it.

### What does `this` point to inside a member function?
- [x] The object the function was called on
- [ ] The class itself
- [ ] The first data member
- [ ] The calling function
Why: In `a.add(3)`, `this` is `&a`.

### Why does `add` return `Sum&` (a reference) for chaining?
- [ ] To return a copy
- [x] So each `.add` in the chain works on the same object
- [ ] References are faster to print
- [ ] It is required for all member functions
Why: Returning a copy would add later values to temporary copies, not to `s`.

### In what order are local objects destroyed at the end of a block?
- [ ] In the order they were created
- [x] In reverse order of creation
- [ ] In alphabetical order
- [ ] Randomly
Why: The newest object is destroyed first, like a stack.

### What is a destructor used for?
- [ ] Creating objects
- [x] Cleaning up when an object's lifetime ends, such as releasing memory or closing files
- [ ] Copying objects
- [ ] Printing objects
Why: It runs automatically, so cleanup can't be forgotten.

### Which members must be set in the initialiser list rather than in the constructor body?
- [x] `const` members and references
- [ ] All `int` members
- [ ] Static members
- [ ] Private members
Why: They can't be assigned after they exist, only initialised.
