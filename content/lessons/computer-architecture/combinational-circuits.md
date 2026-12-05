---
title: Combinational circuits
word: multiplexer
week: 3
topic: Adders, multiplexers, decoders and ALU design
tier: hard
minutes: 8
---
## Core idea

A **combinational circuit**'s outputs depend only on its current inputs, with no memory. From gates we build a handful of standard blocks (adders, multiplexers, decoders) and from those the **arithmetic logic unit (ALU)**, the part of a processor that actually computes. The design question is always the same: correct function, as few gates as possible, and as little **propagation delay** (the time for a change at the inputs to reach the outputs) as possible.

## Adders

A **half adder** adds two bits: $S = A \oplus B$, $C_{out} = AB$. A **full adder** also takes a carry in:

$$S = A \oplus B \oplus C_{in}, \qquad C_{out} = AB + C_{in}(A \oplus B)$$

Chaining $n$ full adders, each carry feeding the next, gives an $n$-bit **ripple-carry adder**. It is simple but slow: the carry may ripple through all $n$ stages, so the delay grows linearly, about $n \cdot t_{carry}$. **Carry-lookahead** adders compute carries in parallel from "generate" ($G = AB$) and "propagate" ($P = A \oplus B$) signals, at the cost of more gates. Subtraction uses the same adder: $A - B = A + \overline{B} + 1$ (invert $B$, carry in 1).

## Multiplexers and decoders

A **multiplexer** (mux) selects one of $N$ data inputs to pass to the output, using $\log_2 N$ **select** lines: a 4:1 mux with select $S_1S_0 = 10$ outputs $D_2$. Muxes are everywhere in a datapath: choosing between a register and an immediate, or between the ALU result and memory data.

A **decoder** turns an $n$-bit input into $2^n$ outputs, exactly one of which is 1 (**one-hot**): a 3:8 decoder with input 101 activates output $Y_5$. Decoders select memory rows and registers. An **encoder** does the reverse.

## The ALU

An ALU computes several operations on two $n$-bit inputs and uses a mux to choose the result by a **control** code. A typical design:

| ALU control | Operation |
|---|---|
| 000 | AND |
| 001 | OR |
| 010 | ADD |
| 110 | SUB |
| 111 | SLT (set less than: 1 if $A < B$, else 0) |

It also outputs **flags**: Zero (result is 0), Negative, Carry and oVerflow, which branch instructions test.

## Worked example

Add 4-bit $1011 + 0110$ ($11 + 6$) with a ripple-carry adder: the sum is $10001_2 = 17$, so the 4-bit result is $0001$ with carry-out 1 (unsigned overflow). If each full adder's carry takes 2 ns, the worst case for 32 bits is about $32 \times 2 = 64$ ns.

## Recap

- Combinational: outputs depend only on current inputs.
- Full adder $S = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$; ripple delay $\approx n\,t_{carry}$; lookahead is faster.
- Mux: $N$ inputs, $\log_2 N$ selects. Decoder: $n$ inputs, $2^n$ one-hot outputs.
- ALU: operations chosen by a control code; flags Z, N, C, V.

## Check yourself

### How many select lines does an 8:1 multiplexer need?
- [ ] 8
- [x] 3
- [ ] 1
Why: $\log_2 8 = 3$.

### Why is a ripple-carry adder slow for wide numbers?
- [x] The carry may have to pass through every stage in turn
- [ ] It uses too few gates
- [ ] It can't add negative numbers
Why: Its delay grows linearly with the width.

### How does an adder subtract $A - B$?
- [ ] It can't
- [x] By adding $A$, the inverted bits of $B$, and a carry in of 1
- [ ] By shifting $B$ right
Why: That's $A + (-B)$ in two's complement.

## Final test

