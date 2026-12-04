---
title: Programs, languages and C++
word: compiler
week: 1
topic: Introduction to Programming and C++
tier: full
minutes: 5
---
## Core idea

A **program** is a precise list of instructions for a computer. Before writing one, you design an **algorithm**: the steps that solve the problem, in order. A **flowchart** draws those steps as boxes and arrows, so you can check the logic before typing any code.

## Kinds of languages

- **Machine code**: the 0s and 1s the processor runs directly. Fast, but unreadable for people.
- **Assembly**: short names for machine instructions (`ADD`, `MOV`). One line per instruction.
- **High-level languages** (C++, Python, Java): close to human thinking, and one line can do a lot. They must be translated to machine code.

Translation happens in two ways. A **compiler** translates the whole program into an executable file before it runs (C++). An **interpreter** translates and runs it line by line (Python). Compiled programs usually run faster.

**C++** was created by Bjarne Stroustrup in the 1980s as "C with classes": the C language plus object-oriented programming. It is used for games, operating systems, embedded devices and anything that must be fast.

## From source code to running program

1. Write the **source code** in a `.cpp` file.
2. The **compiler** checks it and turns it into machine code.
3. The **linker** joins it with library code (like the code for printing) into an **executable**.
4. Run the executable.

Three kinds of errors:

- **Syntax error**: breaks the language's grammar (a missing `;`). The compiler refuses to build.
- **Runtime error**: the program builds but crashes while running (dividing by zero).
- **Logic error**: the program runs but gives a wrong answer (using `+` instead of `*`). Only testing finds these.

## Flowcharts (Raptor)

The lab tool Raptor runs flowcharts directly. The standard shapes:

| Shape | Meaning |
|---|---|
| Oval | Start or end |
| Parallelogram | Input or output |
| Rectangle | A calculation or assignment, like `x ← x + 1` |
| Diamond | A decision: a yes/no question with two exits |

An arrow going back up makes a **loop**: the steps repeat until the decision sends you out.

## Worked example

Flowchart: Start → Input `x` → `x ← 2·x + 3` → Output `x` → End. With input 5 it outputs $2 \cdot 5 + 3 = 13$.

## Recap

- Algorithm first, then code. Flowcharts show the steps.
- Machine code, assembly, high-level languages. C++ is compiled.
- Source → compiler → linker → executable.
- Syntax errors stop the build; runtime errors crash; logic errors give wrong answers.

## Check yourself

### What does a compiler do?
- [x] Translates the whole program into machine code before it runs
- [ ] Runs the program line by line
- [ ] Finds logic errors automatically
Why: That's compiling; running line by line is what an interpreter does. Logic errors are only found by testing.

### Which flowchart shape is a decision?
- [ ] Rectangle
- [x] Diamond
- [ ] Parallelogram
Why: A diamond asks a yes/no question and has two exits.

### A program runs but prints the wrong total. What kind of error is it?
- [ ] Syntax error
- [ ] Runtime error
- [x] Logic error
Why: It built and ran without crashing, so the mistake is in the logic.

## Final test

### A flowchart does: Input `x` → `x ← [[a]]·x [[+b]]` → Output `x`. The input is [[n]]. What is the output?
Given: a = 2..6; b = -9..9 not 0; n = 1..9
- [x] [[a*n + b]]
- [ ] [[a*(n + b)]]
- [ ] [[a + n + b]]
- [ ] [[n]]
Why: The rectangle computes $[[a]] \cdot [[n]] [[+b]] = [[a*n + b]]$, and the output box prints the new `x`.

### A flowchart does: Input `x` → decision "x > [[k]]?" → yes: Output "big", no: Output "small". The input is [[n]]. What is printed?
Given: k = 5..20; n = 0..30
Require: n != k
- [x] [[if(n > k, "big", "small")]]
- [ ] [[if(n > k, "small", "big")]]
- [ ] Both "big" and "small"
- [ ] Nothing
Why: [[n]] > [[k]] is [[if(n > k, "true, so the yes arrow is followed", "false, so the no arrow is followed")]]. A decision takes exactly one of its two exits.

### A flowchart sets `x ← 0`, then repeats `x ← x + [[a]]` and loops back while `x < [[n]]`. What is `x` when the loop ends?
Given: a = 2..9; n = 10..50
Require: n % a != 0
- [x] [[a*ceil(n/a)]]
- [ ] [[n]]
- [ ] [[a*floor(n/a)]]
- [ ] [[a*ceil(n/a) + a]]
Why: `x` goes 0, [[a]], [[2*a]], … and the loop stops at the first value that is not below [[n]]: [[a*ceil(n/a)]]. [[a*floor(n/a)]] is the last value still below [[n]], so the loop keeps going from there.

