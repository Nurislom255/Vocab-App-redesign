---
title: Sequential circuits
word: flip-flop
week: 4
topic: Latches, flip-flops, registers, counters, timing and finite-state machines
tier: hard
minutes: 8
---
## Core idea

A combinational circuit forgets: its output follows its inputs. A computer must also **remember**: register values, the program counter, the state of a protocol. **Sequential circuits** have outputs that depend on the current inputs *and* on stored state. Almost all of them are **synchronous**: a global **clock** decides when the state may change, which makes large designs predictable.

## Latches

Feeding gate outputs back into their inputs creates memory. The **SR latch** (two cross-coupled NOR gates) has inputs Set and Reset: $S = 1$ sets $Q = 1$; $R = 1$ resets $Q = 0$; $S = R = 0$ **holds** the previous value; $S = R = 1$ is invalid. The **D latch** adds a clock (enable) input $CLK$: while $CLK = 1$ it is **transparent** ($Q$ follows $D$); while $CLK = 0$ it holds.

## Flip-flops and registers

A **D flip-flop** (two latches in series) copies $D$ to $Q$ only at the **rising edge** of the clock, and holds $Q$ at all other times. A **register** is $n$ flip-flops sharing a clock. Variants add an **enable** (load only when EN = 1) or a **reset**. A **shift register** passes bits along a chain of flip-flops, one position per clock.

## Counters

An $n$-bit **counter** is a register plus an incrementer: it counts $0, 1, \dots, 2^n - 1$ and wraps to 0. Counting to $N$ values needs $\lceil \log_2 N \rceil$ flip-flops.

## Timing

Each flip-flop needs $D$ stable for a **setup time** $t_{setup}$ before the edge and a **hold time** after it; its output changes $t_{pcq}$ after the edge (clock-to-Q). For the logic between two registers:

$$T_{clk} \ge t_{pcq} + t_{pd} + t_{setup}$$

where $t_{pd}$ is the combinational logic's longest (critical-path) delay. The maximum clock frequency is $1/T_{clk}$. Violating setup or hold can leave a flip-flop **metastable**.

## Finite-state machines

A **finite-state machine** (FSM) = a state register + next-state logic + output logic. In a **Moore** machine outputs depend only on the state; in a **Mealy** machine also on the inputs. Encoding $S$ states needs $\lceil \log_2 S \rceil$ flip-flops in **binary** encoding, or $S$ flip-flops in **one-hot** encoding (simpler next-state logic). Examples: traffic lights, vending machines, a detector that outputs 1 after seeing the input pattern "101".

## Worked example

$t_{pcq} = 50$ ps, $t_{setup} = 60$ ps, critical path 390 ps: $T_{clk} \ge 500$ ps, so $f_{max} = 2$ GHz. A 4-bit counter starting at 13 reads $(13 + 5) \bmod 16 = 2$ after 5 clock edges.

## Recap

- SR latch: set, reset, hold, invalid; D latch transparent while CLK = 1.
- D flip-flop: samples $D$ at the rising edge; registers; shift registers.
- $n$-bit counter counts mod $2^n$; $\lceil\log_2 N\rceil$ flip-flops for $N$ values.
- $T_{clk} \ge t_{pcq} + t_{pd} + t_{setup}$.
- FSM: Moore vs Mealy; binary vs one-hot encoding.

## Check yourself

### When does a D flip-flop change its output?
- [ ] Whenever D changes
- [x] Only at the active (rising) clock edge
- [ ] Only when the clock is 0
Why: Between edges it holds its value.

### What does an SR latch do when $S = R = 0$?
- [x] Holds its previous value
- [ ] Sets Q to 1
- [ ] Resets Q to 0
Why: That's how it remembers.

### What does a Moore machine's output depend on?
- [ ] The inputs only
- [x] The current state only
- [ ] The clock frequency
Why: Mealy outputs also depend on the inputs.

## Final test

