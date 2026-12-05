---
title: I/O and parallel processors
word: interrupt
week: 14
topic: Polling, interrupts and DMA, multicore processors, cache coherence and GPUs
tier: full
minutes: 6
---
## Core idea

Devices such as keyboards, disks and network cards are far slower or burstier than the CPU, so the question is how to serve them without wasting the processor's time. And since clock rates stopped rising (the power wall, week 9), more performance now comes from doing many things **in parallel**: multiple cores, and GPUs with thousands of simple ones.

## Talking to devices

Devices have **registers** (status, control, data) that the CPU reads and writes, usually through **memory-mapped I/O**: device registers appear at special addresses, so ordinary loads and stores reach them.

- **Polling**: the CPU repeatedly reads a status register until the device is ready. Simple, but busy-waiting wastes cycles.
- **Interrupts**: the device signals the CPU when it needs attention. The CPU saves its state, runs an **interrupt handler**, then resumes; no waiting, but each interrupt has overhead.
- **DMA** (direct memory access): a DMA controller copies a whole block between the device and memory on its own and interrupts the CPU once at the end. Essential for fast devices like disks and network cards.

## Multicore and shared memory

A **multicore** chip has several cores sharing main memory. Programs must be split into **threads** to use them, and Amdahl's law limits the speedup: with parallel fraction $p$ on $N$ cores,

$$\text{speedup} = \frac{1}{(1 - p) + p/N}$$

Each core has private caches, so copies of the same data can disagree. A **cache coherence** protocol (such as **MESI**: Modified, Exclusive, Shared, Invalid) makes a write by one core invalidate other cores' copies. Shared data also needs **synchronisation** (locks, atomic instructions) to avoid race conditions.

## Flynn's taxonomy and GPUs

- **SISD**: one instruction stream, one data stream (a classic single core).
- **SIMD**: one instruction applied to many data elements at once (vector instructions such as AVX or RISC-V V; GPU warps).
- **MIMD**: many independent instruction streams (multicore processors, clusters).

A **GPU** has thousands of simple cores running the same program on different data, hiding memory latency by switching between many threads. It excels at data-parallel work such as graphics and neural-network training, not at branch-heavy serial code.

## Worked example

A 1 GHz CPU polls a mouse 30 times a second at 400 cycles per poll: $12{,}000 / 10^9 = 0.0012\%$ of the CPU, fine. Polling a 100 MB/s disk in 16-byte chunks needs $6.25$ million polls a second, $2.5 \times 10^9$ cycles: more than the whole CPU, so disks use DMA. A program that is 90 % parallel runs $1/(0.1 + 0.9/8) \approx 4.7$ times faster on 8 cores.

## Recap

- Memory-mapped device registers; polling, interrupts, DMA.
- Multicore: threads, Amdahl's law with $N$ cores, cache coherence (MESI), synchronisation.
- Flynn: SISD, SIMD, MIMD; GPUs for massive data parallelism.

## Check yourself

### What does DMA do?
- [x] Transfers blocks between a device and memory without the CPU copying each word
- [ ] Speeds up the clock
- [ ] Replaces the cache
Why: The CPU is interrupted once when the transfer completes.

### What is the main drawback of polling?
- [ ] Devices can't be read
- [x] The CPU wastes cycles checking devices that aren't ready
- [ ] It needs DMA
Why: Interrupts avoid busy-waiting.

### What does a cache coherence protocol ensure?
- [ ] Caches are never used
- [x] All cores see a consistent value for shared data
- [ ] Each core has its own memory
Why: Writes invalidate or update other copies.

## Final test

### A [[f]] GHz processor polls a device [[r]] times per second, and each poll takes [[c]] cycles. What fraction of the CPU's time goes to polling?
Given: f = one of 1, 2, 3; r = one of 1000, 5000, 10000, 50000, 100000; c = one of 100, 200, 400, 500
- [x] [[ "" + round(100*r*c/(f*1000000000), 5) ]] %
- [ ] [[ "" + round(r*c/(f*1000000000), 7) ]] %
- [ ] [[ "" + round(100*r/(f*1000000000), 7) ]] %
- [ ] [[ "" + round(100*r*c/(f*1000000), 3) ]] %
Why: $[[r]] \times [[c]] = [[r*c]]$ cycles per second out of $[[f]] \times 10^9$.

### A device transfers [[mb]] MB/s. With interrupt-driven I/O it raises one interrupt per [[ch]] bytes; with DMA, one per [[blk]] KB block. How many interrupts per second does [[pick(t, "interrupt-driven I/O", "DMA")]] cause? (1 MB = 1,000,000 bytes, 1 KB = 1000 bytes.)
Given: t = 0..1; mb = one of 1, 10, 50, 100, 200; ch = one of 4, 8, 16, 32; blk = one of 4, 8, 16, 64
- [x] [[pick(t, mb*1000000/ch, mb*1000/blk)]]
- [ ] [[pick(t, mb*1000/blk, mb*1000000/ch)]]
- [ ] [[pick(t, mb*1000000, mb*1000)]]
- [ ] [[pick(t, mb/ch, mb/blk)]]
Why: Divide the bytes per second by the bytes handled per interrupt: [[pick(t, (mb*1000000) + " / " + ch, (mb*1000000) + " / " + (blk*1000))]].

