---
title: Timing, noise margins and power
word: propagation delay
week: 12
topic: Timing, noise margins and power in digital circuits
tier: full
minutes: 5
majors: cs
---
## Core idea

A logic gate is not instant and not perfect. Its output needs time to change (**delay**), its voltage levels are only approximately 0 and $V_{DD}$ (so it needs **noise margins**), and every switch costs energy (**power**). These three physical limits decide how fast a processor can run and how hot it gets.

## Propagation delay

When a gate's input changes, its output follows after the **propagation delay** $t_{pd}$. The driving transistor's on-resistance charges the load capacitance through an RC circuit; the output reaches half of $V_{DD}$ after about

$$t_{pd} \approx 0.69\,RC$$

(0.69 is $\ln 2$). A signal passing through $k$ gates in a row is delayed by the sum of their delays. In a synchronous circuit, every signal must get from one flip-flop to the next within one clock period, so the slowest path, the **critical path**, sets the top clock frequency:

$$f_{max} = \frac{1}{t_{critical}}$$

Ten gates of 50 ps each give 500 ps, so at most 2 GHz.

## Noise margins

A gate's output is not exactly 0 or $V_{DD}$, and noise adds to it. Each logic family defines:

- $V_{OH}$: the lowest voltage a gate outputs for a 1; $V_{OL}$: the highest it outputs for a 0.
- $V_{IH}$: the lowest input voltage that is surely read as 1; $V_{IL}$: the highest surely read as 0.

The **noise margins** are how much noise a signal can pick up and still be read correctly:

$$NM_H = V_{OH} - V_{IH} \qquad NM_L = V_{IL} - V_{OL}$$

Inputs between $V_{IL}$ and $V_{IH}$ are undefined. Larger margins mean a more robust circuit.

## Power

Each time a node charges and discharges its capacitance $C$, energy $CV^2$ is taken from the supply and turned into heat. With clock frequency $f$ and an **activity factor** $\alpha$ (the fraction of cycles in which the node switches), the **dynamic power** is

$$P = \alpha\, C\, V^2 f$$

Power grows with the **square** of the supply voltage, so lowering $V_{DD}$ is the strongest way to save power: going from 1.2 V to 0.9 V cuts dynamic power to $(0.9/1.2)^2 \approx 56$ %. But lower voltage also makes transistors slower. Phones scale both voltage and frequency down when idle.

Transistors also leak a little current even when off: **static (leakage) power**, which grows as transistors shrink.

## Worked example

A block with $C = 100$ pF switching with $\alpha = 0.1$ at 1 GHz and 1.2 V uses $P = 0.1 \cdot 100 \times 10^{-12} \cdot 1.44 \cdot 10^9 \approx 14.4$ mW.

## Recap

- $t_{pd} \approx 0.69RC$; delays add along a path; $f_{max} = 1/t_{critical}$.
- $NM_H = V_{OH} - V_{IH}$, $NM_L = V_{IL} - V_{OL}$.
- Dynamic power $P = \alpha CV^2 f$; voltage counts squared. Leakage adds static power.

## Check yourself

### What sets the highest clock frequency of a synchronous circuit?
- [ ] The fastest path
- [x] The slowest (critical) path
- [ ] The number of flip-flops
Why: Every path must finish within one clock period.

### What is the noise margin for a high signal?
- [x] $V_{OH} - V_{IH}$
- [ ] $V_{IH} - V_{OH}$
- [ ] $V_{DD}$
Why: It is how far a valid high output can drop before it is no longer surely read as high.

### What happens to dynamic power if the clock frequency doubles?
- [ ] It halves
- [x] It doubles
- [ ] It quadruples
Why: $P = \alpha CV^2 f$ is proportional to $f$.

## Final test

### A critical path has $[[k]]$ gates in a row, each with a delay of $[[d]]$ ps. What is the highest clock frequency?
Given: k = 3..10; d = one of 20, 25, 50, 100
- [x] $[[round(1000/(k*d), 3)]]$ GHz
- [ ] $[[round(1000/d, 3)]]$ GHz
- [ ] $[[round(k*d/1000, 3)]]$ GHz
- [ ] $[[round(1000*k/d, 1)]]$ GHz
Why: $t = [[k]] \times [[d]] = [[k*d]]$ ps, so $f_{max} = \dfrac{1}{[[k*d]]\ \text{ps}} \approx [[round(1000/(k*d), 3)]]$ GHz.

### A logic family has $V_{OH} = [[voh]]$ V and $V_{IH} = [[vih]]$ V. What is the high noise margin?
Given: voh = one of 1.6, 1.7, 1.75; vih = one of 1.1, 1.2, 1.3
- [x] $[[round(voh - vih, 2)]]$ V
- [ ] $[[round(vih - voh, 2)]]$ V
- [ ] $[[round(voh + vih, 2)]]$ V
- [ ] $[[vih]]$ V
Why: $NM_H = V_{OH} - V_{IH} = [[voh]] - [[vih]] = [[round(voh - vih, 2)]]$ V.

