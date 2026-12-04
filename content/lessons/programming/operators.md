---
title: Operators and expressions
word: operator precedence
week: 4
topic: Operators and Expressions
tier: full
minutes: 5
---
## Core idea

An **expression** combines values and variables with **operators** to produce a new value: `price * count + 5`. C++ has arithmetic, relational and logical operators, and fixed rules for which one goes first.

## Arithmetic operators

`+`, `-`, `*`, `/` and `%`. The **remainder** operator `%` gives what is left after whole-number division: `17 % 5` is `2`, because $17 = 3 \cdot 5 + 2$. It is handy for "is it even?" (`n % 2 == 0`) and for the last digit (`n % 10`).

Shortcuts that change a variable:

- `x += 3` means `x = x + 3` (also `-=`, `*=`, `/=`, `%=`).
- `x++` adds 1; `x--` subtracts 1.

## Relational operators

They compare and give a `bool`: `==` (equal), `!=` (not equal), `<`, `>`, `<=`, `>=`. Careful: `=` **assigns**, `==` **compares**.

## Logical operators

- `&&` (and): true only if **both** sides are true.
- `||` (or): true if **at least one** side is true.
- `!` (not): flips true and false.

`(age >= 18) && (age < 65)` is true for ages 18 to 64.

## Precedence

Like in maths, `*`, `/` and `%` go before `+` and `-`; operators of the same level go left to right. Comparisons come after arithmetic, then `&&`, then `||`. Parentheses override everything, so use them when in doubt.

$$\texttt{2 + 3 * 4} = 14 \qquad \texttt{(2 + 3) * 4} = 20 \qquad \texttt{20 - 6 - 4} = 10$$

## Worked example

```cpp
int a = 7, b = 3;
cout << a % b << " " << a / b * b << " " << (a > b && b > 5);   // 1 6 0
```

`7 % 3 = 1`. `a / b * b` goes left to right: `7 / 3 = 2`, then `2 * 3 = 6`. `b > 5` is false, so the `&&` is false, printed as `0`.

## Recap

- `%` is the remainder; `x += k` and `x++` change `x`.
- `==` compares, `=` assigns.
- `&&` both, `||` at least one, `!` not.
- Precedence: `* / %` before `+ -`, then comparisons, then `&&`, then `||`; parentheses first.

## Check yourself

### What is `17 % 5`?
- [ ] `3`
- [x] `2`
- [ ] `3.4`
Why: $17 = 3 \cdot 5 + 2$; the remainder is 2.

### What is `2 + 3 * 4`?
- [x] `14`
- [ ] `20`
- [ ] `24`
Why: `*` goes first: `3 * 4 = 12`, then `+ 2`.

### When is `x > 0 || y > 0` true?
- [ ] Only when both are positive
- [x] When at least one of them is positive
- [ ] Never
Why: `||` needs just one true side.

## Final test

### What is `[[a]] % [[b]]`?
Given: b = 3..9; a = 10..60
Require: a % b != 0 and floor(a/b) != a % b
- [x] `[[a % b]]`
- [ ] `[[floor(a/b)]]`
- [ ] `[[round(a/b, 2)]]`
- [ ] `[[b - a % b]]`
Why: $[[a]] = [[floor(a/b)]] \cdot [[b]] + [[a % b]]$, so the remainder is [[a % b]]. [[floor(a/b)]] is `[[a]] / [[b]]`.

### What is `[[a]] + [[b]] * [[c]]`?
Given: a = 2..9; b = 2..9; c = 2..9
- [x] `[[a + b*c]]`
- [ ] `[[(a + b)*c]]`
- [ ] `[[a*b + c]]`
- [ ] `[[a + b + c]]`
Why: `*` comes before `+`: `[[b]] * [[c]] = [[b*c]]`, then `[[a]] + [[b*c]] = [[a + b*c]]`.

