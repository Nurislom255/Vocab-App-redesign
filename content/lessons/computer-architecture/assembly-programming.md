---
title: Assembly programming
word: assembly
week: 7
topic: Arithmetic, branches, loops and arrays in RISC-V assembly
tier: full
minutes: 6
---
## Core idea

Every `if`, `for` and array access in a high-level language becomes a handful of simple instructions. Writing and reading **assembly** shows exactly what the processor does, why some code is fast, and how compilers work. In RISC-V, control flow is built from just two ideas: **conditional branches** and **jumps**.

## Arithmetic and constants

High-level `a = b + c - 7;` with a, b, c in `s0`, `s1`, `s2` becomes:

```asm
add  s0, s1, s2     # a = b + c
addi s0, s0, -7     # a = a - 7
```

Multiplying by a power of two is a shift: `slli t0, s1, 3` gives $8 \times$ s1. A full 32-bit constant takes `lui` plus `addi` (the assembler's `li` pseudo-instruction does this).

## Branches and if/else

Branches compare two registers: `beq`, `bne`, `blt`, `bge` (signed) and `bltu`, `bgeu` (unsigned). Compilers usually branch on the **opposite** condition to skip the then-part:

```asm
# if (a == b) c = 1; else c = 2;
      bne  s0, s1, else
      addi s2, x0, 1
      j    done          # pseudo for jal x0, done
else: addi s2, x0, 2
done:
```

## Loops

```asm
# sum = 0; for (i = 0; i < n; i++) sum += i;     (n in a0)
      addi t0, x0, 0     # i = 0
      addi t1, x0, 0     # sum = 0
loop: bge  t0, a0, end   # exit when i >= n
      add  t1, t1, t0    # sum += i
      addi t0, t0, 1     # i++
      j    loop
end:
```

This loop runs its body $n$ times; it executes 2 setup instructions, then 4 instructions per iteration, plus a final `bge` that exits: $4n + 3$ instructions in total.

## Arrays

An array of 32-bit integers starting at address `base` stores element `i` at $\text{base} + 4i$. To read `A[i]` with base in `s0` and i in `t0`:

```asm
slli t1, t0, 2       # t1 = i * 4
add  t1, s0, t1      # address of A[i]
lw   t2, 0(t1)       # t2 = A[i]
```

A constant index needs no arithmetic: `A[3]` is `lw t2, 12(s0)`. Bytes (`lb`, `lbu`, `sb`) use index × 1; 64-bit values use × 8.

## Worked example

Tracing the sum loop with $n = 4$: sum $= 0 + 1 + 2 + 3 = 6$, and it executes $4 \times 4 + 3 = 19$ instructions. With `s0 = 0x1000`, `A[5]` is at $0x1000 + 20 = 0x1014$.

## Recap

- Arithmetic on registers; shifts multiply by powers of 2; `li` = lui + addi.
- if/else: branch on the opposite condition; `j` to skip else.
- Loops: test, body, increment, jump back.
- `A[i]` at base + 4i: `slli`, `add`, `lw`.

## Check yourself

### Where is `A[i]` for an array of 32-bit integers?
- [ ] base + i
- [x] base + 4i
- [ ] base × i
Why: Each element takes 4 bytes.

### What does `slli t0, t1, 2` compute?
- [x] t1 × 4
- [ ] t1 + 2
- [ ] t1 / 4
Why: Shifting left by 2 multiplies by $2^2$.

### Why do compilers branch on the opposite condition in an if?
- [ ] It's faster to compare
- [x] So the then-part can follow directly and the branch skips it when the condition fails
- [ ] RISC-V has no beq
Why: It keeps code in source order.

## Final test

### An array of [[pick(t, "32-bit integers", "bytes", "64-bit integers", "32-bit integers")]] starts at address [[b]]. What is the address of element [[i]]?
Given: t = 0..3; b = 4096..8192; i = 1..40; sz = pick(t, 4, 1, 8, 4)
Require: b % 8 == 0
- [x] [[b + sz*i]]
- [ ] [[b + i]]
- [ ] [[b + sz*(i + 1)]]
- [ ] [[b + 4*sz*i]]
Why: Element $i$ is $i$ × [[sz]] bytes from the start: $[[b]] + [[sz]] \times [[i]] = [[b + sz*i]]$.

### This loop runs with a0 = [[n]]: `addi t0, x0, 0` / `addi t1, x0, 0` / `loop: bge t0, a0, end` / `add t1, t1, [[pick(t, "t0", "a0")]]` / `addi t0, t0, [[st]]` / `j loop` / `end:`. What is t1 at the end?
Given: t = 0..1; n = 3..12; st = 1..3; it = ceil(n/st)
- [x] [[pick(t, st*it*(it - 1)/2, n*it)]]
- [ ] [[pick(t, st*it*(it + 1)/2, n*(it + 1))]]
- [ ] [[pick(t, n*(n - 1)/2 + 1, n + it)]]
- [ ] [[pick(t, it, n*it - n)]]
Why: t0 takes the values 0, [[st]], … below [[n]]: [[it]] iterations. [[pick(t, "t1 adds each t0: " + st + " × (0 + 1 + … + " + (it - 1) + ") = " + (st*it*(it - 1)/2) + ".", "t1 adds " + n + " each time: " + n + " × " + it + " = " + (n*it) + ".")]]

### How many instructions does that loop structure (2 setup instructions; `bge`, `add`, `addi`, `j` per iteration; one final `bge`) execute for [[n]] iterations?
Given: n = 1..100
- [x] [[4*n + 3]]
- [ ] [[4*n]]
- [ ] [[4*n + 2]]
- [ ] [[6*n]]
Why: $2 + 4 \times [[n]] + 1 = [[4*n + 3]]$.

### With s0 = [[a]] and s1 = [[b]], this code runs: `[[pick(t, "blt", "bge", "beq", "bne")]] s0, s1, L1` / `addi s2, x0, 10` / `j done` / `L1: addi s2, x0, 20` / `done:`. What is s2?
Given: t = 0..3; a = -5..5; b = -5..5; tk = pick(t, if(a < b, 1, 0), if(a >= b, 1, 0), if(a == b, 1, 0), if(a != b, 1, 0))
- [x] [[if(tk == 1, 20, 10)]]
- [ ] [[if(tk == 1, 10, 20)]]
- [ ] 30
- [ ] 0
Why: The branch is [[if(tk == 1, "taken, jumping to L1", "not taken, so execution falls through and then jumps over L1")]].

### Which RISC-V sequence implements `[[pick(t, "if (a < b) x = 1;", "if (a != b) x = 1;", "if (a >= b) x = 1;", "if (a == b) x = 1;")]]` (a in s0, b in s1, x in s2)?
Given: t = 0..3
- [x] `[[pick(t, "bge", "beq", "blt", "bne")]] s0, s1, skip` then `addi s2, x0, 1` then `skip:`
- [ ] `[[pick(t, "blt", "bne", "bge", "beq")]] s0, s1, skip` then `addi s2, x0, 1` then `skip:`
- [ ] `[[pick(t, "bne", "blt", "beq", "bge")]] s0, s1, skip` then `addi s2, x0, 1` then `skip:`
- [ ] `addi s2, x0, 1` then `[[pick(t, "bge", "beq", "blt", "bne")]] s0, s1, skip` then `skip:`
Why: Branch over the assignment when the condition is false, i.e. on the opposite comparison.

### How do you load `A[3]` of a word array whose base is in s0?
- [x] `lw t0, 12(s0)`
- [ ] `lw t0, 3(s0)`
- [ ] `lw t0, 0(s3)`
- [ ] `add t0, s0, 3`
Why: $3 \times 4 = 12$ bytes.

### What does the pseudo-instruction `j label` stand for?
- [ ] beq x0, x0, label only
- [x] `jal x0, label`: jump without saving a return address
- [ ] jalr ra, 0(label)
- [ ] A conditional branch
Why: Writing the link to x0 discards it.

### What is the difference between `blt` and `bltu`?
- [ ] None
- [x] blt compares as signed numbers, bltu as unsigned
- [ ] bltu is faster
- [ ] blt only works with x0
Why: −1 is less than 1 signed, but 0xFFFFFFFF is huge unsigned.

### What does `li t0, 0x12345678` become?
- [ ] One addi
- [x] lui plus addi, because a 32-bit constant doesn't fit in one instruction
- [ ] A load from memory always
- [ ] Nothing; it's invalid
Why: lui sets the upper 20 bits.

### Why is shifting used instead of multiplying by 4?
- [ ] Multiply doesn't exist
- [x] A shift is simpler and faster than a general multiplication
- [ ] Shifts work on memory
- [ ] It gives a different result
Why: `slli x, y, 2` = y × 4.

### What is `lbu` for?
- [ ] Loading a word
- [x] Loading one byte and zero-extending it to 32 bits
- [ ] Storing a byte
- [ ] Branching
Why: `lb` sign-extends instead.

### How is a `while` loop usually structured in assembly?
- [ ] With no branches
- [x] A test that branches out when the condition fails, the body, and a jump back to the test
- [ ] As a function call
- [ ] With only one instruction
Why: Same as the for loop above without the counter.

### What happens to a value written to x0?
- [ ] It is stored normally
- [x] It is discarded; x0 always reads 0
- [ ] The processor halts
- [ ] It goes to memory
Why: Useful for "jump without link" and as a source of zero.

### What is a label in assembly?
- [ ] An instruction
- [x] A name for an address, used as a branch or jump target
- [ ] A register
- [ ] A comment
Why: The assembler turns it into an offset.

### How many bytes apart are elements of an array of 64-bit integers?
- [ ] 4
- [x] 8
- [ ] 1
- [ ] 64
Why: 64 bits = 8 bytes.
