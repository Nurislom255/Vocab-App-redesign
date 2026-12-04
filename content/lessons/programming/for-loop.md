---
title: Loops: for, while and do-while
word: for loop
week: 6
topic: Loops
tier: hard
minutes: 6
---
## Core idea

A **for loop** repeats a block of code a counted number of times. Use it when you know, before the loop starts, how many times it should run: "do this 10 times" or "do this once for every element of the array".

Each repetition is called an **iteration**. A variable called the **loop counter** keeps track of which iteration you are on.

## The three parts

```cpp
for (int i = 0; i < 5; i++) {
    cout << i << " ";
}
// prints: 0 1 2 3 4
```

The header has three parts, separated by semicolons:

1. **Initialisation**: `int i = 0`. Runs once, before anything else.
2. **Condition**: `i < 5`. Checked *before* every iteration. If it is false, the loop ends.
3. **Update**: `i++`. Runs *after* every iteration.

So the order is: initialise, check, body, update, check, body, update, ... until the check fails.

The update can be any step: `i += 2` counts in twos, and `i--` counts down, usually with a condition like `i > 0`. The update must move the counter *toward* the stopping point; otherwise the condition never fails and the loop doesn't end.

## In code: adding up marks

```cpp
int marks[4] = {72, 85, 64, 90};
int total = 0;

for (int i = 0; i < 4; i++) {
    total += marks[i];      // add the i-th mark
}

cout << "Average: " << total / 4.0 << endl;   // Average: 77.75
```

The counter `i` goes 0, 1, 2, 3, which are exactly the valid indices of a 4-element array. That is why counting from 0 with `<` is the usual pattern in C++.

## Nested loops

A loop can sit inside another loop. The inner loop runs completely on *every* iteration of the outer one:

```cpp
for (int r = 0; r < 3; r++) {
    for (int c = 0; c < 4; c++) {
        cout << "*";        // runs 3 × 4 = 12 times
    }
    cout << endl;           // a 3-row, 4-column block of stars
}
```

## while and do-while

When you don't know the number of repetitions in advance, repeat **while** a condition holds:

```cpp
int n = 1;
while (n < 100) {      // checked before each iteration
    n = n * 2;
}
cout << n;             // 128: the first power of 2 that is not below 100
```

A `do-while` checks the condition **after** the body, so the body always runs **at least once**. It suits "ask until the input is valid":

```cpp
int age;
do {
    cin >> age;
} while (age < 0);     // ask again while the input is negative
```

## break and continue

- `break` leaves the loop immediately.
- `continue` skips the rest of this iteration and goes on with the next one (in a `for` loop, the update still runs).

```cpp
for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;   // skip 3, 6, 9
    if (i > 7) break;           // stop at 8
    cout << i << " ";           // 1 2 4 5 7
}
```

## Common mistakes

- **Off-by-one**: writing `i <= 4` for a 4-element array runs 5 times and reads `marks[4]`, which does not exist.
- **Stray semicolon**: `for (int i = 0; i < 4; i++);` has an empty body. The block after it runs only once.
- **Wrong loop**: if you do not know how many times to repeat (for example, "until the user types 0"), a `while` loop is clearer.
- **Endless loop**: a `while` whose condition never becomes false, for example because the body never changes the variable it tests.

## Recap

- A for loop repeats code a known number of times.
- Header: initialisation; condition; update.
- The condition is checked before each iteration.
- For an array of size `n`, loop with `i = 0; i < n; i++`.
- `while` checks first; `do-while` runs at least once. `break` leaves the loop; `continue` skips to the next iteration.

## Check yourself

### How many times does this loop print? `for (int i = 1; i < 10; i += 2) cout << i;`
- [ ] 4
- [x] 5
- [ ] 9
- [ ] 10
Why: `i` takes the values 1, 3, 5, 7, 9. The next value, 11, fails `i < 10`, so the body runs 5 times.

### In `for (A; B; C)`, which part runs only once?
- [x] `A`, the initialisation
- [ ] `B`, the condition
- [ ] `C`, the update
Why: The initialisation runs once before the loop starts. The condition is checked before every iteration and the update runs after every iteration.

### An array has 6 elements. Which header visits each element exactly once?
- [ ] `for (int i = 1; i <= 6; i++)`
- [ ] `for (int i = 0; i <= 6; i++)`
- [x] `for (int i = 0; i < 6; i++)`
- [ ] `for (int i = 1; i < 6; i++)`
Why: Valid indices are 0 to 5. Starting at 0 and stopping before 6 visits each one once; the others skip index 0 or read past the end.

