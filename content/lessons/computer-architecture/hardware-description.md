---
title: Hardware description languages
word: Verilog
week: 5
topic: Describing and simulating hardware with Verilog and logic simulators
tier: full
minutes: 6
---
## Core idea

Drawing millions of gates by hand is impossible. Engineers instead **describe** hardware in a **hardware description language (HDL)** such as **Verilog** or VHDL. A **simulator** checks the description against test inputs, and a **synthesis** tool turns it into gates for an FPGA or a chip. Graphical simulators like **Logisim** do the same for small circuits you draw yourself. An HDL looks like code but describes hardware: every line becomes circuitry that runs **in parallel**, all the time.

## Modules and signals

```verilog
module mux2 #(parameter W = 8) (
  input  [W-1:0] d0, d1,
  input          s,
  output [W-1:0] y);
  assign y = s ? d1 : d0;      // combinational
endmodule
```

A **module** has ports (`input`, `output`). A bus `[7:0]` has $7 - 0 + 1 = 8$ bits. Bitwise operators are `&` `|` `^` `~`; `{a, b}` **concatenates** buses and `{4{a}}` repeats one; `8'b1010_0011`, `8'hA3` and `8'd163` are the same 8-bit constant.

## Combinational and sequential logic

- **Combinational**: `assign y = ...;` or `always @(*) begin ... end` with **blocking** assignments `=`.
- **Sequential**: `always @(posedge clk)` with **nonblocking** assignments `<=`, which all read their right-hand sides first and then update together, like real flip-flops.

```verilog
always @(posedge clk)
  if (reset) q <= 0;
  else       q <= q + 1;     // a counter
```

With nonblocking `a <= b; b <= a;` the two registers **swap** at the clock edge. With blocking `a = b; b = a;` both end up equal to the old `b`, which is not what flip-flops do; that's why sequential code uses `<=`.

## Hierarchy and testbenches

Modules **instantiate** other modules: a 4:1 mux from three `mux2`s, a 32-bit adder from full adders. A **testbench** is a non-synthesisable module that drives inputs, waits (`#10`), and checks outputs, often printing mismatches or dumping **waveforms** to inspect.

## Synthesis and simulation

Synthesis maps the HDL to gates and flip-flops for a target technology. Only a subset of Verilog is synthesisable: delays like `#10` and `$display` are simulation-only. A common mistake is an incomplete `if` without `else` in combinational code, which infers an unwanted **latch**.

## Worked example

`wire [3:0] a = 4'b1100, b = 4'b1010;` Then `a & b = 1000`, `a | b = 1110`, `a ^ b = 0110`, `~a = 0011`, and `{a, b}` is the 8-bit value `1100_1010`.

## Recap

- HDLs describe parallel hardware; simulate, then synthesise.
- Modules, ports, buses `[h:l]` = $h - l + 1$ bits; `&`, `|`, `^`, `~`, concatenation.
- `assign` / `always @(*)` with `=` for combinational; `always @(posedge clk)` with `<=` for flip-flops.
- Hierarchy, testbenches, synthesisable subset, accidental latches.

## Check yourself

### How many bits does `wire [15:0] x` have?
- [ ] 15
- [x] 16
- [ ] 17
Why: Bits 15 down to 0.

### Which assignment should be used inside `always @(posedge clk)`?
- [ ] Blocking `=`
- [x] Nonblocking `<=`
- [ ] `assign`
Why: It models flip-flops updating together at the edge.

### What does synthesis do?
- [x] Turns the HDL description into gates and flip-flops
- [ ] Runs test inputs on the design
- [ ] Draws a schematic only
Why: Simulation checks behaviour; synthesis builds hardware.

## Final test

### How many bits wide is `[[pick(t, "wire", "reg", "input", "output")]] [[ "[" + h + ":" + l + "]" ]] [[pick(t, "data", "count", "addr", "result")]]`?
Given: t = 0..3; l = 0..4; w = 2..32; h = l + w - 1
- [x] [[h - l + 1]]
- [ ] [[h - l]]
- [ ] [[h]]
- [ ] [[h + 1]]
Why: Bits [[h]] down to [[l]] inclusive: $[[h]] - [[l]] + 1 = [[h - l + 1]]$.

### With `a = 4'b[[ "" + floor(a/8)%2 + floor(a/4)%2 + floor(a/2)%2 + a%2 ]]` and `b = 4'b[[ "" + floor(b/8)%2 + floor(b/4)%2 + floor(b/2)%2 + b%2 ]]`, what is `[[pick(t, "a & b", "a | b", "a ^ b", "~a")]]`?
Given: t = 0..3; a = 1..14; b = 1..14; n = floor(a/8)%2*floor(b/8)%2*8 + floor(a/4)%2*floor(b/4)%2*4 + floor(a/2)%2*floor(b/2)%2*2 + (a%2)*(b%2); o = a + b - n; x = o - n; v = pick(t, n, o, x, 15 - a)
Require: a != b and n != 0 and x != 0
- [x] `4'b[[ "" + floor(v/8)%2 + floor(v/4)%2 + floor(v/2)%2 + v%2 ]]`
- [ ] `4'b[[ "" + floor(pick(t, o, n, n, x)/8)%2 + floor(pick(t, o, n, n, x)/4)%2 + floor(pick(t, o, n, n, x)/2)%2 + pick(t, o, n, n, x)%2 ]]`
- [ ] `4'b[[ "" + floor(pick(t, x, x, o, 15 - b)/8)%2 + floor(pick(t, x, x, o, 15 - b)/4)%2 + floor(pick(t, x, x, o, 15 - b)/2)%2 + pick(t, x, x, o, 15 - b)%2 ]]`
- [ ] `4'b[[ "" + floor((15 - v)/8)%2 + floor((15 - v)/4)%2 + floor((15 - v)/2)%2 + (15 - v)%2 ]]`
Why: Bitwise operators work position by position: & is 1 where both are 1, | where either is, ^ where they differ, ~ flips every bit.

