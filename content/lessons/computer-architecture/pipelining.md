---
title: Pipelining
word: pipeline
week: 11
topic: The five-stage pipeline, data and control hazards, forwarding, stalls and branch prediction
tier: hard
minutes: 8
---
## Core idea

A laundry with a washer, a dryer and a folding table doesn't wait for one load to be folded before washing the next. **Pipelining** does the same with instructions: the datapath is split into stages separated by **pipeline registers**, and a new instruction enters every cycle. Each instruction still takes several cycles (**latency**), but one finishes every cycle (**throughput**), and the clock can be much faster because each stage is short.

## The five stages

1. **IF**: fetch the instruction, PC + 4.
2. **ID**: decode, read registers.
3. **EX**: ALU operation or address calculation.
4. **MEM**: data memory access.
5. **WB**: write the result back to the register file.

The clock period is set by the slowest stage plus the pipeline-register overhead. With $k$ stages, $n$ instructions take $k + n - 1$ cycles: $k$ to fill the pipeline, then one per instruction. For large $n$ the ideal CPI approaches 1, and the speedup over single-cycle approaches the ratio of the clock periods (at most about $k$).

## Hazards

A **hazard** prevents the next instruction from proceeding in the next cycle.

- **Structural**: two instructions need the same hardware at once (avoided by separate instruction and data memories).
- **Data**: an instruction needs a result that isn't written back yet (**read after write**): `add x5, x1, x2` then `sub x6, x5, x3`.
- **Control**: the next instruction to fetch depends on a branch not yet resolved.

## Forwarding and stalls

**Forwarding** (bypassing) sends a result directly from the EX/MEM or MEM/WB pipeline register to the ALU input of a later instruction, so most RAW hazards cost nothing. A **load-use** hazard is different: `lw x5, 0(x1)` followed immediately by `add x6, x5, x2`. The loaded value appears only at the end of MEM, too late for the next instruction's EX, so the hardware must **stall** one cycle (insert a **bubble**) even with forwarding. Compilers reorder instructions to fill such slots.

## Control hazards and branch prediction

If branches are resolved in EX, a wrongly fetched path costs about 2 cycles (the **misprediction penalty**). Waiting at every branch would be slow, so processors **predict**: static "not taken", or **dynamic** prediction with a **branch history table** of 2-bit saturating counters, which change their prediction only after two wrong guesses in a row and are often right more than 90 % of the time. Mispredicted instructions are **flushed**. Effective CPI:

$$CPI = 1 + \text{(stalls per instruction)} = 1 + f_{branch} \times r_{miss} \times \text{penalty} + f_{load\text{-}use} \times 1$$

## Worked example

Stages of 200, 150, 200, 250 and 150 ps plus 20 ps register overhead: the clock period is $250 + 20 = 270$ ps. For $10^6$ instructions, $(5 + 10^6 - 1) \times 270$ ps ≈ 0.27 ms; single-cycle at 950 ps needs 0.95 ms, so the speedup is about 3.5. With 20 % branches, 10 % mispredicted, 2-cycle penalty: CPI $= 1 + 0.2 \times 0.1 \times 2 = 1.04$.

## Recap

- IF, ID, EX, MEM, WB; latency vs throughput; $k + n - 1$ cycles.
- Clock = slowest stage + register overhead.
- Structural, data (RAW) and control hazards.
- Forwarding removes most data stalls; load-use still costs 1 bubble.
- Branch prediction (2-bit counters), flushes, misprediction penalty; CPI $= 1 +$ stalls.

## Check yourself

### What does pipelining improve?
- [ ] The latency of each instruction
- [x] Throughput: how many instructions finish per unit time
- [ ] The number of instructions in a program
Why: Each instruction still passes through every stage.

### Which hazard still needs a stall even with forwarding?
- [ ] Any add followed by sub
- [x] A load immediately followed by an instruction using the loaded value
- [ ] A structural hazard with separate memories
Why: The data is available only after MEM.

### What happens to instructions fetched after a mispredicted branch?
- [ ] They complete normally
- [x] They are flushed (turned into bubbles)
- [ ] They are executed twice
Why: Their results must not be written.

## Final test

