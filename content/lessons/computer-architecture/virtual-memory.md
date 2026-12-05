---
title: Virtual memory
word: virtual memory
week: 13
topic: Virtual and physical addresses, pages, page tables, page faults and the TLB
tier: full
minutes: 6
---
## Core idea

Every program behaves as if it had a large, private memory starting at address 0, even though dozens of programs share one machine's RAM. **Virtual memory** makes this work: each program uses **virtual addresses**, and hardware with operating-system help translates them to **physical addresses** in RAM. This gives each process **isolation** (it can't touch others' memory), lets programs be larger than RAM (rarely used parts stay on disk), and simplifies loading and sharing code.

## Pages and translation

Memory is divided into fixed-size **pages** (commonly 4 KiB); physical memory into **frames** of the same size. A virtual address splits into a **virtual page number (VPN)** and a **page offset**:

$$\text{offset bits} = \log_2(\text{page size}), \qquad \text{VPN bits} = \text{address bits} - \text{offset bits}$$

The **page table** maps each VPN to a **physical frame number (PFN)**; the offset is copied unchanged:

$$\text{physical address} = \text{PFN} \times \text{page size} + \text{offset}$$

Each **page table entry** also holds a **valid** bit, protection bits (read/write/execute, user/kernel) and **dirty** and **accessed** bits. A single flat table for a 32-bit address space with 4 KiB pages has $2^{20}$ entries, about 4 MiB per process, so real systems use **multi-level page tables** that only allocate the parts in use.

## Page faults

If the valid bit is 0, the access causes a **page fault**: the OS takes over, finds the page on disk, loads it into a free frame (evicting another page, chosen by an approximation of LRU, if needed), updates the table and restarts the instruction. Disk access takes milliseconds, millions of cycles, so page faults must be rare. When a system spends most of its time paging, it is **thrashing**.

## The TLB

Translating through a page table in memory would double every memory access. The **translation lookaside buffer (TLB)** is a small, fast cache of recent translations inside the processor. On a TLB hit, translation is nearly free; on a miss, the hardware or OS **walks** the page table and fills the TLB. Thanks to locality, TLB hit rates are usually above 99 %.

## Worked example

32-bit addresses, 4 KiB pages: offset 12 bits, VPN 20 bits. Virtual address 0x00403ABC has VPN 0x00403 and offset 0xABC. If the page table maps VPN 0x00403 to frame 0x1F2, the physical address is 0x1F2ABC.

## Recap

- Virtual → physical translation; isolation, larger-than-RAM programs, sharing.
- Pages and frames; VPN | offset; PA = PFN × page size + offset.
- Page table entries: valid, protection, dirty, accessed; multi-level tables.
- Page faults handled by the OS; thrashing.
- The TLB caches translations.

## Check yourself

### What does the page table map?
- [x] Virtual page numbers to physical frame numbers
- [ ] Physical addresses to disk files
- [ ] Registers to memory
Why: The offset is copied unchanged.

### What happens on a page fault?
- [ ] The program always crashes
- [x] The OS loads the missing page from disk, updates the table and restarts the instruction
- [ ] The TLB is cleared
Why: Invalid accesses to unmapped memory do end the program.

### What is the TLB?
- [ ] A type of disk
- [x] A small cache of recent virtual-to-physical translations
- [ ] The page table itself
Why: It avoids a memory access per translation.

## Final test

### A system has [[ab]]-bit virtual addresses and [[ps]] KiB pages. How many bits are the [[pick(t, "page offset", "virtual page number")]]?
Given: t = 0..1; ab = one of 32, 39, 48; ps = one of 1, 2, 4, 8, 16, 64; ob = round(ln(ps*1024)/ln(2))
- [x] [[pick(t, ob, ab - ob)]]
- [ ] [[pick(t, ab - ob, ob)]]
- [ ] [[pick(t, ps, ab - ps)]]
- [ ] [[pick(t, ob + 1, ab - ob + 1)]]
Why: Offset $= \log_2([[ps*1024]]) = [[ob]]$ bits; VPN $= [[ab]] - [[ob]] = [[ab - ob]]$ bits.

### Pages are [[ps]] bytes. Virtual address [[va]] is translated, and the page table maps its page to frame [[pf]]. What is the physical address?
Given: ps = one of 256, 512, 1024, 4096; vp = 1..40; off = 1..4000; pf = 1..60; va = vp*ps + off
Require: off < ps and pf != vp
- [x] [[pf*ps + off]]
- [ ] [[pf + off]]
- [ ] [[pf*ps + va]]
- [ ] [[vp*ps + pf]]
Why: VPN $= \lfloor [[va]]/[[ps]] \rfloor = [[vp]]$, offset $= [[off]]$. PA $= [[pf]] \times [[ps]] + [[off]] = [[pf*ps + off]]$.

