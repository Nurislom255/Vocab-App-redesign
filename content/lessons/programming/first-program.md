---
title: Your first C++ program
word: cout
week: 2
topic: Writing a Simple C++ Program
tier: full
minutes: 5
---
## Core idea

Every C++ program has the same skeleton. Learn it once and you can start any program.

```cpp
#include <iostream>        // lets us use cout and cin
using namespace std;       // so we can write cout instead of std::cout

int main() {               // the program starts here
    cout << "Hello, CAU!" << endl;
    return 0;              // 0 means "finished without problems"
}
```

- `#include <iostream>` brings in the input/output library.
- `main()` is where execution begins. There is exactly one.
- Every **statement** ends with a semicolon `;`. Curly braces `{ }` group statements into a block.

## Comments

Comments are notes for people; the compiler ignores them.

- `// like this` runs to the end of the line.
- `/* like this */` can span several lines.

## Output with cout

`cout <<` sends things to the screen. You can chain several:

```cpp
cout << "Sum: " << 3 + 4 << endl;   // Sum: 7
cout << 3 << 4;                      // 34  (no space is added!)
cout << "3 + 4";                     // 3 + 4  (text in quotes is printed as is)
```

`endl` (or `"\n"`) ends the line. Nothing adds spaces or new lines for you.

## Input with cin

`cin >>` reads a value typed by the user into a variable. Several can be read in one statement; spaces or Enter separate them.

```cpp
int a, b;
cin >> a >> b;         // user types: 6 7
cout << a * b;         // 42
```

## Worked example

```cpp
int age;
cout << "Age? ";
cin >> age;
cout << "Next year you will be " << age + 1 << endl;
```

If the user types `18`, the screen shows `Age? 18` and then `Next year you will be 19`.

## Recap

- Skeleton: `#include <iostream>`, `using namespace std;`, `int main() { ... return 0; }`.
- Statements end with `;`. Comments: `//` and `/* */`.
- `cout <<` prints, `cin >>` reads; chain with more `<<` or `>>`.
- No automatic spaces: add `" "` and `endl` yourself.

## Check yourself

### What does `cout << 3 << 4;` print?
- [ ] `3 4`
- [x] `34`
- [ ] `7`
Why: Each value is printed right after the previous one; no space is added.

### Where does a C++ program start running?
- [ ] At the first line of the file
- [x] In `main()`
- [ ] At `#include`
Why: Execution always begins in `main`.

### What does `cout << "2 + 2";` print?
- [x] `2 + 2`
- [ ] `4`
- [ ] Nothing, it's an error
Why: Text in double quotes is printed exactly as written.

## Final test

### What does `cout << [[a]] + [[b]] << " " << [[a]] << [[b]];` print?
Given: a = 2..9; b = 2..9
Require: a != b
- [x] `[[a + b]] [[a]][[b]]`
- [ ] `[[a + b]] [[a + b]]`
- [ ] `[[a]] + [[b]] [[a]][[b]]`
- [ ] `[[a]][[b]] [[a]][[b]]`
Why: `[[a]] + [[b]]` is computed: [[a + b]]. Then a space, then [[a]] and [[b]] with nothing between them.

### The user types `[[a]] [[b]]`. What does `int x, y; cin >> x >> y; cout << x * y;` print?
Given: a = 2..12; b = 2..12
Require: a != b
- [x] `[[a*b]]`
- [ ] `[[a + b]]`
- [ ] `[[a]][[b]]`
- [ ] `x * y`
Why: `cin` reads [[a]] into `x` and [[b]] into `y`; `x * y` is [[a*b]].

### What does `cout << "[[a]] * [[b]]" << " = " << [[a]] * [[b]];` print?
Given: a = 2..9; b = 2..9
Require: a != b
- [x] `[[a]] * [[b]] = [[a*b]]`
- [ ] `[[a*b]] = [[a*b]]`
- [ ] `[[a]] * [[b]] = [[a]] * [[b]]`
- [ ] `[[a*b]]`
Why: The part in quotes is text and is printed as written; the part without quotes is computed.

