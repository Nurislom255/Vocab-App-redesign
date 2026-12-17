---
title: Working with files and APIs
word: API
week: 10
topic: Working with files and APIs
tier: full
minutes: 9
---
## Core idea

Data moves between machines, programs and companies in a few standard text formats. **CSV** holds tables; **JSON** holds nested records. An **API** (application programming interface) lets a program ask another system for data over the web, usually returning JSON. Reading and writing these is the everyday glue of engineering automation.

## Text files

```python
with open("log.txt", "w") as f:      # "w" overwrite, "a" append, "r" read
    f.write("Line 1 started\n")

with open("log.txt") as f:
    for line in f:
        print(line.strip())
```

`with` closes the file automatically, even after an error. Use `pathlib.Path` to build paths that work on any OS.

## CSV

```python
import csv
with open("orders.csv", newline="") as f:
    for row in csv.DictReader(f):     # each row is a dict, values are text
        qty = int(row["qty"])
```

- Values are **strings**: convert with `int()` / `float()`.
- Writing: `csv.DictWriter(f, fieldnames=[...])`, then `writeheader()` and `writerow()`.
- Watch out for the **delimiter** (comma vs semicolon in many European locales), quoted fields with commas inside, and text **encoding** (use `encoding="utf-8"`).

## JSON

```json
{"machine": "M3", "status": "running", "sensors": {"temp": 71.5, "rpm": 1450}, "alarms": []}
```

```python
import json
data = json.loads(text)           # text → Python dict/list
data["sensors"]["temp"]           # 71.5
json.dumps(data, indent=2)        # dict → text
```

JSON objects become dicts, arrays become lists, `true/false/null` become `True/False/None`.

## Web APIs

```python
import requests
r = requests.get("https://api.example.com/machines/M3", params={"day": "2026-03-15"}, timeout=10)
r.raise_for_status()              # error if not 2xx
data = r.json()
```

- **HTTP methods**: GET (read), POST (create), PUT/PATCH (update), DELETE.
- **Status codes**: 200 OK, 201 created, 400 bad request, 401/403 not allowed, 404 not found, 429 too many requests, 500 server error.
- Many APIs need an **API key** (keep it in an environment variable, never in shared code), limit request rates, and split large results into **pages**.

## Example

An API returns 50 records per page and a query matches 1234 records: it takes ⌈1234/50⌉ = 25 requests. At a limit of 10 requests per minute that's at least 2.5 minutes.

## Recap

- `with open(path, mode)`: "r", "w", "a"; files close automatically.
- CSV: DictReader/DictWriter; values are strings; delimiters, quotes, encoding.
- JSON: loads/dumps; objects → dicts, arrays → lists.
- APIs: requests.get, params, timeout, raise_for_status, r.json(); methods; status codes; keys, rate limits, pagination.

## Check yourself

### What type are values read by `csv.DictReader`?
- [x] Strings
- [ ] Numbers when they look numeric
- [ ] Bytes
Why: Convert them yourself.

### What does status code 404 mean?
- [x] Not found
- [ ] Success
- [ ] Server error
Why: The resource doesn't exist at that address.

## Final test

### An API returns [[p]] records per page. A query matches [[n]] records. How many requests are needed, and at [[r]] requests per minute, at least how long does it take?
Given: p = one of 20, 25, 50, 100; n = 150..3000; r = one of 5, 10, 30, 60
- [x] [[ceil(n/p)]] requests; [[round(ceil(n/p)/r, 2)]] min
- [ ] [[floor(n/p)]] requests; [[round(floor(n/p)/r, 2)]] min
- [ ] [[ceil(n/p)]] requests; [[round(ceil(n/p)*r, 2)]] min
- [ ] [[n]] requests; [[round(n/r, 2)]] min
Why: ⌈[[n]]/[[p]]⌉ pages, ÷ [[r]] per minute.

