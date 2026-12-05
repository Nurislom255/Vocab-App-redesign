---
title: Instruction set architecture
word: instruction set
week: 6
topic: RISC-V registers, instructions, instruction formats and addressing modes
tier: full
minutes: 6
---
## Core idea

The **instruction set architecture (ISA)** is the contract between software and hardware: the instructions a processor understands, the registers it has, and how instructions are encoded in bits. Compilers target the ISA; chip designers implement it however they like. **RISC-V** is a modern, open ISA in the **RISC** (reduced instruction set computer) tradition: few, simple, regular instructions that are easy to pipeline. x86, in contrast, is **CISC**, with many complex, variable-length instructions.

## Registers

RV32I has 32 general-purpose 32-bit registers, `x0`–`x31`. `x0` (`zero`) always reads 0, and writes to it are ignored. Others have conventional names: `ra` (x1, return address), `sp` (x2, stack pointer), `a0`–`a7` (arguments and results), `t0`–`t6` (temporaries), `s0`–`s11` (saved). Arithmetic works only on registers: memory is reached only by **loads** and **stores** (a **load/store architecture**).

## Common instructions

| Instruction | Meaning |
|---|---|
| `add rd, rs1, rs2` / `sub` | rd = rs1 ± rs2 |
| `addi rd, rs1, imm` | rd = rs1 + imm |
| `and`, `or`, `xor`, `andi`… | bitwise logic |
| `slli rd, rs1, n` | shift left by n (× $2^n$) |
| `lw rd, off(rs1)` | load word from address rs1 + off |
| `sw rs2, off(rs1)` | store word to address rs1 + off |
| `beq`/`bne`/`blt rs1, rs2, label` | branch if =, ≠, < |
| `jal rd, label` | jump and link (call) |
| `lui rd, imm` | load upper 20 bits |

## Instruction formats

Every RV32I instruction is 32 bits. Six formats keep fields in the same places where possible:

- **R-type** (register): `funct7 | rs2 | rs1 | funct3 | rd | opcode` = 7 + 5 + 5 + 3 + 5 + 7 bits. E.g. `add`.
- **I-type** (immediate): 12-bit immediate replaces funct7 and rs2. E.g. `addi`, `lw`, `jalr`.
- **S-type** (store): 12-bit immediate split around rs2 and rs1; no rd. E.g. `sw`.
- **B-type** (branch): like S, immediate is a branch offset in multiples of 2 bytes.
- **U-type** (upper immediate) and **J-type** (jump): 20-bit immediates. E.g. `lui`, `jal`.

Register fields are 5 bits because $2^5 = 32$ registers. A 12-bit signed immediate ranges from $-2048$ to $2047$.

## Addressing modes

RISC-V keeps few: **register** (`add`), **immediate** (`addi`), **base + offset** (`lw x5, 8(x6)` reads address x6 + 8), and **PC-relative** (branches and `jal` jump to PC + offset). Memory is **byte-addressed**, so consecutive 32-bit words are 4 bytes apart, and RISC-V is **little-endian**.

## Worked example

`x6 = 1000`. `lw x5, 12(x6)` loads the word at address 1012. `addi x7, x0, -5` sets x7 = −5 (I-type). `add x8, x5, x7` is R-type: opcode 0110011, rd = 8, rs1 = 5, rs2 = 7.

## Recap

- ISA = instructions, registers, encodings; RISC vs CISC.
- 32 registers, x0 = 0; load/store architecture.
- R, I, S, B, U, J formats, all 32 bits; 5-bit register fields; 12-bit immediates.
- Register, immediate, base + offset, PC-relative addressing; byte addresses, words 4 bytes apart.

## Check yourself

### What does register x0 always contain?
- [x] 0
- [ ] The return address
- [ ] The stack pointer
Why: Writes to it are ignored.

### Why are register fields 5 bits wide?
- [ ] Instructions are 5 bytes
- [x] 5 bits can name 32 registers
- [ ] RISC-V has 5 formats
Why: $2^5 = 32$.

### What does "load/store architecture" mean?
- [x] Only load and store instructions access memory; arithmetic uses registers
- [ ] Every instruction can access memory
- [ ] The CPU has no registers
Why: It keeps instructions simple and regular.

## Final test

### Which RISC-V format does `[[pick(t, "add x5, x6, x7", "addi x5, x6, 10", "sw x5, 8(x6)", "beq x5, x6, loop", "lui x5, 0x12345", "jal ra, func", "lw x5, 4(x2)", "sub x10, x11, x12")]]` use?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 4, 5, 1, 0)
- [x] [[pick(L, "R-type", "I-type", "S-type", "B-type", "U-type", "J-type")]]
- [ ] [[pick((L + 1) % 6, "R-type", "I-type", "S-type", "B-type", "U-type", "J-type")]]
- [ ] [[pick((L + 2) % 6, "R-type", "I-type", "S-type", "B-type", "U-type", "J-type")]]
- [ ] [[pick((L + 4) % 6, "R-type", "I-type", "S-type", "B-type", "U-type", "J-type")]]
Why: Register–register ops are R; immediates and loads are I; stores S; branches B; lui U; jal J.

