---
title: Simple user interfaces for operators
word: graphical user interface
week: 13
topic: Simple user interfaces
tier: full
minutes: 8
---
## Core idea

A script that only its author can run helps one person. A small **graphical user interface (GUI)** (a form with fields and buttons) lets operators on the shop floor use it safely: enter a batch, pick a machine, press **Save**. The key ideas are **widgets**, **layout**, **event handling** and **input validation**.

## Options

- **Excel forms**: data validation lists, protected sheets, VBA UserForms.
- **Python tkinter**: built into Python, simple desktop windows.
- **Web forms**: Streamlit (week 12), Flask, or low-code tools (Power Apps, Microsoft Forms) for tablets and phones.

## tkinter basics

```python
import tkinter as tk
from tkinter import messagebox

def save():
    qty = qty_entry.get()
    if not qty.isdigit() or int(qty) <= 0:
        messagebox.showerror("Error", "Quantity must be a positive whole number")
        return
    # ... write to CSV or database ...
    status.config(text=f"Saved {qty} units")

root = tk.Tk()
root.title("Batch entry")
tk.Label(root, text="Quantity").grid(row=0, column=0)
qty_entry = tk.Entry(root)
qty_entry.grid(row=0, column=1)
tk.Button(root, text="Save", command=save).grid(row=1, column=1)
status = tk.Label(root, text="")
status.grid(row=2, column=0, columnspan=2)
root.mainloop()
```

- **Widgets**: `Label`, `Entry` (one-line text), `Button`, `Checkbutton`, `OptionMenu`/`Combobox` (choose from a list), `Text`.
- **Layout**: `grid(row, column)` places widgets in a table; `pack()` stacks them.
- **Events**: `command=save` runs `save` when clicked. The program sits in `mainloop()` waiting for events: **event-driven** programming, not top-to-bottom.

## Validation

