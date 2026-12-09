---
title: Design principles and patterns
word: design pattern
week: 14
topic: SOLID principles and design patterns
tier: full
minutes: 5
---
## Core idea

Knowing classes, inheritance and virtual functions is not the same as designing well. Experienced developers follow a few **principles** that keep code easy to change, and reuse proven **design patterns**: named solutions to problems that keep coming up.

## SOLID

| | Principle | In one line |
|---|---|---|
| **S** | Single responsibility | A class should have one reason to change. |
| **O** | Open/closed | Open for extension, closed for modification: add new classes instead of editing old ones. |
| **L** | Liskov substitution | A derived object must work anywhere its base is expected. |
| **I** | Interface segregation | Many small interfaces beat one huge one. |
| **D** | Dependency inversion | Depend on abstractions (interfaces), not concrete classes. |

Examples:

- A `Report` class that computes totals **and** prints HTML **and** saves to disk breaks S: split it.
- A `switch` on shape type inside `drawAll` breaks O: every new shape means editing it. A virtual `draw()` (week 9) lets new shapes plug in.
- `Square` inheriting from `Rectangle` breaks L if setting a square's width secretly changes its height too: code expecting a rectangle is surprised.

## Three classic patterns

**Singleton**: exactly one instance, with global access.

```cpp
class Config {
    Config() {}                              // private: no one else can create one
public:
    static Config& get() { static Config c; return c; }
    Config(const Config&) = delete;          // no copies
};
Config::get();     // always the same object
```

Use sparingly: it is a global variable in disguise and makes testing harder.

**Factory**: a function decides which concrete class to create, so callers only know the interface.

```cpp
unique_ptr<Shape> makeShape(const string& kind) {
    if (kind == "circle") return make_unique<Circle>(1);
    if (kind == "square") return make_unique<Square>(1);
    throw invalid_argument(kind);
}
```

**Observer**: a subject keeps a list of observers and notifies them all when something changes (like a "subscribe" button).

```cpp
struct Observer { virtual void update(int v) = 0; virtual ~Observer() = default; };
class Sensor {
    vector<Observer*> obs;
public:
    void attach(Observer* o) { obs.push_back(o); }
    void set(int v) { for (auto o : obs) o->update(v); }
};
```

## Worked example

A shop app: `PaymentMethod` interface (D) with `Card` and `Wallet` classes; adding `Crypto` means adding a class, not editing checkout (O). A `PaymentFactory` builds the right one from the user's choice; the order screen observes the order's status and redraws on each change.

## Recap

- SOLID: single responsibility, open/closed, Liskov, interface segregation, dependency inversion.
- Singleton: one instance (use rarely). Factory: hides which class is created. Observer: notify subscribers.

## Check yourself

### Which principle says "a class should have one reason to change"?
- [x] Single responsibility
- [ ] Open/closed
- [ ] Liskov substitution
Why: The S in SOLID.

### What does the Observer pattern do?
- [ ] Creates objects
- [x] Notifies all registered objects when a subject changes
- [ ] Ensures one instance
Why: Like subscribers getting updates.

### Why is a Singleton's constructor private?
- [x] So no code outside the class can create a second instance
- [ ] To make it faster
- [ ] Because constructors must be private
Why: The only way in is the static `get()`.

## Final test

### A `Sensor` has [[n]] observers attached and `set` is called [[k]] times. How many `update` calls happen in total?
Given: n = 2..9; k = 2..9
- [x] [[n*k]]
- [ ] [[n + k]]
- [ ] [[n]]
- [ ] [[k]]
Why: Every `set` notifies all [[n]] observers: [[k]] × [[n]] = [[n*k]].

### Using `Config`, how many `Config` objects exist after `Config::get()` is called [[n]] times from [[m]] different files?
Given: n = 2..20; m = 2..5
- [x] 1
- [ ] [[n]]
- [ ] [[m]]
- [ ] [[n*m]]
Why: The static local `c` is created on the first call and reused; copies are deleted.

