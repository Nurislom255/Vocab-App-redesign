---
title: Computer hardware
word: CPU
week: 3
topic: Computer hardware
tier: full
minutes: 5
---
## Core idea

Every computer, from a phone to a server, has the same basic parts: a **CPU** that runs instructions, **memory** that holds the program and data, **storage** that keeps them when the power is off, and **buses** that connect everything. The CPU repeats one simple loop billions of times a second.

## The CPU

- The **control unit** decides what to do next.
- The **ALU** (arithmetic logic unit) adds, compares and does logic.
- **Registers** are a few tiny, very fast storage slots inside the CPU.
- The **clock** ticks billions of times per second (GHz); each tick moves the work forward.
- Modern chips have several **cores**, each a CPU of its own.

## The fetch–decode–execute cycle

1. **Fetch** the next instruction from memory, at the address in the program counter.
2. **Decode** it: work out what operation and data it needs.
3. **Execute** it: the ALU computes, or data moves; the program counter moves on.

**Pipelining** overlaps these steps: while one instruction executes, the next is decoded and a third is fetched.

## The memory hierarchy

| Level | Typical size | Typical access time |
|---|---|---|
| Registers | bytes | under 1 ns |
| Cache (L1–L3) | KB–MB | 1–10 ns |
| RAM | GB | about 100 ns |
| SSD | hundreds of GB | about 0.1 ms |
| Hard disk | TB | about 10 ms |

Faster memory is smaller and costs more per byte. **Cache** keeps recently used data close to the CPU; when the data is there it's a **hit**, otherwise a slow **miss** to RAM. RAM is **volatile** (lost when power goes off); SSDs and hard disks are not.

## Buses

A **bus** carries data between CPU, memory and devices. A 64-bit bus moves 8 bytes per transfer.

## Speed in numbers

Time for a program = instructions × cycles per instruction (CPI) ÷ clock rate.

## Worked example

A program runs 6 billion instructions with an average of 2 cycles each on a 3 GHz CPU: $6 \times 10^9 \times 2 / (3 \times 10^9) = 4$ seconds.

## Recap

- CPU = control unit + ALU + registers; clock in GHz; several cores.
- Fetch → decode → execute, overlapped by pipelining.
- Registers → cache → RAM → SSD → disk: faster ↔ bigger and cheaper.
- Time = instructions × CPI ÷ clock rate.

## Check yourself

### Which part of the CPU does the arithmetic?
- [x] The ALU
- [ ] The control unit
- [ ] The bus
Why: Arithmetic logic unit.

### What happens to RAM's contents when the power goes off?
- [ ] They are saved to the cache
- [x] They are lost
- [ ] Nothing
Why: RAM is volatile.

### What is a cache hit?
- [x] The data needed is already in the cache
- [ ] The cache is full
- [ ] The CPU crashes
Why: A miss has to go to slower RAM.

## Final test

### A program runs $[[N]]$ billion instructions at [[c]] cycles per instruction on a $[[f]]$ GHz CPU. How long does it take?
Given: N = 2..20; c = one of 0.5, 2, 4; f = one of 2, 2.5, 3, 4
- [x] [[round(N*c/f, 2)]] s
- [ ] [[round(N/(c*f), 2)]] s
- [ ] [[round(N*f/c, 2)]] s
- [ ] [[round(N*c*f, 2)]] s
Why: $[[N]] \times 10^9 \times [[c]] \div ([[f]] \times 10^9) \approx [[round(N*c/f, 2)]]$ s.

### Which is faster to access: [[pick(u, pick(p, "registers", "cache", "RAM", "an SSD", "cache", "registers"), pick(p, "RAM", "an SSD", "a hard disk", "a hard disk", "RAM", "an SSD"))]] or [[pick(u, pick(p, "RAM", "an SSD", "a hard disk", "a hard disk", "RAM", "an SSD"), pick(p, "registers", "cache", "RAM", "an SSD", "cache", "registers"))]]?
Given: p = 0..5; u = 0..1
- [x] [[pick(p, "Registers", "Cache", "RAM", "The SSD", "Cache", "Registers")]]
- [ ] [[pick(p, "RAM", "The SSD", "The hard disk", "The hard disk", "RAM", "The SSD")]]
- [ ] They are equally fast
- [ ] It depends only on the file size
Why: Higher in the hierarchy is faster: registers, cache, RAM, SSD, hard disk.

