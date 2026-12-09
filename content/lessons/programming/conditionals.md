---
title: Making decisions with if and switch
word: conditional statement
week: 5
topic: Conditional Statements
tier: hard
minutes: 6
---
## Core idea

Programs need to choose: pass or fail, valid input or not. A **conditional statement** runs a block of code only when a condition is true.

## if and if-else

```cpp
if (mark >= 50) {
    cout << "Pass";
} else {
    cout << "Fail";
}
```

The condition in parentheses is checked once. If it is true, the first block runs; otherwise the `else` block runs (the `else` part is optional). Exactly one of the two blocks runs.

## The else-if ladder

For more than two cases, chain them. The conditions are checked **from the top**, and only the **first** true one runs; the rest are skipped.

```cpp
if (mark >= 90)      cout << "A";
else if (mark >= 75) cout << "B";
else if (mark >= 50) cout << "C";
else                 cout << "F";
```

A mark of 80 fails the first test, passes the second, and prints `B`. The order matters: putting `mark >= 50` first would give every passing student a `C`.

## Nested conditions

An `if` can sit inside another. The inner one is only reached when the outer one is true:

```cpp
if (x > 0) {
    if (x % 2 == 0) cout << "positive even";
    else            cout << "positive odd";
}
```

Often `&&` does the same job more simply: `if (x > 0 && x % 2 == 0)`.

## switch

`switch` compares one integer or `char` value with fixed cases:

```cpp
switch (day) {
    case 1:  cout << "Mon"; break;
    case 2:  cout << "Tue"; break;
    default: cout << "Other";
}
```

`break` leaves the switch. **Without** `break`, execution **falls through** into the next case and keeps running its code too. `default` runs when no case matches.

## Worked example

```cpp
int n = 2;
switch (n) {
    case 1: cout << "one ";
    case 2: cout << "two ";
    case 3: cout << "three "; break;
    case 4: cout << "four ";
}
```

It jumps to `case 2`, prints `two `, falls through to `case 3`, prints `three `, then hits `break`. Output: `two three `.

## Recap

- `if` runs a block when the condition is true; `else` otherwise.
- else-if ladder: the first true condition wins; order matters.
- Nested ifs are checked only when the outer one is true.
- `switch` jumps to the matching `case`; without `break` it falls through; `default` catches the rest.

## Check yourself

### A mark of 80 goes through the ladder above (90 / 75 / 50). What prints?
- [ ] `A`
- [x] `B`
- [ ] `C`
Why: `80 >= 90` is false; `80 >= 75` is true, so `B` prints and the rest are skipped.

### What happens in a `switch` case without `break`?
- [ ] The program stops
- [x] It falls through into the next case's code
- [ ] It jumps to `default`
Why: Without `break`, execution just continues downward.

### In an if-else, how many of the two blocks run?
- [x] Exactly one
- [ ] Both
- [ ] Zero or one
Why: If the condition is true the first runs, otherwise the `else` block runs.

## Final test

### `int m = [[m]];` The ladder is `if (m >= 90) A; else if (m >= 75) B; else if (m >= 50) C; else F;`. What is printed?
Given: m = 20..100
Require: m != 90 and m != 75 and m != 50
- [x] [[if(m >= 90, "A", if(m >= 75, "B", if(m >= 50, "C", "F")))]]
- [ ] [[if(m >= 90, "B", if(m >= 75, "C", if(m >= 50, "F", "C")))]]
- [ ] [[if(m >= 90, "C", if(m >= 75, "A", if(m >= 50, "B", "B")))]]
- [ ] [[if(m >= 90, "A B C", if(m >= 75, "B C", if(m >= 50, "C F", "A")))]]
Why: The conditions are checked from the top and only the first true one runs. For [[m]]: [[if(m >= 90, "m >= 90 is already true.", if(m >= 75, "m >= 90 is false, m >= 75 is true.", if(m >= 50, "the first true test is m >= 50.", "no test is true, so the else runs.")))]]

### What does this print? `int x = [[x]]; if (x % 2 == 0) cout << "even"; else cout << "odd";`
Given: x = 1..99
- [x] [[if(x % 2 == 0, "even", "odd")]]
- [ ] [[if(x % 2 == 0, "odd", "even")]]
- [ ] evenodd
- [ ] Nothing
Why: `[[x]] % 2` is [[x % 2]], so the condition is [[if(x % 2 == 0, "true", "false")]].