### A `drawAll` function uses a `switch` with [[n]] cases, one per shape type. [[k]] new shape types are added. With the open/closed design (a virtual `draw()`), how many existing functions must be edited?
Given: n = 3..8; k = 1..5
- [x] 0: each new shape is a new class with its own `draw()`
- [ ] [[k]]: one per new shape
- [ ] 1: the switch gets [[k]] new cases
- [ ] [[n + k]]
Why: Open for extension (new classes), closed for modification (no edits to `drawAll`).

### What happens on the call `makeShape("[[pick(t, "circle", "square", "hexagon", "triangle")]]")`?
Given: t = 0..3
- [x] [[pick(t, "It returns a unique_ptr<Shape> holding a Circle", "It returns a unique_ptr<Shape> holding a Square", "It throws invalid_argument", "It throws invalid_argument")]]
- [ ] [[pick(t, "It returns a Circle by value", "It returns a Circle", "It returns nullptr", "It returns nullptr")]]
- [ ] [[pick(t, "It throws invalid_argument", "It throws invalid_argument", "It returns a Square", "It returns a Circle")]]
- [ ] It doesn't compile
Why: The factory picks the concrete class; callers only see `Shape`.

### Which principle does this break: [[pick(t, "a `User` class that stores user data, sends emails and writes to the database", "`Penguin` derives from `Bird`, whose `fly()` it overrides to throw an exception", "a `Printer` interface forcing every class to implement `fax()` and `scan()` too", "`Checkout` creates a `CardPayment` directly with `new` inside its code")]]?
Given: t = 0..3
- [x] [[pick(t, "Single responsibility", "Liskov substitution", "Interface segregation", "Dependency inversion")]]
- [ ] [[pick(t, "Liskov substitution", "Single responsibility", "Dependency inversion", "Interface segregation")]]
- [ ] [[pick(t, "Interface segregation", "Dependency inversion", "Single responsibility", "Liskov substitution")]]
- [ ] Open/closed is the only principle that can be broken
Why: [[pick(t, "It has three reasons to change", "Code expecting any Bird to fly breaks on a Penguin", "Classes are forced to implement methods they don't need", "It depends on a concrete class, not a PaymentMethod interface")]].

### A `Report` class does [[n]] separate jobs (compute, format, save, email, ...). Following single responsibility, into how many classes should it be split?
Given: n = 3..7
- [x] [[n]], one per responsibility
- [ ] 1
- [ ] [[2*n]]
- [ ] [[n - 1]]
Why: Each class then has a single reason to change.

### What is a design pattern?
- [x] A named, reusable solution to a common design problem
- [ ] A library function
- [ ] A code formatting rule
- [ ] A compiler option
Why: Like Singleton, Factory, Observer.

### What does the open/closed principle mean?
- [ ] Classes must be public
- [x] Add behaviour by adding code, not by editing existing, tested code
- [ ] Files must be closed after use
- [ ] Constructors open, destructors close
Why: Virtual functions and interfaces make this possible.

### What does Liskov substitution require?
- [x] A derived object must work correctly wherever its base type is expected
- [ ] Every class has a base
- [ ] Derived classes add no members
- [ ] Base classes are abstract
Why: Otherwise polymorphic code breaks.

### What is a drawback of Singletons?
- [ ] They use too much memory
- [x] They act like global variables, hiding dependencies and making testing harder
- [ ] They can't have members
- [ ] They are slow
Why: Use them sparingly.

### What does a Factory hide from the caller?
- [ ] The interface
- [x] Which concrete class is created
- [ ] The return type
- [ ] Exceptions
Why: Callers depend only on the abstract type.

### What does dependency inversion say?
- [ ] Derived classes depend on base classes
- [x] Depend on abstractions, not on concrete implementations
- [ ] Never use dependencies
- [ ] Invert all if statements
Why: Then implementations can be swapped freely.

### Why prefer several small interfaces to one large one?
- [x] Classes then implement only what they actually need
- [ ] Small interfaces are faster
- [ ] C++ limits interface size
- [ ] Large interfaces can't be abstract
Why: That is interface segregation.

### Where does the Observer pattern appear in real apps?
- [ ] Sorting algorithms
- [x] UI events, notifications and spreadsheets updating dependent cells
- [ ] Memory allocation
- [ ] Compiling code
Why: Many objects react to one change.
