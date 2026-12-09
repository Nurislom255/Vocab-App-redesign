---
title: Electric machines
word: induction motor
week: 11
topic: Electric machines
tier: full
minutes: 8
---
## Core idea

Electric motors use about two-thirds of industrial electricity, driving pumps, fans, conveyors and compressors. Choosing, starting and controlling them well is one of the biggest energy levers an industrial engineer has.

## Principle

A current-carrying conductor in a magnetic field feels a force (F = BIL). Arranged around a shaft, these forces give **torque**. The same machine run backwards is a **generator**.

## DC motors

A commutator and brushes reverse the armature current each half-turn so torque stays in one direction. Speed is roughly proportional to armature voltage; torque to current. Easy speed control, but brushes wear. **Brushless DC** (BLDC) and servo motors use electronic commutation: robots, drones, CNC axes.

## Three-phase induction motors

The workhorse of industry: simple, robust, cheap.

- Three-phase currents in the stator make a **rotating magnetic field** at the **synchronous speed**
  $$n_s = \frac{120 f}{p} \text{ rpm}$$
  (p = number of poles): at 50 Hz, 2-pole → 3000 rpm, 4-pole → 1500 rpm.
- The field induces currents in the rotor bars (squirrel cage), which produce torque. The rotor must turn slightly slower than the field, or nothing would be induced: **slip**
  $$s = \frac{n_s - n}{n_s}$$
  typically 2–5 % at full load (a 4-pole motor runs at ~1450 rpm).

## Starting

At start, an induction motor draws **5–8 × rated current**. Options:
- **Direct-on-line** (DOL): simple, small motors.
- **Star–delta**: ⅓ current and torque.
- **Soft starter**: ramps the voltage.
- **Variable frequency drive** (VFD): smooth, full control.

## Variable frequency drives

A VFD rectifies the supply to DC and inverts it back to variable-frequency, variable-voltage AC, setting the motor speed. For centrifugal pumps and fans, **affinity laws** apply: flow ∝ speed, pressure ∝ speed², **power ∝ speed³**. Running a fan at 80 % speed needs only about 51 % power, far better than throttling with a damper.

## Selection

Consider: power and torque needed (plus margin), speed, duty cycle, starting method, efficiency class (IE3/IE4), enclosure (IP rating), mounting and environment.

Torque and power: $P = T\omega = T\frac{2\pi n}{60}$.

## Example

A conveyor needs 60 N·m at 1450 rpm: P = 60 × 2π × 1450/60 ≈ 9.1 kW, so choose the next standard size, an 11 kW 4-pole IE3 motor. Its synchronous speed is 1500 rpm and full-load slip about 3 %. A VFD lets the line run slower for small batches.

## Recap

- Force on conductors → torque; motors and generators are the same machine.
- DC: commutator, speed ∝ V; BLDC/servo for precision.
- Induction: n_s = 120f/p; slip s = (n_s − n)/n_s, 2–5 %.
- Start DOL, star–delta, soft starter, VFD; fan/pump power ∝ speed³.

## Check yourself

### Why must an induction motor's rotor turn slower than the field?
- [x] Otherwise no current would be induced in the rotor, and no torque produced
- [ ] To keep it cool
- [ ] Because of friction only
Why: Slip is essential.

### How much power does a fan need at half speed?
- [ ] Half
- [ ] A quarter
- [x] About an eighth
Why: Power ∝ speed³.

## Final test

### What is the synchronous speed of a [[p]]-pole motor at [[f]] Hz?
Given: p = one of 2, 4, 6, 8; f = one of 50, 60
- [x] [[120*f/p]] rpm
- [ ] [[60*f/p]] rpm
- [ ] [[120*f*p]] rpm
- [ ] [[240*f/p]] rpm
Why: $n_s = 120f/p$.

