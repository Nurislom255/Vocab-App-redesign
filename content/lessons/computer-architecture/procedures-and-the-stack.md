---
title: Procedures and the stack
word: stack frame
week: 8
topic: Function calls, the stack, calling conventions and recursion in RISC-V
tier: full
minutes: 6
---
## Core idea

Functions let programs reuse code, but the hardware has only one set of registers. A **calling convention** is the agreement that makes calls work: where arguments and results go, how to return, and which registers a function may overwrite. The **stack**, a region of memory managed through the stack pointer, holds whatever must survive a call.

## Calling and returning

```asm
      jal  ra, square    # call: ra = PC + 4, jump to square
      ...                # execution continues here afterwards
square:
      mul  a0, a0, a0    # result in a0
      jalr x0, 0(ra)     # return (pseudo: ret)
```

`jal` saves the **return address** (the address of the next instruction, PC + 4) in `ra` and jumps. `jalr x0, 0(ra)` jumps back. Arguments go in `a0`–`a7`, results come back in `a0` (and `a1`).

## Who saves what

- **Callee-saved** (`s0`–`s11`, `sp`): a function that uses them must restore their old values before returning.
- **Caller-saved** (`t0`–`t6`, `a0`–`a7`, `ra`): a called function may overwrite them, so a caller that still needs them must save them itself.

## The stack

The stack grows **downward** from high addresses; `sp` points to its top (the last used word). A function's **stack frame** holds saved registers and local data:

```asm
func: addi sp, sp, -8     # make room for 2 words
      sw   ra, 4(sp)      # save return address
      sw   s0, 0(sp)      # save s0 (callee-saved)
      ...                 # body may call other functions
      lw   s0, 0(sp)      # restore
      lw   ra, 4(sp)
      addi sp, sp, 8      # pop the frame
      ret
```

A **leaf** function (one that calls nothing) and uses only temporaries may need no frame at all. A non-leaf function must save `ra`, because its own `jal` will overwrite it.

## Recursion

Each recursive call pushes a new frame, so the stack depth grows with the recursion depth: `factorial(n)` with a 16-byte frame uses about $16n$ bytes. Too deep a recursion exhausts the stack: a **stack overflow**.

## Memory layout

From low to high addresses: **text** (code), static **data**, the **heap** (growing upward, for `malloc`/`new`), free space, and the **stack** (growing downward).

## Worked example

`sp = 0x7FFF0000`. A function allocates a 16-byte frame: `sp` becomes `0x7FFEFFF0`, and `sw ra, 12(sp)` stores at `0x7FFEFFFC`. After four nested calls of such functions, the stack holds $4 \times 16 = 64$ bytes of frames.

## Recap

- `jal ra, f` (ra = PC + 4), return with `jalr x0, 0(ra)`.
- Arguments a0–a7, result a0; s-registers callee-saved, t- and a-registers caller-saved.
- Stack grows down; frame = saved ra, saved s-registers, locals; non-leaf functions save ra.
- Recursion depth × frame size = stack use; text, data, heap, stack.

## Check yourself

### What does `jal ra, f` store in ra?
- [x] The address of the instruction after the jal (PC + 4)
- [ ] The address of f
- [ ] The value of a0
Why: That's where the function returns to.

### Which registers must a function restore before returning?
- [ ] t0–t6
- [x] s0–s11 and sp
- [ ] a0–a7
Why: They are callee-saved.

### Which way does the RISC-V stack grow?
- [ ] Upward, to higher addresses
- [x] Downward, to lower addresses
- [ ] It doesn't move
Why: Allocating a frame subtracts from sp.

## Final test

### `sp = [[sp0]]`. A function runs `addi sp, sp, -[[4*k]]` and then `sw ra, [[4*j]](sp)`. At what address is ra stored?
Given: sp0 = one of 8192, 16384, 40000, 65536; k = 2..8; j = 0..7
Require: j < k
- [x] [[sp0 - 4*k + 4*j]]
- [ ] [[sp0 + 4*j]]
- [ ] [[sp0 - 4*j]]
- [ ] [[sp0 - 4*k - 4*j]]
Why: New sp = $[[sp0]] - [[4*k]] = [[sp0 - 4*k]]$; the store adds the offset [[4*j]].

### A `jal ra, func` instruction is at address [[pc]]. What value does ra hold when func starts, and where does `ret` jump?
Given: pc = 1024..8188
Require: pc % 4 == 0
- [x] [[pc + 4]], to [[pc + 4]]
- [ ] [[pc]], to [[pc]]
- [ ] [[pc + 4]], to [[pc]]
- [ ] [[pc + 8]], to [[pc + 8]]
Why: jal saves the address of the next instruction, $[[pc]] + 4$, so execution resumes right after the call.