### A full adder gets $A = [[a]]$, $B = [[b]]$, $C_{in} = [[c]]$. What are its sum $S$ and carry-out $C_{out}$?
Given: a = 0..1; b = 0..1; c = 0..1
- [x] $S = [[(a + b + c) % 2]]$, $C_{out} = [[floor((a + b + c)/2)]]$
- [ ] $S = [[floor((a + b + c)/2)]]$, $C_{out} = [[(a + b + c) % 2]]$
- [ ] $S = [[1 - (a + b + c) % 2]]$, $C_{out} = [[floor((a + b + c)/2)]]$
- [ ] $S = [[(a + b + c) % 2]]$, $C_{out} = [[1 - floor((a + b + c)/2)]]$
Why: $[[a]] + [[b]] + [[c]] = [[a + b + c]] = ([[floor((a + b + c)/2)]][[(a + b + c) % 2]])_2$: the low bit is the sum, the high bit the carry.

### Two 4-bit unsigned numbers $[[a]]$ and $[[b]]$ are added by a 4-bit adder. What are the 4-bit result and the carry-out?
Given: a = 1..15; b = 1..15; s = a + b
Require: s != 16
- [x] [[s % 16]], carry-out [[floor(s/16)]]
- [ ] [[s]], carry-out 0
- [ ] [[s % 16]], carry-out [[1 - floor(s/16)]]
- [ ] [[(s + 1) % 16]], carry-out [[floor(s/16)]]
Why: $[[a]] + [[b]] = [[s]]$[[if(s >= 16, ", which needs 5 bits: 16 + " + (s - 16) + ", so the carry-out is 1", ", which fits in 4 bits")]].

### [[if(n == 8, "An", "A")]] [[n]]-bit ripple-carry adder is built from full adders whose carry delay is [[d]] ns each. About how long does the worst-case carry take to propagate?
Given: n = one of 8, 16, 32, 64; d = one of 0.5, 1, 1.5, 2, 3
- [x] [[n*d]] ns
- [ ] [[d]] ns
- [ ] [[round(d*ln(n)/ln(2), 3)]] ns
- [ ] [[n*n*d]] ns
Why: In the worst case the carry passes through all [[n]] stages: $[[n]] \times [[d]] = [[n*d]]$ ns. (Lookahead adders get closer to $\log_2 n$ steps.)

### A [[pick(t, "4:1 multiplexer", "8:1 multiplexer", "2:4 decoder", "3:8 decoder")]] gets the [[pick(t, "select input", "select input", "input", "input")]] [[pick(t, "" + floor(s4/2) + s4 % 2, "" + floor(s8/4) + floor(s8/2) % 2 + s8 % 2, "" + floor(s4/2) + s4 % 2, "" + floor(s8/4) + floor(s8/2) % 2 + s8 % 2)]]. [[pick(t, "Which data input reaches the output?", "Which data input reaches the output?", "Which output is 1?", "Which output is 1?")]]
Given: t = 0..3; s4 = 0..3; s8 = 0..7; v = pick(t, s4, s8, s4, s8); m = pick(t, 4, 8, 4, 8)
- [x] [[pick(t, "D", "D", "Y", "Y")]][[v]]
- [ ] [[pick(t, "D", "D", "Y", "Y")]][[m - 1 - v]]
- [ ] [[pick(t, "D", "D", "Y", "Y")]][[(v + 1) % m]]
- [ ] [[pick(t, "All inputs, ORed together", "All inputs, ORed together", "All outputs except Y" + v, "All outputs except Y" + v)]]
Why: The binary input [[v]] selects [[pick(t, "data input", "data input", "output", "output")]] number [[v]].

