---
title: Strings
word: string
week: 11
topic: Strings in C++
tier: full
minutes: 5
---
## Core idea

A **string** is a sequence of characters: a name, a sentence, a line of a file. C++ has two kinds: the old **C-style string** (a `char` array) and the modern **`string` class**, which is easier and safer.

## C-style strings

A C-style string is a `char` array that ends with the special **null character** `'\0'`, which marks where the text stops:

```cpp
char word[6] = "hello";   // h e l l o \0: 5 letters need 6 chars
```

So the array must be **one longer** than the text. Many old functions (`strlen`, `strcpy`) work on these, and overflowing the array is a classic bug.

## The string class

```cpp
#include <string>
string s = "Calculus";
cout << s.length();      // 8
cout << s[0];            // C  (indices start at 0, like arrays)
cout << s.substr(0, 4);  // Calc
string t = s + " II";    // "Calculus II": + joins strings
```

- `s.length()` (or `s.size()`) gives the number of characters.
- `s[i]` is the character at index `i`, from `0` to `length() - 1`.
- `s.substr(pos, len)` returns `len` characters starting at index `pos`. Leaving out `len` takes everything to the end: `s.substr(4)` is `"ulus"`.
- `+` **concatenates** (joins) two strings.

A space is a character too: `"to be"` has length 5.

## Looping over a string

```cpp
int vowels = 0;
for (int i = 0; i < s.length(); i++)
    if (s[i] == 'a' || s[i] == 'u') vowels++;
```

For "Calculus" this counts `a`, `u`, `u`: 3.

## Reading strings

`cin >> s` reads one **word** (it stops at a space). To read a whole line with spaces, use `getline(cin, s)`.

## Worked example

```cpp
string email = "ali@cau.uz";
cout << email.substr(0, 3) << " " << email.length();   // ali 10
```

## Recap

- C-style: `char` array ending in `'\0'`; size = letters + 1.
- `string`: `length()`, `s[i]`, `substr(pos, len)`, `+`.
- Indices run 0 to `length() - 1`; spaces count.
- `cin >>` reads a word; `getline` reads a line.

## Check yourself

### What is `string("Calculus").substr(0, 4)`?
- [x] `Calc`
- [ ] `Calcu`
- [ ] `alcu`
Why: 4 characters starting at index 0.

### How many `char`s does the C-style string `"hello"` need?
- [ ] 5
- [x] 6
- [ ] 4
Why: 5 letters plus the ending `'\0'`.

### What does `cin >> s` read if the user types `New York`?
- [x] `New`
- [ ] `New York`
- [ ] `York`
Why: `>>` stops at the first space; use `getline` for the whole line.

## Final test

### `string s = "[[w]]";` What is `s.length()`?
Given: t = 0..7; w = pick(t, "engineer", "calculus", "vector", "matrix", "physics", "student", "program", "integral")
- [x] `[[pick(t, 8, 8, 6, 6, 7, 7, 7, 8)]]`
- [ ] `[[pick(t, 8, 8, 6, 6, 7, 7, 7, 8) + 1]]`
- [ ] `[[pick(t, 8, 8, 6, 6, 7, 7, 7, 8) - 1]]`
- [ ] `0`
Why: Count the characters of "[[w]]": [[pick(t, 8, 8, 6, 6, 7, 7, 7, 8)]]. The `'\0'` only matters for C-style strings.

### `string s = "[[w]]";` What is `s[[[i]]]`?
Given: t = 0..3; w = pick(t, "PROGRAM", "COMPUTE", "STRINGS", "VARIABLE"); i = 1..5
- [x] `[[pick(t, pick(i, "P", "R", "O", "G", "R", "A"), pick(i, "C", "O", "M", "P", "U", "T"), pick(i, "S", "T", "R", "I", "N", "G"), pick(i, "V", "A", "R", "I", "A", "B"))]]`
- [ ] `[[pick(t, pick(i - 1, "P", "R", "O", "G", "R", "A"), pick(i - 1, "C", "O", "M", "P", "U", "T"), pick(i - 1, "S", "T", "R", "I", "N", "G"), pick(i - 1, "V", "A", "R", "I", "A", "B"))]]`
- [ ] `[[pick(t, pick(i + 1, "P", "R", "O", "G", "R", "A", "M"), pick(i + 1, "C", "O", "M", "P", "U", "T", "E"), pick(i + 1, "S", "T", "R", "I", "N", "G", "S"), pick(i + 1, "V", "A", "R", "I", "A", "B", "L"))]]`
- [ ] `[[i]]`
Why: Indices start at 0, so index [[i]] is character number [[i + 1]] of "[[w]]".