### How many lines does this print? `cout << [[pick(t, "a << endl << b << c << endl", "a << endl << b << endl << c << endl", "a << endl << b << endl << endl << c << endl", "a << b << c << endl", "a << endl << endl << b << endl", "a << b << endl << c << endl")]];` (`a`, `b` and `c` are `int` variables)
Given: t = 0..5
- [x] [[pick(t, 2, 3, 4, 1, 3, 2)]]
- [ ] [[pick(t, 2, 3, 4, 1, 3, 2) + 1]]
- [ ] [[pick(t, 2, 3, 4, 1, 3, 2) - 1]]
- [ ] [[pick(t, 2, 3, 4, 1, 3, 2) + 2]]
Why: Only `endl` starts a new line; values printed without `endl` between them share a line. [[pick(t, "a is line 1; b and c share line 2.", "a, b and c each get a line.", "a, b, an empty line, then c.", "All three share one line.", "a, an empty line, then b.", "a and b share line 1; c is line 2.")]]

### The user types `[[a]]`. What does `int n; cin >> n; cout << "Twice: " << n * 2 << "!";` print?
Given: a = 3..99
- [x] `Twice: [[2*a]]!`
- [ ] `Twice: n * 2!`
- [ ] `Twice: [[a]][[a]]!`
- [ ] `Twice: [[a]]!`
Why: `n` holds [[a]], so `n * 2` is [[2*a]]. The space after the colon is part of the text `"Twice: "`.

### What does `cout << [[a]] << endl << [[b]];` print?
Given: a = 10..99; b = 10..99
Require: a != b
- [x] [[a]] on one line, then [[b]] on the next
- [ ] `[[a]][[b]]` on one line
- [ ] `[[a + b]]`
- [ ] `[[a]]endl[[b]]`
Why: `endl` ends the line, so [[b]] starts a new one.

### What does `#include <iostream>` do?
- [x] Brings in the library for `cout` and `cin`
- [ ] Starts the program
- [ ] Ends the program
- [ ] Declares a variable
Why: Without it the compiler doesn't know what `cout` and `cin` are.

### What must end every C++ statement?
- [ ] A comma
- [ ] A full stop
- [x] A semicolon
- [ ] A new line
Why: The semicolon tells the compiler where a statement stops; forgetting it is a syntax error.

### Which of these is a comment?
- [x] `// total of all marks`
- [ ] `# total of all marks`
- [ ] `<!-- total -->`
- [ ] `"total of all marks"`
Why: `//` starts a one-line comment in C++; `/* ... */` can span lines. Text in quotes is a string, not a comment.

### What does `return 0;` at the end of `main` mean?
- [ ] Print 0
- [x] The program finished without problems
- [ ] Restart the program
- [ ] Delete all variables
Why: The value goes back to the operating system; 0 means success.

### What does `cin >> x;` do?
- [ ] Prints `x`
- [x] Reads a value typed by the user into `x`
- [ ] Sets `x` to 0
- [ ] Declares `x`
Why: `cin` is the input stream; `>>` moves the typed value into the variable.

### What do curly braces `{ }` do?
- [ ] Mark a comment
- [x] Group statements into a block, like the body of `main`
- [ ] End a statement
- [ ] Print text
Why: Everything between `{` and `}` after `int main()` is the program's body.

### Which is the correct way to print `Hi` and end the line?
- [x] `cout << "Hi" << endl;`
- [ ] `cout >> "Hi" >> endl;`
- [ ] `cin << "Hi";`
- [ ] `print("Hi");`
Why: Output uses `cout` with `<<`; `cin` with `>>` is for input.

### What does `using namespace std;` let you do?
- [x] Write `cout` instead of `std::cout`
- [ ] Use numbers
- [ ] Skip `main`
- [ ] Use comments
Why: `cout`, `cin` and `endl` live in the `std` namespace.