### A [[p]]-pole, [[f]] Hz motor runs at [[n]] rpm. What is its slip?
Given: p = one of 2, 4, 6; f = one of 50, 60; k = one of 2, 3, 4, 5; n = 120*f/p*(1 - k/100)
- [x] [[k]] %
- [ ] [[round(100*(120*f/p - n)/n, 2)]] %
- [ ] [[round(120*f/p - n, 0)]] %
- [ ] [[round(100*n/(120*f/p), 1)]] %
Why: $s = (n_s - n)/n_s = ([[120*f/p]] - [[n]])/[[120*f/p]]$.

### A fan uses [[P]] kW at full speed. What power does it need at [[r]] % speed (affinity laws)?
Given: P = one of 5, 11, 15, 22, 37, 55; r = one of 50, 60, 70, 80, 90
- [x] [[round(P*(r/100)^3, 2)]] kW
- [ ] [[round(P*r/100, 2)]] kW
- [ ] [[round(P*(r/100)^2, 2)]] kW
- [ ] [[P]] kW
Why: Power ∝ speed³: [[P]] × [[r/100]]³.

### A motor delivers [[P]] kW at [[n]] rpm. What torque is that?
Given: P = one of 0.75, 2.2, 5.5, 11, 22, 45; n = one of 720, 960, 1450, 2900
- [x] [[round(P*1000/(2*pi*n/60), 2)]] N·m
- [ ] [[round(P*1000/n, 3)]] N·m
- [ ] [[round(P*1000*n/60, 0)]] N·m
- [ ] [[round(P*1000/(2*pi*n), 4)]] N·m
Why: $T = P/\omega$.

### A motor's rated current is [[I]] A. Roughly what does it draw at a direct-on-line start (≈ 6×)?
Given: I = 5..100 step 5
- [x] About [[6*I]] A
- [ ] About [[I]] A
- [ ] About [[round(I/6, 1)]] A
- [ ] About [[2*I]] A
Why: Induction motors draw 5–8 × rated current when starting.

### What is a squirrel-cage rotor?
- [x] Bars shorted by end rings, in which currents are induced
- [ ] A rotor with brushes
- [ ] A permanent-magnet rotor
- [ ] A wound rotor with slip rings
Why: Simple and robust.

### What does a commutator do in a DC motor?
- [x] Reverses armature current each half-turn so torque stays in one direction
- [ ] Converts DC to three-phase
- [ ] Measures speed
- [ ] Cools the motor
Why: Brushes rub on it.

### What does a VFD do?
- [x] Supplies variable-frequency, variable-voltage AC to control motor speed
- [ ] Converts AC to DC only
- [ ] Corrects power factor only
- [ ] Starts motors at full voltage
Why: Rectifier + DC link + inverter.

### Why are VFDs used on fans and pumps?
- [x] Power falls with the cube of speed, so slowing them saves a lot of energy
- [ ] They make them louder
- [ ] They increase flow beyond rated
- [ ] They remove the need for motors
Why: Better than throttling.

### What is a soft starter?
- [x] A device that ramps up motor voltage to limit starting current
- [ ] A VFD with no speed control at all times
- [ ] A capacitor bank
- [ ] A brake
Why: Cheaper than a VFD if speed control isn't needed.

### Which motors are used for precise positioning in robots and CNC?
- [x] Servo and brushless DC motors
- [ ] Large induction motors on DOL
- [ ] Universal motors
- [ ] Generators
Why: Electronic commutation with feedback.

### What is IE3/IE4?
- [x] Motor efficiency classes
- [ ] Enclosure ratings
- [ ] Voltage classes
- [ ] Wiring codes
Why: Higher = more efficient.

### What fraction of industrial electricity do motors use?
- [x] About two-thirds
- [ ] About 5 %
- [ ] About 20 %
- [ ] Almost none
Why: Pumps, fans, compressors, conveyors.

### How do you reverse a three-phase induction motor?
- [x] Swap any two supply lines
- [ ] Reverse the neutral
- [ ] Add a capacitor
- [ ] It can't be reversed
Why: The rotating field reverses.

### What is a generator?
- [x] An electric machine converting mechanical energy into electrical energy
- [ ] A motor that uses DC only
- [ ] A transformer
- [ ] A battery
Why: The same principle run backwards.