### The cache takes 1 ns and RAM 100 ns. With a hit rate of [[h]] %, what is the average access time (each miss costs the cache check plus RAM)?
Given: h = 80..99
- [x] [[1 + (100 - h)]] ns
- [ ] [[h/100 + (100 - h)]] ns
- [ ] [[100 - h]] ns
- [ ] [[h]] ns
Why: Always 1 ns for the cache, plus 100 ns on the [[100 - h]] % of accesses that miss: $1 + [[(100 - h)/100]] \times 100 = [[1 + 100 - h]]$ ns.

### A CPU runs [[k]] instructions, each needing fetch, decode and execute (1 cycle each). How many cycles does it take [[pick(t, "without pipelining", "with a perfect 3-stage pipeline")]]?
Given: k = 5..40; t = 0..1
- [x] [[pick(t, 3*k, k + 2)]]
- [ ] [[pick(t, k + 2, 3*k)]]
- [ ] [[k]]
- [ ] [[3*k + 3]]
Why: [[pick(t, "Each instruction takes 3 cycles in turn", "After the pipeline fills (2 cycles), one instruction finishes every cycle")]]: [[pick(t, 3*k, k + 2)]].

### A program is [[round(100*f)]] % parallel. What is its speedup on [[p]] cores (Amdahl's law)?
Given: f = one of 0.5, 0.75, 0.9; p = one of 2, 4, 8, 16
- [x] [[round(1/((1 - f) + f/p), 2)]] times
- [ ] [[p]] times
- [ ] [[round(p*f, 2)]] times
- [ ] [[round(1/((1 - f) + f/p), 2) + 1]] times
Why: Speedup $= 1 / ((1 - [[f]]) + [[f]]/[[p]]) \approx [[round(1/((1 - f) + f/p), 2)]]$. The serial part limits the gain.

### A [[w]]-bit bus makes [[m]] million transfers per second. How many megabytes per second does it carry?
Given: w = one of 16, 32, 64; m = one of 100, 200, 400, 800
- [x] [[w*m/8]] MB/s
- [ ] [[w*m]] MB/s
- [ ] [[m/8]] MB/s
- [ ] [[m]] MB/s
Why: [[w]] bits = [[w/8]] bytes per transfer × [[m]] million = [[w*m/8]] MB/s.

### What does the program counter hold?
- [x] The address of the next instruction
- [ ] The number of programs running
- [ ] The result of the last addition
- [ ] The clock speed
Why: Fetch reads the instruction at that address.

### Why don't computers use only the fastest memory?
- [ ] It's illegal
- [x] It is far more expensive per byte and can't be made large
- [ ] It loses data
- [ ] It is slower in practice
Why: The hierarchy balances speed, size and cost.

### What does a 3 GHz clock mean?
- [ ] 3 billion bytes per second
- [x] 3 billion clock ticks per second
- [ ] 3 cores
- [ ] 3 GB of RAM
Why: Each tick moves instructions along.

### What is pipelining?
- [ ] Running two programs on two cores
- [x] Overlapping the steps of different instructions
- [ ] Connecting CPU and RAM with a pipe
- [ ] Caching files
Why: Like an assembly line.

### Which storage keeps data without power?
- [ ] Registers
- [ ] RAM
- [x] An SSD
- [ ] Cache
Why: SSDs and hard disks are non-volatile.

### What does a multi-core CPU allow?
- [x] Running several instruction streams truly at the same time
- [ ] A faster clock
- [ ] More RAM
- [ ] Larger files
Why: Only parallel work benefits.

### What does the control unit do?
- [ ] Stores files
- [x] Directs the fetch–decode–execute cycle
- [ ] Adds numbers
- [ ] Cools the CPU
Why: It coordinates the other parts.

### What connects the CPU, memory and devices?
- [ ] The cache
- [x] Buses
- [ ] Registers
- [ ] The ALU
Why: Data, addresses and control signals travel on them.
