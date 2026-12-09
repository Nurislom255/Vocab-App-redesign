---
title: Operating systems and software
word: operating system
week: 4
topic: Operating systems and software
tier: full
minutes: 5
---
## Core idea

The **operating system** (Windows, macOS, Linux, Android) sits between programs and hardware. It shares the CPU between many programs, gives each one memory, organises files, and talks to devices, so that programmers don't have to.

## Processes and scheduling

A **program** is a file on disk; a **process** is a program while it runs, with its own memory. A process is **running** (on the CPU), **ready** (waiting for its turn) or **blocked** (waiting for something like a disk or the keyboard).

One core runs one process at a time, so the OS **schedules**: in **round robin**, each ready process gets a short **time slice** (say 10 ms) in turn. Switching is so fast that everything seems to run at once.

## Memory management

Each process sees its own **virtual memory**, split into fixed-size **pages** (often 4 KB). The OS maps pages to real RAM and moves rarely used ones to disk when RAM runs out. Processes can't read each other's memory, which keeps them safe from each other.

## Files

The **file system** organises data into files and folders and stores them in fixed-size **blocks** on disk. A file always uses whole blocks, so a 9 KB file with 4 KB blocks takes 3 blocks.

## Compilers and interpreters

| | How it runs | Examples |
|---|---|---|
| Compiled | translated to machine code once, before running | C, C++, Rust |
| Interpreted | read and run line by line by an interpreter | Python, JavaScript (classically) |
| Bytecode + virtual machine | compiled to portable bytecode, run by a VM | Java, C# |

Compiled programs usually run faster; interpreted ones are quicker to try out and change.

## Open-source software

**Open-source** software publishes its source code under a licence that lets anyone use, study and change it. **Permissive** licences (MIT, BSD) allow almost anything if you keep the copyright notice; **copyleft** licences (GPL) require that programs built from the code and distributed also share their source under the GPL. Linux, Python and Firefox are open source; proprietary software keeps its code closed.

## Worked example

Four processes share a core with 10 ms slices. Process A runs, then B, C and D each get 10 ms, so A waits 30 ms before its next turn. If A asks for a disk read during its slice, it becomes blocked and its turn passes on at once.

## Recap

- Process states: running, ready, blocked; round-robin time slices.
- Virtual memory in pages; processes are isolated.
- Files use whole blocks.
- Compiled vs interpreted vs bytecode + VM.
- Open source: permissive (MIT) vs copyleft (GPL).

## Check yourself

### What is the difference between a program and a process?
- [x] A process is a program while it is running
- [ ] There is none
- [ ] A process is a compiled program
Why: One program can even run as several processes.

### Why can't one process read another's memory?
- [ ] Memory is shared by default
- [x] The OS gives each its own virtual memory
- [ ] Processes never use memory
Why: It protects programs from each other.

### Which licence type requires sharing your changes when you distribute?
- [ ] Permissive (MIT)
- [x] Copyleft (GPL)
- [ ] Proprietary
Why: "Share alike" for code.

## Final test

### [[n]] processes share one core using round robin with a [[q]] ms time slice. After a process's slice ends, how long at most until it runs again?
Given: n = 3..12; q = one of 5, 10, 20, 50
- [x] [[(n - 1)*q]] ms
- [ ] [[n*q]] ms
- [ ] [[q]] ms
- [ ] [[n + q]] ms
Why: The other [[n - 1]] processes each get one [[q]] ms slice first: [[(n - 1)*q]] ms.

### How many 4 KB pages does [[M]] MB of virtual memory contain (1 MB = 1024 KB)?
Given: M = one of 1, 2, 4, 16, 64, 256
- [x] [[M*256]]
- [ ] [[M*1024]]
- [ ] [[M*4]]
- [ ] [[M*1024*4]]
Why: $[[M]] \times 1024 / 4 = [[M*256]]$ pages.

### A [[f]] KB file is stored on a disk with 4 KB blocks. How many blocks does it use?
Given: f = 1..60
Require: f % 4 != 0
- [x] [[ceil(f/4)]]
- [ ] [[floor(f/4)]]
- [ ] [[f*4]]
- [ ] [[ceil(f/4) + 1]]
Why: A file always takes whole blocks: $[[f]] / 4$ rounded up is [[ceil(f/4)]].

