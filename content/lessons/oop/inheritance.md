---
title: Inheritance
word: inheritance
week: 8
topic: Inheritance
tier: full
minutes: 5
---
## Core idea

Many classes share a core: a `Student` and a `Professor` are both a `Person`. **Inheritance** lets a **derived** class take over the members of a **base** class and add its own. It models an **is-a** relationship: every `Student` is a `Person`.

## Base and derived

```cpp
class Person {
protected:
    string name;
public:
    Person(string n) : name(n) {}
    string greet() const { return "Hi, I'm " + name; }
};
class Student : public Person {         // Student is-a Person
    int id;
public:
    Student(string n, int i) : Person(n), id(i) {}   // build the base part first
    int getId() const { return id; }
};
Student s("Mina", 42);
s.greet();      // inherited: "Hi, I'm Mina"
s.getId();      // 42
```

A `Student` object contains a whole `Person` inside it, plus `id`.

## Access: public, protected, private

| Member in base | Inside derived class | Outside (via object) |
|---|---|---|
| `public` | yes | yes |
| `protected` | yes | no |
| `private` | **no** | no |

Private members are inherited (they take up space) but the derived class can't touch them directly; it must use the base's public or protected functions. With `class D : public B` the base's public members stay public.

## Construction order: an example

Constructing a derived object builds from the **bottom up**: first the base part, then the derived members, then the derived constructor body. Destruction runs in **exactly the reverse** order.

```cpp
struct A { A() { cout << "A"; } ~A() { cout << "a"; } };
struct B : A { B() { cout << "B"; } ~B() { cout << "b"; } };
{ B x; }     // prints ABba
```

If the base has no default constructor, the derived constructor **must** call one in its initialiser list, like `Person(n)` above.

## Overriding (hiding) a function

A derived class can define a function with the same name as one in the base; for a derived object, the derived version is used. It can still call the base version with `Base::f()`:

```cpp
string Student::greet() const { return Person::greet() + ", student " + to_string(id); }
```

Without `virtual` (week 9), the choice is made from the **declared type**, not the actual object.

## Recap

- `class D : public B` → D is-a B; D inherits B's members.
- `protected`: visible to derived classes, hidden from outside; `private` is hidden from both.
- Construct base → derived; destroy derived → base.
- Call `Base::f()` to reuse the base version.

## Check yourself

### Which relationship does public inheritance model?
- [x] is-a
- [ ] has-a
- [ ] uses-a
Why: A Student is a Person.

### Can a derived class access its base's private members directly?
- [ ] Yes
- [x] No
- [ ] Only in the constructor
Why: Only public and protected members are accessible.

### Which constructor runs first for a derived object?
- [x] The base class constructor
- [ ] The derived class constructor
- [ ] Whichever is declared first in the file
Why: The base part must exist before the derived part is built.

## Final test

### `struct A { A() { cout << "A"; } ~A() { cout << "a"; } };` `struct B : A { B() { cout << "B"; } ~B() { cout << "b"; } };` `struct C : B { C() { cout << "C"; } ~C() { cout << "c"; } };` What does `{ [[pick(t, "C x;", "B x;", "A x;", "C x; B y;")]] }` print?
Given: t = 0..3
- [x] `[[pick(t, "ABCcba", "ABba", "Aa", "ABCABbacba")]]`
- [ ] `[[pick(t, "CBAabc", "BAab", "aA", "CBABAababc")]]`
- [ ] `[[pick(t, "ABCabc", "ABab", "A", "ABCABabcab")]]`
- [ ] `[[pick(t, "Ccba", "Bba", "a", "CcBba")]]`
Why: Construction goes base to derived; destruction goes in the exact reverse order (and later objects are destroyed first).

### `struct Base { int x = [[a]]; };` `struct Der : Base { int y = [[b]]; int sum() { return x + y; } };` What is `Der().sum()`?
Given: a = 1..30; b = 31..60
- [x] `[[a + b]]`
- [ ] `[[b]]`
- [ ] `[[a]]`
- [ ] A compile error: `x` belongs to Base
Why: `x` is public in `Base` (struct members default to public), so `Der` inherits it: [[a]] + [[b]] = [[a + b]].