## Final test

### How many times does the body run? `for (int i = [[s]]; i < [[e]]; i += [[d]])`
Given: s = 0..3; e = 9..20; d = 2..4
Require: (e - s) % d != 0
Require: ceil((e - s) / d) >= 3
- [x] [[ceil((e-s)/d)]]
- [ ] [[floor((e-s)/d)]]
- [ ] [[ceil((e-s)/d)+1]]
- [ ] [[e-s]]
Why: `i` takes the values [[s]], [[s+d]], [[s+2*d]], …, going up by [[d]] while it is below [[e]]. The last one is [[s+d*(ceil((e-s)/d)-1)]], so the body runs [[ceil((e-s)/d)]] times.

### What is the last number this loop prints? `for (int i = 0; i < [[n]]; i++) cout << i * [[k]] << " ";`
Given: n = 3..8; k = 2..6
- [x] [[(n-1)*k]]
- [ ] [[n*k]]
- [ ] [[n-1]]
- [ ] [[(n-2)*k]]
Why: The last value of `i` is [[n-1]], because `i < [[n]]` stops the loop at [[n]]. It prints [[n-1]] × [[k]] = [[(n-1)*k]].

### What value does `sum` have after this code? `int sum = 0; for (int i = 1; i <= [[n]]; i++) sum += i;`
Given: n = 4..12
- [x] [[n*(n+1)/2]]
- [ ] [[n*(n-1)/2]]
- [ ] [[n]]
- [ ] [[n^2]]
Why: The loop adds 1 + 2 + … + [[n]] = [[n*(n+1)/2]]. With `<=` the value [[n]] is included; [[n*(n-1)/2]] would be the sum if it stopped one step earlier.

### What is the last number printed? `for (int i = [[n]]; i > 0; i -= [[d]]) cout << i << " ";`
Given: n = 20..60; d = 3..8; last = n - d*(ceil(n/d)-1)
Require: n % d != 0
- [x] [[last]]
- [ ] 0
- [ ] [[d]]
- [ ] [[last + d]]
Why: `i` goes [[n]], [[n-d]], [[n-2*d]], … down by [[d]] while it is above 0. The last value above 0 is [[last]]; the next one, [[last - d]], fails `i > 0`. [[last + d]] is the number printed just before it.

### How many times does `cout` run? `for (int i = 0; i < [[a]]; i++) for (int j = 0; j < [[b]]; j++) cout << "*";`
Given: a = 2..6; b = 3..7
Require: a != b
- [x] [[a*b]]
- [ ] [[a+b]]
- [ ] [[(a-1)*(b-1)]]
- [ ] [[a*(b+1)]]
Why: The inner loop runs fully, [[b]] times, for each of the [[a]] outer iterations: [[a]] × [[b]] = [[a*b]].

### `const int n = [[n]]; int a[n];` is read by `for (int i = 0; i <= n; i++) cout << a[i];`. Which index doesn't exist?
Given: n = 4..12
- [x] Index [[n]]
- [ ] Index [[n-1]]
- [ ] Index 0
- [ ] Index [[n+1]]
Why: An array of [[n]] elements has indices 0 to [[n-1]]. With `<=` the loop also reads index [[n]], one past the end. Use `i < n`.

### What does this print? `int n = 1; while (n < [[L]]) n = n * [[k]]; cout << n;`
Given: k = 2..3; L = 20..200
Require: L != k^floor(ln(L)/ln(k)) and L != k^ceil(ln(L)/ln(k))
- [x] `[[k^ceil(ln(L)/ln(k))]]`
- [ ] `[[k^floor(ln(L)/ln(k))]]`
- [ ] `[[L]]`
- [ ] `[[k^(ceil(ln(L)/ln(k)) + 1)]]`
Why: `n` goes 1, [[k]], [[k^2]], … and the loop stops at the first value that is not below [[L]]: [[k^ceil(ln(L)/ln(k))]]. [[k^floor(ln(L)/ln(k))]] is still below [[L]], so the loop runs once more.