### `int n = [[n]];` A `switch (n)` has `case 1: cout << "one "; case 2: cout << "two "; break; case 3: cout << "three "; case 4: cout << "four "; break; default: cout << "other";`. What prints?
Given: n = 1..5
- [x] [[pick(n - 1, "one two", "two", "three four", "four", "other")]]
- [ ] [[pick(n - 1, "one", "two three", "three", "four other", "four")]]
- [ ] [[pick(n - 1, "one two three four other", "two three four other", "three four other", "other", "one")]]
- [ ] Nothing
Why: It jumps to the matching case (or `default`) and runs until a `break`. [[pick(n - 1, "case 1 has no break, so it falls into case 2, which breaks.", "case 2 prints and breaks.", "case 3 has no break, so it falls into case 4, which breaks.", "case 4 prints and breaks.", "no case matches 5, so default runs.")]]

### What does this print? `int a = [[a]], b = [[b]]; if (a > b) cout << a; else cout << b;`
Given: a = 1..50; b = 1..50
Require: a != b
- [x] [[max(a, b)]]
- [ ] [[min(a, b)]]
- [ ] [[a]][[b]]
- [ ] [[a + b]]
Why: It prints the larger value: `[[a]] > [[b]]` is [[if(a > b, "true", "false")]], so it prints [[max(a, b)]].

### What does this print? `int x = [[x]]; if (x > [[p]]) { if (x < [[q]]) cout << "in"; else cout << "high"; } else cout << "low";`
Given: p = 5..20; w = 5..20; q = p + w; x = 0..45
Require: x != p and x != q
- [x] [[if(x > p, if(x < q, "in", "high"), "low")]]
- [ ] [[if(x > p, if(x < q, "high", "in"), "in")]]
- [ ] [[if(x > p, if(x < q, "low", "low"), "high")]]
- [ ] Nothing
Why: The outer test `[[x]] > [[p]]` is [[if(x > p, "true", "false")]][[if(x > p, ", so the inner test runs: " + x + " < " + q + " is " + if(x < q, "true", "false") + ".", ", so the outer else runs and the inner test is never reached.")]]

### What does this print? `int t = [[t]]; if (t > [[a]]) cout << "hot"; if (t > [[b]]) cout << "warm";`
Given: b = 10..20; d = 3..10; a = b + d; t = 0..40
Require: t != a and t != b
- [x] [[if(t > a, "hotwarm", if(t > b, "warm", "(nothing)"))]]
- [ ] [[if(t > a, "hot", if(t > b, "hotwarm", "warm"))]]
- [ ] [[if(t > a, "warm", if(t > b, "hot", "hot"))]]
- [ ] [[if(t > a, "(nothing)", if(t > b, "(nothing)", "hotwarm"))]]
Why: These are two separate `if`s, not an else-if ladder, so both are checked. `[[t]] > [[a]]` is [[if(t > a, "true", "false")]] and `[[t]] > [[b]]` is [[if(t > b, "true", "false")]].

### In an else-if ladder, how many blocks can run?
- [ ] All whose conditions are true
- [x] At most one: the first whose condition is true (or the else)
- [ ] Always exactly two
- [ ] None
Why: After the first true condition, the rest of the ladder is skipped.

### Why does the order of an else-if ladder matter?
- [x] Only the first true condition runs, so a broad test placed early hides later ones
- [ ] The compiler requires alphabetical order
- [ ] It doesn't matter
- [ ] Later conditions run first
Why: Testing `mark >= 50` before `mark >= 90` would print C for a mark of 95.

### What does `break` do inside a `switch`?
- [ ] Stops the whole program
- [x] Leaves the switch
- [ ] Skips to the next case
- [ ] Restarts the switch
Why: Without it, execution falls through into the next case.

### When does the `default` case of a switch run?
- [ ] Always
- [x] When no case matches
- [ ] Only first
- [ ] Never
Why: It catches every value not listed in a case.

### What types can a `switch` compare?
- [ ] Any type, including strings and doubles
- [x] Integer types and `char`
- [ ] Only `bool`
- [ ] Only `double`
Why: Cases must be fixed whole-number or character values.

### When is the inner `if` of a nested pair checked?
- [x] Only when the outer condition is true
- [ ] Always
- [ ] Only when the outer condition is false
- [ ] Before the outer one
Why: It sits inside the outer block, which runs only when the outer condition holds.

### What is the `else` part of an `if`?
- [ ] Required
- [x] Optional: without it, nothing runs when the condition is false
- [ ] Run every time
- [ ] A second condition
Why: `if (x > 0) cout << "positive";` is complete on its own.

### Which `if` correctly checks that `x` is between 1 and 10?
- [ ] `if (1 < x < 10)`
- [x] `if (x >= 1 && x <= 10)`
- [ ] `if (x >= 1 || x <= 10)`
- [ ] `if (x = 1 && x = 10)`
Why: Both limits must hold, so use `&&`. `||` would be true for every number.