### A flat (single-level) page table covers a [[ab]]-bit virtual address space with [[ps]] KiB pages and [[pte]]-byte entries. How large is it?
Given: ab = one of 30, 32, 34; ps = one of 4, 8, 16; pte = one of 4, 8; e = ab - round(ln(ps*1024)/ln(2))
- [x] [[2^e*pte/1024]] KiB
- [ ] [[2^e/1024]] KiB
- [ ] [[2^ab*pte/1024]] KiB
- [ ] [[2^e*pte/1024/ps]] KiB
Why: $2^{[[e]]}$ entries × [[pte]] bytes $= [[2^e*pte]]$ bytes $= [[2^e*pte/1024]]$ KiB, per process.

### A TLB lookup takes [[tt]] ns and a memory access [[tm]] ns. The TLB hit rate is [[hr]] %. On a miss, one extra memory access reads the page table. What is the average time per memory reference?
Given: tt = 1..2; tm = one of 50, 60, 80, 100; hr = one of 90, 95, 98, 99
- [x] [[round(tt + tm + (1 - hr/100)*tm, 3)]] ns
- [ ] [[tt + tm]] ns
- [ ] [[tt + 2*tm]] ns
- [ ] [[round(hr/100*(tt + tm), 3)]] ns
Why: Always TLB + memory, plus a page-table access on the [[100 - hr]] % of misses: $[[tt]] + [[tm]] + [[round(1 - hr/100, 2)]] \times [[tm]]$.

### A process needs [[sz]] bytes of memory and pages are [[ps]] bytes. How many pages does it use, and how many bytes are wasted in the last page (internal fragmentation)?
Given: ps = one of 1024, 2048, 4096; sz = 5000..60000
Require: sz % ps != 0
- [x] [[ceil(sz/ps)]] pages, [[ceil(sz/ps)*ps - sz]] bytes wasted
- [ ] [[floor(sz/ps)]] pages, [[sz % ps]] bytes wasted
- [ ] [[ceil(sz/ps)]] pages, 0 bytes wasted
- [ ] [[ceil(sz/ps) + 1]] pages, [[ps]] bytes wasted
Why: $\lceil [[sz]]/[[ps]] \rceil = [[ceil(sz/ps)]]$ pages hold $[[ceil(sz/ps)*ps]]$ bytes, [[ceil(sz/ps)*ps - sz]] more than needed.

### Why does virtual memory improve security?
- [ ] It encrypts memory
- [x] Each process has its own address space and can't access other processes' memory
- [ ] It hides the disk
- [ ] It removes the kernel
Why: Translations only map the process's own pages.

### Why are page faults so expensive?
- [ ] They restart the computer
- [x] Loading a page from disk takes milliseconds, millions of processor cycles
- [ ] They clear all caches
- [ ] They need a new page table
Why: The OS runs other processes meanwhile.

### What is thrashing?
- [x] The system spends most of its time moving pages between RAM and disk
- [ ] A cache with no misses
- [ ] A fast TLB
- [ ] Deleting the page table
Why: The working sets don't fit in RAM.

### Why use multi-level page tables?
- [ ] They are faster than a TLB
- [x] They only allocate table parts for address ranges in use, saving memory
- [ ] They remove page faults
- [ ] They make pages larger
Why: A flat 64-bit table would be impossibly large.

### What does the dirty bit in a page table entry indicate?
- [ ] The page is invalid
- [x] The page was written, so it must be saved to disk before its frame is reused
- [ ] The page is read-only
- [ ] The page is in the TLB
Why: Clean pages can just be dropped.

### Is the page offset translated?
- [ ] Yes, by the TLB
- [x] No; it is copied unchanged into the physical address
- [ ] Only for large pages
- [ ] Only on a page fault
Why: Pages and frames have the same size.

### Why are TLB hit rates so high?
- [ ] The TLB is huge
- [x] Locality: one translation covers a whole page, used many times
- [ ] Every address has its own entry
- [ ] The OS predicts addresses
Why: A 4 KiB page covers 1024 words.

### What do protection bits in a page table entry do?
- [ ] Encrypt the page
- [x] Control whether the page may be read, written or executed, and by user or kernel code
- [ ] Mark the page as dirty
- [ ] Choose the cache level
Why: E.g. code pages are read-only and executable.

### Who handles a page fault?
- [ ] The compiler
- [x] The operating system
- [ ] The user
- [ ] The TLB alone
Why: It decides which frame to use and reads the disk.

### What is a physical frame?
- [ ] A virtual page
- [x] A page-sized block of physical memory (RAM)
- [ ] A TLB entry
- [ ] A disk sector
Why: Pages are mapped into frames.