### An SR latch currently stores $Q = [[q]]$. What is $Q$ after $S = [[s]]$, $R = [[r]]$?
Given: q = 0..1; s = 0..1; r = 0..1
- [x] [[if(s == 1 and r == 1, "Invalid (both outputs forced to 0)", if(s == 1, "1 (set)", if(r == 1, "0 (reset)", q + " (hold)")))]]
- [ ] [[if(s == 1 and r == 1, "1 (set)", if(s == 1, "0 (reset)", if(r == 1, "1 (set)", (1 - q) + " (toggle)")))]]
- [ ] [[if(s == 1 and r == 1, (1 - q) + " (toggle)", if(s == 1, q + " (hold)", if(r == 1, q + " (hold)", "Invalid (both outputs forced to 0)")))]]
- [ ] [[if(s == 1 and r == 1, "0 (reset)", if(s == 1, "Invalid (both outputs forced to 0)", if(r == 1, "Invalid (both outputs forced to 0)", "1 (set)")))]]
Why: S = 1 sets, R = 1 resets, both 0 holds, both 1 is not allowed.

### A [[n]]-bit counter starts at [[st]] and receives [[k]] rising clock edges. What does it read?
Given: n = 3..5; st = 0..31; k = 3..40
Require: st < 2^n and st + k >= 2^n
- [x] [[(st + k) % 2^n]]
- [ ] [[st + k]]
- [ ] [[(st + k) % (2^n - 1)]]
- [ ] [[(st + k + 1) % 2^n]]
Why: An [[n]]-bit counter wraps after [[2^n - 1]]: $([[st]] + [[k]]) \bmod [[2^n]] = [[(st + k) % 2^n]]$.

### Between two registers, $t_{pcq} = [[a]]$ ps, the critical path has $t_{pd} = [[p]]$ ps and $t_{setup} = [[su]]$ ps. What is the [[pick(t, "minimum clock period", "maximum clock frequency")]]?
Given: t = 0..1; a = one of 30, 40, 50, 60, 70, 80; su = one of 20, 30, 40, 50, 60, 70; m = 5..20; p = 50*m - a - su
Require: p > a + su + 20
- [x] [[pick(t, (a + p + su) + " ps", round(1000/(a + p + su), 3) + " GHz")]]
- [ ] [[pick(t, (a + p) + " ps", round(1000/(a + p), 3) + " GHz")]]
- [ ] [[pick(t, p + " ps", round(1000/p, 3) + " GHz")]]
- [ ] [[pick(t, (p - a - su) + " ps", round(1000/(p - a - su), 3) + " GHz")]]
Why: $T_{clk} \ge [[a]] + [[p]] + [[su]] = [[a + p + su]]$ ps[[pick(t, ".", ", so $f_{max} = 1/T = " + round(1000/(a + p + su), 3) + "$ GHz.")]]

### An FSM has [[ns]] states. How many flip-flops does it need with [[pick(t, "binary", "one-hot")]] state encoding?
Given: t = 0..1; ns = 3..20
Require: ns != 4 and ns != 8 and ns != 16
- [x] [[pick(t, ceil(ln(ns)/ln(2) - 0.000001), ns)]]
- [ ] [[pick(t, ns, ceil(ln(ns)/ln(2) - 0.000001))]]
- [ ] [[pick(t, floor(ln(ns)/ln(2)), ns - 1)]]
- [ ] [[pick(t, ceil(ns/2), 2*ns)]]
Why: [[pick(t, "Binary needs ⌈log₂ " + ns + "⌉ = " + ceil(ln(ns)/ln(2) - 0.000001) + " bits.", "One-hot uses one flip-flop per state.")]]

