---
title: Working with files and pandas
word: DataFrame
week: 10
topic: Working with files
tier: full
minutes: 6
---
## Core idea

Real patient data arrives as files, usually **CSV** (comma-separated values): one row per record, columns separated by commas, the first row naming the columns. **pandas** reads such a file into a **DataFrame**, a table with named columns you can filter, summarise and clean.

```python
import pandas as pd
df = pd.read_csv("patients.csv")
print(df.head())       # first 5 rows
print(df.shape)        # (rows, columns)
```

## Columns and filtering

```python
df["age"]                     # one column (a Series)
df["age"].mean()              # average age
df[df["sys"] >= 140]          # rows with systolic ≥ 140
len(df[df["sex"] == "F"])     # how many women
df["bmi"] = df["kg"] / df["m"] ** 2   # new column
```

Conditions combine with `&` (and) and `|` (or), each part in brackets: `df[(df["age"] > 60) & (df["sys"] >= 140)]`.

## Cleaning data

Real files are messy:

- **Missing values** show as `NaN`. `df.isna().sum()` counts them per column; `df.dropna()` removes rows with any; `df["hr"].fillna(df["hr"].median())` fills them.
- **Duplicates**: `df.drop_duplicates()`.
- **Impossible values**: a heart rate of 0 or 400 is an error; filter them out: `df = df[(df["hr"] > 20) & (df["hr"] < 250)]`.
- Wrong types: a number column read as text needs converting.

Always record what you removed and why.

## Summaries

`df.describe()` gives count, mean, std, min, quartiles and max for each numeric column. `df.groupby("sex")["sys"].mean()` gives the mean systolic pressure per group.

## Example

A 200-row file has 8 missing heart rates and 2 rows with `hr = 0`. After `dropna()` on that column and the range filter, 190 rows remain. The mean heart rate is then computed on clean data only.

## Recap

- CSV: rows of comma-separated values with a header row.
- `pd.read_csv` → DataFrame; `df["col"]`, `df[condition]`.
- Clean: missing values, duplicates, impossible values.
- `describe()` and `groupby()` summarise.

## Check yourself

### What does `df.shape` give?
- [x] The number of rows and columns
- [ ] The first five rows
- [ ] The column names only
Why: For example `(200, 6)`.

### What does `NaN` mean in a DataFrame?
- [ ] Zero
- [x] A missing value
- [ ] An error in Python
Why: Not a Number: the cell has no data.

## Final test

### A CSV has [[n]] patient rows plus a header line. What is `df.shape[0]`?
Given: n = 50..900
- [x] [[n]]
- [ ] [[n + 1]]
- [ ] [[n - 1]]
- [ ] 1
Why: The header names the columns; it isn't a data row.

### A file has [[n]] rows. [[m]] have a missing heart rate and [[z]] more have impossible values. How many rows remain after removing both?
Given: n = 100..500; m = 1..20; z = 1..10
- [x] [[n - m - z]]
- [ ] [[n - m]]
- [ ] [[n - z]]
- [ ] [[n]]
Why: $[[n]] - [[m]] - [[z]] = [[n - m - z]]$.

### Systolic values are [[a]], [[b]], [[c]], [[d]]. How many rows does `df[df["sys"] >= [[k]]]` keep?
Given: a = 100..170; b = 100..170; c = 100..170; d = 100..170; k = one of 120, 130, 140
- [x] [[(a >= k) + (b >= k) + (c >= k) + (d >= k)]]
- [ ] [[4 - ((a >= k) + (b >= k) + (c >= k) + (d >= k))]]
- [ ] [[(a > k + 50) + 10]]
Why: Keep the rows whose value is at least [[k]].

### A column has [[n]] values and `df["hr"].isna().sum()` is [[m]]. How many values does `df["hr"].mean()` use?
Given: n = 20..300; m = 1..15
- [x] [[n - m]]
- [ ] [[n]]
- [ ] [[m]]
- [ ] [[n + m]]
Why: pandas skips missing values when averaging.

### Heart rates [[a]], [[b]] and one missing value. What does `fillna` with the median of the known values put in the gap?
Given: a = 60..80; b = 81..110
- [x] [[(a + b)/2]]
- [ ] 0
- [ ] [[a]]
- [ ] [[a + b]]
Why: The median of two values is their average: [[(a + b)/2]].

### What does CSV stand for?
- [x] Comma-separated values
- [ ] Computer system version
- [ ] Clinical sample value
- [ ] Column sorted vector
Why: Each row's values are separated by commas.

### What does `df.head()` show?
- [ ] The column types
- [x] The first five rows
- [ ] The last row
- [ ] Summary statistics
Why: A quick look at the start of the table.

### How do you select the column "age"?
- [x] `df["age"]`
- [ ] `df.age()`
- [ ] `df[age]` without quotes
- [ ] `df(age)`
Why: Column names are strings in square brackets.

### What does `df.dropna()` do?
- [ ] Fills missing values with 0
- [x] Removes rows that have missing values
- [ ] Counts missing values
- [ ] Removes duplicates
Why: It drops incomplete rows.

### Why filter out a heart rate of 400 bpm?
- [x] It is physically impossible, so it must be a recording error
- [ ] It is too common
- [ ] pandas can't store it
- [ ] It is a missing value
Why: Impossible values distort averages.

### Which operator means "and" when combining pandas conditions?
- [ ] `and`
- [x] `&`
- [ ] `+`
- [ ] `&&`
Why: Each condition goes in brackets: `(a) & (b)`.

### What does `df.describe()` give?
- [x] Count, mean, std, min, quartiles and max of numeric columns
- [ ] The file name
- [ ] Only the column names
- [ ] A plot
Why: A fast numeric summary.

### What does `groupby("sex")["sys"].mean()` compute?
- [ ] The overall mean
- [x] The mean systolic pressure for each sex
- [ ] The number of rows
- [ ] The highest systolic
Why: It splits by group, then averages each.

### Why keep a record of what you cleaned?
- [x] So others can check and repeat the analysis
- [ ] pandas requires it
- [ ] It changes the results
- [ ] To make files smaller
Why: Undocumented cleaning can hide errors or bias.

### What does `df.drop_duplicates()` remove?
- [ ] Missing values
- [x] Rows that are exact copies of an earlier row
- [ ] Columns
- [ ] Outliers
Why: Duplicated records would be counted twice.
