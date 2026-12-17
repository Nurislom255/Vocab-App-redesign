---
title: Automating an engineering workflow
word: automation
week: 14
topic: Mini project
tier: full
minutes: 9
---
## Core idea

The course comes together in one project: take a real, repetitive engineering task and automate it end to end, from collecting data to producing a report. Success depends less on clever code than on choosing the right task, understanding it fully, handling bad data, and making the tool reliable enough for others to trust.

## 1. Choose and map the task

Good candidates are **frequent**, **rule-based**, **time-consuming** and **error-prone**: daily production reports, merging supplier price lists, checking measurements against tolerances, reordering stock. Map the current process step by step (inputs, decisions, outputs, who does what), time each step, and note where errors happen.

Estimate the benefit: time saved per run × runs per year, plus fewer errors. Compare it with the time to build and maintain the tool.

## 2. Design the pipeline

Most automations follow **extract → transform → load/report**:
1. **Extract**: read files (week 7, 10), query a database (week 11) or call an API.
2. **Transform**: clean (types, missing values, duplicates, units), combine and calculate (week 9).
3. **Report**: write Excel or CSV, update a dashboard (week 12), or send an alert.

Write each step as a **function** (week 6) so it can be tested alone.

## 3. Make it robust

- **Validate inputs**: expected columns present, values in range; stop with a clear message if not.
- **Handle errors** with `try`/`except`, catching specific errors (`FileNotFoundError`, `ValueError`) and reporting which file or row failed. Don't hide errors silently.
- **Log** what happened (`import logging`): start, files processed, rows rejected, finish time.
- Keep raw inputs untouched; write outputs to new, dated files.
- Put settings (folders, thresholds) in one config section or file, not scattered through code.

## 4. Test, deploy, document

- Test with a known day where you already have the right answer, plus deliberately broken inputs.
- **Schedule** runs (Windows Task Scheduler, cron) or give users a button (week 13).
- Use **version control** (Git) to track changes.
- Write a short README: what it does, how to run it, what to do when it fails, and who maintains it.

## Example

Merging 12 supplier price files took a planner 2 hours every week (104 h/year). The script took 16 hours to build and needs about 1 hour a month to maintain (12 h/year). First-year saving: 104 − 16 − 12 = 76 hours, plus fewer copy-paste errors.

## Recap

- Choose frequent, rule-based, slow, error-prone tasks; map and time them; estimate the benefit.
- Pipeline: extract → transform → report; one function per step.
- Robustness: validate, specific try/except, logging, untouched raw data, central config.
- Test with known answers and bad inputs; schedule; Git; README.

## Check yourself

### Which task is the best candidate for automation?
- [x] A daily report built by the same copy-paste steps every time
- [ ] A one-off design decision
- [ ] A task done once a year in five minutes
Why: Frequent, rule-based and time-consuming.

### Why catch specific errors rather than all errors silently?
- [x] So real problems are reported clearly instead of hidden
- [ ] Python only allows specific errors
- [ ] It makes the code shorter
Why: Silent failures produce wrong reports.

## Final test

### A task takes [[m]] minutes, [[f]] times a week, 48 weeks a year. A script takes [[b]] hours to build and [[k]] hours a year to maintain. What is the first-year net saving?
Given: m = one of 15, 20, 30, 45, 60, 120; f = one of 1, 2, 5; b = one of 8, 16, 24, 40; k = one of 4, 8, 12
- [x] [[round(m*f*48/60 - b - k, 1)]] hours
- [ ] [[round(m*f*48/60, 1)]] hours
- [ ] [[round(m*f*52/60 - b, 1)]] hours
- [ ] [[round(m*f*48 - b - k, 1)]] hours
Why: Saved [[round(m*f*48/60, 1)]] h minus [[b]] h build and [[k]] h maintenance.

### Manual merging has a [[p]]% chance of an error per file, with [[n]] files a week. How many errors per year (50 weeks) are avoided if the script removes them?
Given: p = one of 0.5, 1, 2, 3; n = one of 5, 10, 12, 20
- [x] [[p/100*n*50]]
- [ ] [[p*n*50]]
- [ ] [[p/100*n]]
- [ ] [[n*50]]
Why: [[n*50]] files × [[p]]%.