### `string s = "[[w]]";` What is `s.substr([[p]], [[n]])`?
Given: t = 0..2; w = pick(t, "Engineering", "Mathematics", "Programming"); p = 0..4; n = 3..5
- [x] `[[pick(t, pick(p, pick(n - 3, "Eng", "Engi", "Engin"), pick(n - 3, "ngi", "ngin", "ngine"), pick(n - 3, "gin", "gine", "ginee"), pick(n - 3, "ine", "inee", "ineer"), pick(n - 3, "nee", "neer", "neeri")), pick(p, pick(n - 3, "Mat", "Math", "Mathe"), pick(n - 3, "ath", "athe", "athem"), pick(n - 3, "the", "them", "thema"), pick(n - 3, "hem", "hema", "hemat"), pick(n - 3, "ema", "emat", "emati")), pick(p, pick(n - 3, "Pro", "Prog", "Progr"), pick(n - 3, "rog", "rogr", "rogra"), pick(n - 3, "ogr", "ogra", "ogram"), pick(n - 3, "gra", "gram", "gramm"), pick(n - 3, "ram", "ramm", "rammi")))]]`
- [ ] `[[pick(t, pick(p, pick(n - 3, "Engi", "Engin", "Engine"), pick(n - 3, "ngin", "ngine", "ngine"), pick(n - 3, "gine", "ginee", "gineer"), pick(n - 3, "inee", "ineer", "ineeri"), pick(n - 3, "neer", "neeri", "neerin")), pick(p, pick(n - 3, "Math", "Mathe", "Mathem"), pick(n - 3, "athe", "athem", "athema"), pick(n - 3, "them", "thema", "themat"), pick(n - 3, "hema", "hemat", "hemati"), pick(n - 3, "emat", "emati", "ematic")), pick(p, pick(n - 3, "Prog", "Progr", "Progra"), pick(n - 3, "rogr", "rogra", "rogram"), pick(n - 3, "ogra", "ogram", "ogramm"), pick(n - 3, "gram", "gramm", "grammi"), pick(n - 3, "ramm", "rammi", "rammin")))]]`
- [ ] `[[pick(t, pick(p, "En", "Eng", "Engi", "Engin", "Engine"), pick(p, "Ma", "Mat", "Math", "Mathe", "Mathem"), pick(p, "Pr", "Pro", "Prog", "Progr", "Progra"))]]`
- [ ] `[[pick(t, "Engineering", "Mathematics", "Programming")]]`
Why: `substr([[p]], [[n]])` takes [[n]] characters starting at index [[p]] (the first character is index 0). The second option takes one character too many; the third reads up to index [[p]] instead.

### `string a = "[[x]]", b = "[[y]]";` What is `(a + " " + b).length()`?
Given: t = 0..3; u = 0..3; x = pick(t, "Ali", "Nodira", "Sardor", "Kim"); y = pick(u, "Karimov", "Lee", "Rahimova", "Tursunov")
- [x] `[[pick(t, 3, 6, 6, 3) + 1 + pick(u, 7, 3, 8, 8)]]`
- [ ] `[[pick(t, 3, 6, 6, 3) + pick(u, 7, 3, 8, 8)]]`
- [ ] `[[pick(t, 3, 6, 6, 3) + 2 + pick(u, 7, 3, 8, 8)]]`
- [ ] `3`
Why: "[[x]]" has [[pick(t, 3, 6, 6, 3)]] characters, the space 1, and "[[y]]" [[pick(u, 7, 3, 8, 8)]]: [[pick(t, 3, 6, 6, 3) + 1 + pick(u, 7, 3, 8, 8)]] in total. The space is a character too.

### How many `char`s must a C-style array have to hold a word of [[n]] letters?
Given: n = 3..15
- [x] [[n + 1]]
- [ ] [[n]]
- [ ] [[n - 1]]
- [ ] [[2*n]]
Why: The text needs [[n]] characters plus the ending `'\0'`: [[n + 1]].

### `string s = "[[w]]";` How many times does the loop `for (int i = 0; i < s.length(); i++) if (s[i] == '[[ch]]') k++;` add to `k`?
Given: t = 0..5; w = pick(t, "banana", "mississippi", "calculus", "assessment", "engineering", "parallel"); ch = pick(t, "a", "s", "u", "s", "e", "l")
- [x] `[[pick(t, 3, 4, 2, 4, 3, 3)]]`
- [ ] `[[pick(t, 2, 3, 3, 3, 2, 2)]]`
- [ ] `[[pick(t, 6, 11, 8, 10, 11, 8)]]`
- [ ] `1`
Why: The loop checks every character of "[[w]]" and counts each '[[ch]]': [[pick(t, 3, 4, 2, 4, 3, 3)]] of them. [[pick(t, 6, 11, 8, 10, 11, 8)]] is the length of the whole string.

### What marks the end of a C-style string?
- [ ] A space
- [x] The null character `'\0'`
- [ ] The letter `z`
- [ ] Its length, stored in front
Why: Functions read characters until they meet `'\0'`.

### What does `s.length()` return?
- [x] The number of characters in `s`
- [ ] The last character
- [ ] The number of words
- [ ] The memory size in bytes
Why: Every character counts, including spaces.

### What does `+` do with two strings?
- [ ] Adds their lengths
- [x] Joins them into one string
- [ ] Compares them
- [ ] Causes an error
Why: `"ab" + string("cd")` is `"abcd"`: concatenation.

### What does `s.substr(pos)` return when the length is left out?
- [ ] One character
- [x] Everything from index `pos` to the end
- [ ] An empty string
- [ ] The whole string
Why: Without a length, `substr` takes the rest of the string.

### How do you read a whole line including spaces into a string?
- [ ] `cin >> s;`
- [x] `getline(cin, s);`
- [ ] `cout << s;`
- [ ] `s.length();`
Why: `cin >>` stops at the first space.

### What is the last valid index of a string `s`?
- [ ] `s.length()`
- [x] `s.length() - 1`
- [ ] `0`
- [ ] `s.length() + 1`
Why: Indices start at 0, like arrays.

### Why is the `string` class usually preferred over C-style strings?
- [x] It manages its own size, so it's easier and safer
- [ ] It is required by C++
- [ ] C-style strings can't hold letters
- [ ] It uses less memory always
Why: With `char` arrays you must handle `'\0'` and the size yourself, and overflows are easy.

### What is the type of `s[0]` for a `string s`?
- [ ] `string`
- [x] `char`
- [ ] `int`
- [ ] `bool`
Why: Indexing gives one character, so compare it with single quotes: `s[0] == 'C'`.
