---
title: Visualisation and dashboards
word: dashboard
week: 12
topic: Visualisation and dashboards
tier: full
minutes: 8
---
## Core idea

A **dashboard** puts the few numbers and charts a team needs on one screen, updated automatically from the data. Good dashboards answer specific questions ("Are we on target today? Which line is behind?") at a glance. They can be built in Excel, in BI tools like **Power BI**, or in Python with **matplotlib** and web frameworks.

## KPIs first

Start from the decisions people make, then pick **key performance indicators**:
- Output vs target, % of plan.
- **OEE** = availability × performance × quality.
- Scrap rate = scrap / total produced; on-time delivery %; downtime minutes.
Each KPI needs a definition, a data source, a target and an update frequency.

## Layout

- Most important KPI top left, in big numbers, with the target and the change since last period.
- Then trend charts (line), then breakdowns (bars by line, machine, shift).
- Use colour sparingly and meaningfully: e.g. red only for "below target". Keep consistent scales and units. Avoid decoration, 3-D and gauges that waste space.
- Filters/slicers let users pick a date range, line or product.

## Power BI and Excel

- **Power BI**: connect to sources (Excel, CSV, SQL), clean data with **Power Query**, build a data model with relationships, write measures in **DAX** (e.g. `Total Output = SUM(Production[qty])`), and publish dashboards that refresh on a schedule.
- **Excel**: pivot tables + pivot charts + slicers (week 4) make a simple interactive dashboard.

## Python

```python
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
ax.bar(lines, output)
ax.axhline(target, color="red", linestyle="--", label="Target")
ax.set_ylabel("Units per shift")
ax.legend()
fig.savefig("output.png", dpi=150)
```

- `plt.subplots(2, 2)` makes a grid of charts.
- `pandas` `df.plot()` is a quick shortcut.
- For interactive web dashboards: **Streamlit** or **Dash** turn a Python script into a web page with widgets.

## Refresh and trust

Automate the data pipeline (week 7, 10, 11) so the dashboard refreshes itself; show "last updated" time; check numbers against a manual calculation before people rely on them.

## Example

Availability 0.90, performance 0.95, quality 0.98: OEE = 0.838 ≈ 84%, against a world-class benchmark of about 85%.

## Recap

- Start from decisions → KPIs with definitions, sources, targets.
- OEE = A × P × Q; scrap rate; on-time %.
- Layout: key KPI first, trends, then breakdowns; meaningful colour; no decoration.
- Power BI (Power Query, model, DAX, scheduled refresh); Excel pivots + slicers.
- matplotlib (`subplots`, `bar`, `axhline`, `savefig`); Streamlit/Dash.
- Automate refresh; show "last updated"; verify numbers.

## Check yourself

### What should come first when designing a dashboard?
- [x] The decisions users need to make and the KPIs that support them
- [ ] The colour scheme
- [ ] The chart types
Why: Dashboards answer questions.

### What is DAX in Power BI?
- [x] The formula language for measures
- [ ] A chart type
- [ ] A data source
Why: e.g. SUM of a column.

## Final test

### Availability is [[a]], performance [[p]] and quality [[q]]. What is the OEE?
Given: a = one of 0.75, 0.8, 0.85, 0.9, 0.95; p = one of 0.8, 0.85, 0.9, 0.95; q = one of 0.9, 0.95, 0.98, 0.99
- [x] [[round(a*p*q*100, 1)]]%
- [ ] [[round((a + p + q)/3*100, 1)]]%
- [ ] [[round(a*p*100, 1)]]%
- [ ] [[round(min(a, p, q)*100, 1)]]%
Why: OEE = A × P × Q.

