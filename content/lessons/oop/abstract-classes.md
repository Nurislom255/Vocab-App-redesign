---
title: Abstract classes and interfaces
word: abstract class
week: 10
topic: Abstract classes and interfaces
tier: full
minutes: 5
---
## Core idea

Some base classes describe an idea, not a real thing. There is no plain "shape": only circles, rectangles and triangles. Last week `Shape::area` returned a fake 0. A better design makes `area` **pure virtual**: the base says "every shape has an area" without giving one. A class with a pure virtual function is **abstract**: you can't create objects of it, only of derived classes that fill in the gaps.

## Pure virtual functions

```cpp
class Shape {
public:
    virtual double area() const = 0;        // pure virtual: no body here
    virtual string name() const = 0;
    virtual ~Shape() = default;
    void print() const { cout << name() << ": " << area(); }   // uses the abstract parts
};
class Square : public Shape {
    double s;
public:
    Square(double x) : s(x) {}
    double area() const override { return s * s; }
    string name() const override { return "Square"; }
};
Shape s;            // error: Shape is abstract
Square q(3);        // fine
Shape& r = q;       // pointers and references to Shape are fine
r.print();          // Square: 9
```

- A derived class that overrides **every** pure virtual function is **concrete** and can be created.
- If it leaves even one pure virtual function unimplemented, it is **still abstract**.
- The base can still have ordinary members and fully written functions, like `print`, which calls the virtual parts: the **template method** idea.

## Interfaces

An **interface** is an abstract class with only pure virtual functions (and a virtual destructor): it is a pure **contract**.

```cpp
class Drawable { public: virtual void draw() const = 0; virtual ~Drawable() = default; };
class Saveable { public: virtual string save() const = 0; virtual ~Saveable() = default; };
class Drawing : public Drawable, public Saveable { /* implements both */ };
```

C++ allows **multiple inheritance**, so a class can implement several interfaces. Code that only needs to draw takes a `const Drawable&` and works with anything drawable, now and in the future.

## Worked example

A game has `class Enemy { virtual int damage() const = 0; ... }` with `Goblin` (5) and `Dragon` (40). `vector<Enemy*> wave` of 3 goblins and 1 dragon deals 3·5 + 40 = 55 damage in total, and adding a new `Troll` class needs no change to the loop.

## Recap

- `virtual f() = 0;` → pure virtual; the class becomes abstract.
- No objects of an abstract class; pointers and references are fine.
- Derived classes are concrete only when every pure virtual is overridden.
- Interface = only pure virtual functions; a class can implement several.

## Check yourself

### What makes a class abstract?
- [x] Having at least one pure virtual function
- [ ] Having a private constructor
- [ ] Having no data members
Why: `virtual ... = 0;` has no body to call.

### Can you declare `Shape* p;` if `Shape` is abstract?
- [x] Yes, pointers and references are allowed
- [ ] No, never
- [ ] Only if it is null
Why: It will point to a concrete derived object.

### What is an interface in C++?
- [ ] A header file
- [x] An abstract class with only pure virtual functions
- [ ] A friend function
Why: It defines a contract with no implementation.

## Final test

### An abstract class declares [[n]] pure virtual functions. A derived class overrides [[k]] of them. Can you create an object of the derived class?
Given: n = 2..6; k = 1..6
Require: k <= n
- [x] [[if(k == n, "Yes: it overrides all of them, so it is concrete", "No: " + (n - k) + " pure virtual function(s) are still missing, so it is abstract")]]
- [ ] [[if(k == n, "No: classes derived from an abstract class are always abstract", "Yes: overriding one is enough")]]
- [ ] Only with `new`
- [ ] Only if it has no data members
Why: A class is concrete only when no pure virtual function is left without a body.

### Using `Shape` and `Square` from the lesson, what does `Square q([[s]]); Shape& r = q; r.print();` print?
Given: s = 2..12
- [x] `Square: [[s*s]]`
- [ ] `Shape: [[s*s]]`
- [ ] `Square: [[4*s]]`
- [ ] A compile error: `Shape` is abstract
Why: References to an abstract class are fine; `print` calls the virtual `name` and `area`, which run `Square`'s versions: [[s]]² = [[s*s]].