### A logic family has $V_{IL} = [[vil]]$ V and $V_{OL} = [[vol]]$ V. What is the low noise margin?
Given: vil = one of 0.5, 0.6, 0.7; vol = one of 0.05, 0.1, 0.2
- [x] $[[round(vil - vol, 2)]]$ V
- [ ] $[[round(vol - vil, 2)]]$ V
- [ ] $[[round(vil + vol, 2)]]$ V
- [ ] $[[vol]]$ V
Why: $NM_L = V_{IL} - V_{OL} = [[vil]] - [[vol]] = [[round(vil - vol, 2)]]$ V.

### A block has $C = [[C]]$ pF, activity $\alpha = [[a]]$, clock $[[f]]$ MHz and supply $[[V]]$ V. What is its dynamic power?
Given: a = one of 0.1, 0.2, 0.5; C = one of 10, 50, 100; f = one of 100, 500, 1000; V = one of 0.9, 1.2, 1.8
- [x] $[[round(a*C*V^2*f/1000, 3)]]$ mW
- [ ] $[[round(a*C*V*f/1000, 3)]]$ mW
- [ ] $[[round(C*V^2*f/1000, 3)]]$ mW
- [ ] $[[round(a*C*V^2*f, 1)]]$ mW
Why: $P = \alpha CV^2 f = [[a]] \times [[C]] \times 10^{-12} \times [[V]]^2 \times [[f]] \times 10^6 \approx [[round(a*C*V^2*f/1000, 3)]]$ mW.

### The supply voltage drops from $[[V1]]$ V to $[[V2]]$ V at the same frequency. What fraction of the old dynamic power is used now?
Given: V1 = one of 1, 1.2, 1.8; V2 = one of 0.6, 0.8, 0.9
- [x] $[[round(100*(V2/V1)^2, 1)]]$ %
- [ ] $[[round(100*V2/V1, 1)]]$ %
- [ ] $[[round(100*(V2/V1)^3, 1)]]$ %
- [ ] $100$ %
Why: $P \propto V^2$: $\left(\dfrac{[[V2]]}{[[V1]]}\right)^2 \approx [[round(100*(V2/V1)^2, 1)]]$ %.

### A gate with $R = [[R]]$ kΩ drives $C = [[C]]$ fF. About what is its propagation delay?
Given: R = one of 1, 2, 5, 10; C = one of 5, 10, 20, 50
- [x] $[[round(0.69*R*C, 2)]]$ ps
- [ ] $[[R*C]]$ ps
- [ ] $[[round(R*C/0.69, 1)]]$ ps
- [ ] $[[round(0.69*R/C, 3)]]$ ps
Why: $t_{pd} \approx 0.69RC = 0.69 \times [[R]]\ \text{k}\Omega \times [[C]]\ \text{fF} \approx [[round(0.69*R*C, 2)]]$ ps.

### What is propagation delay?
- [x] The time from an input change until the output follows
- [ ] The clock period
- [ ] The time a signal stays stable
- [ ] The delay before power is switched on
Why: The output needs time to charge or discharge its load.

### What is the critical path?
- [ ] The shortest path in a circuit
- [x] The slowest path between flip-flops, which limits the clock frequency
- [ ] The path carrying the most current
- [ ] The power supply line
Why: The clock period must be at least the critical path's delay.

### What happens to an input voltage between $V_{IL}$ and $V_{IH}$?
- [ ] It is read as 1
- [ ] It is read as 0
- [x] It is undefined: it may be read either way
- [ ] The gate turns off
Why: Only voltages below $V_{IL}$ or above $V_{IH}$ are guaranteed.

### Why is lowering the supply voltage so effective for saving power?
- [ ] Power is proportional to $1/V$
- [x] Dynamic power grows with the square of the voltage
- [ ] It removes leakage completely
- [ ] It makes the circuit faster
Why: $P = \alpha CV^2f$: halving $V$ cuts power to a quarter.

### What is the downside of lowering the supply voltage?
- [x] Transistors switch more slowly
- [ ] Power goes up
- [ ] Noise margins grow
- [ ] Nothing
Why: Less gate voltage means less drive current, so capacitances charge more slowly.

### What is the activity factor $\alpha$?
- [ ] The clock frequency
- [x] The fraction of clock cycles in which a node actually switches
- [ ] The supply voltage
- [ ] The number of gates
Why: Nodes that don't switch use no dynamic power.

### What is leakage power?
- [ ] Power used only while switching
- [x] Power from small currents that flow even through transistors that are off
- [ ] Power lost in the clock
- [ ] Power from the noise margins
Why: It is static power, and it grows as transistors shrink.

### How much energy does a node take from the supply per charge–discharge cycle?
- [ ] $\tfrac12 CV$
- [x] $CV^2$
- [ ] $CV$
- [ ] $C/V$
Why: Half is lost in the pull-up while charging and the stored half is lost while discharging.
