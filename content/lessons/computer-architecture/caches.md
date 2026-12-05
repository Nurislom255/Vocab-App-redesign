---
title: The memory hierarchy and caches
word: cache
week: 12
topic: Locality, direct-mapped and set-associative caches, address breakdown, hits, misses and AMAT
tier: hard
minutes: 8
---
## Core idea

A processor can execute an instruction in well under a nanosecond, but main memory (DRAM) takes around 50–100 ns to answer. Fast memory is small and expensive; big memory is slow. The **memory hierarchy** gets the best of both: small, fast **caches** (SRAM) near the processor keep copies of recently used data, backed by larger, slower levels: L1 (about 1 ns), L2, L3, DRAM, then SSD or disk.

It works because programs have **locality**:

- **Temporal**: data used now is likely to be used again soon (loop variables).
- **Spatial**: data near recently used data is likely to be used soon (array elements, sequential instructions).

## Blocks, hits and misses

Caches store fixed-size **blocks** (lines), e.g. 64 bytes, so one miss brings in neighbouring data too. An access is a **hit** if the block is present, otherwise a **miss**, and the block is fetched from the next level, costing the **miss penalty**.

$$\text{AMAT} = \text{hit time} + \text{miss rate} \times \text{miss penalty}$$

## Where can a block go?

- **Direct-mapped**: each block has exactly one place, the set $\text{index} = \text{block address} \bmod \text{number of sets}$.
- **$N$-way set-associative**: each set holds $N$ blocks; a block can go in any way of its set. Number of sets $= \dfrac{\text{cache size}}{\text{block size} \times N}$.
- **Fully associative**: one set; a block can go anywhere.

When a set is full, a **replacement policy** picks a victim, usually **LRU** (least recently used).

## Address breakdown

A byte address is split into **tag | index | offset**:

- offset bits $= \log_2(\text{block size})$,
- index bits $= \log_2(\text{number of sets})$,
- tag bits = the remaining bits; the tag is stored with each block and compared to detect a hit. A **valid bit** marks blocks holding real data.

## Kinds of misses

- **Compulsory** (cold): the first access to a block.
- **Capacity**: the working set is bigger than the cache.
- **Conflict**: too many blocks map to the same set, though the cache has room elsewhere. Higher associativity reduces these.

## Writes

**Write-through** updates memory on every write (simple, uses a write buffer); **write-back** updates only the cache and writes the block to memory when it is evicted, tracked by a **dirty bit**.

## Worked example

A 32 KiB, 4-way cache with 64-byte blocks and 32-bit addresses: $32768 / (64 \times 4) = 128$ sets. Offset 6 bits, index 7 bits, tag $32 - 13 = 19$ bits. Hit time 1 cycle, miss rate 5 %, miss penalty 100 cycles: AMAT $= 1 + 0.05 \times 100 = 6$ cycles.

## Recap

- Hierarchy: L1, L2, L3, DRAM, storage; temporal and spatial locality.
- Blocks, hits, misses; AMAT = hit time + miss rate × penalty.
- Direct-mapped, $N$-way, fully associative; sets = size/(block × N); LRU.
- Tag | index | offset; compulsory, capacity, conflict misses; write-through vs write-back.

## Check yourself

### What is spatial locality?
- [ ] Reusing the same data soon
- [x] Using data located near recently used data
- [ ] Storing data far apart
Why: That's why caches fetch whole blocks.

### In a direct-mapped cache, how many places can a block go?
- [x] Exactly one
- [ ] Any place
- [ ] Two
Why: Its index decides the only set, which has one block.

### Which misses does higher associativity reduce?
- [ ] Compulsory
- [x] Conflict
- [ ] All misses equally
Why: More blocks can share a set.

## Final test

### A [[cs]] KiB, [[w]]-way set-associative cache has [[b]]-byte blocks and 32-bit addresses. How many [[pick(t, "sets", "offset bits", "index bits", "tag bits")]] does it have?
Given: t = 0..3; cs = one of 4, 8, 16, 32, 64; w = one of 1, 2, 4, 8; b = one of 16, 32, 64; ns = cs*1024/(b*w); ob = round(ln(b)/ln(2)); ib = round(ln(ns)/ln(2))
- [x] [[pick(t, ns, ob, ib, 32 - ob - ib)]]
- [ ] [[pick(t, cs*1024/b, ib, ob, 32 - ib)]]
- [ ] [[pick(t, ns*w*2, b, ib + 1, 32 - ob)]]
- [ ] [[pick(t, ns/2, ob + 2, round(ln(cs*1024/b)/ln(2)), 32 - ob - round(ln(cs*1024/b)/ln(2)))]]
Why: Sets $= [[cs*1024]]/([[b]] \times [[w]]) = [[ns]]$; offset $= \log_2 [[b]] = [[ob]]$; index $= \log_2 [[ns]] = [[ib]]$; tag $= 32 - [[ob]] - [[ib]] = [[32 - ob - ib]]$.

### A [[pick(w, "direct-mapped", "2-way set-associative")]] cache has [[ns]] sets and [[b]]-byte blocks. Which set does byte address [[a]] map to?
Given: w = 0..1; ns = one of 8, 16, 32, 64; b = one of 16, 32, 64; a = 1000..60000
Require: floor(a/b) % ns != a % ns
- [x] Set [[floor(a/b) % ns]]
- [ ] Set [[a % ns]]
- [ ] Set [[floor(a/b) % (ns*2)]]
- [ ] Set [[floor(a/(b*ns)) % ns]]
Why: Block address $= \lfloor [[a]]/[[b]] \rfloor = [[floor(a/b)]]$; set $= [[floor(a/b)]] \bmod [[ns]] = [[floor(a/b) % ns]]$.

