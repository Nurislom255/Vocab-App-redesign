---
title: Automating spreadsheets with code
word: macro
week: 7
topic: Automating spreadsheets
tier: full
minutes: 9
---
## Core idea

Many engineering jobs repeat the same spreadsheet steps every day: open a report, copy some columns, total them, paste into a summary, colour the bad rows. Code can do this in seconds without mistakes. In Python the **openpyxl** library reads and writes `.xlsx` files; inside Excel, **VBA macros** do the same.

## openpyxl basics

```python
from openpyxl import load_workbook

wb = load_workbook("output.xlsx")
ws = wb["Line1"]                 # a worksheet by name
print(ws["B2"].value)            # one cell
ws["E1"] = "Total"
for row in range(2, ws.max_row + 1):
    qty = ws.cell(row=row, column=2).value
    price = ws.cell(row=row, column=3).value
    ws.cell(row=row, column=5).value = qty * price
wb.save("output_totals.xlsx")
```

- `Workbook()` makes a new file; `load_workbook(path)` opens one.
- `ws.max_row` / `ws.max_column`: the last used row and column.
- `ws.iter_rows(min_row=2, values_only=True)` loops over rows as tuples of values.
- Writing a string starting with `=` stores a **formula** (`ws["E10"] = "=SUM(E2:E9)"`); Excel calculates it when opened. By default openpyxl reads formulas as text; `load_workbook(path, data_only=True)` reads the last saved results.
- Styling: `from openpyxl.styles import Font, PatternFill` for bold headers or red fills.
- Save to a **new file name** so the original stays safe.

## pandas for whole tables

`pd.read_excel("output.xlsx", sheet_name="Line1")` loads a sheet into a **DataFrame**; `df.groupby("machine")["qty"].sum()` summarises; `df.to_excel("summary.xlsx", index=False)` writes. Use pandas for analysis and openpyxl for cell-level formatting.

## VBA macros

```vba
Sub AddTotals()
    Dim r As Long
    For r = 2 To Cells(Rows.Count, 2).End(xlUp).Row
        Cells(r, 5).Value = Cells(r, 2).Value * Cells(r, 3).Value
    Next r
End Sub
```

Macros can be **recorded** (Excel writes the code as you click) and then edited. Workbooks with macros are saved as `.xlsm`. Macros from unknown sources can be malicious: enable them only for trusted files.

## Processing many files

```python
from pathlib import Path
for path in Path("reports").glob("*.xlsx"):
    wb = load_workbook(path, data_only=True)
    ...
```

## Example

A folder holds 30 daily reports. A manual summary takes 3 minutes per file (90 min/day). A script takes 20 s total; written in 4 hours, it pays back after about 3 days.

## Recap

- openpyxl: load_workbook, sheets, cells, `ws.cell(row, column)`, max_row, iter_rows, save as new file.
- Formulas are stored as text; `data_only=True` reads cached results.
- pandas: read_excel, groupby, to_excel.
- VBA macros: record and edit; `.xlsm`; only trusted macros.
- `Path.glob("*.xlsx")` to process many files.

## Check yourself

### Why save to a new file name?
- [x] So the original data stays safe if the script has a bug
- [ ] openpyxl can't overwrite files
- [ ] It makes the file smaller
Why: Never risk the only copy.

### What file extension do workbooks with macros use?
- [x] `.xlsm`
- [ ] `.xlsx`
- [ ] `.csv`
Why: `.xlsx` can't store macros.

## Final test

### A sheet has a header in row 1 and data up to row [[r]]. How many times does `for row in range(2, ws.max_row + 1):` run?
Given: r = 5..500
- [x] [[r - 1]]
- [ ] [[r]]
- [ ] [[r + 1]]
- [ ] [[r - 2]]
Why: Rows 2 to [[r]] inclusive.

