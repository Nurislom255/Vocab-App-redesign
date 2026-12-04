---
title: From procedural to object-oriented
word: object-oriented programming
week: 1
topic: From procedural to object-oriented
tier: full
minutes: 5
---
## Core idea

In Computer Programming you wrote **procedural** code: data in variables and structs, and separate functions that work on it. That works for small programs, but in a big one any function can change any data, and nothing stops a bank balance from being set to −1 000 000. **Object-oriented programming** (OOP) bundles the data and the functions that may change it into one unit, the **object**. An object has **state** (its data) and **behaviour** (its member functions).

## The procedural way

```cpp
struct Tank { int level; };
void fill(Tank& t, int x) { t.level += x; }
void drain(Tank& t, int x) { t.level -= x; }

Tank t = {10};
fill(t, 5); drain(t, 3);   // t.level is 12
t.level = -50;             // nothing prevents this
```

Note the `&`: `fill` takes the tank **by reference**, so it changes the caller's tank. Without the `&` it would change a copy, and the original would stay the same.

## The object-oriented way

```cpp
class Tank {
private:
    int level = 0;
public:
    void fill(int x)  { if (x > 0) level += x; }
    bool drain(int x) {
        if (x <= 0 || x > level) return false;   // refuse: keep the state valid
        level -= x;
        return true;
    }
    int get() { return level; }
};
```

Now the only way to change `level` is through `fill` and `drain`, and they **guard the rules**: the level can never go negative. The data and its rules live in one place.

## Why OOP?

- **Encapsulation**: the object protects its own state.
- **Modelling**: programs are built from things in the problem (accounts, sensors, students), each with state and behaviour.
- **Reuse and change**: you can change how a class works inside without breaking the code that uses it.
- **Many objects**: each object has its own state, so two tanks never share a level.

The rest of this course builds on this: constructors, operators, inheritance, polymorphism, templates and the standard library.

## Worked example

```cpp
Tank a, b;
a.fill(20); b.fill(5);
a.drain(8);            // true: a is 12
b.drain(9);            // false: b stays 5
cout << a.get() + b.get();   // 17
```

## Recap

- Procedural: data and functions apart; anything can change the data.
- OOP: an object = state + behaviour, with private data and public member functions.
- Member functions can refuse invalid changes, keeping the object valid.
- Pass structs by reference (`&`) to change the original.

## Check yourself

### What two things does an object combine?
- [x] State (data) and behaviour (functions)
- [ ] Variables and loops
- [ ] Headers and source files
Why: An object holds its data together with the functions that work on it.

### `void fill(Tank t, int x) { t.level += x; }` is called as `fill(myTank, 5)`. What happens to `myTank`?
- [ ] Its level grows by 5
- [x] Nothing: `t` is a copy
- [ ] It doesn't compile
Why: Without `&`, the function receives a copy.

### Why can't code outside the class set `level` to −50 in the OOP version?
- [ ] It's an `int`
- [x] `level` is private
- [ ] `drain` resets it
Why: Only the class's own member functions can touch private data.

## Final test

### With the procedural `Tank`, what is `t.level` after `Tank t = {[[s]]}; fill(t, [[a]]); drain(t, [[b]]); fill(t, [[c]]);`?
Given: s = 0..50 step 5; a = 1..20; b = 1..20; c = 1..20
- [x] `[[s + a - b + c]]`
- [ ] `[[s + a + b + c]]`
- [ ] `[[s]]`
- [ ] `[[a - b + c]]`
Why: Each call changes the same tank through the reference: [[s]] + [[a]] − [[b]] + [[c]] = [[s + a - b + c]].

### `void addTo(Tank t, int x) { t.level += x; }` What does `Tank t = {[[s]]}; addTo(t, [[a]]); cout << t.level;` print?
Given: s = 0..50; a = 1..30
- [x] `[[s]]`
- [ ] `[[s + a]]`
- [ ] `[[a]]`
- [ ] Nothing: it doesn't compile
Why: `t` is passed by value, so `addTo` changes a copy; the original stays [[s]].

