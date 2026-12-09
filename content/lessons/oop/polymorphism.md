---
title: Polymorphism and virtual functions
word: polymorphism
week: 9
topic: Polymorphism and virtual functions
tier: hard
minutes: 6
---
## Core idea

**Polymorphism** ("many forms") lets one piece of code work with objects of many classes and still call the right function for each one. You keep a list of `Shape*` and call `area()` on each: circles compute circle areas, squares compute square areas. In C++ this needs **virtual functions** and pointers or references to the base class.

## Static vs dynamic binding

Last week, without `virtual`, `Shape& r = tri; r.sides();` called `Shape::sides`: the compiler chose by the **declared** type. That is **static binding**. Mark the function `virtual` and the choice is made at run time from the **actual** object: **dynamic binding**.

```cpp
struct Shape {
    virtual double area() const { return 0; }
    virtual ~Shape() {}
};
struct Rect : Shape {
    double w, h;
    Rect(double a, double b) : w(a), h(b) {}
    double area() const override { return w * h; }
};
struct Circle : Shape {
    double r;
    Circle(double x) : r(x) {}
    double area() const override { return 3.14 * r * r; }
};
vector<Shape*> v = { new Rect(2, 3), new Circle(1) };
for (Shape* s : v) cout << s->area() << " ";   // 6 3.14
```

- `override` asks the compiler to check that a matching virtual function really exists in the base: a typo becomes an error, not a silent new function.
- Dynamic binding only happens through a **pointer or reference**. Copying a `Rect` into a plain `Shape` variable **slices** it: only the `Shape` part is kept, and `area()` returns 0.

## How it works: the vtable

Each class with virtual functions has a hidden table of function pointers, the **vtable**. Every object stores a pointer to its class's table, and a virtual call looks up the function there. The cost is one extra lookup per call and one pointer per object.

## Virtual destructors

```cpp
Shape* p = new Rect(2, 3);
delete p;
```

If `~Shape` is **not** virtual, `delete p` runs only `~Shape`: the `Rect` part is never destroyed, which is undefined behaviour and leaks any resources it owns. Rule: **a class meant to be a base class must have a virtual destructor.**

## Worked example

```cpp
struct A { virtual string f() { return "A"; } string g() { return "a"; } };
struct B : A  { string f() override { return "B"; } string g() { return "b"; } };
B b; A* p = &b; A copy = b;
cout << p->f() << p->g() << copy.f();     // Ba A
```

`f` is virtual → `B::f`; `g` is not → `A::g`; `copy` was sliced → `A::f`.

## Recap

- `virtual` + pointer/reference → the actual object's function (dynamic binding).
- Non-virtual or by value → the declared type's function (static binding).
- `override` catches mistakes; slicing loses the derived part.
- Base classes need a virtual destructor.

## Check yourself

### When does a virtual call use the actual object's function?
- [x] When called through a pointer or reference
- [ ] Always, even on sliced copies
- [ ] Only in constructors
Why: A plain object of type `Shape` is just a `Shape`.

### What does `override` do?
- [ ] Makes the function virtual in the base
- [x] Makes the compiler check that it really overrides a base virtual function
- [ ] Hides the base function
Why: A misspelled name or wrong signature becomes a compile error.

### Why should a base class have a virtual destructor?
- [x] So `delete` through a base pointer destroys the whole derived object
- [ ] To make the class abstract
- [ ] To speed up deletion
Why: Otherwise only the base part is destroyed.

## Final test

### Using `Rect` and `Circle` from the lesson, what does `Shape* s = new [[pick(t, "Rect(" + w + ", " + h + ")", "Circle(" + r + ")")]]; cout << s->area();` print?
Given: t = 0..1; w = 2..9; h = 2..9; r = 1..5
- [x] `[[pick(t, w*h, round(3.14*r*r, 2))]]`
- [ ] `0`
- [ ] `[[pick(t, 2*(w + h), round(2*3.14*r, 2))]]`
- [ ] `[[pick(t, w + h, round(3.14*r, 2))]]`
Why: `area` is virtual and called through a pointer, so the [[pick(t, "Rect", "Circle")]] version runs: [[pick(t, w*h, round(3.14*r*r, 2))]].

### `vector<Shape*> v` holds `Rect([[a]], [[b]])`, `Rect([[c]], 1)` and `new Shape()`. What is the sum of `s->area()` over `v`?
Given: a = 2..9; b = 2..9; c = 2..12
- [x] `[[a*b + c]]`
- [ ] `0`
- [ ] `[[a*b]]`
- [ ] `[[a + b + c + 1]]`
Why: Dynamic binding: [[a]]×[[b]] + [[c]]×1 + 0 = [[a*b + c]].

