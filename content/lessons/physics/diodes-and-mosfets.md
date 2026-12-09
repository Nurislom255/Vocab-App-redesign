---
title: Diodes and MOSFETs
word: transistor
week: 10
topic: Diodes, MOS capacitors, MOSFETs and switching
tier: hard
minutes: 6
majors: cs
---
## Core idea

Join p-type and n-type silicon and you get a **diode**, a one-way valve for current. Put a metal gate on top of silicon, separated by a thin insulator, and you get a **MOSFET**, a switch controlled by voltage. A modern processor contains billions of MOSFETs switching billions of times per second. This lesson explains how one switch works and what limits its speed.

## The pn junction and the diode

Where p-type meets n-type, electrons from the n side fill holes on the p side. This leaves a thin **depletion region** with no free carriers and a built-in electric field that stops further flow.

- **Forward bias** (p side more positive): the barrier shrinks and current flows once the voltage passes about **0.7 V** for silicon.
- **Reverse bias**: the barrier grows and almost no current flows.

A simple circuit model: a forward-biased silicon diode drops 0.7 V, so with a source $V_s$ and a resistor $R$ in series, $I = \dfrac{V_s - 0.7}{R}$. Reversed, $I \approx 0$. Diodes rectify AC into DC and protect chip inputs.

## The MOS capacitor

A **MOS** structure is Metal (the gate), Oxide (a thin insulator, SiO₂ or similar), Semiconductor. It is a capacitor. The gate capacitance per area is

$$C_{ox} = \frac{\varepsilon_{ox}}{t_{ox}}$$

with $\varepsilon_{ox} \approx 3.45 \times 10^{-11}$ F/m for SiO₂. That works out to $34.5/t_{ox}$ fF/µm² with $t_{ox}$ in nm: thinner oxide, larger capacitance, stronger control. A gate of width $W$ and length $L$ has $C = C_{ox} W L$.

A positive gate voltage on p-type silicon pushes holes away and pulls electrons to the surface. Beyond the **threshold voltage** $V_t$ the surface fills with electrons: an **inversion layer**, a thin n-type **channel**.

## The MOSFET

An **nMOS** transistor adds two n-type regions, **source** and **drain**, on either side of the gate. With $V_{GS} < V_t$ there is no channel: the switch is **off**. With $V_{GS} > V_t$ the channel connects source and drain: the switch is **on**. A **pMOS** transistor is the mirror image: it turns on when its gate is pulled **low** compared with its source.

When on and saturated, the drain current is roughly

$$I_D = \tfrac{1}{2} k (V_{GS} - V_t)^2$$

where $k$ depends on the mobility, $C_{ox}$ and $W/L$. Above threshold, more gate voltage means more current: quadratically.

## Switching speed

In logic, a MOSFET acts like a switch with an on-resistance $R_{on}$ that charges or discharges the capacitance $C$ of the wires and gates it drives. The **time constant** is $\tau = RC$; with $R$ in kΩ and $C$ in fF, $\tau$ comes out in picoseconds. Smaller transistors have smaller capacitances, which is one reason chips got faster as transistors shrank.

## Worked example

A 5 V source drives a diode and a 470 Ω resistor: $I = (5 - 0.7)/470 \approx 9.1$ mA. A gate with $t_{ox} = 2$ nm has $C_{ox} = 17.25$ fF/µm²; with $W = 1$ µm and $L = 0.1$ µm, $C \approx 1.7$ fF.

## Recap

- pn junction: depletion region; forward bias conducts above about 0.7 V, reverse bias blocks.
- Diode circuit: $I = (V_s - 0.7)/R$.
- MOS capacitor: $C_{ox} = \varepsilon_{ox}/t_{ox}$; above $V_t$ an inversion channel forms.
- nMOS on when $V_{GS} > V_t$; pMOS on when its gate is low. $I_D = \tfrac12 k(V_{GS} - V_t)^2$.
- Switching time constant $\tau = R_{on}C$.

## Check yourself

### A silicon diode is reverse-biased. What current flows?
- [ ] A large current
- [x] Almost none
- [ ] Exactly 0.7 A
Why: Reverse bias widens the depletion region, which blocks the flow.

### What turns an nMOS transistor on?
- [x] A gate–source voltage above the threshold voltage
- [ ] A gate–source voltage of 0 V
- [ ] Heating it
Why: Above $V_t$ an electron channel forms between source and drain.

### What happens to $C_{ox}$ when the oxide is made thinner?
- [ ] It falls
- [x] It rises
- [ ] It stays the same
Why: $C_{ox} = \varepsilon_{ox}/t_{ox}$.

## Final test

### A $[[V]]$ V source drives a forward-biased silicon diode in series with a $[[R]]$ Ω resistor. What current flows?
Given: V = 3..12; R = one of 100, 220, 470, 1000
- [x] $[[round((V - 0.7)*1000/R, 2)]]$ mA
- [ ] $[[round(V*1000/R, 2)]]$ mA
- [ ] $[[round((V + 0.7)*1000/R, 2)]]$ mA
- [ ] $0$ mA
Why: The diode drops about 0.7 V: $I = \dfrac{[[V]] - 0.7}{[[R]]} \approx [[round((V - 0.7)*1000/R, 2)]]$ mA.