### `class Base { [[pick(t, "private", "protected", "public", "private")]]: int x; ... };` `class Der : public Base { void f() { x = 1; } };` [[pick(t, "Does f compile?", "Does f compile?", "Does f compile?", "Can main do `Der d; d.x = 1;` if x is private?")]]
Given: t = 0..3
- [x] [[pick(t, "No: private members are hidden from derived classes", "Yes: protected members are visible to derived classes", "Yes: public members are visible everywhere", "No: private members are hidden outside the class")]]
- [ ] [[pick(t, "Yes: derived classes see everything", "No: protected members are hidden from derived classes", "No: public members aren't inherited", "Yes: the object owns x")]]
- [ ] Only if `f` is static
- [ ] Only if `x` is const
Why: public → everyone; protected → the class and derived classes; private → only the class itself.

### `struct Shape { int sides() const { return [[a]]; } };` `struct Tri : Shape { int sides() const { return 3; } };` `Tri t; Shape& r = t;` What does `cout << t.sides() << r.sides();` print?
Given: a = 4..9
- [x] `3[[a]]`
- [ ] `33`
- [ ] `[[a]][[a]]`
- [ ] `[[a]]3`
Why: Without `virtual`, the call is chosen from the declared type: `t` is a `Tri` (3), but `r` is declared as `Shape&` ([[a]]).

### `struct P { int v; P(int x) : v(x) {} };` `struct Q : P { Q(int x) : P(x * [[k]]) {} int get() { return v + [[c]]; } };` What is `Q([[x]]).get()`?
Given: k = 2..5; c = 1..9; x = 2..12
- [x] `[[k*x + c]]`
- [ ] `[[x + c]]`
- [ ] `[[k*(x + c)]]`
- [ ] `[[k*x]]`
Why: `Q` passes [[x]] × [[k]] = [[k*x]] to the base, so `v` = [[k*x]]; `get` adds [[c]].

### A hierarchy has [[n]] levels (A ← B ← C ...). How many constructors run when one object of the most-derived class is created?
Given: n = 2..7
- [x] [[n]]
- [ ] 1
- [ ] [[n - 1]]
- [ ] [[2*n]]
Why: Every level's constructor runs, from the top base down: [[n]] in all.

### What does a derived class object contain?
- [x] A complete base-class part plus its own members
- [ ] Only its own members
- [ ] A pointer to a separate base object
- [ ] Only public members of the base
Why: The base part is built first, inside the derived object.

### What must a derived constructor do if the base has no default constructor?
- [ ] Nothing
- [x] Call a base constructor in its initialiser list
- [ ] Assign the base members in its body
- [ ] Make the base members public
Why: `Student(string n, int i) : Person(n), id(i) {}`.

### How can an overriding function reuse the base version?
- [x] Call `Base::f()` explicitly
- [ ] Call `f()`; it calls the base automatically
- [ ] It can't
- [ ] Use `super.f()`
Why: Plain `f()` would call itself.

### Which is a good use of inheritance?
- [ ] `Car` inheriting from `Engine`
- [x] `Circle` inheriting from `Shape`
- [ ] `Stack` inheriting from `Printer`
- [ ] `Student` inheriting from `Course`
Why: A circle is a shape; a car has an engine.

### Are private base members part of a derived object?
- [x] Yes, they exist but can only be used through base functions
- [ ] No, they are dropped
- [ ] Only if they are static
- [ ] Only for structs
Why: Inheritance takes over all data; access rules only limit who can name it.

### What does `protected` mean?
- [ ] Visible everywhere
- [x] Visible in the class and its derived classes, not outside
- [ ] Constant
- [ ] Visible only in the same file
Why: It sits between public and private.

### In which order are objects in an inheritance chain destroyed?
- [ ] Base first
- [x] Most-derived first, base last
- [ ] Alphabetically
- [ ] In declaration order of the files
Why: Exactly the reverse of construction.

### What is the base class also called?
- [x] Parent class or superclass
- [ ] Child class
- [ ] Friend class
- [ ] Template class
Why: The derived class is the child or subclass.
