---
title: Data analysis in spreadsheets
word: pivot table
week: 4
topic: Data analysis in spreadsheets
tier: full
minutes: 8
---
## Core idea

Production data arrives as long lists: one row per order, part or measurement. To understand it you **sort** and **filter** it, **summarise** it by groups (a **pivot table**), and **chart** the result. A spreadsheet does all four without code, as long as the data is laid out as a clean table.

## Tidy tables

- One header row, one record per row, one kind of value per column.
- No merged cells, blank rows or subtotals inside the data.
- Convert the range to an Excel **Table** (Ctrl+T): it gets a name, grows automatically and keeps formulas consistent.

## Sorting and filtering

- **Sort** by one or more columns (e.g. by line, then by date). Sort the whole table, never one column alone, or rows get scrambled.
- **Filter** to show only matching rows (e.g. Line 2, defects > 0). Functions like `SUBTOTAL(9, C:C)` sum only visible rows; `FILTER(range, condition)` returns matching rows as a new array.
- **Remove duplicates** and **conditional formatting** (e.g. highlight values above a limit) help spot problems.

## Pivot tables

A pivot table groups rows by one or more fields and calculates a summary for each group:
- **Rows**: e.g. machine. **Columns**: e.g. shift. **Values**: e.g. Sum of output, Average of cycle time, Count of orders.
- Change the summary to sum, count, average, max, min, or **% of total**.
- **Filters/slicers** limit the data; dates can be grouped by month or quarter.
- Refresh after the source data changes.

The same results can be computed with `SUMIFS`, `COUNTIFS` and `AVERAGEIFS`, which take several conditions.

## Charts

Choose the chart for the question:
- **Column/bar**: compare categories (output by machine).
- **Line**: trends over time (daily output).
- **Scatter**: relationship between two numbers (speed vs defects).
- **Pareto**: bars sorted from largest with a cumulative % line, to find the "vital few" causes.
- **Histogram**: distribution of a measurement.

Label axes with units, start bar axes at zero, and avoid 3-D effects and pie charts with many slices.

## Example

Defect causes: Scratch 45, Dent 30, Misalignment 15, Other 10 (total 100). Pareto cumulative: 45%, 75%, 90%, 100%: the top two causes give 75% of defects.

## Recap

- Tidy tables: one header, one record per row, no merged cells or blank rows.
- Sort whole tables; filter; SUBTOTAL, FILTER.
- Pivot tables: rows, columns, values (sum, count, average, % of total); refresh.
- SUMIFS/COUNTIFS/AVERAGEIFS for multi-condition summaries.
- Charts: bar (compare), line (trend), scatter (relationship), Pareto, histogram.

## Check yourself

### Which chart shows a trend over time?
- [x] Line chart
- [ ] Pie chart
- [ ] Scatter plot
Why: Time on the x-axis, connected points.

### Why sort the whole table instead of one column?
- [x] Sorting one column alone scrambles the rows
- [ ] It's faster
- [ ] One column can't be sorted
Why: Each row must stay together.

## Final test

### Defect counts by cause are [[a]], [[b]], [[c]] and [[d]] (already sorted). What cumulative percentage do the top two causes make?
Given: a = 40..60; b = 20..39; c = 10..19; d = 1..9
- [x] [[round((a + b)/(a + b + c + d)*100, 1)]]%
- [ ] [[round(a/(a + b + c + d)*100, 1)]]%
- [ ] [[a + b]]%
- [ ] [[round((a + b)/(c + d)*100, 1)]]%
Why: ([[a]] + [[b]]) ÷ [[a + b + c + d]].

### Orders: Line 1 has [[a]] and [[b]] units, Line 2 has [[c]] and [[d]] units. In a pivot table with Line in Rows and Average of units in Values, what does Line [[pick(t, "1", "2")]] show?
Given: a = 100..200; b = 100..200; c = 200..300; d = 200..300; t = 0..1
- [x] [[pick(t, (a + b)/2, (c + d)/2)]]
- [ ] [[pick(t, a + b, c + d)]]
- [ ] [[pick(t, (c + d)/2, (a + b)/2)]]
- [ ] [[(a + b + c + d)/4]]
Why: Average of that line's rows.

