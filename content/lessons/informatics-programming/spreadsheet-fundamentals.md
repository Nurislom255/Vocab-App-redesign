---
title: Spreadsheet fundamentals
word: absolute reference
week: 2
topic: Spreadsheet fundamentals
tier: full
minutes: 8
---
## Core idea

A spreadsheet is a grid of **cells**, each named by column letter and row number (`B3`). A cell holds a value or a **formula** starting with `=`. Formulas refer to other cells, so when an input changes, every result updates. The key skill is writing one formula that can be **copied** down or across correctly.

## Formulas and operators

`=B2*C2`, `=(B2+C2)/2`, `=B2^2`. Order of operations as in maths: brackets, powers, × and ÷, then + and −. Ranges use a colon: `B2:B10` is nine cells.

## References

- **Relative** (`B2`): when copied, it shifts by the same rows and columns. Copy `=B2*C2` from D2 to D3 and it becomes `=B3*C3`.
- **Absolute** (`$B$1`): never shifts. Use it for a fixed input such as a tax rate or unit cost: `=B2*$F$1`.
- **Mixed** (`$B2` or `B$1`): fixes only the column or only the row; useful for tables where one input runs across and another down.

Press F4 (in Excel) to cycle through the reference types.

## Common functions

| Function | Does |
|---|---|
| `SUM(B2:B10)` | Total |
| `AVERAGE`, `MIN`, `MAX`, `COUNT` | Mean, smallest, largest, number of numeric cells |
| `ROUND(x, 2)` | Round to 2 decimals |
| `IF(B2>100, "High", "OK")` | Choose by a condition |
| `AND(...)`, `OR(...)` | Combine conditions |
| `SUMIF(A:A, "Line 1", C:C)` | Sum where a condition holds |
| `COUNTIF(B:B, ">50")` | Count where a condition holds |

## Errors

`#DIV/0!` (division by zero), `#VALUE!` (text in a calculation), `#REF!` (a referenced cell was deleted), `#NAME?` (misspelt function). `IFERROR(formula, 0)` replaces errors with a fallback, but fix the cause where you can.

## Good practice

Put **inputs** in clearly labelled cells (often coloured), keep **calculations** separate, never type a constant inside a formula when it might change (`=B2*1.12` hides the 12% markup), and format numbers with units in headers.

## Example

Unit cost in `F1` is 4.50. Quantities in `B2:B6`. In `C2`: `=B2*$F$1`, copied to `C6`. Total in `C7`: `=SUM(C2:C6)`. Changing `F1` to 4.80 updates every row and the total.

## Recap

- Cells, formulas start with `=`, ranges with `:`.
- Relative refs shift when copied; `$` fixes column and/or row.
- SUM, AVERAGE, MIN, MAX, COUNT, ROUND, IF, SUMIF, COUNTIF.
- Errors: `#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`.
- Separate inputs from calculations; no hidden constants.

## Check yourself

### `=B2*$F$1` is copied from C2 to C5. What does it become?
- [x] `=B5*$F$1`
- [ ] `=B2*$F$1`
- [ ] `=B5*$F$4`
Why: The relative part shifts; the absolute part doesn't.

### Which error means a referenced cell was deleted?
- [x] `#REF!`
- [ ] `#DIV/0!`
- [ ] `#NAME?`
Why: The reference no longer points anywhere.

## Final test

### `=A[[r]]*B[[r]]` in C[[r]] is copied to C[[r + k]]. What is the new formula?
Given: r = 2..6; k = 1..9
- [x] `=A[[r + k]]*B[[r + k]]`
- [ ] `=A[[r]]*B[[r]]`
- [ ] `=A[[r + k]]*B[[r]]`
- [ ] `=A[[k]]*B[[k]]`
Why: Relative references shift by [[k]] rows.