### Column B holds quantities [[a]], [[b]], [[c]] and column C prices [[p]], [[q]], [[s]] (rows 2–4). The loop writes `qty * price` into column E. What is the sum of column E?
Given: a = 5..50; b = 5..50; c = 5..50; p = one of 2, 2.5, 4, 10; q = one of 3, 5, 7.5; s = one of 1.5, 6, 8
- [x] [[a*p + b*q + c*s]]
- [ ] [[(a + b + c)*(p + q + s)]]
- [ ] [[a + b + c + p + q + s]]
- [ ] [[a*p]]
Why: [[a]]×[[p]] + [[b]]×[[q]] + [[c]]×[[s]].

### Manual work takes [[m]] min per file for [[n]] files a day. A script takes [[h]] hours to write and runs almost instantly. After how many working days does it pay back?
Given: m = one of 2, 3, 5, 10; n = one of 5, 10, 20, 30; h = one of 2, 4, 8, 16
- [x] [[round(h*60/(m*n), 2)]]
- [ ] [[round(m*n/(h*60), 3)]]
- [ ] [[round(h/(m*n), 3)]]
- [ ] [[h*m*n]]
Why: [[h*60]] min ÷ [[m*n]] min saved per day.

### A script runs `ws[f"D{r}"] = f"=B{r}*C{r}"` for r from 2 to [[n]]. What is stored in D[[k]]?
Given: n = 20..200; k = 2..19
- [x] The formula text `=B[[k]]*C[[k]]`
- [ ] The formula text `=B2*C2`
- [ ] The formula text `=B[[k - 1]]*C[[k - 1]]`
- [ ] The calculated product of B[[k]] and C[[k]]
Why: The f-string puts the row number into each formula; Excel calculates it later.

### What does this print, for a sheet `ws` with values in A1:[[pick(c - 1, "A", "B", "C", "D")]][[r]]?
```
print(ws.max_row, ws.max_column)
```
Given: r = 2..200; c = 1..4
- [x] `[[r]] [[c]]`
- [ ] `[[c]] [[r]]`
- [ ] `[[r - 1]] [[c]]`
- [ ] `[[r]] [[c + 1]]`
Why: The last used row is [[r]], the last used column is column [[c]].

### What is openpyxl?
- [x] A Python library for reading and writing Excel `.xlsx` files
- [ ] A part of Excel
- [ ] A VBA command
- [ ] A database
Why: Installed with pip.

### What does `data_only=True` do in `load_workbook`?
- [x] Reads the last calculated results instead of formulas
- [ ] Deletes the formulas
- [ ] Opens only the data sheet
- [ ] Removes formatting
Why: Values cached by Excel when it last saved.

### What does `ws.iter_rows(min_row=2, values_only=True)` give?
- [x] Each row from row 2 on as a tuple of values
- [ ] Only row 2
- [ ] Each column
- [ ] Cell styles
Why: Convenient for loops.

### When is pandas better than openpyxl?
- [x] For analysing whole tables, grouping and summarising
- [ ] For colouring single cells
- [ ] For writing VBA
- [ ] Never
Why: DataFrames work on whole columns.

### What is a recorded macro?
- [x] VBA code that Excel writes while you perform actions
- [ ] A Python script
- [ ] A chart
- [ ] A cell comment
Why: A good starting point to edit.

### Why should you only enable macros from trusted files?
- [x] Macros can run malicious code
- [ ] They slow down Excel
- [ ] They delete formulas
- [ ] They change file names
Why: A common malware route.

### What does `Path("reports").glob("*.xlsx")` do?
- [x] Lists all `.xlsx` files in the `reports` folder
- [ ] Opens one file
- [ ] Deletes the folder
- [ ] Converts files to CSV
Why: Process many files in a loop.

### How do you get a worksheet named "Line1"?
- [x] `wb["Line1"]`
- [ ] `wb.Line1()`
- [ ] `load("Line1")`
- [ ] `ws["Line1"]`
Why: Workbooks are indexed by sheet name.

### What is a DataFrame?
- [x] A pandas table with named columns
- [ ] A VBA loop
- [ ] An Excel chart
- [ ] A file path
Why: Created by `pd.read_excel`.

### What does `ws.cell(row=3, column=2)` refer to?
- [x] Cell B3
- [ ] Cell C2
- [ ] Cell B2
- [ ] Cell C3
Why: Column 2 is B.