### A pivot shows machine output M1 = [[a]], M2 = [[b]], M3 = [[c]]. Shown as "% of grand total", what is M[[t]]?
Given: a = 100..400; b = 100..400; c = 100..400; t = 1..3
- [x] [[round(pick(t - 1, a, b, c)/(a + b + c)*100, 1)]]%
- [ ] [[round(pick(t - 1, a, b, c)/max(a, b, c)*100, 1)]]%
- [ ] [[round(100/3, 1)]]%
- [ ] [[pick(t - 1, a, b, c)]]%
Why: Its share of [[a + b + c]].

### A column has values [[a]], [[b]], [[c]], [[d]], [[e]]. A filter hides the rows with values below [[lim]]. What does `SUBTOTAL(9, ...)` return?
Given: a = 10..90; b = 10..90; c = 10..90; d = 10..90; e = 10..90; lim = 30..60
- [x] [[if(a >= lim, a, 0) + if(b >= lim, b, 0) + if(c >= lim, c, 0) + if(d >= lim, d, 0) + if(e >= lim, e, 0)]]
- [ ] [[a + b + c + d + e]]
- [ ] [[if(a < lim, a, 0) + if(b < lim, b, 0) + if(c < lim, c, 0) + if(d < lim, d, 0) + if(e < lim, e, 0)]]
- [ ] [[lim]]
Why: SUBTOTAL ignores rows hidden by the filter.

### Which chart is best for [[pick(t, "comparing output across five machines", "showing daily output over a month", "checking if speed is related to defect rate", "finding the few causes behind most defects", "seeing the spread of measured diameters")]]?
Given: t = 0..4
- [x] [[pick(t, "Column or bar chart", "Line chart", "Scatter plot", "Pareto chart", "Histogram")]]
- [ ] [[pick(t, "Line chart", "Pie chart", "Line chart", "Line chart", "Pie chart")]]
- [ ] [[pick(t, "Scatter plot", "Scatter plot", "Pie chart", "Scatter plot", "Line chart")]]
Why: Match the chart to the question.

### What is a tidy table?
- [x] One header row, one record per row, one kind of value per column
- [ ] A table with merged headers
- [ ] A table with subtotals between groups
- [ ] Any coloured table
Why: Tools like pivot tables need it.

### What does a pivot table do?
- [x] Groups rows by fields and summarises each group
- [ ] Rotates a chart
- [ ] Sorts a column
- [ ] Deletes duplicates
Why: Sum, count, average by category.

### What must you do after the source data of a pivot table changes?
- [x] Refresh the pivot table
- [ ] Rebuild the spreadsheet
- [ ] Nothing: it updates automatically always
- [ ] Delete the chart
Why: Pivots cache their data.

### What does `COUNTIFS` allow that `COUNTIF` doesn't?
- [x] Several conditions at once
- [ ] Counting text
- [ ] Summing values
- [ ] Sorting
Why: e.g. Line 2 and defects > 0.

### Why start bar chart axes at zero?
- [x] Otherwise differences look larger than they are
- [ ] Software requires it
- [ ] To fit more bars
- [ ] To hide negative values
Why: Bar length should match the value.

### What does converting a range to an Excel Table give you?
- [x] A named range that grows automatically with consistent formulas
- [ ] A pivot table
- [ ] A chart
- [ ] A macro
Why: Ctrl+T.

### What does the `FILTER` function return?
- [x] The rows that match a condition, as a new array
- [ ] A hidden column
- [ ] A count
- [ ] A chart
Why: Dynamic arrays.

### Why avoid pie charts with many slices?
- [x] Small angle differences are hard to compare
- [ ] They can't show percentages
- [ ] They are too colourful
- [ ] They need time data
Why: Bars compare better.

### What does conditional formatting do?
- [x] Changes a cell's look when its value meets a rule
- [ ] Changes a cell's value
- [ ] Sorts data
- [ ] Locks the sheet
Why: e.g. red when above a limit.

### What is a Pareto chart used for?
- [x] Finding the few causes that produce most of the effect
- [ ] Showing a trend over time
- [ ] Showing a distribution
- [ ] Showing a correlation
Why: Sorted bars with cumulative %.
