---
title: Two-dimensional arrays
word: two-dimensional array
week: 10
topic: Two-Dimensional Arrays
tier: full
minutes: 5
---
## Core idea

A **two-dimensional array** is a table: rows and columns. It suits grids, game boards, images and matrices.

```cpp
int m[2][3] = {
    {1, 2, 3},     // row 0
    {4, 5, 6}      // row 1
};
```

`m[2][3]` means 2 rows and 3 columns: $2 \cdot 3 = 6$ elements. The element in row `r`, column `c` is `m[r][c]`; both indices start at 0. So `m[1][0]` is `4` (second row, first column).

## Nested loops

Visit every element with one loop for the rows and one inside it for the columns:

```cpp
for (int r = 0; r < 2; r++) {
    for (int c = 0; c < 3; c++) {
        cout << m[r][c] << " ";
    }
    cout << endl;              // new line after each row
}
```

This prints the table row by row. Summing one row means fixing `r` and looping over `c`; summing one column means fixing `c` and looping over `r`.

## Matrix addition

Two matrices of the **same size** are added element by element:

```cpp
for (int r = 0; r < ROWS; r++)
    for (int c = 0; c < COLS; c++)
        sum[r][c] = a[r][c] + b[r][c];
```

In a square matrix the **main diagonal** is the elements where the row equals the column: `m[0][0]`, `m[1][1]`, ... A single loop reaches them: `for (int i = 0; i < N; i++) d += m[i][i];`.

## Worked example

```cpp
int g[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int rowSum = 0, diag = 0;
for (int c = 0; c < 3; c++) rowSum += g[1][c];   // 4 + 5 + 6 = 15
for (int i = 0; i < 3; i++) diag += g[i][i];      // 1 + 5 + 9 = 15
```

## Recap

- `type name[ROWS][COLS];` holds ROWS × COLS elements; `m[r][c]` is row `r`, column `c`.
- Nested loops: outer over rows, inner over columns.
- Matrix addition: add matching elements; sizes must match.
- Diagonal: `m[i][i]`.

## Check yourself

### `int m[2][3] = {{1, 2, 3}, {4, 5, 6}};` What is `m[1][0]`?
- [ ] `2`
- [x] `4`
- [ ] `1`
Why: Row 1 is `{4, 5, 6}`; column 0 of it is 4.

### How many elements does `int t[4][5];` hold?
- [ ] 9
- [x] 20
- [ ] 45
Why: 4 rows × 5 columns.

### What is the diagonal sum of `{{1, 2}, {3, 4}}`?
- [x] `5`
- [ ] `10`
- [ ] `4`
Why: `m[0][0] + m[1][1] = 1 + 4`.

## Final test

### `int m[2][3] = {{[[a]], [[b]], [[c]]}, {[[d]], [[e]], [[f]]}};` What is `m[[[r]]][[[k]]]`?
Given: a = 1..9; b = 10..19; c = 20..29; d = 30..39; e = 40..49; f = 50..59; r = 0..1; k = 0..2
- [x] `[[pick(3*r + k, a, b, c, d, e, f)]]`
- [ ] `[[pick(3*(1 - r) + k, a, b, c, d, e, f)]]`
- [ ] `[[pick(3*r + (k + 1) % 3, a, b, c, d, e, f)]]`
- [ ] `[[r + k]]`
Why: Row [[r]] is `{[[pick(r, a, d)]], [[pick(r, b, e)]], [[pick(r, c, f)]]}`; its column [[k]] (counting from 0) is [[pick(3*r + k, a, b, c, d, e, f)]].

### How many elements does `int t[[[r]]][[[c]]];` hold?
Given: r = 2..9; c = 2..9
Require: r != c
- [x] `[[r*c]]`
- [ ] `[[r + c]]`
- [ ] `[[(r - 1)*(c - 1)]]`
- [ ] `[[(r + 1)*(c + 1)]]`
Why: [[r]] rows of [[c]] columns: [[r]] × [[c]] = [[r*c]].