### A script processes [[n]] files. [[b]] are missing a column and are skipped with a logged warning. What should the summary log say, and what percentage succeeded?
Given: n = 20..200; b = 0..9
- [x] [[n - b]] processed, [[b]] skipped; [[round((n - b)/n*100, 1)]]%
- [ ] [[n]] processed, 0 skipped; 100%
- [ ] [[n - b]] processed, [[b]] skipped; [[round(b/n*100, 1)]]%
- [ ] [[b]] processed, [[n - b]] skipped; [[round(b/n*100, 1)]]%
Why: Report both counts so nobody assumes everything worked.

### Which pipeline stage is [[pick(t, "reading 30 Excel files from a shared folder", "converting text quantities to numbers and dropping duplicate rows", "writing the summary workbook and emailing it", "calling a supplier's price API", "calculating OEE for each line", "updating the dashboard's data table")]]?
Given: t = 0..5
- [x] [[pick(t, "Extract", "Transform", "Report/load", "Extract", "Transform", "Report/load")]]
- [ ] [[pick(t, "Transform", "Report/load", "Extract", "Transform", "Report/load", "Extract")]]
- [ ] [[pick(t, "Report/load", "Extract", "Transform", "Report/load", "Extract", "Transform")]]
Why: Extract reads, transform cleans and calculates, report writes out.

### What does this print?
```
ok, bad = 0, 0
for v in [[pick(t, "['12', 'x', '7', '', '30']", "['5', '5', 'n/a', '8']", "['1', '2', '3']", "['a', 'b', '9']")]]:
    try:
        int(v)
        ok += 1
    except ValueError:
        bad += 1
print(ok, bad)
```
Given: t = 0..3
- [x] `[[pick(t, "3 2", "3 1", "3 0", "1 2")]]`
- [ ] `[[pick(t, "5 0", "4 0", "0 3", "3 0")]]`
- [ ] `[[pick(t, "2 3", "1 3", "2 1", "2 1")]]`
Why: `int()` raises ValueError for text that isn't a whole number, including the empty string.

### What makes a task a good automation candidate?
- [x] Frequent, rule-based, time-consuming and error-prone
- [ ] Rare and creative
- [ ] Already fully automated
- [ ] Needs human judgement every time
Why: Highest payback.

### Why map the current process before coding?
- [x] To understand every input, decision and output, and where errors occur
- [ ] It's required by Python
- [ ] To make the code longer
- [ ] To avoid testing
Why: You can't automate what you don't understand.

### What is the extract–transform–report pattern?
- [x] Read data, clean and calculate, then write outputs
- [ ] Write, read, delete
- [ ] Test, deploy, document
- [ ] Plan, code, forget
Why: The shape of most data automations.

### Why use the `logging` module?
- [x] To record what the script did, so problems can be traced later
- [ ] To speed it up
- [ ] To replace error handling
- [ ] To draw charts
Why: Especially for scheduled runs nobody watches.

### Why keep settings in one config section?
- [x] So folders and thresholds can be changed without hunting through code
- [ ] Python requires it
- [ ] It hides them from users
- [ ] It makes the script faster
Why: Easier maintenance.

### How should you test an automation?
- [x] With a known case where the right answer is known, plus broken inputs
- [ ] Only on the first real day
- [ ] By reading the code once
- [ ] It doesn't need testing
Why: Prove it's right and fails safely.

### What does Task Scheduler or cron do?
- [x] Runs a program automatically at set times
- [ ] Edits spreadsheets
- [ ] Stores code versions
- [ ] Validates input
Why: Unattended daily runs.

### Why use Git for an automation project?
- [x] To track changes and roll back if a change breaks something
- [ ] To run the script
- [ ] To schedule it
- [ ] To store data files only
Why: Version control.

### What belongs in a README?
- [x] What the tool does, how to run it, what to do when it fails, and who maintains it
- [ ] Only the author's name
- [ ] The entire code
- [ ] Passwords
Why: Others must be able to use and fix it.

### Why write each pipeline step as a function?
- [x] So each step can be tested and changed on its own
- [ ] Functions run faster
- [ ] It hides errors
- [ ] Python requires it
Why: Modular, testable code.