### With the OOP `Tank` (starting at 0), what does `t.fill([[a]]); t.drain([[b]]); cout << t.get();` print?
Given: a = 5..30; b = 1..40
Require: a != b
- [x] `[[if(b <= a, a - b, a)]]`
- [ ] `[[a - b]]`
- [ ] `[[a + b]]`
- [ ] `0`
Why: `drain([[b]])` [[if(b <= a, "succeeds because " + b + " ≤ " + a, "is refused because " + b + " > " + a + ", so the level stays " + a)]].

### With the OOP `Tank`, what does `Tank a, b; a.fill([[x]]); b.fill([[y]]); a.drain([[z]]); cout << a.get() << " " << b.get();` print?
Given: x = 10..30; y = 1..30; z = 1..9
Require: x != y
- [x] `[[x - z]] [[y]]`
- [ ] `[[x - z]] [[y - z]]`
- [ ] `[[x]] [[y]]`
- [ ] `[[x + y - z]] [[x + y - z]]`
Why: Each object has its own `level`: draining `a` doesn't touch `b`.

### `Tank t; t.fill([[a]]); t.fill([[-b]]); t.drain([[-c]]); cout << t.get();` with the OOP `Tank`. What is printed?
Given: a = 1..30; b = 1..9; c = 1..9
- [x] `[[a]]`
- [ ] `[[a - b]]`
- [ ] `[[a - b + c]]`
- [ ] `0`
Why: `fill` ignores amounts that are not positive and `drain` refuses them, so only the first fill counts: [[a]].

### `Tank tanks[3];` are filled with [[a]], [[b]] and [[c]]. Then `int sum = 0; for (int i = 0; i < 3; i++) if (tanks[i].drain([[k]])) sum++;` What is `sum`?
Given: a = 1..20; b = 1..20; c = 1..20; k = 5..15
Require: a != k and b != k and c != k
- [x] `[[(a > k) + (b > k) + (c > k)]]`
- [ ] `3`
- [ ] `[[3 - ((a > k) + (b > k) + (c > k))]]`
- [ ] `[[k]]`
Why: `drain([[k]])` returns `true` only for tanks holding more than [[k]]: [[(a > k) + (b > k) + (c > k)]] of [[a]], [[b]], [[c]].

### What is the main problem with procedural code in a large program?
- [x] Any function can change any data, so the rules for that data are hard to enforce
- [ ] It can't use loops
- [ ] It runs slower
- [ ] It can't use structs
Why: Nothing ties the data to the functions that are allowed to change it.

### What is encapsulation?
- [ ] Putting all code in one file
- [x] Keeping an object's data private and changing it only through its own member functions
- [ ] Making every member public
- [ ] Copying objects
Why: The object controls its own state.

### Two objects of the same class...
- [ ] share all their data
- [x] each have their own copy of the data members
- [ ] can't both exist
- [ ] must have the same values
Why: Each object has its own state.

### Why does `drain` return a `bool`?
- [ ] Because all member functions must
- [x] To tell the caller whether the change was allowed
- [ ] To return the new level
- [ ] It has no reason
Why: The caller learns that a request was refused instead of silently breaking the state.

### What does `&` in `void fill(Tank& t, int x)` mean?
- [x] `t` is a reference to the caller's tank, not a copy
- [ ] `t` is the address printed in hex
- [ ] `t` is constant
- [ ] `t` is an array
Why: Changes to `t` change the original.

### What does an object's state mean?
- [ ] Its class name
- [x] The current values of its data members
- [ ] Its member functions
- [ ] Whether it is public
Why: The state can change over time; the behaviour (functions) stays the same.

### How does OOP make changing a program easier?
- [ ] It doesn't
- [x] A class's insides can change without breaking code that only uses its public functions
- [ ] It removes all bugs
- [ ] It makes programs shorter always
Why: Users of the class depend only on its public interface.

### Which is a good example of an object in a program?
- [x] A bank account with a balance and deposit/withdraw functions
- [ ] A `for` loop
- [ ] The `#include` line
- [ ] The number 7
Why: It has state (the balance) and behaviour (the operations).