### A recursive function uses a [[f]]-byte stack frame. It is called with [[pick(t, "factorial(" + n + "), which recurses down to factorial(1)", "a list of " + n + " nodes, recursing once per node and once more for the empty list")]]. About how many bytes of stack do its frames use at the deepest point?
Given: t = 0..1; f = one of 8, 16, 24, 32, 48; n = 5..40
- [x] [[f*(n + t)]]
- [ ] [[f]]
- [ ] [[f*n*n]]
- [ ] [[f + n]]
Why: [[n + t]] calls are active at once, each with its own [[f]]-byte frame: [[f*(n + t)]] bytes.

### Function `f` uses register `[[pick(t, "s1", "t2", "a0", "s4", "t5", "ra")]]` and calls another function. [[pick(u, "Who is responsible for preserving its value across the call to f?", "Is f allowed to change it without restoring it?")]]
Given: t = 0..5; u = 0..1; L = pick(t, 0, 1, 1, 0, 1, 2)
- [x] [[pick(u, pick(L, "f itself (callee-saved): it must restore it before returning", "The caller of f (caller-saved), if it still needs the value", "f must save it before its own calls, because those calls overwrite it"), pick(L, "No: it is callee-saved, so f must restore it", "Yes: it is caller-saved", "Only if it saves it first: f's own jal overwrites it, so f must save and restore it to return correctly"))]]
- [ ] [[pick(u, pick((L + 1) % 3, "f itself (callee-saved): it must restore it before returning", "The caller of f (caller-saved), if it still needs the value", "f must save it before its own calls, because those calls overwrite it"), pick((L + 1) % 3, "No: it is callee-saved, so f must restore it", "Yes: it is caller-saved", "Only if it saves it first: f's own jal overwrites it, so f must save and restore it to return correctly"))]]
- [ ] [[pick(u, pick((L + 2) % 3, "f itself (callee-saved): it must restore it before returning", "The caller of f (caller-saved), if it still needs the value", "f must save it before its own calls, because those calls overwrite it"), pick((L + 2) % 3, "No: it is callee-saved, so f must restore it", "Yes: it is caller-saved", "Only if it saves it first: f's own jal overwrites it, so f must save and restore it to return correctly"))]]
- [ ] [[pick(u, "Nobody; registers keep their values automatically", "It depends on the clock speed")]]
Why: s-registers are callee-saved; t- and a-registers are caller-saved; ra is overwritten by every call, so non-leaf functions save it.

### A function saves ra and [[s]] s-registers and keeps [[l]] local words on the stack. The frame size must be a multiple of 16 bytes. How large is the frame?
Given: s = 0..6; l = 0..6
- [x] [[16*ceil(4*(1 + s + l)/16)]] bytes
- [ ] [[4*(1 + s + l)]] bytes
- [ ] [[4*(s + l)]] bytes
- [ ] [[16*(1 + s + l)]] bytes
Why: $4 \times (1 + [[s]] + [[l]]) = [[4*(1 + s + l)]]$ bytes, rounded up to a multiple of 16: [[16*ceil(4*(1 + s + l)/16)]].

### Why must a non-leaf function save ra?
- [ ] ra is callee-saved by law
- [x] Its own jal will overwrite ra, losing its return address
- [ ] ra holds the stack pointer
- [ ] It doesn't need to
Why: A leaf function can leave ra alone.

### Where are function arguments passed in RISC-V?
- [x] In a0–a7 (extra ones on the stack)
- [ ] Always on the stack
- [ ] In s0–s11
- [ ] In the PC
Why: Registers are much faster than memory.

### What is a stack overflow?
- [ ] Too many registers
- [x] The stack grows past its allocated region, e.g. from very deep recursion
- [ ] A full heap
- [ ] An arithmetic overflow
Why: Each active call holds a frame.

### Where does the heap sit relative to the stack?
- [ ] Inside the stack
- [x] Below it, growing upward towards the stack, which grows downward
- [ ] Above the stack, growing upward
- [ ] In the registers
Why: They share the free space in between.

### What does `ret` stand for?
- [ ] `jal ra, 0`
- [x] `jalr x0, 0(ra)`
- [ ] `addi sp, sp, 4`
- [ ] `lw ra, 0(sp)`
Why: Jump to ra without saving a new link.

### What is a leaf function?
- [ ] A function with no arguments
- [x] A function that doesn't call any other function
- [ ] A recursive function
- [ ] The main function
Why: It may not need a stack frame at all.

### Why are calling conventions needed?
- [ ] For speed only
- [x] So separately written or compiled functions agree on where values go and which registers survive calls
- [ ] To make assembly harder
- [ ] They are only for recursion
Why: Libraries and compilers rely on them.

### Which register holds a function's return value?
- [ ] ra
- [ ] sp
- [x] a0
- [ ] s0
Why: a1 is used too for 64-bit results on RV32.

### What happens to sp when a function returns properly?
- [ ] It keeps the lower value
- [x] It is restored to its value at the call
- [ ] It is set to 0
- [ ] It points to the heap
Why: Every allocation is matched by a deallocation.

### Where is program code stored in memory?
- [ ] In the stack
- [x] In the text segment, at low addresses
- [ ] In the heap
- [ ] In the registers
Why: Then static data, heap and stack.