### A process is [[pick(t, "waiting for a file to load from disk", "executing instructions on the CPU", "able to run, but another process has the CPU", "waiting for the user to press a key")]]. What state is it in?
Given: t = 0..3
- [x] [[pick(t, "Blocked", "Running", "Ready", "Blocked")]]
- [ ] [[pick(t, "Ready", "Blocked", "Running", "Running")]]
- [ ] [[pick(t, "Running", "Ready", "Blocked", "Ready")]]
- [ ] Terminated
Why: Running = on the CPU; ready = could run now; blocked = waiting for an event.

### How is a program in [[pick(t, "C++", "Python", "Java", "Rust", "C#", "JavaScript (classic browser)")]] usually run?
Given: t = 0..5
- [x] [[pick(t, "Compiled to machine code before running", "Read and run line by line by an interpreter", "Compiled to bytecode, then run by a virtual machine", "Compiled to machine code before running", "Compiled to bytecode, then run by a virtual machine", "Read and run line by line by an interpreter")]]
- [ ] [[pick(t, "Read and run line by line by an interpreter", "Compiled to bytecode, then run by a virtual machine", "Compiled to machine code before running", "Compiled to bytecode, then run by a virtual machine", "Read and run line by line by an interpreter", "Compiled to bytecode, then run by a virtual machine")]]
- [ ] [[pick(t, "Compiled to bytecode, then run by a virtual machine", "Compiled to machine code before running", "Read and run line by line by an interpreter", "Read and run line by line by an interpreter", "Compiled to machine code before running", "Compiled to machine code before running")]]
- [ ] It runs directly from the source text on the CPU
Why: C++ and Rust are compiled; Python and classic JavaScript are interpreted; Java and C# use bytecode and a VM.

### You [[pick(t, "use an MIT-licensed library in a closed-source app", "change a GPL program and sell copies", "copy a proprietary program and give it to friends", "use a GPL library only inside your company, never distributing it")]]. Is that allowed?
Given: t = 0..3
- [x] [[pick(t, "Yes, if you keep the copyright notice", "Yes, but you must share your source code under the GPL", "No: the licence forbids copying", "Yes: the GPL's sharing rule applies when you distribute")]]
- [ ] [[pick(t, "No: open-source code can't be used in closed apps", "No: GPL software can never be sold", "Yes: anything you bought you can share", "No: GPL code can't be used by companies")]]
- [ ] [[pick(t, "Yes, but you must release your whole app under MIT", "Yes, and you can keep your changes secret", "Yes, if you don't charge for it", "Yes, but only after paying a fee")]]
- [ ] Only if the authors are no longer alive
Why: Permissive licences ask for credit; copyleft asks you to share alike when distributing; proprietary licences forbid copying.

### What is an operating system?
- [x] Software that manages hardware and provides services to programs
- [ ] The CPU's firmware
- [ ] A programming language
- [ ] A web browser
Why: It shares the CPU, memory, files and devices.

### What is a time slice?
- [ ] A part of a file
- [x] The short period a process may run before the scheduler switches
- [ ] A page of memory
- [ ] A clock tick
Why: Round robin gives each ready process one in turn.

### What happens when RAM runs out?
- [ ] The computer stops immediately
- [x] The OS moves rarely used pages to disk
- [ ] Programs share one page
- [ ] The CPU slows its clock
Why: Virtual memory uses disk as overflow, at a cost in speed.

### Why are compiled programs usually faster?
- [x] The translation to machine code happens once, before running
- [ ] They use more memory
- [ ] Compilers add more cores
- [ ] They skip the operating system
Why: An interpreter translates while running.

### What is open-source software?
- [ ] Free software with no licence
- [x] Software whose source code is published under a licence allowing use, study and change
- [ ] Software anyone can sell as their own
- [ ] Software with no bugs
Why: The licence sets the conditions.

### What does a file system do?
- [ ] Runs processes
- [x] Organises data into files and folders stored in disk blocks
- [ ] Compiles programs
- [ ] Encrypts the internet
Why: It hides the raw disk from programs.

### Why does a process become blocked?
- [ ] It crashed
- [x] It is waiting for an event, such as input or a disk read
- [ ] Its time slice is too long
- [ ] It has finished
Why: It returns to ready when the event happens.

### Which is an example of a copyleft licence?
- [ ] MIT
- [ ] BSD
- [x] GPL
- [ ] A proprietary EULA
Why: GPL requires sharing alike on distribution.