### A line produced [[t]] units, of which [[s]] were scrapped. Target good output is [[g]]. What is the scrap rate and the % of target achieved?
Given: t = 900..1200; s = 5..80; g = one of 900, 1000, 1100
- [x] [[round(s/t*100, 2)]]%; [[round((t - s)/g*100, 1)]]%
- [ ] [[round(s/(t - s)*100, 2)]]%; [[round(t/g*100, 1)]]%
- [ ] [[round(s/t*100, 2)]]%; [[round(t/g*100, 1)]]%
- [ ] [[round(s/g*100, 2)]]%; [[round((t - s)/t*100, 1)]]%
Why: Scrap = [[s]]/[[t]]; good output [[t - s]] vs [[g]].

### `fig, ax = plt.subplots([[r]], [[c]])` creates how many charts, and what is the shape of `ax`?
Given: r = 1..4; c = 2..4
- [x] [[r*c]] charts; [[if(r == 1, "a 1-D array of " + c, "a " + r + " × " + c + " grid")]]
- [ ] [[r + c]] charts; [[if(r == 1, "a 1-D array of " + c, "a " + r + " × " + c + " grid")]]
- [ ] 1 chart; a single Axes
- [ ] [[r*c]] charts; [[if(r == 1, "a " + c + " × 1 grid", "a " + c + " × " + r + " grid")]]
Why: [[r]] rows × [[c]] columns.

### Output was [[a]] last week and [[b]] this week. What % change should the KPI card show?
Given: a = 800..1200; b = 800..1200
Require: a != b
- [x] [[round((b - a)/a*100, 1)]]%
- [ ] [[round((b - a)/b*100, 1)]]%
- [ ] [[b - a]]%
- [ ] [[round(b/a*100, 1)]]%
Why: (new − old)/old.

### A dashboard refreshes every [[m]] minutes over a [[h]]-hour day. Each refresh runs [[q]] queries. How many queries per day is that?
Given: m = one of 5, 10, 15, 30, 60; h = one of 8, 16, 24; q = 2..10
- [x] [[h*60/m*q]]
- [ ] [[h*60/m]]
- [ ] [[h*m*q]]
- [ ] [[round(h/m*q, 2)]]
Why: [[h*60/m]] refreshes × [[q]] queries.

### What is a KPI?
- [x] A key performance indicator: a measure tied to an important goal
- [ ] A chart type
- [ ] A database key
- [ ] A Python library
Why: e.g. OEE, on-time delivery.

### Where should the most important KPI go on a dashboard?
- [x] Top left, large and clear
- [ ] Bottom right, small
- [ ] On a second page
- [ ] Inside a pie chart
Why: People read from the top left.

### How should colour be used on a dashboard?
- [x] Sparingly, with meaning, e.g. red only for below target
- [ ] As many colours as possible
- [ ] Random colours per chart
- [ ] Never at all
Why: Colour should signal something.

### What is Power Query used for?
- [x] Getting and cleaning data before modelling
- [ ] Writing DAX measures
- [ ] Drawing charts
- [ ] Sending emails
Why: The data-preparation step in Power BI and Excel.

### What does `ax.axhline(target)` draw?
- [x] A horizontal line at the target value
- [ ] A vertical line
- [ ] A bar
- [ ] A title
Why: Shows the target across the chart.

### What do Streamlit and Dash do?
- [x] Turn Python scripts into interactive web dashboards
- [ ] Store data
- [ ] Clean CSV files
- [ ] Replace Excel formulas
Why: Widgets and charts in a browser.

### Why show a "last updated" time?
- [x] So users know whether the data is current
- [ ] It's required by law
- [ ] To fill space
- [ ] To speed up refresh
Why: Builds trust.

### Why avoid 3-D charts and decorative gauges?
- [x] They distort values and waste space
- [ ] They're too accurate
- [ ] They can't show numbers
- [ ] They're illegal in Power BI
Why: Clarity first.

### What is a slicer?
- [x] A visual filter users click to limit the data shown
- [ ] A chart type
- [ ] A DAX function
- [ ] A data source
Why: e.g. pick a line or date range.

### Why check dashboard numbers against a manual calculation?
- [x] To catch errors in the data pipeline before people rely on them
- [ ] To make it slower
- [ ] Because dashboards can't add
- [ ] To change the KPIs
Why: Verification builds trust.
