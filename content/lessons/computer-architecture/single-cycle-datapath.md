---
title: The single-cycle processor
word: datapath
week: 10
topic: Datapath components, control signals and the single-cycle RISC-V processor
tier: full
minutes: 6
---
## Core idea

A processor has two halves. The **datapath** holds and moves data: the program counter, memories, the register file, the ALU and the multiplexers between them. The **control unit** reads each instruction's opcode and sets the **control signals** that tell the datapath what to do. In a **single-cycle** processor every instruction completes in exactly one (long) clock cycle, so CPI = 1.

## Datapath components

- **PC**: a register holding the current instruction's address.
- **Instruction memory**: outputs the 32-bit instruction at the PC.
- **Register file**: two read ports (rs1, rs2) and one write port (rd), written at the clock edge.
- **Immediate generator**: extracts and sign-extends the immediate for each format.
- **ALU**: computes results, addresses and comparisons.
- **Data memory**: read by loads, written by stores.
- An adder computes **PC + 4**; another computes the **branch target** PC + immediate.

## Following one instruction

`lw x5, 8(x6)` uses the longest path: fetch the instruction → read x6 → ALU adds 8 → read data memory → write x5. `add` skips data memory; `sw` reads two registers and writes memory but no register; `beq` subtracts in the ALU and, if Zero, loads the branch target into the PC.

## Control signals

| Signal | Meaning when 1 |
|---|---|
| RegWrite | write the result into rd |
| ALUSrc | ALU's second operand is the immediate (0: rs2) |
| MemWrite | write data memory |
| MemRead / ResultSrc | the value written to rd comes from memory (not the ALU) |
| Branch | the instruction may change the PC to the branch target |

| Instruction | RegWrite | ALUSrc | MemWrite | Result from memory | Branch |
|---|---|---|---|---|---|
| R-type (`add`) | 1 | 0 | 0 | 0 | 0 |
| `lw` | 1 | 1 | 0 | 1 | 0 |
| `sw` | 0 | 1 | 1 | X | 0 |
| `beq` | 0 | 0 | 0 | X | 1 |
| `addi` | 1 | 1 | 0 | 0 | 0 |

X = don't care. A second-level **ALU decoder** uses funct3/funct7 to choose the ALU operation.

## Timing

The clock period must fit the **slowest instruction**, usually `lw`:

$$T_c = t_{pcq} + t_{imem} + t_{regread} + t_{ALU} + t_{dmem} + t_{mux} + t_{setup}$$

Every instruction pays this, even fast ones, which wastes time; pipelining (week 11) fixes this.

## Worked example

Delays: instruction memory 200 ps, register read 100 ps, ALU 120 ps, data memory 200 ps, mux 30 ps, register setup 20 ps, $t_{pcq}$ 30 ps. For `lw`: $30 + 200 + 100 + 120 + 200 + 30 + 20 = 700$ ps, so $f = 1.43$ GHz. A program of $10^9$ instructions takes $10^9 \times 700$ ps $= 0.7$ s.

## Recap

- Datapath (PC, memories, register file, immediate generator, ALU, muxes, adders) + control unit.
- Single-cycle: CPI = 1, clock period set by `lw`.
- Control signals RegWrite, ALUSrc, MemWrite, result source, Branch; ALU decoder.
- Branch: PC = PC + imm if taken, else PC + 4.

## Check yourself

### What is the CPI of a single-cycle processor?
- [x] 1
- [ ] 5
- [ ] It depends on the instruction
Why: Every instruction takes one cycle.

### Which instruction usually sets the single-cycle clock period?
- [ ] add
- [x] lw
- [ ] beq
Why: It uses instruction memory, registers, ALU and data memory in series.

### What does the ALUSrc control signal select?
- [ ] The destination register
- [x] Whether the ALU's second operand is rs2 or the immediate
- [ ] Whether memory is written
Why: addi, lw and sw use the immediate.

## Final test

### Component delays: $t_{pcq} = [[q]]$, instruction memory [[im]], register read [[rr]], ALU [[al]], data memory [[dm]], mux [[mx]], register setup [[su]] (all ps). What is the single-cycle clock period, set by `lw`?
Given: q = 20..50; im = 150..300; rr = 80..150; al = 100..200; dm = 150..350; mx = 20..40; su = 15..30
- [x] [[q + im + rr + al + dm + mx + su]] ps
- [ ] [[q + im + rr + al + mx + su]] ps
- [ ] [[max(im, max(rr, max(al, dm)))]] ps
- [ ] [[q + im + rr + al + dm]] ps
Why: lw passes through every unit in series: $[[q]] + [[im]] + [[rr]] + [[al]] + [[dm]] + [[mx]] + [[su]] = [[q + im + rr + al + dm + mx + su]]$ ps.

