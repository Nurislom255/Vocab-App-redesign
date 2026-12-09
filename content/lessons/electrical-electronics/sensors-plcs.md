---
title: Sensors and digital control
word: PLC
week: 14
topic: Sensors and digital control
tier: full
minutes: 8
---
## Core idea

An automated line senses (Is a part there? How hot is it?), decides (logic), and acts (start a motor, open a valve). **Industrial sensors** provide the inputs, **logic** makes the decisions, and a **PLC** (programmable logic controller) runs that logic reliably, 24/7, on the factory floor.

## Industrial sensors

**Discrete (on/off):**
- **Limit switches**: mechanical contact.
- **Inductive proximity**: detects metal without contact (a few mm).
- **Capacitive proximity**: detects most materials, including liquids and plastics.
- **Photoelectric**: through-beam, retro-reflective or diffuse light beams.
- Output types: **PNP** (sourcing, switches +24 V to the input) or **NPN** (sinking); **NO** (normally open) or **NC** (normally closed). Safety circuits use NC so a broken wire is seen as "stop".

**Analogue:**
- Temperature: thermocouples, RTDs (Pt100: 100 Ω at 0 °C, about 0.385 Ω/°C).
- Pressure transducers, load cells (strain gauges), flow meters, level sensors.
- **Encoders** for position and speed (pulses per revolution).
- Standard signals: **4–20 mA** (live zero: 0 mA means a broken wire), 0–10 V.

Scaling a 4–20 mA signal: $\text{value} = \text{min} + \frac{I - 4}{16}(\text{max} - \text{min})$.

## Logic gates

| Gate | Output is 1 when… |
|---|---|
| AND | all inputs are 1 |
| OR | any input is 1 |
| NOT | the input is 0 |
| NAND / NOR | the inverse of AND / OR |
| XOR | the inputs differ |

Truth tables and **Boolean algebra** (e.g. De Morgan: NOT(A AND B) = NOT A OR NOT B) describe and simplify control logic.

## PLCs

A rugged industrial computer with input and output modules. It runs a **scan cycle** repeatedly (every few ms): read all inputs → execute the program → update all outputs.

**Ladder logic** (IEC 61131-3) looks like relay wiring diagrams: each **rung** connects contacts (inputs: −| |− normally open, −|/|− normally closed) to a coil (output). Contacts in series = AND; in parallel = OR.

**Start/stop seal-in** (latching) circuit: Start (NO) in parallel with the motor's own contact, in series with Stop (NC) → Motor coil. Press Start → motor runs and its contact holds the rung on; press Stop → the rung breaks.

Plus timers (TON, TOF), counters (CTU) and comparison blocks. Emergency stops must also act through hard-wired safety circuits, not just PLC code.

## Example

A conveyor stops when a photoelectric sensor sees a box at the end, unless an operator holds Override. Rung: Start (NO) ∥ Motor contact, in series with Stop (NC) and [Box sensor (NC) ∥ Override (NO)] → Motor. A pressure transmitter (0–10 bar, 4–20 mA) reading 13.6 mA means 6 bar.

## Recap

- Discrete sensors: limit, inductive, capacitive, photoelectric; PNP/NPN; NO/NC.
- Analogue: RTD, thermocouple, load cell, encoder; 4–20 mA live zero.
- Gates AND/OR/NOT/NAND/NOR/XOR; Boolean algebra.
- PLC scan: inputs → program → outputs; ladder: series = AND, parallel = OR; seal-in.

## Check yourself

### Which sensor detects metal parts without contact?
- [x] An inductive proximity sensor
- [ ] A capacitive sensor only
- [ ] A thermocouple
Why: It senses eddy currents in metal.

### Why are 4–20 mA signals used rather than 0–20 mA?
- [x] 0 mA then indicates a fault, such as a broken wire
- [ ] 4 mA is safer for people
- [ ] Sensors can't produce 0 mA
Why: A "live zero".

## Final test

### A 4–20 mA transmitter covers [[lo]] to [[hi]] bar. It reads [[I]] mA. What is the pressure?
Given: lo = one of 0, 1; hi = one of 10, 16, 25, 100; I = 4..20
- [x] [[round(lo + (I - 4)/16*(hi - lo), 3)]] bar
- [ ] [[round(lo + I/20*(hi - lo), 3)]] bar
- [ ] [[round(lo + I/16*(hi - lo), 3)]] bar
- [ ] [[I]] bar
Why: $[[lo]] + ([[I]] - 4)/16 \times [[hi - lo]]$.