### `x6 = [[b]]`. What address does `[[pick(t, "lw x5", "sw x5", "lh x5", "lbu x5")]], [[off]](x6)` access?
Given: t = 0..3; b = 1000..9000; off = -64..256
Require: off % 4 == 0 and off != 0 and b % 4 == 0
- [x] [[b + off]]
- [ ] [[b + 4*off]]
- [ ] [[b]]
- [ ] [[off]]
Why: Base + offset: $[[b]] + ([[off]]) = [[b + off]]$. The offset is already in bytes.

### A RISC-V instruction field holds a [[n]]-bit signed (two's complement) immediate. What range of values can it hold?
Given: n = one of 5, 8, 12, 13, 20
- [x] [[-(2^(n - 1))]] to [[2^(n - 1) - 1]]
- [ ] 0 to [[2^n - 1]]
- [ ] [[-(2^n)]] to [[2^n - 1]]
- [ ] [[-(2^(n - 1) - 1)]] to [[2^(n - 1)]]
Why: $-2^{[[n - 1]]}$ to $2^{[[n - 1]]} - 1$.

### Registers hold x5 = [[a]] and x6 = [[b]]. What is in x7 after `[[pick(t, "add x7, x5, x6", "sub x7, x5, x6", "addi x7, x5, " + c, "slli x7, x5, " + k, "add x7, x0, x6", "addi x7, x0, " + c)]]`?
Given: t = 0..5; a = -50..100; b = -50..100; c = -100..100; k = 1..4
Require: a != 0 and b != 0 and c != 0 and a != b
- [x] [[pick(t, a + b, a - b, a + c, a*2^k, b, c)]]
- [ ] [[pick(t, a - b, b - a, a - c, a*k, a + b, c + 1)]]
- [ ] [[pick(t, a*b, a + b, c, a + k, 0, a + c)]]
- [ ] [[pick(t, b - a, a*b, a*c, a*2^(k + 1), a, 0)]]
Why: [[pick(t, "x7 = x5 + x6.", "x7 = x5 − x6.", "x7 = x5 + immediate.", "Shifting left by " + k + " multiplies by 2^" + k + ".", "x0 is always 0, so x7 = 0 + x6.", "x0 is always 0, so x7 = 0 + immediate.")]]

### An R-type instruction has fields funct7 (7 bits), rs2, rs1, funct3 (3 bits), rd and opcode (7 bits). If a hypothetical ISA had [[r]] registers instead of 32, how many bits would an R-type instruction need?
Given: r = one of 8, 16, 32, 64, 128; k = round(ln(r)/ln(2))
- [x] [[17 + 3*k]]
- [ ] [[17 + k]]
- [ ] [[17 + 3*r]]
- [ ] 32
Why: Each register field needs $\log_2 [[r]] = [[k]]$ bits, three of them: $7 + 3 + 7 + 3 \times [[k]] = [[17 + 3*k]]$.

### What is the difference between RISC and CISC?
- [ ] RISC has no registers
- [x] RISC uses few, simple, fixed-length instructions; CISC has many complex, variable-length ones
- [ ] CISC is always faster
- [ ] RISC can't do arithmetic
Why: RISC-V and ARM are RISC; x86 is CISC.

### How far apart are consecutive 32-bit words in memory?
- [ ] 1 byte
- [ ] 2 bytes
- [x] 4 bytes
- [ ] 32 bytes
Why: Memory is byte-addressed.

### What does "little-endian" mean?
- [x] The least significant byte of a word is stored at the lowest address
- [ ] Words are stored backwards bit by bit
- [ ] Only small numbers are allowed
- [ ] The most significant byte comes first
Why: RISC-V and x86 are little-endian.

### Why does `lui` exist?
- [ ] To load from memory
- [x] To build 32-bit constants: lui sets the upper 20 bits, then addi adds the lower 12
- [ ] To compare values
- [ ] To jump to a function
Why: A single instruction can't hold a 32-bit immediate.

### Which register conventionally holds the return address?
- [ ] sp
- [x] ra (x1)
- [ ] a0
- [ ] zero
Why: `jal ra, func` saves the return address there.

### What does PC-relative addressing mean?
- [ ] The address is in a register
- [x] The target is the current instruction's address plus an offset
- [ ] The address is always 0
- [ ] The PC is stored in memory
Why: Branches and jal use it, so code works wherever it's loaded.

### Why do RISC-V formats keep rs1, rs2 and rd in the same bit positions?
- [ ] To confuse programmers
- [x] So the hardware can read registers before fully decoding the instruction
- [ ] Because there are only two formats
- [ ] To save memory
Why: Regularity simplifies and speeds up the datapath.

### What is an ISA?
- [ ] A specific chip
- [x] The interface defining the instructions, registers and encodings software can use
- [ ] An operating system
- [ ] A compiler
Why: Many different processors can implement the same ISA.

### What does `addi x5, x5, -1` do?
- [ ] Sets x5 to −1
- [x] Decrements x5 by 1
- [ ] Compares x5 with −1
- [ ] Loads from address −1
Why: There's no separate subtract-immediate instruction.

### How long is every RV32I instruction?
- [ ] 8 bits
- [ ] 16 bits
- [x] 32 bits
- [ ] Variable
Why: Fixed length makes fetching and decoding simple.