### In the lesson's game, a wave has [[g]] goblins (5 damage) and [[d]] dragons (40 damage). What total does the loop over `vector<Enemy*>` compute?
Given: g = 1..9; d = 1..4
- [x] [[5*g + 40*d]]
- [ ] [[45*(g + d)]]
- [ ] [[5*g]]
- [ ] [[g + d]]
Why: Each `damage()` call runs the actual class's version: [[g]] × 5 + [[d]] × 40 = [[5*g + 40*d]].

### Which of these lines compiles, given that `Shape` is abstract and `Square` is concrete? `[[pick(t, "Shape s;", "Shape* p = new Square(2);", "Square q(1);", "Shape x = Square(2);")]]`
Given: t = 0..3
- [x] [[pick(t, "No: Shape is abstract", "Yes: a Shape pointer may point to a Square", "Yes: Square is concrete", "No: it would create a Shape object")]]
- [ ] [[pick(t, "Yes: every class can be instantiated", "No: abstract classes can't be used as pointer types", "No: Square inherits Shape's abstractness", "Yes: the Square is copied into it")]]
- [ ] Only in `main`
- [ ] Only if `Shape` has a constructor
Why: Objects of an abstract type can't exist; pointers and references to it can.

### `class Robot : public Drawable, public Saveable, public [[pick(t, "Movable", "Chargeable", "Printable", "Talkable")]]` and each interface has [[k]] pure virtual functions. How many functions must `Robot` override to be concrete?
Given: t = 0..3; k = 1..4
- [x] [[3*k]]
- [ ] [[k]]
- [ ] 3
- [ ] [[k + 3]]
Why: It must implement every pure virtual function from all 3 interfaces: 3 × [[k]] = [[3*k]].

### An abstract `Sensor` has `virtual double read() = 0;` and a normal `double avg(int n) { double s = 0; for (int i = 0; i < n; i++) s += read(); return s / n; }`. A `Fixed` sensor's `read()` returns [[v]]. What is `Fixed().avg([[n]])`?
Given: v = 2..30; n = 2..10
- [x] `[[v]]`
- [ ] `[[v*n]]`
- [ ] `0`
- [ ] A compile error: `avg` calls a pure virtual function
Why: `avg` is written once in the base and calls the virtual `read`, which runs `Fixed::read`: [[n]] × [[v]] / [[n]] = [[v]].

### What does `= 0` after a virtual function declaration mean?
- [ ] It returns 0
- [x] It is pure virtual: no implementation in this class
- [ ] It is deleted
- [ ] It is static
Why: Derived classes must provide it.

### Can an abstract class have data members and normal functions?
- [x] Yes
- [ ] No, only pure virtual functions
- [ ] Only static ones
- [ ] Only private ones
Why: Only an interface is restricted to pure virtual functions.

### Why use an interface like `Drawable`?
- [ ] To speed up drawing
- [x] Code can work with any class that implements it, including future ones
- [ ] To avoid writing destructors
- [ ] Interfaces store the drawing
Why: Code depends on the contract, not on concrete classes.

### What is multiple inheritance?
- [ ] Inheriting the same class twice
- [x] A class deriving from more than one base class
- [ ] A chain of three or more classes
- [ ] Copying a class
Why: Commonly used to implement several interfaces.

### Should an interface have a virtual destructor?
- [x] Yes, objects are often deleted through interface pointers
- [ ] No, interfaces have no destructors
- [ ] Only if it has data
- [ ] Only for multiple inheritance
Why: Same rule as every base class.

### What is a concrete class?
- [ ] A class with no virtual functions
- [x] A class you can create objects of: no pure virtual functions left
- [ ] A class in its own file
- [ ] A class with only public members
Why: The opposite of abstract.

### Why not give `Shape::area` a fake body returning 0?
- [ ] It doesn't compile
- [x] A derived class could forget to override it and silently report 0
- [ ] It is slower
- [ ] It is required to be fake
Why: A pure virtual function forces every concrete shape to supply a real area.

### What is the template method idea?
- [x] A base function with fixed steps that calls virtual functions derived classes fill in
- [ ] A function template
- [ ] Copying code between classes
- [ ] A design that avoids inheritance
Why: Like `Shape::print`, which calls `name()` and `area()`.