### A Pt100 sensor (100 Ω at 0 °C, 0.385 Ω/°C) reads [[R]] Ω. What is the temperature?
Given: t = 10..200 step 5; R = 100 + 0.385*t
- [x] [[t]] °C
- [ ] [[round(R - 100, 2)]] °C
- [ ] [[round(R/0.385, 1)]] °C
- [ ] [[round((R - 100)*0.385, 2)]] °C
Why: $(R - 100)/0.385 = [[t]]$.

### An encoder gives [[p]] pulses per revolution. It counts [[c]] pulses in one second. What is the speed?
Given: p = one of 100, 360, 500, 1000, 1024; c = 500..20000 step 500
- [x] [[round(c/p*60, 2)]] rpm
- [ ] [[round(c/p, 3)]] rpm
- [ ] [[round(c*p/60, 0)]] rpm
- [ ] [[round(c/60, 2)]] rpm
Why: $[[c]]/[[p]]$ rev/s × 60.

### A = [[pick(a, "0", "1")]], B = [[pick(b, "0", "1")]]. What do AND, OR and XOR give?
Given: a = 0..1; b = 0..1
- [x] [[if(a == 1 and b == 1, 1, 0)]], [[if(a == 1 or b == 1, 1, 0)]], [[if(a != b, 1, 0)]]
- [ ] [[if(a == 1 or b == 1, 1, 0)]], [[if(a == 1 and b == 1, 1, 0)]], [[if(a != b, 0, 1)]]
- [ ] [[if(a == 1 and b == 1, 0, 1)]], [[if(a == 1 or b == 1, 0, 1)]], [[if(a != b, 1, 0)]]
Why: AND needs both; OR needs either; XOR needs them to differ.

### A PLC scan takes [[s]] ms. A sensor pulse lasts [[p]] ms. Is the PLC guaranteed to see it?
Given: s = one of 2, 5, 10, 20; p = one of 1, 3, 8, 15, 30, 50
Require: s != p
- [x] [[if(p > s, "Yes, the pulse is longer than one scan", "No, it could fall between input reads")]]
- [ ] [[if(p > s, "No, it could fall between input reads", "Yes, the pulse is longer than one scan")]]
- [ ] Only if the output is on
Why: Inputs are read once per scan of [[s]] ms; a [[p]] ms pulse [[if(p > s, "spans", "may miss")]] a read.

### What is a PLC?
- [x] A rugged industrial computer that runs control logic in a repeated scan cycle
- [ ] A type of sensor
- [ ] A power supply
- [ ] A motor starter only
Why: Programmable logic controller.

### What is the PLC scan cycle?
- [x] Read inputs → execute program → update outputs, repeatedly
- [ ] Update outputs → read inputs → stop
- [ ] Run once at power-up
- [ ] Only when a button is pressed
Why: Every few milliseconds.

### In ladder logic, contacts in series represent:
- [x] AND
- [ ] OR
- [ ] NOT
- [ ] XOR
Why: All must close for current to flow.

### In ladder logic, contacts in parallel represent:
- [x] OR
- [ ] AND
- [ ] NOT
- [ ] NAND
Why: Any branch can complete the rung.

### What is a seal-in (latching) circuit?
- [x] A rung where the output's own contact holds it on after a momentary Start press
- [ ] A circuit that never turns off
- [ ] A timer
- [ ] A safety relay
Why: Stop (NC) breaks the rung.

### Why do safety circuits use normally closed contacts?
- [x] A broken wire then acts like pressing stop (fail-safe)
- [ ] NC switches are cheaper
- [ ] NO switches can't be wired
- [ ] To use less current
Why: Faults lead to a safe state.

### What is a PNP sensor output?
- [x] A sourcing output that switches +24 V to the PLC input
- [ ] A sinking output that switches to 0 V
- [ ] An analogue output
- [ ] A relay contact only
Why: NPN sinks.

### Which sensor detects liquids and plastic through a container wall?
- [x] Capacitive proximity sensor
- [ ] Inductive sensor
- [ ] Limit switch
- [ ] Thermocouple
Why: It senses dielectric changes.

### What does De Morgan's law state?
- [x] NOT(A AND B) = NOT A OR NOT B
- [ ] A AND B = A OR B
- [ ] NOT(A OR B) = A AND B
- [ ] A XOR A = 1
Why: Used to simplify logic.

### Should an emergency stop rely only on PLC code?
- [ ] Yes
- [x] No, it needs a hard-wired or certified safety circuit too
- [ ] Only for small machines
- [ ] It doesn't matter
Why: Safety must not depend on standard software.
