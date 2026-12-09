---
title: Circuits
word: Ohm's law
week: 13
topic: Circuits
tier: hard
minutes: 6
weeks: cs=6, ie=12
---
## Core idea

A **circuit** is a closed loop that lets charge flow. A battery provides a **voltage** $V$ (in volts): the push. Charge flows as a **current** $I$ (in amperes, A = C/s): the flow. A **resistor** opposes the flow with **resistance** $R$ (in ohms, Ω).

## Ohm's law and power

$$V = IR$$

Double the voltage across a resistor and the current doubles. The power turned into heat or light is

$$P = VI = I^2 R = \frac{V^2}{R} \quad\text{(watts)}$$

## Series and parallel

- **Series** (one after another): the same current flows through each. $R = R_1 + R_2 + \dots$
- **Parallel** (side by side): the same voltage is across each. $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots$ The total is smaller than the smallest resistor. Two equal resistors $R$ in parallel give $R/2$; for two resistors, $R = \dfrac{R_1 R_2}{R_1 + R_2}$.

## Kirchhoff's laws

1. **Junction rule:** the current flowing into a junction equals the current flowing out (charge is conserved).
2. **Loop rule:** around any closed loop the voltage rises and drops add to zero (energy is conserved).

Example: 5 A flows into a junction that splits into two wires; if one carries 2 A, the other carries 3 A.

## RC circuits

A resistor and a capacitor together charge or discharge gradually, not instantly. The **time constant** is

$$\tau = RC$$

Charging from a source $V_0$: $V(t) = V_0\left(1 - e^{-t/\tau}\right)$. Discharging: $V(t) = V_0\,e^{-t/\tau}$. After one $\tau$ a charging capacitor is at about 63% of $V_0$; a discharging one has about 37% left. After $5\tau$ it is practically done.

A nerve cell's membrane behaves like an RC circuit: its resistance and capacitance set how fast the membrane voltage can change, and so how fast signals travel.

## Worked example

A 12 V battery drives two resistors of 4 Ω and 2 Ω in series. $R = 6$ Ω, so $I = 12/6 = 2$ A. The voltage across the 4 Ω resistor is $2 \cdot 4 = 8$ V and across the 2 Ω one $4$ V: together 12 V, as the loop rule says. Power from the battery: $12 \cdot 2 = 24$ W.

## In code

```python
import math
R, C, V0 = 10e3, 100e-6, 5.0      # 10 kΩ, 100 µF, 5 V
tau = R * C                         # 1.0 s
for t in [0, 1, 2, 5]:
    print(t, round(V0 * (1 - math.exp(-t / tau)), 2))   # 0, 3.16, 4.32, 4.97
```

## Recap

- $V = IR$; $P = VI = I^2R = V^2/R$.
- Series: resistances add. Parallel: reciprocals add; the total is smaller.
- Kirchhoff: currents in = currents out; voltages around a loop sum to zero.
- RC: $\tau = RC$; 63% charged after one $\tau$.

## Check yourself

### A 6 Ω resistor carries 2 A. What is the voltage across it?
- [ ] $3$ V
- [x] $12$ V
- [ ] $8$ V
Why: $V = IR = 2 \cdot 6 = 12$ V.

### What is the total of two 10 Ω resistors in parallel?
- [ ] $20$ Ω
- [x] $5$ Ω
- [ ] $10$ Ω
Why: Two equal resistors in parallel give half of one: $10/2 = 5$ Ω.

### $R = 10$ kΩ and $C = 100\ \mu\text{F}$. What is the time constant?
- [x] $1$ s
- [ ] $1000$ s
- [ ] $0.001$ s
Why: $\tau = RC = 10^4 \cdot 10^{-4} = 1$ s.

## Final test

### A $[[R]]$ Ω resistor has $[[V]]$ V across it. What current flows?
Given: R = 2..12; I = 1..6; V = I*R
Require: R != I
- [x] $[[I]]$ A
- [ ] $[[V*R]]$ A
- [ ] $[[round(R/V, 3)]]$ A
- [ ] $[[V]]$ A
Why: $I = \dfrac{V}{R} = \dfrac{[[V]]}{[[R]]} = [[I]]$ A.

### Resistors of $[[a]]$ Ω and $[[b]]$ Ω are connected in [[if(s == 1, "series", "parallel")]]. What is the total resistance?
Given: s = 0..1; t = 0..4; a = pick(t, 3, 4, 6, 10, 12); b = pick(t, 6, 12, 3, 15, 4)
- [x] $[[if(s == 1, a + b, a*b/(a + b))]]$ Ω
- [ ] $[[if(s == 1, a*b/(a + b), a + b)]]$ Ω
- [ ] $[[a*b]]$ Ω
- [ ] $[[abs(a - b)]]$ Ω
Why: [[if(s == 1, "In series resistances add: " + a + " + " + b + " = " + (a + b) + " Ω.", "In parallel: " + a + "·" + b + " / (" + a + " + " + b + ") = " + a*b + "/" + (a + b) + " = " + a*b/(a + b) + " Ω.")]]