### A [[k]]-stage pipeline with a [[t]] ps clock runs [[n]] instructions with no stalls. How long does it take?
Given: k = one of 4, 5, 6, 8; t = one of 200, 250, 300, 400; n = 10..200
- [x] [[(k + n - 1)*t]] ps
- [ ] [[n*t]] ps
- [ ] [[k*n*t]] ps
- [ ] [[(k + n)*t]] ps
Why: $k$ cycles to fill, then one instruction per cycle: $([[k]] + [[n]] - 1) \times [[t]] = [[(k + n - 1)*t]]$ ps.

### Stage delays are IF [[s1]], ID [[s2]], EX [[s3]], MEM [[s4]], WB [[s5]] ps, and each pipeline register adds [[r]] ps. What is the pipelined clock period[[pick(t, "", ", and the speedup over a single-cycle design (period = sum of the stages) for a very long program")]]?
Given: t = 0..1; s1 = 150..300; s2 = 100..200; s3 = 150..300; s4 = 150..350; s5 = 80..150; r = 10..30
- [x] [[max(max(s1, s2), max(max(s3, s4), s5)) + r]] ps[[pick(t, "", ", speedup " + round((s1 + s2 + s3 + s4 + s5)/(max(max(s1, s2), max(max(s3, s4), s5)) + r), 3))]]
- [ ] [[round((s1 + s2 + s3 + s4 + s5)/5 + r, 1)]] ps[[pick(t, "", ", speedup 5")]]
- [ ] [[max(max(s1, s2), max(max(s3, s4), s5))]] ps[[pick(t, "", ", speedup " + round((s1 + s2 + s3 + s4 + s5)/max(max(s1, s2), max(max(s3, s4), s5)), 3))]]
- [ ] [[s1 + s2 + s3 + s4 + s5 + r]] ps[[pick(t, "", ", speedup 1")]]
Why: The slowest stage ([[max(max(s1, s2), max(max(s3, s4), s5))]] ps) plus register overhead sets the clock; single-cycle needs [[s1 + s2 + s3 + s4 + s5]] ps.

### Which hazard is this: [[pick(t, "add x5, x1, x2 followed by sub x6, x5, x3", "beq x1, x2, L: the next instruction is fetched before the branch is resolved", "lw x5, 0(x1) followed immediately by add x6, x5, x2", "a design with one shared memory where a load and an instruction fetch happen in the same cycle", "addi x7, x7, 1 followed by sw x7, 0(x2)", "a jalr whose target register is read in ID while the next instruction is already being fetched", "lw x3, 8(x4) followed by beq x3, x0, L", "two instructions needing the single ALU in the same cycle")]]?
Given: t = 0..7; L = pick(t, 0, 1, 2, 3, 0, 1, 2, 3)
- [x] [[pick(L, "Data hazard, solved by forwarding", "Control hazard", "Load-use data hazard: one stall even with forwarding", "Structural hazard")]]
- [ ] [[pick((L + 1) % 4, "Data hazard, solved by forwarding", "Control hazard", "Load-use data hazard: one stall even with forwarding", "Structural hazard")]]
- [ ] [[pick((L + 2) % 4, "Data hazard, solved by forwarding", "Control hazard", "Load-use data hazard: one stall even with forwarding", "Structural hazard")]]
- [ ] [[pick((L + 3) % 4, "Data hazard, solved by forwarding", "Control hazard", "Load-use data hazard: one stall even with forwarding", "Structural hazard")]]
Why: RAW dependences on ALU results are forwarded; loads are one cycle too late; branches and jumps cause control hazards; shared hardware causes structural hazards.

### A program on a 5-stage pipeline with forwarding has [[b]] % branches, of which [[m]] % are mispredicted with a [[p]]-cycle penalty, and [[l]] % of instructions cause a 1-cycle load-use stall. What is the CPI?
Given: b = 10..25; m = 5..30; p = 1..3; l = 0..20
- [x] [[round(1 + b/100*m/100*p + l/100, 4)]]
- [ ] [[round(1 + b/100*p + l/100, 4)]]
- [ ] [[round(b/100*m/100*p + l/100, 4)]]
- [ ] [[round(1 + b/100*m/100 + l/100*p, 4)]]
Why: $CPI = 1 + [[b/100]] \times [[m/100]] \times [[p]] + [[l/100]] = [[round(1 + b/100*m/100*p + l/100, 4)]]$.