### A cache has a hit time of [[h]] cycle(s), a miss rate of [[m]] % and a miss penalty of [[p]] cycles. What is the AMAT?
Given: h = 1..4; m = one of 1, 2, 3, 5, 8, 10, 15; p = one of 20, 50, 80, 100, 200
- [x] [[h + m/100*p]] cycles
- [ ] [[m/100*p]] cycles
- [ ] [[h + p]] cycles
- [ ] [[round(h*(1 - m/100) + m/100*p, 3) + 0.5]] cycles
Why: $[[h]] + [[m/100]] \times [[p]] = [[h + m/100*p]]$ cycles.

### Blocks A and B map to the same set. The program accesses A, B, A, B, … ([[k]] times each, alternating) on an empty cache. How many misses happen with a [[pick(t, "direct-mapped", "2-way set-associative (LRU)")]] cache?
Given: t = 0..1; k = 3..20
- [x] [[pick(t, 2*k, 2)]]
- [ ] [[pick(t, 2, 2*k)]]
- [ ] [[pick(t, k, k)]]
- [ ] [[pick(t, k + 1, 1)]]
Why: [[pick(t, "Only one block fits in the set, so each access evicts the other: every one of the " + (2*k) + " accesses misses (conflict misses).", "Both fit in the set: only the first access to each is a compulsory miss.")]]

### What kind of miss is this: [[pick(t, "the very first read of an array element after the program starts", "a loop over a 2 MiB array keeps missing in a 32 KiB cache, even if it were fully associative", "two arrays whose elements map to the same sets keep evicting each other in a direct-mapped cache, while other sets stay empty", "first instruction fetch of a function never called before", "a database scan larger than the whole cache misses on every pass", "a fully associative cache of the same size would hit, but this direct-mapped one misses")]]?
Given: t = 0..5; L = t % 3
- [x] [[pick(L, "Compulsory (cold) miss", "Capacity miss", "Conflict miss")]]
- [ ] [[pick((L + 1) % 3, "Compulsory (cold) miss", "Capacity miss", "Conflict miss")]]
- [ ] [[pick((L + 2) % 3, "Compulsory (cold) miss", "Capacity miss", "Conflict miss")]]
- [ ] A hit
Why: Compulsory = first touch; capacity = the working set doesn't fit; conflict = blocks compete for the same set.

### A two-level cache has L1 hit time [[h1]] cycle(s), L1 miss rate [[m1]] %, L2 hit time [[h2]] cycles, L2 local miss rate [[m2]] %, and memory takes [[mp]] cycles. What is the AMAT?
Given: h1 = 1..2; m1 = one of 2, 4, 5, 10; h2 = one of 8, 10, 12, 15; m2 = one of 10, 20, 25, 40, 50; mp = one of 100, 150, 200
- [x] [[h1 + m1/100*(h2 + m2/100*mp)]] cycles
- [ ] [[h1 + m1/100*h2 + m2/100*mp]] cycles
- [ ] [[h1 + m1/100*mp]] cycles
- [ ] [[h1 + h2 + mp*m1*m2/10000]] cycles
Why: The L1 miss penalty is the L2 AMAT: $[[h2]] + [[m2/100]] \times [[mp]] = [[h2 + m2/100*mp]]$; then $[[h1]] + [[m1/100]] \times [[h2 + m2/100*mp]]$.

### Why does a cache fetch a whole block on a miss?
- [ ] To fill memory
- [x] To exploit spatial locality: nearby data will probably be used soon
- [ ] Because single bytes can't be read
- [ ] To slow down the processor
Why: Array loops then hit on the following elements.

### What does the tag do?
- [x] Identifies which memory block is stored in a cache line, to detect hits
- [ ] Gives the byte within the block
- [ ] Chooses the set
- [ ] Marks dirty blocks
Why: Many blocks share each set.

### What is the difference between write-through and write-back?
- [ ] There is none
- [x] Write-through updates memory on every write; write-back only when a dirty block is evicted
- [ ] Write-back never updates memory
- [ ] Write-through is only for reads
Why: Write-back saves memory traffic.

### What does LRU replace?
- [ ] The most recently used block
- [x] The block in the set that was used least recently
- [ ] A random block
- [ ] The first block loaded
Why: It bets on temporal locality.

### What is a valid bit?
- [ ] A parity check
- [x] A flag showing the cache line holds real data, not garbage from start-up
- [ ] The dirty flag
- [ ] Part of the offset
Why: At power-on all lines are invalid.

### Why are there several levels of cache?
- [ ] One level is not allowed
- [x] Each level balances speed against size: small fast L1, larger slower L2 and L3
- [ ] To store different programs
- [ ] For security only
Why: Most accesses hit in L1; most misses hit in L2 or L3.

### Why does looping over a 2-D array row by row beat column by column in C?
- [ ] Columns are longer
- [x] C stores rows contiguously, so row order uses each fetched block fully (spatial locality)
- [ ] It doesn't matter
- [ ] Columns can't be cached
Why: Column order jumps a whole row between accesses.

### What is a fully associative cache?
- [ ] A cache with one block
- [x] A cache where any block can go in any line (a single set)
- [ ] A direct-mapped cache
- [ ] A cache without tags
Why: It has no conflict misses but needs many tag comparisons.