### `data = json.loads('{"machine": "M[[m]]", "sensors": {"temp": [[t]], "rpm": [[s]]}, "alarms": [[pick(k, "[]", "[3]", "[3, 7]")]]}')`. What is `[[pick(q, "data['sensors']['rpm']", "len(data['alarms'])", "data['sensors']['temp'] + 10")]]`?
Given: m = 1..9; t = 40..95; s = 900..3000 step 50; k = 0..2; q = 0..2
- [x] [[pick(q, s, k, t + 10)]]
- [ ] [[pick(q, t, k + 1, t)]]
- [ ] [[pick(q, s + t, 0, s + 10)]]
Why: Nested objects are dicts inside dicts; arrays are lists.

### A CSV row is read as `{"qty": "[[q]]", "price": "[[p]]"}`. What does `row["qty"] * 2` give, and what does `int(row["qty"]) * 2` give?
Given: q = 2..9; p = one of 3.5, 4, 12
- [x] `"[[q]][[q]]"` and `[[q*2]]`
- [ ] `[[q*2]]` and `[[q*2]]`
- [ ] `"[[q]][[q]]"` and `"[[q]][[q]]"`
- [ ] An error and `[[q*2]]`
Why: Multiplying a string repeats it; convert first.

### A log file has [[n]] lines. A script opens it with mode `"[[pick(m, "a", "w")]]"` and writes [[k]] lines. How many lines does it have now?
Given: n = 10..500; k = 1..20; m = 0..1
- [x] [[pick(m, n + k, k)]]
- [ ] [[pick(m, k, n + k)]]
- [ ] [[n]]
- [ ] [[n - k]]
Why: [[pick(m, "Mode a appends to the end", "Mode w empties the file first")]].

### Which HTTP status code means [[pick(t, "the request succeeded", "a new record was created", "you sent too many requests", "your key isn't allowed to access this", "the server itself failed", "the request was malformed")]]?
Given: t = 0..5
- [x] [[pick(t, 200, 201, 429, 403, 500, 400)]]
- [ ] [[pick(t, 404, 200, 500, 200, 404, 500)]]
- [ ] [[pick(t, 500, 404, 404, 404, 200, 200)]]
Why: 2xx success, 4xx client problem, 5xx server problem.

### Why use `with open(...) as f:`?
- [x] The file is closed automatically, even if an error happens
- [ ] It makes reading faster
- [ ] It converts text to numbers
- [ ] It's required for CSV
Why: A context manager.

### What does `json.loads` do?
- [x] Converts JSON text into Python dicts and lists
- [ ] Saves a dict to a file
- [ ] Downloads a web page
- [ ] Reads a CSV file
Why: `dumps` does the reverse.

### What is an API?
- [x] A defined way for programs to request data or actions from another system
- [ ] A spreadsheet function
- [ ] A file format
- [ ] A type of database
Why: Web APIs usually return JSON.

### Where should an API key be kept?
- [x] In an environment variable or secret store, not in shared code
- [ ] In the script, committed to Git
- [ ] In the file name
- [ ] In a public spreadsheet
Why: Leaked keys can be abused.

### What does `r.raise_for_status()` do?
- [x] Raises an error if the response status isn't successful
- [ ] Prints the status
- [ ] Retries the request
- [ ] Converts JSON
Why: Stops silently using an error page as data.

### Why set a `timeout` on requests?
- [x] So the script doesn't hang forever if the server doesn't answer
- [ ] To slow requests down
- [ ] To limit file size
- [ ] To encrypt traffic
Why: Networks fail.

### What is pagination?
- [x] Splitting large results into pages fetched by separate requests
- [ ] Printing a report
- [ ] Numbering CSV rows
- [ ] Compressing JSON
Why: APIs limit each response's size.

### Which HTTP method is used to read data?
- [x] GET
- [ ] POST
- [ ] DELETE
- [ ] PUT
Why: POST creates, PUT/PATCH update.

### Why might a CSV from a European system use semicolons?
- [x] The comma is used as the decimal separator there
- [ ] Semicolons are faster
- [ ] JSON requires it
- [ ] Excel can't read commas
Why: Set the delimiter when reading.

### What does JSON `null` become in Python?
- [x] `None`
- [ ] `0`
- [ ] `""`
- [ ] `False`
Why: Python's "no value".