### Cells B2:B6 hold [[a]], [[b]], [[c]], [[d]], [[e]]. What does `=[[pick(t, "SUM", "AVERAGE", "MAX", "MIN")]](B2:B6)` return?
Given: a = 5..40; b = 5..40; c = 5..40; d = 5..40; e = 5..40; t = 0..3
- [x] [[pick(t, a + b + c + d + e, (a + b + c + d + e)/5, max(a, b, c, d, e), min(a, b, c, d, e))]]
- [ ] [[pick(t, (a + b + c + d + e)/5, a + b + c + d + e, min(a, b, c, d, e), max(a, b, c, d, e))]]
- [ ] [[pick(t, a + e, (a + e)/2, e, a)]]
Why: [[pick(t, "SUM adds", "AVERAGE divides the total by 5", "MAX takes the largest", "MIN takes the smallest")]].

### B2 is [[x]]. What does `=IF(B2>=[[lim]], "Reject", "Accept")` show?
Given: x = 80..120; lim = 90..110
- [x] [[if(x >= lim, "Reject", "Accept")]]
- [ ] [[if(x >= lim, "Accept", "Reject")]]
- [ ] `#VALUE!`
Why: [[x]] [[if(x >= lim, "≥", "<")]] [[lim]].

### Prices in B2:B[[n + 1]] are each [[p]]. Quantities in C are each [[q]]. A markup rate of [[m]]% is in `$F$1`. What is the total of `=B2*C2*(1+$F$1)` copied down all [[n]] rows?
Given: n = 3..8; p = one of 2.5, 4, 10, 12.5; q = 2..10; m = one of 5, 10, 12, 20
- [x] [[round(n*p*q*(1 + m/100), 2)]]
- [ ] [[round(n*p*q, 2)]]
- [ ] [[round(p*q*(1 + m/100), 2)]]
- [ ] [[round(n*p*q*(1 + m), 2)]]
Why: Each row is [[round(p*q*(1 + m/100), 3)]]; × [[n]] rows.

### `=SUM(B$2:B[[r]])` in C[[r]] is copied to C[[r + k]]. What does it become?
Given: r = 3..8; k = 1..6
- [x] `=SUM(B$2:B[[r + k]])`
- [ ] `=SUM(B$2:B[[r]])`
- [ ] `=SUM(B[[2 + k]]:B[[r + k]])`
- [ ] `=SUM(B$[[2 + k]]:B[[r]])`
Why: `B$2` keeps row 2; `B[[r]]` shifts by [[k]]: a running total.

### What does a formula always start with?
- [x] `=`
- [ ] `#`
- [ ] `$`
- [ ] `@`
Why: Otherwise the cell holds text.

### What does `$` in `$F$1` do?
- [x] Fixes the column and row so the reference doesn't shift when copied
- [ ] Formats the cell as currency
- [ ] Hides the cell
- [ ] Makes the value negative
Why: Absolute reference.

### What does `B$1` fix?
- [x] Only the row
- [ ] Only the column
- [ ] Both
- [ ] Neither
Why: The `$` sits before the row number.

### What does `#DIV/0!` mean?
- [x] A formula divided by zero or an empty cell
- [ ] A misspelt function
- [ ] A deleted reference
- [ ] Text in a calculation
Why: Check the divisor.

### What does `COUNTIF(B:B, ">50")` do?
- [x] Counts cells in column B greater than 50
- [ ] Sums those cells
- [ ] Finds the largest value
- [ ] Counts all cells
Why: Conditional counting.

### Why avoid `=B2*1.12` in a model?
- [x] The 12% is hidden inside the formula and hard to change
- [ ] It gives the wrong answer
- [ ] Spreadsheets can't multiply decimals
- [ ] It's slower
Why: Put the rate in a labelled input cell.

### What does `#NAME?` usually mean?
- [x] A function or name is misspelt
- [ ] Division by zero
- [ ] A circular reference
- [ ] A deleted cell
Why: e.g. `=SUMM(...)`.

### How many cells are in `B2:B10`?
- [x] 9
- [ ] 8
- [ ] 10
- [ ] 2
Why: Rows 2 through 10.

### What does `SUMIF(A:A, "Line 1", C:C)` return?
- [x] The total of column C where column A says "Line 1"
- [ ] The number of "Line 1" rows
- [ ] All of column C
- [ ] The average of C
Why: Conditional sum.

### What is the order of operations in `=2+3*4`?
- [x] Multiplication first, giving 14
- [ ] Left to right, giving 20
- [ ] Addition first, giving 20
- [ ] It's an error
Why: Same as in maths.