### `struct A { [[pick(t, "virtual ", "")]]char f() { return '[[pick(u, "A", "P", "X")]]'; } };` `struct B : A { char f() { return '[[pick(u, "B", "Q", "Y")]]'; } };` `B b; A& r = b; A c = b;` What does `cout << r.f() << c.f() << b.f();` print?
Given: t = 0..1; u = 0..2
- [x] `[[pick(3*t + u, "BAB", "QPQ", "YXY", "AAB", "PPQ", "XXY")]]`
- [ ] `[[pick(u, "BBB", "QQQ", "YYY")]]`
- [ ] `[[pick(3*t + u, "AAB", "PPQ", "XXY", "BAB", "QPQ", "YXY")]]`
- [ ] `[[pick(u, "AAA", "PPP", "XXX")]]`
Why: [[pick(t, "f is virtual, so the reference gets B::f; c is a sliced copy, so it is a plain A", "f is not virtual, so the reference uses the declared type A; c is a sliced A")]]; `b` is a `B`.

### `struct [[pick(u, "Base", "Animal", "Shape")]] { [[pick(t, "virtual ", "")]]~[[pick(u, "Base", "Animal", "Shape")]]() { cout << "~[[pick(u, "Base", "Animal", "Shape")]] "; } };` `struct [[pick(u, "Der", "Dog", "Circle")]] : [[pick(u, "Base", "Animal", "Shape")]] { ~[[pick(u, "Der", "Dog", "Circle")]]() { cout << "~[[pick(u, "Der", "Dog", "Circle")]] "; } };` What does `[[pick(u, "Base", "Animal", "Shape")]]* p = new [[pick(u, "Der", "Dog", "Circle")]]; delete p;` print?
Given: t = 0..1; u = 0..2
- [x] `[[pick(3*t + u, "~Der ~Base", "~Dog ~Animal", "~Circle ~Shape", "~Base", "~Animal", "~Shape")]]`
- [ ] `[[pick(3*t + u, "~Base", "~Animal", "~Shape", "~Der ~Base", "~Dog ~Animal", "~Circle ~Shape")]]`
- [ ] `[[pick(u, "~Base ~Der", "~Animal ~Dog", "~Shape ~Circle")]]`
- [ ] `[[pick(u, "~Der", "~Dog", "~Circle")]]`
Why: [[pick(t, "The destructor is virtual, so delete runs the derived destructor first, then the base one", "The destructor isn't virtual, so only the base one runs: the derived part is never destroyed")]].

### A loop calls a virtual function through `Shape*` on [[n]] objects of [[k]] different derived classes. How many vtables exist for these derived classes?
Given: n = 10..50 step 10; k = 2..6
- [x] [[k]]
- [ ] [[n]]
- [ ] [[n*k]]
- [ ] 1
Why: There is one vtable per class, shared by all its objects; each of the [[n]] objects stores only a pointer to its class's table.

### `struct Animal { virtual string sound() { return "..."; } };` and `struct Dog : Animal { string sound() { return "Woof"; } };` `Dog d; Animal a = d; Animal* p = &d;` What does `cout << [[pick(t, "a.sound()", "p->sound()", "d.sound()", "(*p).sound()")]];` print?
Given: t = 0..3
- [x] `[[pick(t, "...", "Woof", "Woof", "Woof")]]`
- [ ] `[[pick(t, "Woof", "...", "...", "...")]]`
- [ ] A compile error
- [ ] Nothing
Why: [[pick(t, "a is a sliced copy, so it is a real Animal", "p points to a Dog and sound is virtual", "d is a Dog", "*p is a reference to the Dog, and sound is virtual")]].

### What is dynamic binding?
- [x] Choosing which function to call at run time from the actual object
- [ ] Choosing at compile time from the declared type
- [ ] Allocating memory with `new`
- [ ] Linking two `.cpp` files
Why: It is what `virtual` enables.

### What is object slicing?
- [ ] Deleting part of an array
- [x] Copying a derived object into a base object, losing the derived part
- [ ] Splitting a class into two files
- [ ] Calling a function on a null pointer
Why: The copy is a real base object with base behaviour.

### What is a vtable?
- [x] A per-class table of pointers to its virtual functions
- [ ] A table of all variables
- [ ] A list of objects of a class
- [ ] A kind of vector
Why: Each object holds a pointer to its class's vtable.

### What does polymorphism let you do?
- [ ] Have many constructors
- [x] Write one piece of code that works with objects of many derived classes
- [ ] Avoid inheritance
- [ ] Make classes faster
Why: The same call does the right thing for each object.

### Which binding does a non-virtual function use?
- [x] Static, from the declared type
- [ ] Dynamic, from the actual object
- [ ] Random
- [ ] None
Why: The compiler decides at compile time.

### What happens if a derived function has a typo and is marked `override`?
- [ ] It silently creates a new function
- [x] The compiler reports an error
- [ ] It crashes at run time
- [ ] It calls the base version
Why: That's exactly what `override` is for.

### What is the cost of a virtual call?
- [ ] Nothing
- [x] An extra lookup through the vtable, and one hidden pointer per object
- [ ] A full copy of the object
- [ ] A memory leak
Why: Small, but not zero.

### Why do containers of polymorphic objects hold pointers, like `vector<Shape*>`?
- [x] Storing objects by value would slice them to `Shape`
- [ ] Pointers are always faster
- [ ] Vectors can't hold objects
- [ ] To make them const
Why: Only pointers or references keep the actual derived object.
