---
title: CMOS logic gates
word: CMOS
week: 11
topic: CMOS logic gates and Boolean functions
tier: full
minutes: 5
majors: cs
---
## Core idea

Every logic gate in a processor is built from nMOS and pMOS transistors working in pairs: **CMOS** (complementary MOS). The pMOS transistors connect the output to the supply $V_{DD}$ (logic 1); the nMOS transistors connect it to ground (logic 0). For every input, exactly one of the two networks conducts, so the output is always firmly 1 or 0, and almost no current flows while nothing switches.

## The inverter

The simplest gate has one pMOS on top and one nMOS below, with their gates joined as the input:

- Input **1**: the nMOS is on, the pMOS off. The output is pulled to ground: **0**.
- Input **0**: the pMOS is on, the nMOS off. The output is pulled to $V_{DD}$: **1**.

So the output is NOT A. Two inverters in a row give back the input; a chain of $k$ inverters inverts the input when $k$ is odd.

## NAND and NOR

For two inputs A and B:

- **NAND**: two nMOS in **series** (the output goes to 0 only if A **and** B are 1) and two pMOS in **parallel** (the output goes to 1 if either input is 0). Output: NOT (A AND B).
- **NOR**: two nMOS in **parallel** (any input 1 pulls the output down) and two pMOS in **series**. Output: NOT (A OR B).

The pull-up network is always the **dual** of the pull-down: series becomes parallel and parallel becomes series. That guarantees exactly one network conducts. An $n$-input NAND or NOR needs $2n$ transistors.

CMOS gates are naturally **inverting**. An AND gate is a NAND followed by an inverter ($2n + 2$ transistors), and OR is NOR plus an inverter. So designers prefer NAND and NOR, and NAND alone can build any logic function.

## Boolean functions from transistors

Any function of the form NOT(something built from AND and OR) can be one complex gate: ANDs become series nMOS, ORs become parallel nMOS, and the pMOS network is the dual. For example, $Y = \overline{(A \cdot B) + C}$ uses nMOS A and B in series, with C in parallel to that pair.

**De Morgan's laws** connect the two views: $\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$.

## Worked example

$Y = \overline{(A \cdot B) + C}$ with $A = 1$, $B = 0$, $C = 1$: $A \cdot B = 0$, $0 + 1 = 1$, so $Y = 0$. In the circuit, nMOS C is on and pulls the output to ground.

## Recap

- CMOS: pMOS pull-up to $V_{DD}$, nMOS pull-down to ground; exactly one conducts.
- Inverter: 2 transistors. NAND: nMOS series, pMOS parallel. NOR: nMOS parallel, pMOS series.
- $n$-input NAND/NOR: $2n$ transistors; AND/OR add an inverter.
- Pull-up is the dual of pull-down; De Morgan links them.

## Check yourself

### In a CMOS inverter with input 1, which transistor is on?
- [x] The nMOS
- [ ] The pMOS
- [ ] Both
Why: A high gate turns the nMOS on, which pulls the output to 0.

### How are the nMOS transistors of a 2-input NAND connected?
- [x] In series
- [ ] In parallel
- [ ] They are not used
Why: The output may go to 0 only if both inputs are 1, so both must conduct together.

### Why does a CMOS gate use almost no power while it holds a value?
- [ ] It turns off its supply
- [x] One network is always off, so no current flows from $V_{DD}$ to ground
- [ ] The transistors store the energy
Why: Current flows only while the gate switches.

## Final test

### An input of $[[a]]$ goes through a chain of $[[k]]$ CMOS inverters. What is the final output?
Given: a = 0..1; k = 1..7
- [x] $[[(a + k) % 2]]$
- [ ] $[[1 - (a + k) % 2]]$
- [ ] Undefined: it depends on $V_{DD}$
- [ ] Undefined: the output floats
Why: Each inverter flips the value; $[[k]]$ flips [[if(k % 2 == 1, "change", "keep")]] the input, giving $[[(a + k) % 2]]$.

### A 2-input CMOS [[pick(t, "NAND", "NOR", "AND", "OR")]] gate has inputs $A = [[a]]$ and $B = [[b]]$. What is the output?
Given: t = 0..3; a = 0..1; b = 0..1
- [x] $[[pick(t, 1 - a*b, 1 - max(a, b), a*b, max(a, b))]]$
- [ ] $[[pick(t, a*b, max(a, b), 1 - a*b, 1 - max(a, b))]]$
- [ ] Undefined: neither network conducts
- [ ] Undefined: both networks conduct
Why: [[pick(t, "NAND is NOT (A AND B)", "NOR is NOT (A OR B)", "AND is a NAND plus an inverter", "OR is a NOR plus an inverter")]]: the result is $[[pick(t, 1 - a*b, 1 - max(a, b), a*b, max(a, b))]]$. In CMOS exactly one network always conducts.