### A 4-bit ALU uses these control codes: 000 AND, 001 OR, 010 ADD, 110 SUB, 111 SLT. What is the result for $A = [[a]]$, $B = [[b]]$ with control [[pick(t, "000", "001", "010", "110", "111")]]? (Give it as a 4-bit unsigned value.)
Given: t = 0..4; a = 1..15; b = 1..15; and1 = floor(a/8)%2*floor(b/8)%2*8 + floor(a/4)%2*floor(b/4)%2*4 + floor(a/2)%2*floor(b/2)%2*2 + (a%2)*(b%2); or1 = a + b - and1
Require: a != b
- [x] [[pick(t, and1, or1, (a + b) % 16, (a - b + 16) % 16, if(a < b, 1, 0))]]
- [ ] [[pick(t, or1, and1, or1, (b - a + 16) % 16, if(a < b, 0, 1))]]
- [ ] [[pick(t, or1 - and1, or1 - and1, (a - b + 16) % 16, (a + b) % 16, (a - b + 16) % 16)]]
- [ ] [[pick(t, (a + b) % 16, (a + b) % 16, or1 - and1, or1 - and1, and1)]]
Why: In binary, $A = [[ "" + floor(a/8)%2 + floor(a/4)%2 + floor(a/2)%2 + a%2 ]]$ and $B = [[ "" + floor(b/8)%2 + floor(b/4)%2 + floor(b/2)%2 + b%2 ]]$. [[pick(t, "AND keeps bits set in both.", "OR keeps bits set in either.", "Addition wraps modulo 16.", "Subtraction wraps modulo 16.", "SLT gives 1 if A < B, else 0.")]]

### A 2:1 multiplexer computes $Y = \overline{S}\,D_0 + S\,D_1$. With $S = [[s]]$, $D_0 = [[d0]]$, $D_1 = [[d1]]$, what is $Y$, and which input did it pass?
Given: s = 0..1; d0 = 0..1; d1 = 0..1
Require: d0 != d1
- [x] $Y = [[if(s == 0, d0, d1)]]$, passing $D_[[s]]$
- [ ] $Y = [[if(s == 0, d1, d0)]]$, passing $D_[[1 - s]]$
- [ ] $Y = [[if(s == 0, d1, d0)]]$, passing $D_[[s]]$
- [ ] $Y = [[if(s == 0, d0, d1)]]$, passing $D_[[1 - s]]$
Why: $S = [[s]]$ selects $D_[[s]] = [[if(s == 0, d0, d1)]]$.

### What makes a circuit combinational?
- [x] Its outputs depend only on its current inputs
- [ ] It has a clock
- [ ] It stores previous values
- [ ] It uses only NAND gates
Why: Sequential circuits (week 4) also depend on stored state.

### What is propagation delay?
- [ ] The time a circuit stays on
- [x] The time for an input change to reach the outputs
- [ ] The time between clock ticks
- [ ] The time to manufacture a gate
Why: The slowest path (critical path) limits the clock rate.

### What does a carry-lookahead adder do differently?
- [ ] It uses fewer gates
- [x] It computes the carries in parallel from generate and propagate signals
- [ ] It adds only even numbers
- [ ] It uses a clock
Why: Faster, at the cost of more hardware.

### What does the ALU's Zero flag indicate?
- [ ] An error occurred
- [x] The result is 0, which branch-if-equal instructions use
- [ ] The inputs are zero
- [ ] The ALU is idle
Why: beq subtracts and tests Zero.

### What does a decoder's "one-hot" output mean?
- [ ] All outputs are 1
- [x] Exactly one output is 1 at a time
- [ ] Outputs are hot when busy
- [ ] The output is a single bit
Why: It selects exactly one row or register.

### Where are multiplexers used in a processor datapath?
- [ ] Only in memory
- [x] Wherever one of several values must be chosen, e.g. register vs immediate operand
- [ ] Nowhere; processors use only adders
- [ ] Only in the clock
Why: Control signals drive their select lines.

### What does a half adder lack compared with a full adder?
- [x] A carry input
- [ ] A sum output
- [ ] A carry output
- [ ] Any XOR gate
Why: So it can only be used for the lowest bit.

### What does an encoder do?
- [ ] Encrypts data
- [x] Converts a one-hot input into its binary index, the reverse of a decoder
- [ ] Adds two numbers
- [ ] Selects one input
Why: A priority encoder handles several active inputs.
