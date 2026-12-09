---
title: Operator overloading
word: operator overloading
week: 5
topic: Operator overloading
tier: full
minutes: 5
---
## Core idea

For built-in types, `a + b`, `a == b` and `cout << a` just work. **Operator overloading** lets your own classes use the same operators, so code about vectors, money or fractions reads like maths. An operator is just a function with a special name, such as `operator+`.

## Arithmetic and comparison

```cpp
struct Vec {
    int x, y;
    Vec operator+(const Vec& o) const { return {x + o.x, y + o.y}; }
    Vec operator*(int k) const { return {x * k, y * k}; }
    bool operator==(const Vec& o) const { return x == o.x && y == o.y; }
    Vec& operator+=(const Vec& o) { x += o.x; y += o.y; return *this; }
};
Vec a{1, 2}, b{3, 4};
Vec c = a + b;      // calls a.operator+(b): (4, 6)
Vec d = a * 3;      // (3, 6)
```

- `+` and `*` return a **new** object and don't change their operands, so they are `const`.
- `+=` changes the left object and returns `*this` by reference, like the built-in one.
- `a * 3` works, but `3 * a` does not: as a member, the left operand must be a `Vec`. A non-member `Vec operator*(int k, const Vec& v)` fixes that.

## Member or non-member?

A member operator gets the left operand as `this`. A **non-member** operator takes both operands as parameters. Use non-members when the left operand is not your class, most importantly for streams:

```cpp
ostream& operator<<(ostream& out, const Vec& v) {
    out << "(" << v.x << ", " << v.y << ")";
    return out;                    // allows chaining: cout << a << b
}
istream& operator>>(istream& in, Vec& v) { return in >> v.x >> v.y; }
```

If these need private members, declare them `friend` inside the class.

## Rules of good taste

- Keep the usual meaning: `+` should add, `==` should compare. Surprising operators make code unreadable.
- Precedence can't change: `a + b * 2` still does `*` first.
- You cannot invent new operators (like `**`) or overload operators for built-in types only.
- Define `!=` from `==` (in C++20 the compiler does it for you).

## Worked example

```cpp
Vec p{2, -1}, q{1, 5};
p += q * 2;                 // q * 2 = (2, 10); p becomes (4, 9)
cout << p << (p == Vec{4, 9});   // (4, 9)1
```

`bool` values print as `1` and `0` unless you use `boolalpha`.

## Recap

- `T operator+(const T&) const` returns a new object; `T& operator+=(const T&)` changes `*this`.
- Comparison operators return `bool`.
- `operator<<` / `>>` are non-members taking and returning the stream.
- Keep the usual meaning; precedence is fixed.

## Check yourself

### What does `a + b` call when `operator+` is a member of `Vec`?
- [x] `a.operator+(b)`
- [ ] `b.operator+(a)`
- [ ] `operator+()` with no arguments
Why: The left operand is the object the member function runs on.

### Why must `operator<<` for `cout` be a non-member?
- [ ] Members can't return references
- [x] The left operand is the stream, not your class
- [ ] It is a rule for all operators
Why: A member would need `cout` to be a `Vec`.

### Can operator overloading change precedence?
- [ ] Yes
- [x] No
- [ ] Only for `+`
Why: `*` still binds tighter than `+`.

## Final test

### Using `Vec`, what is `a + b` for `a{[[a1]], [[a2]]}` and `b{[[b1]], [[b2]]}`?
Given: a1 = -9..9; a2 = -9..9; b1 = -9..9; b2 = -9..9
Require: a1 + b1 != a2 + b2
- [x] `([[a1 + b1]], [[a2 + b2]])`
- [ ] `([[a1 + a2]], [[b1 + b2]])`
- [ ] `([[a1*b1]], [[a2*b2]])`
- [ ] `([[a1 - b1]], [[a2 - b2]])`
Why: `operator+` adds matching members: x = [[a1]] [[+b1]], y = [[a2]] [[+b2]].

