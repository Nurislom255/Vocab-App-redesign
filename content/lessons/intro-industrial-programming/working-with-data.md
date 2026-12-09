---
title: Working with production data
word: DataFrame
week: 9
topic: Working with data
tier: full
minutes: 6
---
## Core idea

Factories log everything: every order, every stop, every inspection. That data usually lands in **CSV** or **Excel** files. **pandas** loads it into a **DataFrame**, a table with named columns, so a few lines answer questions like *which machine had the most downtime last month?*

```python
import pandas as pd
df = pd.read_csv("production.csv")        # or pd.read_excel("production.xlsx")
print(df.head())        # first 5 rows
print(df.shape)         # (rows, columns)
print(df.columns)       # column names
```

## Selecting and filtering

```python
df["units"]                         # one column
df["units"].sum()                   # total output
df[df["machine"] == "M2"]           # rows for machine M2
df[(df["shift"] == "Night") & (df["scrap"] > 5)]
```

Combine conditions with `&` (and) or `|` (or), each condition in its own brackets.

## New columns

```python
df["scrap_rate"] = df["scrap"] / df["units"]
df["good"] = df["units"] - df["scrap"]
```

The calculation runs on every row at once.

## Grouping

`groupby` splits the table by a column, then summarises each group:

```python
df.groupby("machine")["downtime_min"].sum()
df.groupby("shift")["units"].mean()
df.groupby("machine")["units"].sum().sort_values(ascending=False)
```

## Cleaning

- Missing values (`NaN`): `df.isna().sum()` counts them; `dropna()` removes rows; `fillna(0)` fills.
- Duplicate rows: `drop_duplicates()`.
- Impossible values: negative output, a 30-hour shift. Filter them out and note why.

## Example

A month's log has 600 rows (20 days × 3 shifts × 10 machines). `df.groupby("machine")["downtime_min"].sum()` shows M7 with 940 minutes, three times the average: that is where the maintenance team should start.

## Recap

- `pd.read_csv` / `pd.read_excel` → DataFrame.
- `df["col"]`, `df[condition]`, `&` and `|`.
- New columns are computed for all rows.
- `groupby(...)[col].sum()/mean()`; clean before analysing.

## Check yourself

### What does `df.shape` return?
- [x] (number of rows, number of columns)
- [ ] The column names
- [ ] The first five rows
Why: For example `(600, 7)`.

### Which operator combines two pandas conditions with "and"?
- [ ] `and`
- [x] `&`
- [ ] `+`
Why: Each condition goes in brackets.

## Final test

### A log has [[d]] days × [[s]] shifts × [[m]] machines, one row each. How many rows?
Given: d = 5..30; s = 1..3; m = 2..12
- [x] [[d*s*m]]
- [ ] [[d + s + m]]
- [ ] [[d*m]]
- [ ] [[d*s]]
Why: $[[d]] \times [[s]] \times [[m]] = [[d*s*m]]$.

### A row has units = [[u]] and scrap = [[x]]. What are `scrap_rate` and `good`?
Given: u = 100..500 step 50; x = 1..25
- [x] [[x/u]] and [[u - x]]
- [ ] [[u/x]] and [[u - x]]
- [ ] [[x/u]] and [[u + x]]
- [ ] [[x]] and [[u]]
Why: scrap / units = [[x]] / [[u]] = [[x/u]]; good = [[u]] − [[x]].

### Downtime: M1 = [[a]] min, M2 = [[b]] min, M3 = [[c]] min. Which machine is first in `groupby("machine")["downtime_min"].sum().sort_values(ascending=False)`?
Given: a = 100..900; b = 100..900; c = 100..900
Require: a != b and b != c and a != c
- [x] [[if(a > b and a > c, "M1", if(b > c, "M2", "M3"))]]
- [ ] [[if(a < b and a < c, "M1", if(b < c, "M2", "M3"))]]
- [ ] M1 always
Why: Descending order puts the largest total ([[max(a, b, c)]] min) first.

### Units in four rows: [[a]], [[b]], [[c]], [[d]]. How many rows does `df[df["units"] >= [[k]]]` keep?
Given: a = 200..500; b = 200..500; c = 200..500; d = 200..500; k = one of 300, 350, 400
- [x] [[(a >= k) + (b >= k) + (c >= k) + (d >= k)]]
- [ ] [[4 - ((a >= k) + (b >= k) + (c >= k) + (d >= k))]]
- [ ] [[(a > k) + (b > k) + (c > k) + (d > k) + 4]]
Why: Count the rows with at least [[k]] units.

### Night shift rows show units [[a]], [[b]] and [[c]]. What is `groupby("shift")["units"].mean()` for Night?
Given: a = 300..450; b = 300..450; k = 0..2; c = 3*(300 + 50*k) - a - b
Require: c >= 200 and c <= 500
- [x] [[300 + 50*k]]
- [ ] [[a + b + c]]
- [ ] [[max(a, b, c)]]
- [ ] [[(a + b)/2]]
Why: $([[a]] + [[b]] + [[c]]) / 3 = [[300 + 50*k]]$.

### What does pandas read a CSV file into?
- [x] A DataFrame
- [ ] A list of strings only
- [ ] A dictionary of files
- [ ] An image
Why: `pd.read_csv` returns a DataFrame.

### How do you read an Excel file?
- [ ] `pd.read_csv("file.xlsx")`
- [x] `pd.read_excel("file.xlsx")`
- [ ] `open("file.xlsx")` only
- [ ] It can't be done
Why: pandas has a reader for Excel.

### What does `groupby` do?
- [x] Splits rows into groups by a column so each group can be summarised
- [ ] Sorts columns alphabetically
- [ ] Deletes duplicates
- [ ] Joins two files
Why: For example, total downtime per machine.

### What does `df.isna().sum()` show?
- [ ] The total of each column
- [x] How many missing values each column has
- [ ] The number of rows
- [ ] The column types
Why: Missing values are counted per column.

### Why remove impossible values, such as negative output?
- [x] They are errors that would distort totals and averages
- [ ] pandas can't store negatives
- [ ] They are too small
- [ ] Regulations require it
Why: Analysis should use valid data only.

### What does `df["machine"] == "M2"` produce?
- [ ] The rows for M2
- [x] A True/False value for each row
- [ ] A number
- [ ] An error
Why: Use it inside `df[...]` to keep the True rows.

### What does `sort_values(ascending=False)` do?
- [x] Sorts from largest to smallest
- [ ] Sorts from smallest to largest
- [ ] Removes values
- [ ] Reverses the columns
Why: Descending order shows the biggest first.

### What does `drop_duplicates()` remove?
- [ ] Missing values
- [x] Rows that repeat an earlier row exactly
- [ ] The first column
- [ ] Outliers
Why: Duplicates would be counted twice.

### When you write `df["good"] = df["units"] - df["scrap"]`, which rows are calculated?
- [x] All of them at once
- [ ] Only the first
- [ ] Only rows with scrap
- [ ] None until you loop
Why: Column operations are vectorised.

### What does `df.head()` show?
- [x] The first five rows
- [ ] The last row
- [ ] The column types
- [ ] A chart
Why: A quick look at the data.