### A 4-bit shift register holds [[ "" + floor(r/8)%2 + floor(r/4)%2 + floor(r/2)%2 + r%2 ]]. Each clock shifts every bit one place to the right and puts the serial input on the left. The serial inputs on the next [[k]] clocks are [[pick(k - 1, "" + i1, i1 + ", " + i2, i1 + ", " + i2 + ", " + i3)]]. What does it hold afterwards?
Given: r = 0..15; k = 1..3; i1 = 0..1; i2 = 0..1; i3 = 0..1; v1 = i1*8 + floor(r/2); v2 = i2*8 + floor(v1/2); v3 = i3*8 + floor(v2/2); v = pick(k - 1, v1, v2, v3)
- [x] [[ "" + floor(v/8)%2 + floor(v/4)%2 + floor(v/2)%2 + v%2 ]]
- [ ] [[ "" + floor(((r*2^k) % 16)/8)%2 + floor(((r*2^k) % 16)/4)%2 + floor(((r*2^k) % 16)/2)%2 + ((r*2^k) % 16)%2 ]]
- [ ] [[ "" + floor(r/8)%2 + floor(r/4)%2 + floor(r/2)%2 + r%2 ]]
- [ ] [[ "" + v%2 + floor(v/2)%2 + floor(v/4)%2 + floor(v/8)%2 ]]
Why: Each shift drops the rightmost bit and inserts the next serial input at the left.

### A circuit must count through [[nv]] different values. How many flip-flops does a binary counter need?
Given: nv = 5..1000
Require: abs(ln(nv)/ln(2) - round(ln(nv)/ln(2))) > 0.01
- [x] [[ceil(ln(nv)/ln(2))]]
- [ ] [[floor(ln(nv)/ln(2))]]
- [ ] [[ceil(ln(nv)/ln(2)) + 1]]
- [ ] [[nv]]
Why: $2^{[[ceil(ln(nv)/ln(2)) - 1]]} = [[2^(ceil(ln(nv)/ln(2)) - 1)]] < [[nv]] \le 2^{[[ceil(ln(nv)/ln(2))]]} = [[2^ceil(ln(nv)/ln(2))]]$.

### What is the difference between a latch and a flip-flop?
- [x] A latch is level-sensitive (transparent while enabled); a flip-flop is edge-triggered
- [ ] They are the same
- [ ] A latch needs a clock; a flip-flop doesn't
- [ ] A flip-flop can't store data
Why: Edge triggering makes timing much easier to reason about.

### What is setup time?
- [ ] The time to build the circuit
- [x] How long before the clock edge the input must be stable
- [ ] The time after the edge until the output changes
- [ ] The clock period
Why: Violations can cause metastability.

### What is metastability?
- [ ] A stable stored 1
- [x] An in-between state a flip-flop can enter when timing is violated, resolving unpredictably
- [ ] A type of counter
- [ ] A clock with two phases
Why: Synchronisers reduce the risk for asynchronous inputs.

### Why are most digital designs synchronous?
- [ ] Clocks are cheap
- [x] A shared clock makes state changes happen at known times, so designs are predictable
- [ ] Asynchronous circuits can't compute
- [ ] To use more power
Why: Timing analysis then only needs to check register-to-register paths.

### What is a register?
- [ ] A single gate
- [x] A group of flip-flops sharing a clock that stores a multi-bit value
- [ ] A type of decoder
- [ ] A memory chip
Why: E.g. the 32 registers of a RISC-V processor.

### What does one-hot encoding trade?
- [x] More flip-flops for simpler, faster next-state logic
- [ ] Fewer flip-flops for slower logic
- [ ] Nothing; it's always better
- [ ] Clock speed for memory
Why: Exactly one flip-flop is 1, marking the state.

### Why does a D latch fail as a register in a loop like $Q \leftarrow Q + 1$?
- [ ] It can't store 1
- [x] While transparent, the new value races around the loop many times
- [ ] It has no output
- [ ] Latches don't use clocks
Why: An edge-triggered flip-flop updates exactly once per cycle.

### What determines a synchronous circuit's maximum clock speed?
- [ ] The number of registers
- [x] The slowest register-to-register path (the critical path) plus flip-flop overheads
- [ ] The power supply voltage only
- [ ] The number of inputs
Why: $T_{clk} \ge t_{pcq} + t_{pd} + t_{setup}$.
