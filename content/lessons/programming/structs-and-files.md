---
title: Structures and file I/O
word: struct
week: 12
topic: Structures and File I/O
tier: full
minutes: 5
---
## Core idea

Real data comes in records: a student has a name, an ID and a mark. A **struct** groups related values of different types into one new type. **File I/O** lets a program read such data from files and save results, so nothing is lost when it ends.

## Structures

```cpp
struct Student {
    string name;
    int id;
    double mark;
};                       // note the semicolon

Student s;               // a variable of the new type
s.name = "Aziz";
s.mark = 87.5;
Student t = {"Laylo", 1024, 91.0};   // initialise in member order
```

Each value inside is a **member**, reached with the dot: `s.mark`. Copying a struct copies all its members. Arrays of structs hold whole tables:

```cpp
Student group[30];
group[0].mark = 75;      // the mark of the first student
```

## Writing files

```cpp
#include <fstream>
ofstream out("results.txt");   // create (or overwrite) the file
out << "Aziz " << 87.5 << endl;
out.close();
```

An `ofstream` works like `cout`, but writes to a file. Opening an existing file this way **replaces** its contents.

## Reading files

```cpp
ifstream in("marks.txt");
if (!in) { cout << "Cannot open file"; return 1; }   // always check
int x, sum = 0, n = 0;
while (in >> x) {        // stops when there is nothing more to read
    sum += x;
    n++;
}
in.close();
```

An `ifstream` works like `cin`. `in >> x` is true while a value was read, so `while (in >> x)` reads every number in the file. If the file is missing, `in` is false; check before reading.

## Worked example

`marks.txt` contains `70 85 90`. The loop above reads three numbers: `sum = 245`, `n = 3`, so the average is `245.0 / 3 ≈ 81.67`.

## Recap

- `struct Name { members };` makes a new type; use `var.member`.
- `ofstream` writes like `cout` (and overwrites); `ifstream` reads like `cin`.
- Check that a file opened: `if (!in)`.
- `while (in >> x)` reads until the end of the file.

## Check yourself

### `Student t = {"Laylo", 1024, 91.0};` What is `t.id`?
- [ ] `"Laylo"`
- [x] `1024`
- [ ] `91.0`
Why: Values are given in member order: name, id, mark.

### Which class reads from a file?
- [x] `ifstream`
- [ ] `ofstream`
- [ ] `cout`
Why: "i" for input; `ofstream` is for output.

### What happens when `ofstream out("data.txt")` opens an existing file?
- [ ] It adds to the end
- [x] Its old contents are replaced
- [ ] It refuses to open
Why: By default an output file stream starts the file empty.

## Final test

### `struct P { int x; int y; };` What does `P p = {[[a]], [[b]]}; p.x += [[k]]; cout << p.x << " " << p.y;` print?
Given: a = 1..20; b = 1..20; k = 1..9
Require: a != b
- [x] `[[a + k]] [[b]]`
- [ ] `[[a]] [[b + k]]`
- [ ] `[[a]] [[b]]`
- [ ] `[[b + k]] [[a]]`
Why: `{[[a]], [[b]]}` sets `x` = [[a]] and `y` = [[b]] in member order; only `x` grows by [[k]].

### `struct Item { int qty; double price; };` What is `it.qty * it.price` for `Item it = {[[q]], [[p]]};`?
Given: q = 2..9; p = one of 1.5, 2.5, 4, 10, 0.5, 12
- [x] `[[q*p]]`
- [ ] `[[q + p]]`
- [ ] `[[p]]`
- [ ] `[[q]]`
Why: `qty` is [[q]] and `price` is [[p]], so the product is [[q*p]].

