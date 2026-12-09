---
title: Measuring performance
word: CPI
week: 9
topic: Execution time, CPI, clock rate, the performance equation, Amdahl's law and benchmarks
tier: hard
minutes: 8
---
## Core idea

"Faster" needs a definition. For a user, performance means **execution time**: how long my program takes. A processor with a higher clock rate can still be slower if each instruction takes more cycles, or if it needs more instructions. The **performance equation** separates these factors, and **Amdahl's law** tells us how much an improvement to one part can possibly help the whole.

## The performance equation

$$\text{CPU time} = \text{instruction count} \times \text{CPI} \times \text{clock period} = \frac{IC \times CPI}{f}$$

- **Instruction count (IC)** depends on the program, the compiler and the ISA.
- **CPI** (average clock cycles per instruction) depends on the microarchitecture (pipelining, caches) and the instruction mix.
- **Clock rate** $f$ (cycles per second, e.g. 3 GHz, period 0.333 ns) depends on technology and the critical path.

Performance $= 1/\text{time}$. "A is $n$ times faster than B" means $\text{time}_B / \text{time}_A = n$.

## Average CPI

Different instruction classes take different numbers of cycles. With fractions $F_i$ of the instructions in class $i$ taking $CPI_i$ cycles:

$$CPI = \sum_i F_i \times CPI_i$$

E.g. 50 % ALU (1 cycle), 30 % loads/stores (2), 20 % branches (3): $0.5 + 0.6 + 0.6 = 1.7$.

**MIPS** (millions of instructions per second) $= f / (CPI \times 10^6)$ is a misleading metric on its own, since it ignores instruction count: a program with more, simpler instructions can score higher MIPS and still run longer.

## Amdahl's law

If a fraction $p$ of the execution time is sped up by a factor $s$, the overall speedup is

$$\text{speedup} = \frac{1}{(1 - p) + \dfrac{p}{s}}$$

Even with $s \to \infty$ the speedup can't exceed $1/(1 - p)$: if 80 % of the time is parallelisable, no number of cores gives more than 5×. **Make the common case fast**, and remember the parts you can't improve.

## Benchmarks and power

Performance is compared with **benchmarks**: suites of real programs such as **SPEC CPU**, summarised with the geometric mean of speed ratios. Clock rates stopped rising around 2005 because **dynamic power** $\approx C V^2 f$ made chips too hot (the "power wall"), which pushed the industry to multicore designs (week 14).

## Worked example

A program has $10^9$ instructions with CPI 1.7 on a 2 GHz processor: time $= 10^9 \times 1.7 / (2 \times 10^9) = 0.85$ s. Speeding up 60 % of the time by 3× gives speedup $1/(0.4 + 0.2) \approx 1.67$.

## Recap

- Time $= IC \times CPI / f$; performance $= 1/\text{time}$.
- Average CPI $= \sum F_i \cdot CPI_i$; MIPS alone misleads.
- Amdahl: $1/((1 - p) + p/s)$, limit $1/(1 - p)$.
- SPEC benchmarks, geometric mean; the power wall led to multicore.

## Check yourself

### Which three factors determine CPU time?
- [x] Instruction count, CPI and clock rate
- [ ] Memory size, disk speed and screen size
- [ ] Only the clock rate
Why: Time = IC × CPI / f.

### What does Amdahl's law say about the maximum speedup?
- [ ] It is unlimited
- [x] It is limited by the part that isn't improved: at most $1/(1 - p)$
- [ ] It equals the number of cores
Why: The serial part still takes its time.

### Why can a higher clock rate fail to give a faster program?
- [ ] Clock rate doesn't matter at all
- [x] CPI or instruction count may be higher, cancelling the gain
- [ ] Programs run at a fixed speed
Why: All three factors multiply.

## Final test

### A program executes [[ic]] × 10⁹ instructions with an average CPI of [[cpi]] on a [[f]] GHz processor. What is its CPU time?
Given: ic = 1..20; cpi = one of 0.8, 1, 1.2, 1.5, 2, 2.5; f = one of 1, 1.5, 2, 2.5, 3, 4
- [x] [[round(ic*cpi/f, 3)]] s
- [ ] [[round(ic*f/cpi, 3)]] s
- [ ] [[round(ic*cpi*f, 3)]] s
- [ ] [[round(ic/(cpi*f), 3)]] s
Why: $\text{time} = IC \times CPI / f = [[ic]] \times 10^9 \times [[cpi]] / ([[f]] \times 10^9) = [[round(ic*cpi/f, 3)]]$ s.

### A program's instructions are [[a]] % ALU (1 cycle), [[b]] % loads/stores ([[cl]] cycles) and [[100 - a - b]] % branches ([[cb]] cycles). What is the average CPI?
Given: a = 30..60; b = 15..40; cl = 2..5; cb = 2..4
Require: a + b <= 90 and cl != cb
- [x] [[round((a + b*cl + (100 - a - b)*cb)/100, 3)]]
- [ ] [[round((1 + cl + cb)/3, 3)]]
- [ ] [[round((a*cl + b + (100 - a - b)*cb)/100, 3)]]
- [ ] [[max(cl, cb)]]
Why: $CPI = [[a/100]] \times 1 + [[b/100]] \times [[cl]] + [[(100 - a - b)/100]] \times [[cb]] = [[round((a + b*cl + (100 - a - b)*cb)/100, 3)]]$.

