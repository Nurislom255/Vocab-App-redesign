---
title: NumPy and plotting
word: array
week: 9
topic: NumPy and plotting
tier: full
minutes: 6
---
## Core idea

Biomedical signals have thousands of samples. **NumPy** stores them in an **array**, a grid of numbers of one type, and does maths on the whole array at once (**vectorised** operations) instead of in a Python loop. **Matplotlib** turns arrays into plots.

```python
import numpy as np
hr = np.array([72, 75, 90, 68])
print(hr * 2)         # [144 150 180 136]
print(hr.mean())      # 76.25
```

## Vectorised operations

Arithmetic with an array works item by item: `a + 1`, `a * b`, `a > 80` (gives an array of `True`/`False`). This is shorter and much faster than a loop.

```python
mask = hr > 80
print(hr[mask])        # [90]  only the values where mask is True
print(mask.sum())      # 1     True counts as 1
```

## Making arrays

- `np.arange(0, 1, 0.25)` → `[0, 0.25, 0.5, 0.75]` (stops before the end).
- `np.linspace(0, 1, 5)` → 5 evenly spaced values **including** both ends: `[0, 0.25, 0.5, 0.75, 1]`.
- `np.zeros(3)`, `np.ones(3)`.
- `a.mean()`, `a.std()`, `a.max()`, `a.min()`, `len(a)`.

## Time and sampling

A signal sampled at **fs** samples per second has samples every $1/f_s$ seconds. With `n` samples the recording lasts `n / fs` seconds:

```python
fs = 250                       # Hz
t = np.arange(0, 2, 1 / fs)    # 2 s → 500 samples
signal = np.sin(2 * np.pi * 1.2 * t)   # 1.2 Hz ≈ 72 bpm
```

## Example: plotting

```python
import matplotlib.pyplot as plt
plt.plot(t, signal)
plt.xlabel("Time (s)")
plt.ylabel("Amplitude")
plt.title("Simulated pulse")
plt.show()
```

Always label axes with units; a plot without units can't be checked.

## Recap

- `import numpy as np`; `np.array([...])`.
- Operations apply to every element at once.
- Boolean masks select values: `a[a > 80]`.
- Samples every $1/f_s$ s; duration `n / fs`.
- `plt.plot(x, y)`, label axes, `plt.show()`.

## Check yourself

### What is `np.array([1, 2, 3]) * 3`?
- [x] `[3 6 9]`
- [ ] `[1 2 3 1 2 3 1 2 3]`
- [ ] 18
Why: Arithmetic on an array works element by element.

### What does `np.linspace(0, 10, 3)` give?
- [ ] `[0, 5]`
- [x] `[0, 5, 10]`
- [ ] `[0, 3, 6]`
Why: 3 evenly spaced values including both ends.

## Final test

### `a = np.array([[[p]], [[q]], [[r]], [[s]]])`. What is `(a > [[k]]).sum()`?
Given: p = 50..120; q = 50..120; r = 50..120; s = 50..120; k = 70..100
- [x] [[(p > k) + (q > k) + (r > k) + (s > k)]]
- [ ] [[4 - ((p > k) + (q > k) + (r > k) + (s > k))]]
- [ ] [[(p > k)*p + (q > k)*q + (r > k)*r + (s > k)*s + 1000]]
Why: Each `True` counts as 1; count the values above [[k]].

### A signal is sampled at [[fs]] Hz for [[T]] s. How many samples are there?
Given: fs = one of 100, 125, 250, 360, 500, 1000; T = 2..30
- [x] [[fs*T]]
- [ ] [[fs/T]]
- [ ] [[fs + T]]
- [ ] [[T]]
Why: $[[fs]] \times [[T]] = [[fs*T]]$ samples.

### An ECG has [[n]] samples recorded at [[fs]] Hz. How long is it?
Given: fs = one of 100, 200, 250, 500; k = 2..60; n = fs*k
- [x] [[k]] s
- [ ] [[n*fs]] s
- [ ] [[fs/k]] s
- [ ] [[n]] s
Why: $[[n]] / [[fs]] = [[k]]$ s.

### What is the time step between samples at [[fs]] Hz?
Given: fs = one of 100, 125, 200, 250, 500, 1000
- [x] [[1000/fs]] ms
- [ ] [[fs]] ms
- [ ] [[fs/1000]] ms
- [ ] [[10000/fs]] ms
Why: $1/[[fs]]$ s = [[1000/fs]] ms.

### `a = np.array([[[p]], [[q]], [[r]], [[s]]])`. What is `a.mean()`?
Given: p = 60..100; q = 60..100; r = 60..100; s = 60..100
- [x] [[(p + q + r + s)/4]]
- [ ] [[p + q + r + s]]
- [ ] [[(max(p, q, r, s) - min(p, q, r, s))]]
- [ ] [[(p + s)/2 + 0.5]]
Why: Sum [[p + q + r + s]] / 4 = [[(p + q + r + s)/4]].

### How many values does `np.arange(0, [[b]], [[s]])` give?
Given: s = one of 1, 2, 5; m = 3..12; b = s*m
- [x] [[m]]
- [ ] [[m + 1]]
- [ ] [[b]]
- [ ] [[m - 1]]
Why: 0, [[s]], …, up to but not including [[b]]: [[m]] values.

### What is a vectorised operation?
- [x] One operation applied to every element of an array at once
- [ ] A loop written by hand
- [ ] A plot
- [ ] A list method
Why: `a * 2` doubles every element.

### Why use NumPy arrays for signals instead of lists?
- [ ] Lists can't hold numbers
- [x] Whole-array maths is shorter and much faster
- [ ] Arrays can hold text and numbers mixed
- [ ] Python forbids long lists
Why: Vectorised code avoids slow Python loops.

### What does `a[a > 80]` return?
- [x] Only the values greater than 80
- [ ] True or False
- [ ] The index of 80
- [ ] The count of values
Why: A boolean mask selects matching elements.

### How do you usually import NumPy?
- [ ] `import np`
- [x] `import numpy as np`
- [ ] `from numpy import *` is required
- [ ] `include numpy`
Why: `np` is the standard short name.

### Which Matplotlib call draws a line plot of y against x?
- [x] `plt.plot(x, y)`
- [ ] `plt.line(y, x)`
- [ ] `np.plot(x, y)`
- [ ] `plt.show(x, y)`
Why: `plot` draws, `show` displays.

### Why label plot axes with units?
- [ ] Matplotlib requires it
- [x] So readers know what and how large the values are
- [ ] It makes the plot faster
- [ ] Units change the data
Why: "Time (s)" and "Amplitude (mV)" make the plot checkable.

### Does `np.arange(0, 1, 0.25)` include 1?
- [ ] Yes
- [x] No
- [ ] Only if you add `True`
- [ ] It gives an error
Why: `arange` stops before the end value.

### What is the sampling frequency?
- [x] How many samples are taken per second
- [ ] The heart rate
- [ ] The signal's loudness
- [ ] The number of channels
Why: Measured in hertz (Hz).

### What does `a.std()` compute?
- [ ] The average
- [x] The standard deviation, a measure of spread
- [ ] The sum
- [ ] The largest value
Why: It measures how far values typically are from the mean.