### `int m[2][3] = {{[[a]], [[b]], [[c]]}, {[[d]], [[e]], [[f]]}};` What is the sum of row [[r]]?
Given: a = 1..9; b = 1..9; c = 1..9; d = 1..9; e = 1..9; f = 1..9; r = 0..1
Require: a + b + c != d + e + f
- [x] `[[pick(r, a + b + c, d + e + f)]]`
- [ ] `[[pick(r, d + e + f, a + b + c)]]`
- [ ] `[[a + b + c + d + e + f]]`
- [ ] `[[pick(r, a + d, b + e)]]`
Why: Fix row [[r]] and add its three columns: [[pick(r, a + b + c, d + e + f)]]. [[pick(r, a + d, b + e)]] would be a column sum.

### `int g[3][3] = {{[[a]], [[b]], [[c]]}, {[[d]], [[e]], [[f]]}, {[[g]], [[h]], [[k]]}};` What is `g[0][0] + g[1][1] + g[2][2]`?
Given: a = 1..9; b = 1..9; c = 1..9; d = 1..9; e = 1..9; f = 1..9; g = 1..9; h = 1..9; k = 1..9
Require: a + e + k != c + e + g
- [x] `[[a + e + k]]`
- [ ] `[[c + e + g]]`
- [ ] `[[a + b + c]]`
- [ ] `[[a + d + g]]`
Why: The main diagonal goes from top left to bottom right: [[a]] + [[e]] + [[k]] = [[a + e + k]].

### `A[0][1] = [[p]]` and `B[0][1] = [[q]]`. In `C = A + B` (matrix addition), what is `C[0][1]`?
Given: p = -9..20; q = -9..20
Require: p != q
- [x] `[[p + q]]`
- [ ] `[[p*q]]`
- [ ] `[[p - q]]`
- [ ] It can't be known without the whole matrices
Why: Matrix addition adds matching elements only: [[p]] + [[q]] = [[p + q]].

### How many times does `cout << m[r][c];` run in `for (int r = 0; r < [[a]]; r++) for (int c = 0; c < [[b]]; c++) cout << m[r][c];`?
Given: a = 2..8; b = 2..8
Require: a != b
- [x] `[[a*b]]`
- [ ] `[[a + b]]`
- [ ] `[[a]]`
- [ ] `[[b]]`
Why: The inner loop runs [[b]] times for each of the [[a]] rows: [[a*b]].

### What does `m[r][c]` mean?
- [x] The element in row `r` and column `c`
- [ ] The element in column `r` and row `c`
- [ ] `r` times `c`
- [ ] The size of the array
Why: The first index picks the row, the second the column.

### In nested loops over a 2D array, what does the outer loop usually go through?
- [x] The rows
- [ ] The individual elements only
- [ ] The diagonal
- [ ] Nothing
Why: For each row, the inner loop walks across the columns.

### When can two matrices be added?
- [ ] Always
- [x] When they have the same number of rows and columns
- [ ] When they are square
- [ ] When the first has more rows
Why: Each element needs a matching partner.

### Which elements form the main diagonal of a square array?
- [ ] The first row
- [x] Those with equal row and column index, `m[i][i]`
- [ ] The last column
- [ ] The corners
Why: `m[0][0]`, `m[1][1]`, `m[2][2]`, ... from top left to bottom right.

### What are the valid row indices of `int t[3][7];`?
- [x] 0 to 2
- [ ] 0 to 6
- [ ] 1 to 3
- [ ] 0 to 3
Why: The first size, 3, is the number of rows: indices 0, 1, 2.

### How do you sum column `c` of a table?
- [ ] Fix the row and loop over the columns
- [x] Fix the column and loop over the rows
- [ ] Add the diagonal
- [ ] Multiply the rows
Why: A column has one element in each row.

### Why print `endl` after the inner loop?
- [x] To start a new line after each row, so the output looks like a table
- [ ] To end the program
- [ ] To move to the next column
- [ ] It is required by the compiler
Why: The inner loop prints one row; then a new line begins for the next row.

### In `int m[2][3] = {{1, 2, 3}, {4, 5, 6}};`, what is the first inner `{1, 2, 3}`?
- [x] Row 0
- [ ] Column 0
- [ ] The diagonal
- [ ] The whole array
Why: Each inner pair of braces lists one row, from left to right across the columns.