### Registers hold `a = [[x]]` and `b = [[y]]`. At a rising clock edge this block runs: `always @(posedge clk) begin a [[pick(t, "<=", "=")]] b; b [[pick(t, "<=", "=")]] a; end`. What are `a` and `b` afterwards?
Given: t = 0..1; x = 1..9; y = 1..9
Require: x != y
- [x] a = [[y]], b = [[pick(t, x, y)]]
- [ ] a = [[y]], b = [[pick(t, y, x)]]
- [ ] a = [[x]], b = [[y]]
- [ ] a = [[x]], b = [[x]]
Why: [[pick(t, "Nonblocking assignments read all right-hand sides first, then update together: the values swap.", "Blocking assignments run in order: a becomes " + y + ", then b copies the new a.")]]

### `a` is [[wa]] bits wide, `b` is [[wb]] bits and `c` is [[wc]] bits. How wide is `{[[pick(t, "a, b", "a, b, c", "2{a}", "a, {" + k + "{c}}")]]}`?
Given: t = 0..3; wa = 1..16; wb = 1..16; wc = 1..8; k = 2..4
- [x] [[pick(t, wa + wb, wa + wb + wc, 2*wa, wa + k*wc)]]
- [ ] [[pick(t, max(wa, wb), max(wa, max(wb, wc)), wa, wa + wc)]]
- [ ] [[pick(t, wa*wb, wa*wb*wc, wa + 2, wa*k*wc)]]
- [ ] [[pick(t, wa + wb + 1, wa + wb + wc + 2, 2*wa + 1, wa + k + wc)]]
Why: Concatenation places the pieces side by side, so the widths add; `{n{x}}` repeats x n times.

### What kind of hardware does this describe: `[[pick(t, "assign y = s ? d1 : d0;", "always @(posedge clk) q <= d;", "always @(*) y = a & b;", "always @(posedge clk) count <= count + 1;", "assign sum = a ^ b ^ cin;", "always @(posedge clk) if (en) r <= d;")]]`?
Given: t = 0..5; L = pick(t, 0, 1, 0, 2, 0, 1)
- [x] [[pick(L, "Combinational logic", "A register (flip-flops)", "A counter (register plus adder)")]]
- [ ] [[pick((L + 1) % 3, "Combinational logic", "A register (flip-flops)", "A counter (register plus adder)")]]
- [ ] [[pick((L + 2) % 3, "Combinational logic", "A register (flip-flops)", "A counter (register plus adder)")]]
- [ ] A latch, because of the semicolon
Why: `assign` and `always @(*)` describe combinational logic; `always @(posedge clk)` with `<=` describes flip-flops.

### How does HDL code differ from software code?
- [ ] It runs line by line on a CPU
- [x] It describes hardware whose parts all operate in parallel
- [ ] It can't contain expressions
- [ ] It must be written in assembly
Why: Each statement becomes circuitry.

### What is a testbench?
- [x] A simulation-only module that applies inputs to a design and checks its outputs
- [ ] The physical board a chip sits on
- [ ] A synthesis setting
- [ ] A type of flip-flop
Why: It is never turned into hardware.

### What does `8'hA3` mean?
- [ ] 8 hex digits A3
- [x] An 8-bit constant with hexadecimal value A3 (163)
- [ ] The number 8 times A3
- [ ] An 8-character string
Why: Width, apostrophe, base, value.

### Why can an `if` without `else` in combinational code be a problem?
- [ ] It's a syntax error
- [x] The output must keep its old value in the missing case, so a latch is inferred
- [ ] It runs slower
- [ ] It deletes the signal
Why: Always assign every output in every branch.

### Which construct is simulation-only?
- [ ] `assign`
- [x] Delays like `#10` and `$display`
- [ ] `always @(posedge clk)`
- [ ] Module instantiation
Why: Real gates can't wait a chosen time on command.

### What is an FPGA?
- [ ] A fixed CPU
- [x] A chip with configurable logic blocks that synthesised designs can be loaded onto
- [ ] A memory type
- [ ] A Verilog editor
Why: It lets you test hardware without manufacturing a chip.

### What is module instantiation?
- [ ] Deleting a module
- [x] Using one module inside another, connecting its ports to signals
- [ ] Running the simulator
- [ ] Declaring a wire
Why: Hierarchy keeps big designs manageable.

### What does `{4{a}}` do if `a` is 1 bit?
- [ ] Multiplies a by 4
- [x] Makes a 4-bit value by repeating a four times
- [ ] Shifts a left by 4
- [ ] Compares a with 4
Why: Useful for sign extension, e.g. `{{24{x[7]}}, x}`.

### What does a waveform viewer show?
- [ ] The circuit layout
- [x] How signals change over simulated time
- [ ] The power supply
- [ ] Synthesis errors only
Why: It's the main debugging tool for HDL designs.

### Why is a logic simulator like Logisim useful for learning?
- [ ] It replaces all HDLs in industry
- [x] You can draw small circuits from gates and watch signals change interactively
- [ ] It manufactures chips
- [ ] It only simulates analog circuits
Why: It connects the gate-level view to behaviour.