### `Student g[3];` has marks [[a]], [[b]] and [[c]]. What does `for (int i = 0; i < 3; i++) if (g[i].mark >= 50) n++;` leave in `n` (starting at 0)?
Given: a = 20..99; b = 20..99; c = 20..99
Require: a != 50 and b != 50 and c != 50
- [x] `[[(a >= 50) + (b >= 50) + (c >= 50)]]`
- [ ] `[[3 - ((a >= 50) + (b >= 50) + (c >= 50))]]`
- [ ] `3`
- [ ] `[[a + b + c]]`
Why: Each `g[i].mark` is checked: [[(a >= 50) + (b >= 50) + (c >= 50)]] of [[a]], [[b]], [[c]] are at least 50.

### A file contains `[[a]] [[b]] [[c]] [[d]]`. What is `sum` after `int x, sum = 0; while (in >> x) sum += x;`?
Given: a = 1..30; b = 1..30; c = 1..30; d = 1..30
- [x] `[[a + b + c + d]]`
- [ ] `[[a + b + c]]`
- [ ] `[[a]]`
- [ ] `[[d]]`
Why: The loop reads every number until the file ends: [[a]] + [[b]] + [[c]] + [[d]] = [[a + b + c + d]].

### A file contains `[[a]] [[b]] [[c]]`. What does `int x, n = 0; while (in >> x) if (x > [[k]]) n++; cout << n;` print?
Given: a = 1..40; b = 1..40; c = 1..40; k = 10..30
Require: a != k and b != k and c != k
- [x] `[[(a > k) + (b > k) + (c > k)]]`
- [ ] `3`
- [ ] `[[3 - ((a > k) + (b > k) + (c > k))]]`
- [ ] `[[k]]`
Why: Each number read is compared with [[k]]: [[(a > k) + (b > k) + (c > k)]] of them are bigger.

### `ofstream out("log.txt"); out << [[a]] << " " << [[b]];` runs twice, each time as a new program run. What does `log.txt` contain afterwards?
Given: a = 1..99; b = 1..99
Require: a != b
- [x] `[[a]] [[b]]`
- [ ] `[[a]] [[b]][[a]] [[b]]`
- [ ] Nothing
- [ ] `[[a + b]]`
Why: Each run opens the file fresh, which replaces the old contents, so only one copy remains.

### What is a struct?
- [x] A new type that groups related values (members), possibly of different types
- [ ] An array of the same type
- [ ] A function
- [ ] A file
Why: A `Student` struct bundles a `string`, an `int` and a `double`.

### How do you reach a member of a struct variable `s`?
- [ ] `s->mark` always
- [x] `s.mark`
- [ ] `s[mark]`
- [ ] `mark(s)`
Why: The dot operator picks a member of a struct variable.

### Why check `if (!in)` after opening a file?
- [ ] It closes the file
- [x] The file might be missing, and reading from it would fail silently
- [ ] It is required syntax
- [ ] It clears the file
Why: If opening failed, the stream is false and every read fails.

### How does `while (in >> x)` know when to stop?
- [x] `in >> x` becomes false when no more values can be read
- [ ] It stops after 10 values
- [ ] It never stops
- [ ] It stops at the first 0
Why: At the end of the file the read fails, which ends the loop.

### Which header gives `ifstream` and `ofstream`?
- [ ] `<iostream>`
- [x] `<fstream>`
- [ ] `<string>`
- [ ] `<iomanip>`
Why: "File stream".

### How is an `ofstream` used?
- [x] Like `cout`, with `<<`, but the output goes to a file
- [ ] Like `cin`, with `>>`
- [ ] Only for numbers
- [ ] It reads files
Why: Output file streams accept the same `<<` as the screen.

### What does `Student group[30];` create?
- [ ] One student with 30 members
- [x] An array of 30 `Student` records
- [ ] A struct with an array
- [ ] A file with 30 lines
Why: Each `group[i]` is a whole student, so `group[i].mark` is that student's mark.

### What must follow the closing brace of a `struct` definition?
- [x] A semicolon
- [ ] Nothing
- [ ] A comma
- [ ] `return 0`
Why: `struct Student { ... };` — forgetting the semicolon is a common syntax error.