### Which kind of error is this? [[pick(t, "A missing semicolon stops the program from building.", "The program builds, but crashes when it divides by zero.", "The program builds and runs, but adds where it should multiply.", "The compiler reports a misspelled keyword.", "The program builds, then crashes when the input file is missing.", "The average comes out too big because the code divides by the wrong count.")]]
Given: t = 0..5
- [x] [[pick(t, "Syntax error", "Runtime error", "Logic error", "Syntax error", "Runtime error", "Logic error")]]
- [ ] [[pick(t, "Runtime error", "Logic error", "Syntax error", "Runtime error", "Logic error", "Syntax error")]]
- [ ] [[pick(t, "Logic error", "Syntax error", "Runtime error", "Logic error", "Syntax error", "Runtime error")]]
Why: [[pick(t, "Breaking the grammar stops the compiler: a syntax error.", "It built but crashed while running: a runtime error.", "It runs without crashing but gives a wrong answer: a logic error.", "The compiler catches grammar mistakes: a syntax error.", "It built but crashed while running: a runtime error.", "It runs but the answer is wrong: a logic error.")]]

### In a flowchart, which shape is used for [[pick(t, "reading a number from the user", "the start of the program", "computing `total ← total + x`", "asking whether `x > 0`", "printing the result", "the end of the program")]]?
Given: t = 0..5
- [x] [[pick(t, "Parallelogram", "Oval", "Rectangle", "Diamond", "Parallelogram", "Oval")]]
- [ ] [[pick(t, "Rectangle", "Diamond", "Parallelogram", "Rectangle", "Diamond", "Rectangle")]]
- [ ] [[pick(t, "Diamond", "Rectangle", "Oval", "Oval", "Oval", "Diamond")]]
- [ ] [[pick(t, "Oval", "Parallelogram", "Diamond", "Parallelogram", "Rectangle", "Parallelogram")]]
Why: Ovals start and end, parallelograms are input/output, rectangles are calculations, diamonds are decisions.

### A flowchart does: Input `x` → `x ← x [[+a]]` → `y ← x · [[b]]` → Output `y`. The input is [[n]]. What is the output?
Given: a = 1..9; b = 2..6; n = 1..9
- [x] [[(n + a)*b]]
- [ ] [[n + a*b]]
- [ ] [[n*b + a]]
- [ ] [[n + a]]
Why: The boxes run in order: first `x` becomes $[[n]] + [[a]] = [[n + a]]$, then `y` is $[[n + a]] \cdot [[b]] = [[(n + a)*b]]$.

### What is an algorithm?
- [x] A precise sequence of steps that solves a problem
- [ ] A programming language
- [ ] A kind of compiler
- [ ] A syntax error
Why: You design the algorithm first; then you write it in a language like C++.

### What does an interpreter do?
- [ ] Translates the whole program before running it
- [x] Translates and runs the program line by line
- [ ] Links libraries into the executable
- [ ] Draws flowcharts
Why: Python is usually interpreted; C++ is compiled.

### Which is the lowest-level language?
- [x] Machine code
- [ ] Assembly
- [ ] C++
- [ ] Python
Why: Machine code is the 0s and 1s the processor runs; assembly gives names to those instructions.

### Who created C++?
- [ ] Guido van Rossum
- [x] Bjarne Stroustrup
- [ ] Alan Turing
- [ ] James Gosling
Why: Stroustrup started it in the 1980s as "C with classes". Van Rossum made Python and Gosling made Java.

### What does the linker do?
- [ ] Checks the grammar
- [x] Joins the compiled code with library code into an executable
- [ ] Runs the program
- [ ] Draws the flowchart
Why: Your code uses library code (for example for printing); the linker puts them together.

### What does an arrow going back up in a flowchart create?
- [ ] An error
- [x] A loop
- [ ] An output
- [ ] The end of the program
Why: Going back repeats the earlier steps until a decision sends you out.

### Which error type can only be found by testing?
- [ ] Syntax error
- [ ] Runtime error, always
- [x] Logic error
- [ ] Linker error
Why: The compiler accepts logically wrong code; you only see the problem when the output is wrong.

### Why are compiled programs like C++ usually fast?
- [x] They are already machine code when they run
- [ ] They have fewer lines
- [ ] They skip error checks
- [ ] They run on special computers
Why: An interpreter has to translate while running; a compiled program doesn't.