### A MOS gate has an oxide $[[t]]$ nm thick ($\varepsilon_{ox} = 3.45 \times 10^{-11}$ F/m). What is $C_{ox}$?
Given: t = one of 1.5, 2, 3, 5, 10
- [x] $[[round(34.5/t, 2)]]$ fF/µm²
- [ ] $[[round(34.5*t, 1)]]$ fF/µm²
- [ ] $34.5$ fF/µm²
- [ ] $[[round(3.45/t, 3)]]$ fF/µm²
Why: $C_{ox} = \dfrac{3.45 \times 10^{-11}}{[[t]] \times 10^{-9}}$ F/m², and 1 F/m² = 1000 fF/µm², which gives $\dfrac{34.5}{[[t]]} \approx [[round(34.5/t, 2)]]$ fF/µm².

### A gate with $C_{ox} = 10$ fF/µm² is $[[W]]$ µm wide and $[[L]]$ µm long. What is its capacitance?
Given: W = one of 1, 2, 4; L = one of 0.1, 0.2, 0.5
- [x] $[[10*W*L]]$ fF
- [ ] $[[10*(W + L)]]$ fF
- [ ] $[[10*W/L]]$ fF
- [ ] $[[W*L]]$ fF
Why: $C = C_{ox} W L = 10 \times [[W]] \times [[L]] = [[10*W*L]]$ fF.

### An nMOS transistor has $k = [[k]]$ mA/V² and $V_t = 0.5$ V. What is its saturation current at $V_{GS} = [[g]]$ V?
Given: k = one of 1, 2, 4; g = one of 1.1, 1.2, 1.8, 2.5
- [x] $[[round(0.5*k*(g - 0.5)^2, 3)]]$ mA
- [ ] $[[round(k*(g - 0.5)^2, 3)]]$ mA
- [ ] $[[round(0.5*k*g^2, 3)]]$ mA
- [ ] $[[round(0.5*k*(g - 0.5), 3)]]$ mA
Why: $I_D = \tfrac{1}{2}k(V_{GS} - V_t)^2 = \tfrac{1}{2} \times [[k]] \times [[g - 0.5]]^2 \approx [[round(0.5*k*(g - 0.5)^2, 3)]]$ mA.

### An nMOS transistor has $V_t = [[vt]]$ V. Its source is at 0 V and its gate at $[[g]]$ V. Is it on?
Given: vt = one of 0.4, 0.5, 0.7; g = one of 0, 0.3, 0.6, 1.2, 1.8
Require: g != vt
- [x] [[if(g > vt, "On", "Off")]]: $V_{GS} = [[g]]$ V is [[if(g > vt, "above", "below")]] $V_t$
- [ ] [[if(g > vt, "Off", "On")]]: $V_{GS} = [[g]]$ V is [[if(g > vt, "below", "above")]] $V_t$
- [ ] On: any gate voltage turns an nMOS on
- [ ] Off: an nMOS needs a negative gate voltage
Why: An nMOS conducts only when $V_{GS} > V_t$; here $[[g]]$ V is [[if(g > vt, "above", "below")]] $[[vt]]$ V.

### A transistor with $R_{on} = [[R]]$ kΩ drives a $[[C]]$ fF load. What is the time constant?
Given: R = one of 1, 2, 5, 10; C = one of 10, 20, 50
- [x] $[[R*C]]$ ps
- [ ] $[[R*C]]$ ns
- [ ] $[[round(R/C, 3)]]$ ps
- [ ] $[[R + C]]$ ps
Why: $\tau = RC = [[R]] \times 10^3 \times [[C]] \times 10^{-15} = [[R*C]] \times 10^{-12}$ s $= [[R*C]]$ ps.

### What is the depletion region?
- [x] A thin zone at a pn junction with no free carriers
- [ ] The metal gate of a transistor
- [ ] A region full of free electrons
- [ ] The oxide layer
Why: Electrons and holes there have combined, leaving fixed charges and a built-in field.

### When does a silicon diode conduct well?
- [ ] When reverse-biased
- [x] When forward-biased by more than about 0.7 V
- [ ] At any voltage
- [ ] Only with AC
Why: The forward voltage must overcome the junction barrier.

### What does MOS stand for?
- [x] Metal–Oxide–Semiconductor
- [ ] Many-Output Switch
- [ ] Magnetic Oxide Silicon
- [ ] Main Operating System
Why: The gate, the insulating oxide and the silicon below form the structure.

### What is the inversion layer?
- [ ] The oxide under the gate
- [x] A thin layer of electrons at the surface of p-type silicon, formed above the threshold voltage
- [ ] A layer of holes in n-type silicon
- [ ] The drain region
Why: It forms the n-type channel that connects source and drain.

### When is a pMOS transistor on?
- [ ] When its gate is high compared with its source
- [x] When its gate is pulled low compared with its source
- [ ] Always
- [ ] Never in logic circuits
Why: It is the mirror image of nMOS, with holes forming the channel.

### How does the saturation current depend on $V_{GS} - V_t$?
- [ ] Linearly
- [x] Quadratically
- [ ] Exponentially
- [ ] Not at all
Why: $I_D = \tfrac12 k(V_{GS} - V_t)^2$.

### Why did shrinking transistors make chips faster?
- [ ] Smaller transistors use higher voltages
- [x] Their capacitances are smaller, so $RC$ switching times are shorter
- [ ] Electrons move faster in small transistors
- [ ] They have no resistance
Why: Less charge needs to move to switch each node.

### What is a diode used for in a power supply?
- [x] Rectifying AC into DC by letting current flow one way only
- [ ] Storing charge
- [ ] Amplifying voltage
- [ ] Measuring current
Why: It blocks the reverse half of each AC cycle.

### What terminals does a MOSFET have?
- [ ] Anode and cathode
- [x] Gate, source and drain (and the body)
- [ ] Base, emitter and collector
- [ ] Positive and negative only
Why: The gate voltage controls the channel between source and drain.