Never trust input. Check type (number?), range (0 < qty ≤ 10 000), allowed values (machine in a list, ideally chosen from a drop-down so typos can't happen), and required fields. Show clear messages next to the problem and keep the user's other entries.

## Design for the shop floor

- Big buttons and text (gloves, distance, tablets).
- Few fields; sensible defaults (today's date, last machine used).
- Clear confirmation after saving, and a way to undo or correct.
- Same layout every time; tab order follows the paper form.
- Log every entry with time and user for traceability.

## Example

A form has 4 fields. Typing each by hand takes 6 s and errors happen in 2% of entries; drop-downs and defaults cut it to 2 fields typed at 6 s plus 2 picks at 2 s, so 16 s instead of 24 s per entry.

## Recap

- GUIs let others use scripts safely: Excel forms, tkinter, web/low-code.
- tkinter: Tk(), widgets, grid/pack, `command=`, `mainloop()`; event-driven.
- Validate type, range, allowed values, required fields; clear messages.
- Shop-floor design: big targets, few fields, defaults, confirmation, logging.

## Check yourself

### What does `root.mainloop()` do?
- [x] Waits for and handles user events until the window closes
- [ ] Runs the code once and exits
- [ ] Draws one button
Why: GUIs are event-driven.

### Why use a drop-down for the machine name?
- [x] It prevents typos by allowing only valid choices
- [ ] It looks nicer only
- [ ] tkinter can't read text
Why: Validation by design.

## Final test

### A form has [[n]] fields typed at [[t]] s each. Redesign leaves [[k]] typed and turns the rest into drop-downs taking [[d]] s each. How many seconds are saved per entry, and per day at [[e]] entries?
Given: n = 4..8; t = one of 5, 6, 8; k = 1..3; d = one of 1, 2, 3; e = one of 50, 100, 200
- [x] [[(n - k)*(t - d)]] s; [[(n - k)*(t - d)*e]] s
- [ ] [[(n - k)*t]] s; [[(n - k)*t*e]] s
- [ ] [[n*t - k*d]] s; [[(n*t - k*d)*e]] s
- [ ] [[(n - k)*(t - d)]] s; [[(n - k)*(t - d)]] s
Why: [[n - k]] fields each save [[t - d]] s.

### A validator accepts whole numbers from [[lo]] to [[hi]]. Which input is rejected?
Given: lo = 1..10; hi = 500..2000 step 100; t = 0..2
- [x] `[[pick(t, hi + 1, lo - 1 + 0.5, "-" + lo)]]`
- [ ] `[[lo]]`
- [ ] `[[hi]]`
- [ ] `[[round((lo + hi)/2, 0)]]`
Why: Valid values are whole numbers in [[lo]]–[[hi]].

### Manual entry has an error rate of [[p]]% at [[e]] entries a day. Validation catches [[c]]% of errors. How many errors still get through per day?
Given: p = one of 1, 2, 3, 5; e = one of 100, 200, 400, 500; c = one of 50, 75, 90, 95
- [x] [[e*p/100*(1 - c/100)]]
- [ ] [[e*p/100]]
- [ ] [[e*p/100*c/100]]
- [ ] [[e*(1 - c/100)]]
Why: [[e*p/100]] errors × [[100 - c]]% missed.

### In a tkinter grid, widgets are placed at rows 0–[[r]] and columns 0–[[c]], one per cell. How many widgets is that?
Given: r = 1..6; c = 1..3
- [x] [[(r + 1)*(c + 1)]]
- [ ] [[r*c]]
- [ ] [[r + c]]
- [ ] [[(r + 1)*c]]
Why: [[r + 1]] rows × [[c + 1]] columns.

### What does `"[[pick(t, "42", "4.5", "-3", "abc", "007", "")]]".isdigit()` return?
Given: t = 0..5
- [x] [[pick(t, "True", "False", "False", "False", "True", "False")]]
- [ ] [[pick(t, "False", "True", "True", "True", "False", "True")]]
- [ ] An error
Why: isdigit is True only for a non-empty string of digits; a dot or minus sign makes it False.

### What is a widget?
- [x] An element of a GUI such as a label, entry field or button
- [ ] A Python module
- [ ] A database table
- [ ] An error message
Why: The building blocks of a form.

### What does `command=save` on a Button do?
- [x] Calls the `save` function when the button is clicked
- [ ] Saves the window
- [ ] Runs `save` immediately at start
- [ ] Names the button
Why: An event handler.

### What is event-driven programming?
- [x] The program waits for user actions and runs handlers when they happen
- [ ] Code runs top to bottom once
- [ ] Code runs on a timer only
- [ ] Code with no functions
Why: GUIs work this way.

### Why log each entry with time and user?
- [x] For traceability when checking or correcting records
- [ ] To slow the form down
- [ ] tkinter requires it
- [ ] To hide errors
Why: Quality and audit needs.

### Why use big buttons on shop-floor screens?
- [x] Operators may wear gloves or work from a distance
- [ ] Small buttons don't work in tkinter
- [ ] To fit fewer fields
- [ ] For decoration
Why: Design for the real environment.

### What does `grid(row=1, column=2)` do?
- [x] Places a widget in row 1, column 2 of a table layout
- [ ] Draws a grid of lines
- [ ] Creates a spreadsheet
- [ ] Sets the window size
Why: Layout manager.

### What should happen when validation fails?
- [x] Show a clear message near the problem and keep the other entries
- [ ] Clear the whole form
- [ ] Close the program
- [ ] Save anyway
Why: Respect the user's work.

### Which tool is built into Python for desktop GUIs?
- [x] tkinter
- [ ] Power Apps
- [ ] Streamlit
- [ ] Excel
Why: No installation needed.

### Why provide sensible defaults?
- [x] They reduce typing and errors for common values
- [ ] They hide fields
- [ ] They make validation unnecessary
- [ ] They slow down entry
Why: e.g. today's date.

### What is an `Entry` widget?
- [x] A one-line text input field
- [ ] A button
- [ ] A label
- [ ] A list of options
Why: Read it with `.get()`.