### What are the control signals (RegWrite, ALUSrc, MemWrite) for `[[pick(t, "add x5, x6, x7", "lw x5, 8(x6)", "sw x5, 8(x6)", "beq x5, x6, L", "addi x5, x6, 3", "sub x5, x6, x7")]]`?
Given: t = 0..5; L = pick(t, 0, 1, 2, 3, 1, 0)
- [x] [[pick(L, "1, 0, 0", "1, 1, 0", "0, 1, 1", "0, 0, 0")]]
- [ ] [[pick((L + 1) % 4, "1, 0, 0", "1, 1, 0", "0, 1, 1", "0, 0, 0")]]
- [ ] [[pick((L + 2) % 4, "1, 0, 0", "1, 1, 0", "0, 1, 1", "0, 0, 0")]]
- [ ] [[pick((L + 3) % 4, "1, 0, 0", "1, 1, 0", "0, 1, 1", "0, 0, 0")]]
Why: R-type writes a register from two registers; lw and addi write a register using the immediate; sw writes memory using the immediate; beq writes nothing.

### `[[pick(t, "beq", "bne", "blt")]] x5, x6, L` is at address [[pc]], and L is [[off]] bytes away (PC-relative). x5 = [[a]], x6 = [[b]]. What is the next PC?
Given: t = 0..2; pc = 1000..5000; off = -64..128; a = -5..5; b = -5..5; tk = pick(t, if(a == b, 1, 0), if(a != b, 1, 0), if(a < b, 1, 0))
Require: pc % 4 == 0 and off % 4 == 0 and off != 0 and off != 4
- [x] [[if(tk == 1, pc + off, pc + 4)]]
- [ ] [[if(tk == 1, pc + 4, pc + off)]]
- [ ] [[pc + off + 4]]
- [ ] [[pc]]
Why: The branch is [[if(tk == 1, "taken: PC + offset = " + (pc + off), "not taken: PC + 4 = " + (pc + 4))]].

### A single-cycle processor has a [[tc]] ps clock period. How long does a program of [[n]] million instructions take?
Given: tc = one of 500, 600, 700, 800, 1000; n = 10..900
- [x] [[n*tc/1000]] ms
- [ ] [[n*tc]] ms
- [ ] [[round(1000*n/tc, 3)]] ms
- [ ] [[n*tc/200]] ms
Why: CPI = 1, so time = $[[n]] \times 10^6 \times [[tc]] \times 10^{-12}$ s = [[n*tc/1000]] ms.

### Which datapath unit does `[[pick(t, "sw", "add", "beq", "lw")]]` [[pick(t, "not use", "not use", "not write to", "use that add doesn't")]]?
Given: t = 0..3
- [x] [[pick(t, "Register file write port", "Data memory", "Register file or data memory", "Data memory")]]
- [ ] [[pick(t, "ALU", "ALU", "ALU", "Register file")]]
- [ ] [[pick(t, "Data memory", "Register file read ports", "PC", "Instruction memory")]]
- [ ] [[pick(t, "Instruction memory", "Instruction memory", "Instruction memory", "ALU")]]
Why: sw writes memory but no register; add never touches data memory; beq only compares and maybe changes the PC; lw reads data memory.

### What does the control unit do?
- [ ] Stores data
- [x] Decodes the opcode and sets the control signals for the datapath
- [ ] Adds numbers
- [ ] Fetches data from disk
Why: It decides what each multiplexer and enable does.

### Why is a single-cycle design inefficient?
- [x] Every instruction takes as long as the slowest one
- [ ] It has too many cycles per instruction
- [ ] It can't execute branches
- [ ] It needs two memories
Why: Fast instructions like add waste most of the cycle.

### What does the immediate generator do?
- [ ] Generates random numbers
- [x] Extracts the immediate bits for the instruction's format and sign-extends them to 32 bits
- [ ] Computes PC + 4
- [ ] Chooses the ALU operation
Why: Each format places immediate bits differently.

### How many register-file ports does the datapath need?
- [ ] One
- [x] Two read ports and one write port
- [ ] Three write ports
- [ ] None
Why: R-type reads two sources and writes one destination.

### Why does the single-cycle design use separate instruction and data memories?
- [ ] To store more programs
- [x] lw needs to read an instruction and data in the same cycle
- [ ] Data memory is faster
- [ ] RISC-V requires it
Why: One memory can't serve both in one cycle.

### What does the RegWrite signal do?
- [ ] Reads a register
- [x] Enables writing the result into the destination register rd
- [ ] Writes data memory
- [ ] Selects the immediate
Why: It's 0 for sw and beq.

### What does the ALU do for a `beq`?
- [ ] Adds the immediate to rs1
- [x] Subtracts rs2 from rs1 so the Zero flag shows if they're equal
- [ ] Nothing
- [ ] Multiplies them
Why: A separate adder computes the branch target.

### What is the next PC for most instructions?
- [x] PC + 4
- [ ] PC + 1
- [ ] PC + 32
- [ ] 0
Why: Instructions are 4 bytes long.

### What does the ALU decoder use besides ALUOp?
- [ ] The PC
- [x] The instruction's funct3 and funct7 fields
- [ ] The data memory
- [ ] The immediate
Why: They distinguish add, sub, and, or, slt…

### What is a datapath?
- [ ] The control unit
- [x] The hardware units and connections that store and process data
- [ ] A software library
- [ ] A cache
Why: Control tells it what to do each cycle.