### A 5-stage pipeline with forwarding runs [[n]] instructions that contain [[s]] load-use pairs (each needing one bubble) and [[f]] mispredicted branches (each flushing [[p]] instructions). How many cycles does it take?
Given: n = 20..200; s = 0..10; f = 0..8; p = 1..3
Require: s + f > 0
- [x] [[n + 4 + s + f*p]]
- [ ] [[n + s + f*p]]
- [ ] [[n + 4]]
- [ ] [[5*n + s + f*p]]
Why: $(5 + [[n]] - 1) + [[s]] + [[f]] \times [[p]] = [[n + 4 + s + f*p]]$: fill time, one cycle per instruction, plus every bubble.

### A 2-bit branch predictor is in state "[[pick(t, "strongly taken", "weakly taken", "weakly not taken", "strongly not taken")]]". The branch is [[pick(o, "taken", "not taken")]]. What does the predictor predict this time, and what is its next state?
Given: t = 0..3; o = 0..1; ns = if(o == 0, max(0, t - 1), min(3, t + 1))
- [x] Predicts [[if(t <= 1, "taken", "not taken")]]; next state [[pick(ns, "strongly taken", "weakly taken", "weakly not taken", "strongly not taken")]]
- [ ] Predicts [[if(t <= 1, "not taken", "taken")]]; next state [[pick(ns, "strongly taken", "weakly taken", "weakly not taken", "strongly not taken")]]
- [ ] Predicts [[if(t <= 1, "taken", "not taken")]]; next state [[pick(3 - ns, "strongly taken", "weakly taken", "weakly not taken", "strongly not taken")]]
- [ ] Predicts [[if(t <= 1, "taken", "not taken")]]; next state [[pick((ns + 2) % 4, "strongly taken", "weakly taken", "weakly not taken", "strongly not taken")]]
Why: The two "taken" states predict taken. Each outcome moves the counter one step towards it, so one surprise doesn't flip a strong prediction.

### What is the difference between latency and throughput?
- [x] Latency is the time for one instruction; throughput is instructions completed per unit time
- [ ] They are the same
- [ ] Latency is per program, throughput per instruction
- [ ] Throughput only matters for memory
Why: Pipelining improves throughput, not latency.

### What does forwarding do?
- [ ] Skips instructions
- [x] Feeds a result from a later pipeline register straight to the ALU input that needs it
- [ ] Writes registers twice
- [ ] Predicts branches
Why: It avoids waiting for write-back.

### Why can't pipeline speedup reach the number of stages exactly?
- [ ] Stages are always equal
- [x] Stages are unbalanced, pipeline registers add overhead, and hazards cause stalls
- [ ] Pipelines can't overlap instructions
- [ ] Clock rates can't change
Why: The slowest stage sets the clock.

### How can a compiler reduce load-use stalls?
- [ ] By removing loads
- [x] By reordering independent instructions into the slot after the load
- [ ] By adding more branches
- [ ] By using fewer registers
Why: The hardware then needn't insert a bubble.

### What is a bubble?
- [ ] A cache miss
- [x] A no-op inserted into the pipeline during a stall
- [ ] A type of branch
- [ ] An overflow
Why: It does nothing, keeping later stages busy safely.

### Why do processors predict branches instead of always waiting?
- [ ] Waiting is impossible
- [x] Waiting would cost cycles at every branch; good predictors are usually right
- [ ] Prediction removes data hazards
- [ ] Branches are rare
Why: About 1 in 5 instructions is a branch.

### What is a structural hazard?
- [x] Two instructions need the same hardware resource in the same cycle
- [ ] A missing register
- [ ] A branch to a wrong address
- [ ] A cache too small
Why: Separate instruction and data memories avoid the classic one.

### Why do deeper pipelines have bigger branch penalties?
- [ ] They have fewer stages
- [x] Branches are resolved later, so more wrongly fetched instructions must be flushed
- [ ] They don't predict branches
- [ ] Their clocks are slower
Why: That's one reason pipeline depth stopped growing.