### [[p]] % of a program can run in parallel. What speedup does it get on [[n]] cores (Amdahl's law)?
Given: p = one of 50, 75, 80, 90, 95, 99; n = one of 2, 4, 8, 16, 64
- [x] [[round(1/((1 - p/100) + p/100/n), 3)]]×
- [ ] [[n]]×
- [ ] [[round(p/100*n, 3)]]×
- [ ] [[round(1/(1 - p/100), 3)]]×
Why: $1/([[round(1 - p/100, 2)]] + [[p/100]]/[[n]]) \approx [[round(1/((1 - p/100) + p/100/n), 3)]]$; the serial part caps it at $[[round(1/(1 - p/100), 3)]]\times$.

### Which category of Flynn's taxonomy fits: [[pick(t, "a single-core microcontroller running one program on one value at a time", "a vector instruction adding 8 pairs of numbers at once", "an 8-core laptop running a browser and a compiler simultaneously", "a GPU warp executing the same instruction for 32 pixels", "a cluster of servers each running different jobs", "an AVX instruction multiplying 16 floats in one step")]]?
Given: t = 0..5; L = pick(t, 0, 1, 2, 1, 2, 1)
- [x] [[pick(L, "SISD", "SIMD", "MIMD")]]
- [ ] [[pick((L + 1) % 3, "SISD", "SIMD", "MIMD")]]
- [ ] [[pick((L + 2) % 3, "SISD", "SIMD", "MIMD")]]
- [ ] MISD
Why: SISD = one stream of each; SIMD = one instruction, many data; MIMD = many independent instruction streams.

### Which I/O technique fits best: [[pick(t, "a simple embedded system checks a button 20 times a second and has nothing else to do", "a keyboard should get the CPU's attention only when a key is pressed", "a network card receives a 1500-byte packet every few microseconds", "a temperature sensor read in a tight loop on a dedicated microcontroller", "a printer signals when it runs out of paper", "a disk transfers a 4 MB file into memory")]]?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "Polling", "Interrupts", "DMA")]]
- [ ] [[pick((L + 1) % 3, "Polling", "Interrupts", "DMA")]]
- [ ] [[pick((L + 2) % 3, "Polling", "Interrupts", "DMA")]]
- [ ] Recompiling the program
Why: Polling for simple, dedicated cases; interrupts for rare events; DMA for fast bulk transfers.

### What is memory-mapped I/O?
- [ ] Storing files in RAM
- [x] Device registers appear at memory addresses, so loads and stores access them
- [ ] A cache for disks
- [ ] Virtual memory for devices
Why: No special I/O instructions are needed.

### What happens when an interrupt arrives?
- [ ] The CPU resets
- [x] The CPU saves its state, runs the interrupt handler, then resumes the program
- [ ] The device writes to the registers directly
- [ ] Nothing until the program polls
Why: The handler deals with the device.

### Why did processors move to multicore designs?
- [ ] Single cores became impossible to build
- [x] Higher clock rates hit the power wall, so extra transistors went into more cores
- [ ] Programs became serial
- [ ] Memory became faster
Why: Parallel software is needed to benefit.

### What is a race condition?
- [x] A bug where the result depends on the unpredictable timing of threads accessing shared data
- [ ] A fast loop
- [ ] Two programs competing for a benchmark
- [ ] A cache miss
Why: Locks or atomic operations prevent it.

### What does the "I" state mean in MESI?
- [ ] The line is in use
- [x] The cache line is invalid and must be fetched again
- [ ] The line is exclusive
- [ ] The line is modified
Why: Another core's write invalidated it.

### Why are GPUs good for neural-network training?
- [ ] They have the fastest single cores
- [x] Training is mostly huge matrix operations: the same arithmetic on many data elements in parallel
- [ ] They have more cache than CPUs
- [ ] They run any code faster
Why: Data parallelism suits thousands of simple cores.

### What kind of code do GPUs handle poorly?
- [ ] Matrix multiplication
- [x] Serial code with many unpredictable branches
- [ ] Image processing
- [ ] Vector addition
Why: Threads in a warp must follow the same path.

### Why must parallel programs synchronise?
- [ ] To use fewer cores
- [x] To coordinate access to shared data so threads don't corrupt it
- [ ] To speed up the clock
- [ ] Synchronisation is never needed
Why: Locks and atomic instructions order the accesses.

### Why is DMA needed for fast disks and network cards?
- [ ] They can't use interrupts
- [x] An interrupt per word would consume more CPU time than is available
- [ ] DMA is cheaper to build
- [ ] They have no registers
Why: One interrupt per block keeps overhead low.

### Do 8 cores make every program 8 times faster?
- [ ] Yes
- [x] No; serial parts, synchronisation and communication limit the speedup
- [ ] Only for single-threaded programs
- [ ] Only with a GPU
Why: Amdahl's law.
