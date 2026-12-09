---
title: Composition and aggregation
word: composition
week: 7
topic: Composition, aggregation and UML class diagrams
tier: full
minutes: 5
---
## Core idea

Big objects are built from smaller ones. A car **has an** engine and four wheels; a course **has** students. Modelling these **has-a** relationships with member objects is called **composition**, and it is the main way to reuse code in OOP: often better than inheritance (week 8).

## Composition: the part lives inside the whole

```cpp
class Engine {
    int hp;
public:
    Engine(int h) : hp(h) {}
    int power() const { return hp; }
};
class Car {
    Engine engine;            // a Car HAS an Engine
    int wheels = 4;
public:
    Car(int hp) : engine(hp) {}            // build the part in the initialiser list
    int power() const { return engine.power(); }   // delegate to the part
};
```

- The `Engine` is created when the `Car` is created and destroyed with it: the whole **owns** the part.
- Member objects are constructed **before** the body of the outer constructor, in the order they are **declared**, and destroyed in reverse order after the outer destructor.
- `Car::power` simply **delegates** to the engine.

## Aggregation: the part lives on its own

```cpp
class Student { /* ... */ };
class Course {
    vector<Student*> enrolled;    // a Course HAS Students, but doesn't own them
public:
    void add(Student* s) { enrolled.push_back(s); }
};
```

Deleting a course must not delete its students: they exist independently and may be in several courses. That weaker "has-a" is **aggregation**, usually stored as pointers or references.

## UML class diagrams

A **UML class diagram** draws each class as a box with three parts: the name, the attributes, and the operations. `-` means private, `+` public, `#` protected.

| Line between classes | Meaning |
|---|---|
| filled diamond ◆ at the whole | composition (owns, same lifetime) |
| hollow diamond ◇ at the whole | aggregation (uses, independent lifetime) |
| hollow triangle △ at the parent | inheritance (is-a) |

Numbers at the ends give **multiplicity**: `Car ◆— 4 Wheel` means each car has exactly 4 wheels; `1..*` means one or more; `0..*` any number.

## Worked example

A `Library` has many `Book`s it owns (◆, deleted with the library) and a list of `Member`s who exist on their own (◇). A `Book` has exactly one `Isbn` member object.

## Recap

- has-a → member object; is-a → inheritance.
- Composition (◆): part owned, created and destroyed with the whole.
- Aggregation (◇): part independent, usually a pointer.
- Members are built in declaration order before the outer constructor's body.

## Check yourself

### Which relationship is "a car has an engine"?
- [x] has-a (composition)
- [ ] is-a (inheritance)
- [ ] friend
Why: The engine is a part of the car.

### In UML, what does a hollow diamond mean?
- [ ] Composition
- [x] Aggregation
- [ ] Inheritance
Why: The part's lifetime is independent of the whole.

### When is a member object constructed?
- [x] Before the body of the outer constructor runs
- [ ] After the outer constructor finishes
- [ ] Only when first used
Why: All members exist by the time the body runs.

## Final test

### Using `Car`, what does `Car c([[h]]); cout << c.power() [[pick(t, "* 2", "+ 10", "- 5", "/ 2")]];` print?
Given: h = 80..300 step 20; t = 0..3
- [x] `[[pick(t, 2*h, h + 10, h - 5, h/2)]]`
- [ ] `[[h]]`
- [ ] `0`
- [ ] `[[pick(t, h + 2, 10*h, h + 5, 2*h)]]`
Why: `power()` delegates to the engine and returns [[h]]; then the arithmetic gives [[pick(t, 2*h, h + 10, h - 5, h/2)]].

### `class Garage { Car cars[[[n]]]; ... }` with each `Car` composed of one `Engine` and `[[w]]` `Wheel` objects. How many `Wheel` objects does one `Garage` contain?
Given: n = 2..8; w = 3..6
- [x] [[n*w]]
- [ ] [[n + w]]
- [ ] [[n]]
- [ ] [[w]]
Why: [[n]] cars × [[w]] wheels each = [[n*w]] wheels, all destroyed with the garage.