### What is `[[a]] - [[b]] - [[c]]`?
Given: a = 20..50; b = 2..9; c = 2..9
Require: b != c
- [x] `[[a - b - c]]`
- [ ] `[[a - (b - c)]]`
- [ ] `[[a + b - c]]`
- [ ] `[[a + b + c]]`
Why: Same level, left to right: `[[a]] - [[b]] = [[a - b]]`, then `[[a - b]] - [[c]] = [[a - b - c]]`.

### What does `int x = [[x]]; x += [[k]]; x *= [[m]]; cout << x;` print?
Given: x = 1..9; k = 1..9; m = 2..5
- [x] `[[(x + k)*m]]`
- [ ] `[[x + k*m]]`
- [ ] `[[x*m + k]]`
- [ ] `[[x + k]]`
Why: The statements run in order: `x` becomes [[x + k]], then [[x + k]] × [[m]] = [[(x + k)*m]].

### `int a = [[a]], b = [[b]];` What does `cout << (a > [[p]] && b < [[q]]);` print?
Given: a = 1..20; b = 1..20; p = 5..15; q = 5..15
Require: a != p and b != q
- [x] `[[if(a > p and b < q, 1, 0)]]`
- [ ] `[[if(a > p and b < q, 0, 1)]]`
- [ ] `[[if(a > p and b < q, "true", "false")]]`
- [ ] `[[a + b]]`
Why: `a > [[p]]` is [[if(a > p, "true", "false")]] and `b < [[q]]` is [[if(b < q, "true", "false")]]. `&&` needs both, so the result is [[if(a > p and b < q, "true (1)", "false (0)")]].

### What does `cout << [[n]] % 10 << " " << [[n]] / 10;` print?
Given: n = 12..98
Require: n % 10 != 0 and n % 10 != floor(n/10)
- [x] `[[n % 10]] [[floor(n/10)]]`
- [ ] `[[floor(n/10)]] [[n % 10]]`
- [ ] `[[n % 10]] [[n/10]]`
- [ ] `[[n]] [[floor(n/10)]]`
Why: `% 10` gives the last digit, [[n % 10]]; integer `/ 10` drops it, leaving [[floor(n/10)]].

### What is the difference between `=` and `==`?
- [x] `=` assigns a value; `==` compares two values
- [ ] They are the same
- [ ] `==` assigns; `=` compares
- [ ] `=` is for numbers, `==` for text
Why: `if (x = 5)` sets `x` to 5 instead of checking it, a classic bug.

### What does `x++` do?
- [ ] Doubles `x`
- [x] Adds 1 to `x`
- [ ] Prints `x`
- [ ] Compares `x` with 1
Why: `x++` is short for `x = x + 1`.

### When is `a && b` true?
- [ ] When either is true
- [x] Only when both are true
- [ ] When both are false
- [ ] Always
Why: "And" needs both sides.

### What does `!` do?
- [x] Flips true to false and false to true
- [ ] Makes a number negative
- [ ] Ends a statement
- [ ] Compares for equality
Why: `!(x > 5)` is true exactly when `x > 5` is false.

### Which goes first: `+` or `%`?
- [ ] `+`
- [x] `%`
- [ ] Whichever is on the left
- [ ] They can't be mixed
Why: `%` is on the same level as `*` and `/`, above `+` and `-`.

### How can you test whether `n` is even?
- [ ] `n / 2 == 0`
- [x] `n % 2 == 0`
- [ ] `n == 2`
- [ ] `n % 2 == 1`
Why: Even numbers leave remainder 0 when divided by 2.

### What does `x *= 3` mean?
- [ ] `x = 3`
- [x] `x = x * 3`
- [ ] `x == x * 3`
- [ ] `x = x + 3`
Why: Compound assignment applies the operator to `x` and stores the result back in `x`.

### What do parentheses do in an expression?
- [x] Make their part be worked out first
- [ ] Turn numbers into text
- [ ] Nothing
- [ ] Make the result negative
Why: They override the normal precedence, just like in maths.
