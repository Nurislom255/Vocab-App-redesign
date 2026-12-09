---
title: Three-phase systems
word: three-phase
week: 9
topic: Three-phase systems
tier: full
minutes: 7
---
## Core idea

Factories run on **three-phase** power: three sinusoidal voltages, 120° apart. It delivers constant (not pulsing) power, needs less copper than single phase for the same power, and makes rotating magnetic fields that drive induction motors with no extra parts.

## Line and phase quantities

A three-phase supply has three **lines** (L1, L2, L3) and often a **neutral** N.

- **Phase voltage** V_ph: between a line and neutral (e.g. 230 V).
- **Line voltage** V_L: between two lines (e.g. 400 V).

For a balanced system, $V_L = \sqrt{3}\,V_{ph}$: 230 × √3 ≈ 400 V in Europe; 120 × √3 ≈ 208 V in the US.

## Star (Y) and delta (Δ)

| | Star (Y) | Delta (Δ) |
|---|---|---|
| Voltage across each load | V_L/√3 | V_L |
| Current in each load | = line current | I_L/√3 |
| Neutral | available | none |

Star allows mixed single-phase loads (lighting, sockets) from line to neutral. Delta is common for motor windings.

**Star–delta starting**: a motor starts in star (each winding sees V_L/√3, so starting current and torque are ⅓ of delta) and then switches to delta to run.

## Three-phase power

For any balanced load:
$$P = \sqrt{3}\,V_L I_L \cos\theta, \qquad S = \sqrt{3}\,V_L I_L$$
Equivalently, 3 × the per-phase power.

## Balance and the neutral

In a balanced star system, the three phase currents sum to zero, so the neutral carries no current. Unbalanced single-phase loads put current in the neutral; designers spread single-phase loads evenly across phases. Non-linear loads (drives, LED drivers) produce harmonics that can overload neutrals.

## Industrial supply

Typical arrangement: utility medium voltage (e.g. 10–11 kV) → plant transformer → 400 V three-phase distribution board → motor control centres, sub-boards, and 230 V single-phase circuits.

## Example

A 15 kW motor (output), efficiency 0.9, PF 0.85, on 400 V: input P = 16.7 kW; I_L = 16,700/(√3 × 400 × 0.85) ≈ 28.3 A.

## Recap

- Three voltages 120° apart; constant power; less copper; rotating field.
- V_L = √3 V_ph (400/230 V).
- Star: phase V = V_L/√3, I = I_L; delta: phase V = V_L, I = I_L/√3.
- P = √3 V_L I_L cos θ; balanced → no neutral current.

## Check yourself

### What is the line voltage of a 230 V phase-voltage star system?
- [ ] 230 V
- [x] About 400 V
- [ ] 690 V
Why: × √3.

### In a balanced star system, what current flows in the neutral?
- [x] None
- [ ] Three times the line current
- [ ] The line current
Why: The phase currents sum to zero.

## Final test

### A balanced three-phase load: V_L = [[V]] V, I_L = [[I]] A, PF = [[pf]]. What is the total real power?
Given: V = one of 208, 400, 415, 690; I = 5..100 step 5; pf = one of 0.7, 0.8, 0.85, 0.9, 1
- [x] [[round(sqrt(3)*V*I*pf/1000, 2)]] kW
- [ ] [[round(V*I*pf/1000, 2)]] kW
- [ ] [[round(3*V*I*pf/1000, 2)]] kW
- [ ] [[round(sqrt(3)*V*I*pf, 0)]] kW
Why: $\sqrt{3} \times [[V]] \times [[I]] \times [[pf]]$.

### A star system has phase voltage [[V]] V. What is the line voltage?
Given: V = one of 120, 127, 220, 230, 240, 277
- [x] [[round(V*sqrt(3), 1)]] V
- [ ] [[round(V/sqrt(3), 1)]] V
- [ ] [[V*3]] V
- [ ] [[V*2]] V
Why: $V_L = \sqrt{3} V_{ph}$.

### A [[P]] kW motor (output), efficiency [[e]], PF [[pf]], runs on [[V]] V three-phase. What line current does it draw?
Given: P = one of 2.2, 4, 7.5, 11, 15, 22, 37; e = one of 0.85, 0.9, 0.92; pf = one of 0.8, 0.85, 0.88; V = one of 400, 415
- [x] [[round(P*1000/(e*sqrt(3)*V*pf), 2)]] A
- [ ] [[round(P*1000/(sqrt(3)*V*pf), 2)]] A
- [ ] [[round(P*1000/(e*V*pf), 2)]] A
- [ ] [[round(P*1000*e/(sqrt(3)*V*pf), 2)]] A
Why: Input = [[P]]/[[e]] kW; $I = P_{in}/(\sqrt3 V_L \cos\theta)$.

### A delta-connected load has line current [[I]] A. What current flows in each phase winding?
Given: I = 5..100 step 5
- [x] [[round(I/sqrt(3), 2)]] A
- [ ] [[I]] A
- [ ] [[round(I*sqrt(3), 2)]] A
- [ ] [[round(I/3, 2)]] A
Why: In delta, $I_{ph} = I_L/\sqrt3$.

### A motor takes [[I]] A starting current direct on line in delta. Roughly what does it take when started in star?
Given: I = 50..400 step 25
- [x] [[round(I/3, 1)]] A
- [ ] [[round(I/sqrt(3), 1)]] A
- [ ] [[I]] A
- [ ] [[I*3]] A
Why: Star–delta starting cuts starting current and torque to about one third.

### What is the phase angle between the voltages of a three-phase supply?
- [x] 120°
- [ ] 90°
- [ ] 180°
- [ ] 60°
Why: Three equally spaced phases.

### Why is three-phase used for industrial power?
- [x] Constant power delivery, less copper per kW, and it creates a rotating field for motors
- [ ] It is safer than single phase
- [ ] It runs at higher frequency
- [ ] It needs no cables
Why: Efficient transmission and simple motors.

### What is a star connection?
- [x] Each load connected between one line and a common neutral point
- [ ] Loads connected between pairs of lines
- [ ] A single-phase circuit
- [ ] A transformer type only
Why: Gives access to neutral.

### What is a delta connection?
- [x] Loads connected between pairs of lines in a closed triangle
- [ ] Loads connected to neutral
- [ ] A DC circuit
- [ ] An earth connection
Why: No neutral.

### Why are single-phase loads spread across all three phases?
- [x] To keep the system balanced and reduce neutral current
- [ ] To increase voltage
- [ ] To make them faster
- [ ] It isn't necessary
Why: Imbalance overloads one phase and the neutral.

### What can overload a neutral even when loads are balanced?
- [x] Harmonic currents from non-linear loads
- [ ] Resistive heaters
- [ ] Power factor capacitors
- [ ] Nothing
Why: Triplen harmonics add in the neutral.

### What is the purpose of star–delta starting?
- [x] To reduce starting current of large induction motors
- [ ] To reverse the motor
- [ ] To increase speed
- [ ] To correct power factor
Why: Lower voltage on each winding at start.

### What is a typical European three-phase line voltage?
- [x] 400 V
- [ ] 230 V
- [ ] 110 V
- [ ] 11 kV
Why: 230 V phase voltage.

### What is the three-phase apparent power formula?
- [x] √3 V_L I_L
- [ ] V_L I_L
- [ ] 3 V_L I_L
- [ ] V_L I_L / √3
Why: Equivalent to 3 V_ph I_ph.

### In star, how does the line current relate to phase current?
- [x] They are equal
- [ ] Line = √3 × phase
- [ ] Line = phase / √3
- [ ] Line = 3 × phase
Why: Each line feeds one phase.