### [[p]] % of a program's execution time can be sped up [[s]]×. What is the overall speedup, by Amdahl's law?
Given: p = one of 20, 40, 50, 60, 75, 80, 90, 95; s = one of 2, 4, 5, 10, 20
- [x] [[round(1/((1 - p/100) + p/100/s), 3)]]
- [ ] [[s]]
- [ ] [[round(p/100*s, 3)]]
- [ ] [[round(1/(1 - p/100), 3)]]
Why: $1/((1 - [[p/100]]) + [[p/100]]/[[s]]) = 1/[[round((1 - p/100) + p/100/s, 4)]] \approx [[round(1/((1 - p/100) + p/100/s), 3)]]$.

### [[pick(t, "Only " + p + " % of a program can run in parallel.", "A program spends " + (100 - p) + " % of its time in code that can't be parallelised.")]] What is the largest speedup any number of processors can give?
Given: t = 0..1; p = one of 50, 60, 75, 80, 90, 95, 98, 99
- [x] [[round(100/(100 - p), 3)]]×
- [ ] [[round(100/p, 3)]]×
- [ ] Unlimited
- [ ] [[p]]×
Why: With infinitely fast parallel parts, the time is still the serial [[100 - p]] %: speedup $\le 1/[[(100 - p)/100]] = [[round(100/(100 - p), 3)]]$.

### Processor A runs at [[fa]] GHz with CPI [[ca]]; processor B at [[fb]] GHz with CPI [[cb]], on the same program (same instruction count). Which is faster, and by what factor?
Given: fa = one of 2, 2.5, 3, 3.5, 4; ca = one of 1, 1.2, 1.5, 2, 2.5; fb = one of 2, 2.5, 3, 3.5, 4; cb = one of 1, 1.2, 1.5, 2, 2.5
Require: abs(ca/fa - cb/fb) > 0.02 and fa != fb
- [x] [[if(ca/fa < cb/fb, "A", "B")]], [[round(max(ca/fa, cb/fb)/min(ca/fa, cb/fb), 3)]]×
- [ ] [[if(fa > fb, "A", "B")]], [[round(max(fa, fb)/min(fa, fb), 3)]]×
- [ ] [[if(ca/fa < cb/fb, "B", "A")]], [[round(max(ca/fa, cb/fb)/min(ca/fa, cb/fb), 3)]]×
- [ ] [[if(ca < cb, "A", "B")]], [[round(max(ca, cb)/min(ca, cb) + 0.1, 3)]]×
Why: Time per instruction = CPI / f: A [[round(ca/fa, 4)]] ns, B [[round(cb/fb, 4)]] ns. The ratio of the times is the speedup.

### A processor runs at [[f]] GHz with an average CPI of [[cpi]]. What is its MIPS rating?
Given: f = one of 1, 2, 2.5, 3, 4; cpi = one of 0.5, 1, 1.25, 1.6, 2, 2.5
- [x] [[f*1000/cpi]]
- [ ] [[f*1000*cpi]]
- [ ] [[f/cpi]]
- [ ] [[round(cpi*1000/f, 3)]]
Why: $\text{MIPS} = f/(CPI \times 10^6) = [[f]] \times 10^9 / ([[cpi]] \times 10^6) = [[f*1000/cpi]]$.

### Why is MIPS a poor way to compare processors with different ISAs?
- [ ] It's hard to compute
- [x] It ignores instruction count: more, simpler instructions can give higher MIPS but longer run time
- [ ] It depends on the screen
- [ ] It is always the same
Why: Execution time is the only fully reliable measure.

### What does "make the common case fast" mean?
- [x] Optimise the parts that take most of the time, as Amdahl's law suggests
- [ ] Make rare instructions fast first
- [ ] Use the most common processor
- [ ] Increase the clock for everything
Why: Small improvements to frequent cases pay most.

### What is the power wall?
- [ ] A firewall
- [x] Power and heat ($\propto C V^2 f$) stopped clock rates from rising, pushing designs to multicore
- [ ] A limit on memory size
- [ ] Battery capacity
Why: Around 2005 clock rates levelled off near 3–4 GHz.

### What does CPI depend on?
- [ ] Only the clock rate
- [x] The microarchitecture and the program's instruction mix
- [ ] The source code's comments
- [ ] The screen resolution
Why: Pipelining, caches and stalls change CPI.

### What is a benchmark suite such as SPEC CPU?
- [ ] A single loop
- [x] A standard set of real programs used to compare performance fairly
- [ ] A clock generator
- [ ] A type of cache
Why: Results are summarised with a geometric mean.

### What is the clock period of a 4 GHz processor?
- [ ] 4 ns
- [x] 0.25 ns
- [ ] 0.4 ns
- [ ] 25 ns
Why: $1/(4 \times 10^9)$ s.

### Which factor does the compiler mainly influence?
- [x] Instruction count (and the instruction mix)
- [ ] The clock rate
- [ ] The transistor size
- [ ] The cache size
Why: Better code needs fewer or cheaper instructions.

### What does "A is 2 times faster than B" mean?
- [ ] A has twice the clock rate
- [x] B takes twice as long as A on the same work
- [ ] A has half the CPI
- [ ] A uses twice the power
Why: Performance = 1/time.
