---
title: Computing for engineers
word: file system
week: 1
topic: Computing for engineers
tier: full
minutes: 7
---
## Core idea

Every engineering task now runs through a computer: spreadsheets, CAD, scripts and shared cloud folders. Knowing how the machine stores data, how big files really are, and how to organise and back up work saves hours and prevents lost results.

## Hardware

- **CPU**: runs instructions; speed in GHz, several **cores** run tasks in parallel.
- **RAM** (memory): fast, temporary working space; lost when power is off. Open files and programs live here.
- **Storage** (SSD or hard disk): permanent; SSDs are much faster than spinning disks.
- **Network**: moves data between computers; speed in **bits** per second (Mbit/s), while file sizes are in **bytes** (1 byte = 8 bits).

Units: 1 KB = 1000 bytes, 1 MB = 1000 KB, 1 GB = 1000 MB (operating systems sometimes use 1024 instead; that's KiB, MiB, GiB).

## Software

- **Operating system** (Windows, macOS, Linux): manages hardware, files and programs.
- **Applications**: Excel, CAD tools, Python.
- **Files** have a **name** and an **extension** that tells programs what's inside: `.xlsx` (Excel), `.csv` (plain-text table), `.py` (Python), `.json` (structured data), `.pdf`.

## File systems

Files sit in **folders** (directories) forming a tree. A **path** says where a file is:
- **Absolute**: from the top, e.g. `C:\Projects\line3\data.csv` or `/home/ana/line3/data.csv`.
- **Relative**: from the current folder, e.g. `data/data.csv` or `../report.xlsx` (`..` = one folder up).

Good habits: clear names with dates in ISO format (`2026-03-15_line3_output.csv` sorts correctly), one project per folder, no spaces or special characters in names used by scripts, and never edit the only copy of raw data.

## Cloud and backup

Cloud tools (OneDrive, Google Drive, SharePoint) sync files across devices and allow shared editing with **version history**. The **3-2-1 rule**: keep 3 copies of important data, on 2 different kinds of storage, with 1 off-site.

## Example

A 250 MB data file over a 20 Mbit/s connection: 250 × 8 = 2000 Mbit; 2000 / 20 = 100 s.

## Recap

- CPU (compute), RAM (temporary), storage (permanent), network (bits/s).
- 1 byte = 8 bits; KB, MB, GB.
- Extensions: `.xlsx`, `.csv`, `.py`, `.json`.
- Absolute vs relative paths; `..` goes up one folder.
- ISO dates in names; 3-2-1 backups; cloud version history.

## Check yourself

### Which part keeps data when the power is off?
- [x] Storage (SSD or hard disk)
- [ ] RAM
- [ ] CPU
Why: RAM is temporary.

### What does `..` mean in a path?
- [x] The folder one level up
- [ ] The current folder
- [ ] The root folder
Why: Relative paths use it to go up.

## Final test

### How long does it take to download a [[s]] MB file at [[r]] Mbit/s?
Given: s = one of 50, 100, 250, 500, 1000, 2000; r = one of 10, 20, 50, 100
- [x] [[round(s*8/r, 1)]] s
- [ ] [[round(s/r, 1)]] s
- [ ] [[round(s*r/8, 1)]] s
- [ ] [[round(s/8/r, 2)]] s
Why: [[s]] MB × 8 = [[s*8]] Mbit; ÷ [[r]] Mbit/s.

### A sensor logs [[n]] readings per second, each [[b]] bytes, for [[h]] hours a day. How much data per day?
Given: n = one of 1, 10, 50, 100; b = one of 8, 16, 32, 64; h = one of 8, 16, 24
- [x] [[round(n*b*h*3600/1000000, 2)]] MB
- [ ] [[round(n*b*h*3600/1000, 1)]] MB
- [ ] [[round(n*b*h/1000000, 5)]] MB
- [ ] [[round(n*b*h*60/1000000, 3)]] MB
Why: [[n]] × [[b]] × [[h*3600]] s = [[n*b*h*3600]] bytes.

### A drive is sold as [[g]] GB (1 GB = 10⁹ bytes). How many GiB (2³⁰ bytes) does the computer show?
Given: g = one of 128, 256, 500, 1000, 2000
- [x] [[round(g*1000000000/1073741824, 1)]] GiB
- [ ] [[g]] GiB
- [ ] [[round(g*1073741824/1000000000, 1)]] GiB
- [ ] [[round(g/1.024, 1)]] GiB
Why: [[g]] × 10⁹ ÷ 1 073 741 824.

### You are in the folder `[[pick(t, "/home/ana/line3", "/home/ana/line3/data", "/home/ana", "/home/ana/line3/reports")]]`. Which absolute path does `[[pick(t, "data/out.csv", "../report.xlsx", "line3/data/out.csv", "../data/out.csv")]]` point to?
Given: t = 0..3
- [x] `[[pick(t, "/home/ana/line3/data/out.csv", "/home/ana/line3/report.xlsx", "/home/ana/line3/data/out.csv", "/home/ana/line3/data/out.csv")]]`
- [ ] `[[pick(t, "/home/ana/data/out.csv", "/home/ana/line3/data/report.xlsx", "/home/line3/data/out.csv", "/home/ana/line3/reports/data/out.csv")]]`
- [ ] `[[pick(t, "/data/out.csv", "/home/ana/report.xlsx", "/home/ana/data/out.csv", "/home/ana/data/out.csv")]]`
Why: Relative paths start from the current folder; `..` goes up one.

### Which file type [[pick(t, "is a plain-text table any program can open", "is an Excel workbook", "is a Python script", "stores nested structured data, common in web APIs", "is a fixed-layout document for printing")]]?
Given: t = 0..4
- [x] `[[pick(t, ".csv", ".xlsx", ".py", ".json", ".pdf")]]`
- [ ] `[[pick(t, ".xlsx", ".csv", ".json", ".csv", ".xlsx")]]`
- [ ] `[[pick(t, ".pdf", ".py", ".xlsx", ".py", ".csv")]]`
Why: The extension tells programs what's inside.

### What is RAM used for?
- [x] Fast, temporary working memory for open programs and files
- [ ] Permanent storage
- [ ] Network connections
- [ ] Displaying images
Why: Its contents are lost at power-off.

### How many bits are in a byte?
- [x] 8
- [ ] 10
- [ ] 4
- [ ] 1024
Why: Network speeds use bits, file sizes bytes.

### What is an absolute path?
- [x] A full path starting from the top of the file system
- [ ] A path relative to the current folder
- [ ] A file name only
- [ ] A web address
Why: It works from anywhere.

### Why name files with dates like `2026-03-15`?
- [x] They sort in time order automatically
- [ ] It's required by Windows
- [ ] It makes files smaller
- [ ] It encrypts them
Why: ISO format sorts correctly.

### What is the 3-2-1 backup rule?
- [x] 3 copies, on 2 kinds of storage, 1 off-site
- [ ] 3 backups a day, 2 a week, 1 a month
- [ ] 3 folders, 2 files, 1 drive
- [ ] 3 passwords, 2 devices, 1 cloud
Why: Protects against many kinds of loss.

### What does a CPU do?
- [x] Executes program instructions
- [ ] Stores files permanently
- [ ] Connects to Wi-Fi only
- [ ] Shows the display
Why: Several cores run tasks in parallel.

### Why should you never edit the only copy of raw data?
- [x] Mistakes can't be undone and the original is lost
- [ ] It makes the file larger
- [ ] Raw data can't be opened
- [ ] It's slower
Why: Keep raw data read-only.

### What does cloud version history let you do?
- [x] Restore an earlier version of a file
- [ ] Speed up the CPU
- [ ] Compress files
- [ ] Convert file types
Why: Useful after mistakes.

### What is an operating system?
- [x] Software that manages hardware, files and programs
- [ ] A spreadsheet
- [ ] A type of CPU
- [ ] A cloud folder
Why: Windows, macOS, Linux.

### Why avoid spaces in file names used by scripts?
- [x] Spaces can break commands and need extra quoting
- [ ] They make files larger
- [ ] They are illegal on all systems
- [ ] They hide the file
Why: Use underscores or hyphens.