### Using `Vec`, what does `Vec p{[[x]], [[y]]}; p += Vec{[[u]], [[v]]} * [[k]]; cout << p;` print?
Given: x = -6..6; y = -6..6; u = -4..4; v = -4..4; k = 2..4
Require: u != 0 or v != 0
- [x] `([[x + k*u]], [[y + k*v]])`
- [ ] `([[k*(x + u)]], [[k*(y + v)]])`
- [ ] `([[x + u]], [[y + v]])`
- [ ] `([[x]], [[y]])`
Why: `*` runs first: ([[k*u]], [[k*v]]). Then `+=` adds it to `p`: ([[x + k*u]], [[y + k*v]]).

### Using `Vec`, what does `cout << (Vec{[[a]], [[b]]} == Vec{[[c]], [[d]]});` print?
Given: t = 0..1; a = -5..5; b = -5..5; c0 = -5..5; d0 = -5..5; c = pick(t, a, c0); d = pick(t, b, d0)
Require: t == 0 or a != c0 or b != d0
- [x] `[[if(a == c and b == d, 1, 0)]]`
- [ ] `[[if(a == c and b == d, 0, 1)]]`
- [ ] `true`
- [ ] A compile error
Why: `operator==` compares both members; the result is [[if(a == c and b == d, "true", "false")]], printed as [[if(a == c and b == d, 1, 0)]].

### With `operator<<` from the lesson, what does `cout << Vec{[[a]], [[b]]} << Vec{[[c]], [[d]]};` print?
Given: a = -9..9; b = -9..9; c = -9..9; d = -9..9
Require: a != c or b != d
- [x] `([[a]], [[b]])([[c]], [[d]])`
- [ ] `([[a]], [[b]])`
- [ ] `([[a + c]], [[b + d]])`
- [ ] A compile error: `<<` can't be chained
Why: `operator<<` returns the stream, so the second `<<` writes to the same `cout`.

### `struct Money { int cents; Money operator+(const Money& o) const { return {cents + o.cents}; } };` What is `(Money{[[a]]} + Money{[[b]]} + Money{[[c]]}).cents`?
Given: a = 50..500 step 25; b = 50..500 step 25; c = 50..500 step 25
- [x] `[[a + b + c]]`
- [ ] `[[a + b]]`
- [ ] `[[a]]`
- [ ] A compile error: only two objects can be added
Why: `+` returns a new `Money`, which can be added again: [[a]] + [[b]] + [[c]] = [[a + b + c]].

### `Vec` has only the member `operator*(int)`. Which of `v * [[k]]` and `[[k]] * v` compiles?
Given: k = 2..9
- [x] Only `v * [[k]]`
- [ ] Only `[[k]] * v`
- [ ] Both
- [ ] Neither
Why: A member operator needs a `Vec` on the left. `[[k]] * v` needs a non-member `operator*(int, const Vec&)`.

### What is an overloaded operator in C++?
- [x] A function with a special name like `operator+`
- [ ] A new keyword
- [ ] A macro
- [ ] A built-in type
Why: `a + b` is turned into a call of that function.

### Why does `operator+=` return `Vec&`?
- [ ] To return a copy
- [x] So it behaves like the built-in `+=` and can be chained
- [ ] It must return void
- [ ] To make it const
Why: It returns the changed left object itself.

### Why is `operator+` usually a const member function?
- [ ] It changes `a`
- [x] It must not change either operand; it returns a new object
- [ ] All operators must be const
- [ ] So it can be static
Why: `a + b` shouldn't modify `a`.

### What does `operator<<` return?
- [ ] void
- [x] The stream (`ostream&`)
- [ ] The object printed
- [ ] A string
Why: Returning the stream lets `cout << a << b` work.

### Which is a bad use of operator overloading?
- [ ] `+` adding two vectors
- [ ] `==` comparing two dates
- [x] `+` deleting a file
- [ ] `<<` printing a matrix
Why: Operators should keep their usual meaning.

### Can you create a new operator like `**` for powers?
- [ ] Yes
- [x] No, only existing operators can be overloaded
- [ ] Only as a member
- [ ] Only for doubles
Why: The set of operators is fixed by the language.

### How can a non-member `operator<<` read private members?
- [x] Declare it a `friend` of the class
- [ ] Make it static
- [ ] It can't
- [ ] Use `this`
Why: A friend has access to private members.

### How does `cout` print a `bool` by default?
- [ ] `true` / `false`
- [x] `1` / `0`
- [ ] `yes` / `no`
- [ ] It can't
Why: Use `cout << boolalpha` to get words.