### A $[[V]]$ V battery drives resistors of $[[R1]]$ Ω and $[[R2]]$ Ω in series. What is the voltage across the $[[R1]]$ Ω resistor?
Given: R1 = 1..8; R2 = 1..8; I = 1..4; V = I*(R1 + R2)
Require: R1 != R2
- [x] $[[I*R1]]$ V
- [ ] $[[I*R2]]$ V
- [ ] $[[V]]$ V
- [ ] $[[V/2]]$ V
Why: $I = \dfrac{[[V]]}{[[R1 + R2]]} = [[I]]$ A, and $V_1 = IR_1 = [[I]] \cdot [[R1]] = [[I*R1]]$ V.

### A $[[R]]$ Ω heater carries $[[I]]$ A. What power does it use?
Given: R = 2..20; I = 2..10
Require: R != I
- [x] $[[I^2*R]]$ W
- [ ] $[[I*R]]$ W
- [ ] $[[I^2/R]]$ W
- [ ] $[[I*R^2]]$ W
Why: $P = I^2R = [[I^2]] \cdot [[R]] = [[I^2*R]]$ W. $[[I*R]]$ is the voltage, in volts.

### $[[Iin]]$ A flows into a junction that splits into two wires. One carries $[[I1]]$ A. What does the other carry?
Given: Iin = 3..12; I1 = 1..11
Require: I1 < Iin and 2*I1 != Iin
- [x] $[[Iin - I1]]$ A
- [ ] $[[Iin + I1]]$ A
- [ ] $[[I1]]$ A
- [ ] $[[Iin/2]]$ A
Why: Junction rule: currents in = currents out, so $[[Iin]] = [[I1]] + I_2$ and $I_2 = [[Iin - I1]]$ A.

### $R = [[R]]$ kΩ and $C = [[C]]\ \mu\text{F}$. What is the time constant $\tau$?
Given: R = one of 1, 2, 5, 10, 20, 50; C = one of 10, 20, 50, 100, 200
- [x] $[[R*C/1000]]$ s
- [ ] $[[R*C]]$ s
- [ ] $[[round(R/C, 3)]]$ s
- [ ] $[[R*C]] \times 10^{-6}$ s
Why: $\tau = RC = [[R]] \times 10^3\ \Omega \cdot [[C]] \times 10^{-6}\ \text{F} = [[R*C/1000]]$ s.

### A capacitor charges through a resistor from a $[[V0]]$ V source. About what is its voltage after one time constant?
Given: V0 = 5..20 step 5
- [x] $[[round(0.632*V0, 1)]]$ V
- [ ] $[[round(0.368*V0, 1)]]$ V
- [ ] $[[V0]]$ V
- [ ] $[[V0/2]]$ V
Why: $V = V_0(1 - e^{-1}) \approx 0.632 \cdot [[V0]] \approx [[round(0.632*V0, 1)]]$ V. 37% is what's left when discharging.

### What is electric current?
- [x] The rate of flow of charge, in amperes (C/s)
- [ ] The push that drives charge
- [ ] The opposition to the flow
- [ ] The energy stored in a battery
Why: The push is the voltage; the opposition is the resistance.

### What does Ohm's law say?
- [ ] $P = VI$
- [x] $V = IR$
- [ ] $V = I/R$
- [ ] $R = VI$
Why: The current through a resistor is proportional to the voltage across it.

### In a series circuit, what is the same for every resistor?
- [x] The current
- [ ] The voltage
- [ ] The power
- [ ] The resistance
Why: There is only one path, so the same charge flows through each.

### Adding a resistor in parallel does what to the total resistance?
- [ ] Increases it
- [x] Decreases it
- [ ] Leaves it the same
- [ ] Doubles it
Why: Another path lets more current flow, so the total resistance goes down.

### What does Kirchhoff's loop rule express?
- [ ] Conservation of charge
- [x] Conservation of energy: voltages around a loop add to zero
- [ ] Ohm's law
- [ ] That current is the same everywhere
Why: A charge going round the loop must end with the energy it started with. The junction rule is the one about charge.

### What does the time constant $\tau = RC$ tell you?
- [x] How fast the capacitor charges or discharges
- [ ] The maximum voltage
- [ ] The total charge
- [ ] The power used
Why: After one $\tau$ the capacitor is about 63% charged; after about $5\tau$ it is practically full.

### Why is a nerve membrane modelled as an RC circuit?
- [ ] Nerves contain metal wires
- [x] The membrane has both a resistance and a capacitance, which set how fast its voltage changes
- [ ] Nerves produce light
- [ ] Nerves have no resistance
Why: Ion channels act as the resistance and the thin insulating membrane as the capacitor.