### Each of [[c]] courses aggregates (via pointers) all [[s]] students of a class. One course is deleted. How many `Student` objects still exist?
Given: c = 2..6; s = 10..40
- [x] [[s]]
- [ ] [[s*(c - 1)]]
- [ ] 0
- [ ] [[s - 1]]
Why: Aggregation doesn't own the students, so deleting a course deletes none of them: all [[s]] remain.

### `struct P { P(char c) { cout << c; } };` and `struct W { P [[pick(t, "a{'A'}; P b{'B'};", "b{'B'}; P a{'A'};", "a{'A'}; P c{'C'};", "x{'X'}; P y{'Y'};")]] W() { cout << "W"; } };` What does `W w;` print?
Given: t = 0..3
- [x] `[[pick(t, "ABW", "BAW", "ACW", "XYW")]]`
- [ ] `[[pick(t, "WAB", "WBA", "WAC", "WXY")]]`
- [ ] `[[pick(t, "BAW", "ABW", "CAW", "YXW")]]`
- [ ] `W`
Why: Members are built in declaration order, before the constructor body prints `W`.

### A UML line `Order ◆—— [[pick(t, "1..*", "0..*", "1", "3")]] OrderLine` means:
Given: t = 0..3
- [x] [[pick(t, "Each Order owns one or more OrderLines, destroyed with it", "Each Order owns any number of OrderLines, possibly none, destroyed with it", "Each Order owns exactly one OrderLine, destroyed with it", "Each Order owns exactly three OrderLines, destroyed with it")]]
- [ ] [[pick(t, "Each OrderLine is a kind of Order", "Each OrderLine is a kind of Order", "Each OrderLine is a kind of Order", "Each OrderLine is a kind of Order")]]
- [ ] [[pick(t, "Orders and OrderLines exist independently, one or more per order", "Orders and OrderLines exist independently, any number per order", "Orders and OrderLines exist independently, one per order", "Orders and OrderLines exist independently, three per order")]]
- [ ] Each OrderLine owns its Order
Why: The filled diamond at `Order` marks composition; the number at the other end is the multiplicity.

### A `Team` keeps `Player*` pointers to players who can also join other teams. The `Team` destructor runs `delete` on each pointer. With [[n]] players shared by [[k]] teams, what goes wrong when all teams are destroyed?
Given: n = 5..11; k = 2..4
- [x] Each player is deleted [[k]] times: a crash-prone double delete
- [ ] Nothing; this is correct aggregation
- [ ] The players leak
- [ ] Only [[n]] deletes happen, which is fine
Why: Aggregation must not delete parts it doesn't own; here every team deletes the same [[n]] players.

### In what order are member objects destroyed?
- [ ] Declaration order, before the outer destructor
- [x] Reverse declaration order, after the outer destructor body
- [ ] Random order
- [ ] They are never destroyed
Why: Destruction always mirrors construction.

### What are the three parts of a UML class box?
- [x] Name, attributes, operations
- [ ] Name, parent, children
- [ ] Public, private, protected
- [ ] Header, source, main
Why: Attributes are data members, operations are member functions.

### What does `-` before an attribute in UML mean?
- [ ] Public
- [x] Private
- [ ] Protected
- [ ] Static
Why: `+` is public, `#` protected.

### Why is composition often preferred to inheritance for reuse?
- [ ] It is faster to type
- [x] It couples classes more loosely: the whole uses the part only through its public interface
- [ ] Inheritance doesn't work in C++
- [ ] It avoids constructors
Why: "Favour composition over inheritance" is a classic design rule.

### Which is aggregation rather than composition?
- [ ] A house and its rooms
- [x] A department and its professors
- [ ] A car and its engine block
- [ ] A book and its pages
Why: Professors exist independently and outlive a department.

### How does a whole pass arguments to a member object's constructor?
- [ ] In its constructor body
- [x] In its member initialiser list
- [ ] Through a global variable
- [ ] It can't
Why: `Car(int hp) : engine(hp) {}`.

### What is delegation?
- [x] A member function forwarding the work to a part's member function
- [ ] Deleting an object
- [ ] Inheriting a function
- [ ] Making a function static
Why: `Car::power()` returns `engine.power()`.

### In UML, which line shows inheritance?
- [ ] Filled diamond
- [ ] Hollow diamond
- [x] Hollow triangle pointing at the parent
- [ ] Dashed arrow to the child
Why: It reads "is a kind of".