### A complex CMOS gate computes $Y = \overline{(A \cdot B) + C}$. What is $Y$ for $A = [[a]]$, $B = [[b]]$, $C = [[c]]$?
Given: a = 0..1; b = 0..1; c = 0..1
- [x] $[[1 - max(a*b, c)]]$
- [ ] $[[max(a*b, c)]]$
- [ ] Undefined: neither network conducts
- [ ] Undefined: both networks conduct
Why: $A \cdot B = [[a*b]]$, then $+ C$ gives $[[max(a*b, c)]]$, and the bar inverts it: $Y = [[1 - max(a*b, c)]]$.

### How many transistors does a $[[n]]$-input CMOS [[pick(t, "NAND", "NOR", "AND", "OR")]] gate need?
Given: n = 2..6; t = 0..3
- [x] $[[2*n + 2*(t >= 2)]]$
- [ ] $[[2*n + 2*(t < 2)]]$
- [ ] $[[n]]$
- [ ] $[[4*n]]$
Why: [[if(t < 2, "A NAND or NOR has one nMOS and one pMOS per input", "An AND or OR is a NAND or NOR (one nMOS and one pMOS per input) plus a 2-transistor inverter")]]: $[[2*n + 2*(t >= 2)]]$.

### How are the transistors of a $[[n]]$-input [[pick(t, "NAND", "NOR")]] gate connected?
Given: n = 2..4; t = 0..1
- [x] [[pick(t, "nMOS in series, pMOS in parallel", "nMOS in parallel, pMOS in series")]]
- [ ] [[pick(t, "nMOS in parallel, pMOS in series", "nMOS in series, pMOS in parallel")]]
- [ ] All [[2*n]] transistors in series
- [ ] All [[2*n]] transistors in parallel
Why: [[pick(t, "The output may drop to 0 only when all inputs are 1 (series nMOS); any 0 input pulls it up (parallel pMOS).", "Any input at 1 pulls the output to 0 (parallel nMOS); it rises only when all inputs are 0 (series pMOS).")]]

### What does CMOS stand for?
- [x] Complementary metal–oxide–semiconductor
- [ ] Central memory operating system
- [ ] Current-mode output switch
- [ ] Capacitive MOS
Why: nMOS and pMOS transistors are used as complementary pairs.

### What does the pull-up network of a CMOS gate do?
- [ ] Connects the output to ground
- [x] Connects the output to $V_{DD}$ (logic 1) when it conducts
- [ ] Stores the output
- [ ] Amplifies the input
Why: It is built from pMOS transistors, which pass a strong 1.

### How is the pull-up network related to the pull-down network?
- [ ] They are identical
- [x] It is the dual: series becomes parallel and parallel becomes series
- [ ] It has no relation
- [ ] It always has twice as many transistors
Why: That guarantees exactly one network conducts for every input.

### Why are CMOS gates naturally inverting?
- [x] nMOS pulls the output low when its input is high, and pMOS pulls it high when its input is low
- [ ] Because of De Morgan's laws
- [ ] Because $V_{DD}$ is negative
- [ ] They aren't
Why: A high input can only switch on the pull-down, giving a low output.

### What is $\overline{A \cdot B}$ equal to by De Morgan's law?
- [ ] $\overline{A} \cdot \overline{B}$
- [x] $\overline{A} + \overline{B}$
- [ ] $A + B$
- [ ] $A \cdot B$
Why: NOT (A AND B) is true when at least one of them is false.

### Why is NAND called a universal gate?
- [ ] It is the fastest gate
- [x] Any logic function can be built from NAND gates alone
- [ ] It has the fewest transistors
- [ ] It works without power
Why: NAND gives NOT (inputs joined), AND (NAND + NOT) and OR (via De Morgan).

### When does a CMOS gate draw most of its power?
- [ ] While holding a 1
- [ ] While holding a 0
- [x] While it switches, charging and discharging capacitances
- [ ] Never
Why: In steady state one network is off, so only switching moves charge.

### How many transistors does a CMOS inverter use?
- [ ] 1
- [x] 2
- [ ] 4
- [ ] 6
Why: One pMOS and one nMOS.

### In a complex gate, how is an OR of inputs built in the nMOS network?
- [ ] With transistors in series
- [x] With transistors in parallel
- [ ] With an inverter
- [ ] It can't be built
Why: Parallel nMOS pull the output down if any one of them is on.

### In $\overline{(A \cdot B) + C}$, how is nMOS C placed?
- [x] In parallel with the series pair A–B
- [ ] In series with A and B
- [ ] In the pull-up network only
- [ ] It is left out
Why: The $+$ is an OR, so C's path to ground is parallel to the A–B path.