### What is `sum` after `int sum = 0; for (int i = 1; i <= [[n]]; i++) { if (i % [[m]] == 0) continue; sum += i; }`?
Given: n = 8..20; m = 2..5
- [x] `[[n*(n+1)/2 - m*floor(n/m)*(floor(n/m)+1)/2]]`
- [ ] `[[n*(n+1)/2]]`
- [ ] `[[m*floor(n/m)*(floor(n/m)+1)/2]]`
- [ ] `[[n*(n+1)/2 - m]]`
Why: `continue` skips the multiples of [[m]]. The total of 1 to [[n]] is [[n*(n+1)/2]]; the skipped multiples add up to [[m*floor(n/m)*(floor(n/m)+1)/2]], so `sum` is [[n*(n+1)/2 - m*floor(n/m)*(floor(n/m)+1)/2]].

### When is a for loop the best choice?
- [x] When you know how many times to repeat before the loop starts
- [ ] When you repeat until the user types a special value
- [ ] When the code should run exactly once
- [ ] When you want to choose between two branches
Why: A for loop is built around a counter, so it fits a known number of repetitions. Repeating until some event happens is clearer with `while`.

### What is one repetition of a loop's body called?
- [ ] A condition
- [x] An iteration
- [ ] An initialisation
- [ ] A declaration
Why: Each pass through the body is an iteration. A loop that runs 5 times performs 5 iterations.

### In what order do the parts of `for (init; cond; update) { body }` run?
- [ ] init, body, cond, update, body, cond, ...
- [x] init, cond, body, update, cond, body, ...
- [ ] cond, init, body, update, cond, ...
- [ ] init, update, cond, body, update, ...
Why: The initialisation runs once; then the condition is checked before every iteration, and the update runs after every body.

### How many times does the body run? `for (int i = 0; i < 0; i++)`
- [x] 0 times
- [ ] 1 time
- [ ] Forever
Why: The condition is checked before the first iteration. `0 < 0` is false, so the body never runs.

### What is wrong with `for (int i = 0; i < 10; i--)`?
- [ ] Nothing, it runs 10 times
- [ ] It never runs
- [x] `i` keeps going down, so `i < 10` stays true and the loop doesn't stop as intended
- [ ] It runs only once
Why: The update moves `i` away from the stopping point: 0, -1, -2, ... is always less than 10. This is an infinite loop in practice.

### `int a[5]`. Which loop prints the elements from last to first?
- [ ] `for (int i = 5; i > 0; i--) cout << a[i];`
- [x] `for (int i = 4; i >= 0; i--) cout << a[i];`
- [ ] `for (int i = 4; i > 0; i--) cout << a[i];`
- [ ] `for (int i = 0; i < 5; i++) cout << a[i];`
Why: Valid indices are 4 down to 0. Starting at 5 reads past the end; stopping at `i > 0` skips `a[0]`.

### Which part of a for loop's header runs after every iteration?
- [ ] The initialisation
- [ ] The condition
- [x] The update
Why: The update (like `i++`) runs after each pass through the body, then the condition is checked again.

### What happens with `for (int i = 0; i < 4; i++); { cout << "hi"; }`?
- [ ] It prints "hi" 4 times
- [x] It prints "hi" once
- [ ] It doesn't compile
- [ ] It prints nothing
Why: The `;` right after the header is an empty body, so the loop repeats nothing four times. The block after it is ordinary code and runs once.

### Which header counts down from 10 to 1?
- [ ] `for (int i = 10; i < 1; i--)`
- [x] `for (int i = 10; i > 0; i--)`
- [ ] `for (int i = 10; i > 0; i++)`
- [ ] `for (int i = 1; i <= 10; i++)`
Why: Start at 10, keep going while `i > 0`, and move down with `i--`. With `i++` the counter moves away from the stopping point; with `i < 1` the body never runs.

### How many times does the body of a `do-while` run at least?
- [ ] 0 times
- [x] Once
- [ ] Twice
- [ ] It depends on the condition only
Why: The condition is checked after the body, so the body always runs once before the first check.

### What does `break` do inside a loop?
- [x] Leaves the loop immediately
- [ ] Skips to the next iteration
- [ ] Restarts the loop
- [ ] Ends the program
Why: Execution continues with the first statement after the loop. Skipping to the next iteration is `continue`.

### What does `continue` do inside a loop?
- [ ] Leaves the loop
- [x] Skips the rest of this iteration and goes on with the next one
- [ ] Repeats the same iteration
- [ ] Nothing
Why: In a `for` loop the update still runs before the condition is checked again.

### When is a `while` loop a better fit than a `for` loop?
- [x] When you repeat until something happens and don't know the count in advance
- [ ] When you count from 0 to 9
- [ ] When you visit every element of an array
- [ ] Never
Why: "Until the user types 0" or "until the value reaches 100" has no count known beforehand.
