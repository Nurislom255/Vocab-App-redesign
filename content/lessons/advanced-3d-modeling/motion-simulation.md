---
title: Motion simulation
word: motion study
week: 10
topic: Motion simulation
tier: full
minutes: 7
---
## Core idea

Before building a mechanism, you want to know: does it move as intended, how fast, and what motor torque and joint forces does it need? A **motion study** treats the assembly's mates as joints, applies motors, forces, gravity and contacts, and calculates the motion over time. The results size motors, bearings and links.

## Levels of motion study

- **Animation**: moves parts between positions for presentation; no physics.
- **Basic motion**: approximate physics (gravity, springs, contact); good for quick checks.
- **Motion analysis** (kinematic/dynamic): rigid-body dynamics with mass, inertia, friction, damping. Outputs forces, torques, power, velocities and accelerations.

## Setting up

1. Make sure mates represent real joints (concentric = revolute; coincident + concentric = pin; slider = prismatic). Remove **redundant** mates, which over-constrain the solver.
2. Assign **materials** (mass and inertia matter).
3. Add **motors**: rotary or linear, constant speed, distance, or time-based profiles. Use smooth profiles (cycloidal, S-curve); a sudden speed step gives huge acceleration spikes.
4. Add **forces**, **springs**, **dampers**, **gravity**, and **contacts** where parts hit.
5. Set the duration and frames per second.

## Results

Plot: displacement, velocity, acceleration of points; **motor torque** and **power**; reaction forces at joints (for bearing selection); trace paths (e.g. a gripper tip). Export loads to FEA (week 11) for the worst instant.

Required motor power: P = Tω. Include a safety margin and gearbox efficiency.

## Common checks

- **Interference** during motion.
- Dead points and toggle positions in linkages.
- Cycle time (e.g. pick-and-place at 30 cycles per minute).
- Peak vs RMS torque for motor sizing.

## Example

A pick-and-place arm (0.6 m, 2 kg payload at the tip, arm 1.5 kg) swings 90° in 0.5 s with an S-curve profile. The study shows peak motor torque 18 N·m and peak speed 5.1 rad/s; peak power ≈ 70 W. The designer picks a 100 W servo with a 10:1 gearbox.

## Recap

- Animation vs basic motion vs motion analysis.
- Mates as joints; remove redundant mates; assign materials.
- Motors with smooth profiles; forces, springs, gravity, contacts.
- Plot torque, power, reaction forces, paths; export loads to FEA.

## Check yourself

### Which study type gives motor torque and joint forces?
- [ ] Animation
- [ ] Screenshot
- [x] Motion analysis
Why: It solves rigid-body dynamics with mass and inertia.

### Why use a smooth motion profile?
- [x] A sudden speed step causes very large accelerations and torques
- [ ] It looks nicer only
- [ ] The solver requires it
Why: Acceleration = change of speed over time.

## Final test

### A motor delivers [[T]] N·m at [[n]] rpm. What power is that?
Given: T = one of 2, 5, 10, 18, 25, 40; n = one of 30, 60, 120, 300, 1000
- [x] [[round(T*2*pi*n/60, 1)]] W
- [ ] [[round(T*n, 0)]] W
- [ ] [[round(T*n/60, 2)]] W
- [ ] [[round(T*2*pi*n, 0)]] W
Why: $P = T \times 2\pi n/60$.

### A [[m]] kg load sits [[r]] m from a pivot, arm horizontal. What static torque is needed to hold it? (g = 9.81)
Given: m = one of 0.5, 1, 2, 5, 10; r = one of 0.1, 0.2, 0.3, 0.5, 0.6
- [x] [[round(m*9.81*r, 3)]] N·m
- [ ] [[round(m*r, 3)]] N·m
- [ ] [[round(m*9.81/r, 2)]] N·m
- [ ] [[round(m*9.81*r^2, 4)]] N·m
Why: $T = mgr$.

### A pick-and-place makes [[c]] cycles per minute. What is the cycle time?
Given: c = one of 10, 12, 15, 20, 24, 30, 40, 60
- [x] [[round(60/c, 2)]] s
- [ ] [[round(c/60, 3)]] s
- [ ] [[c]] s
- [ ] [[round(3600/c, 0)]] s
Why: 60 s ÷ [[c]].

### A motion study runs [[t]] s at [[f]] frames per second. How many frames are computed?
Given: t = one of 1, 2, 5, 10; f = one of 25, 30, 50, 100
- [x] [[t*f]]
- [ ] [[t + f]]
- [ ] [[round(f/t, 2)]]
- [ ] [[t*f*60]]
Why: [[t]] × [[f]].

### A motor's peak torque is [[T]] N·m. With a [[i]]:1 gearbox (efficiency [[e]]), what torque must the motor itself supply?
Given: T = 10..100 step 10; i = one of 5, 10, 20, 50; e = one of 0.8, 0.9, 0.95
- [x] [[round(T/(i*e), 3)]] N·m
- [ ] [[round(T/i, 3)]] N·m
- [ ] [[round(T*i/e, 1)]] N·m
- [ ] [[round(T*e/i, 3)]] N·m
Why: Gearbox multiplies torque by i × efficiency.

### What does a motion study do?
- [x] Simulates how an assembly moves under motors, forces and gravity over time
- [ ] Calculates stress in parts
- [ ] Renders images
- [ ] Creates drawings
Why: Rigid-body dynamics.

### What is a redundant mate?
- [x] A mate that over-constrains motion, duplicating what others already constrain
- [ ] A missing mate
- [ ] A broken mate
- [ ] A mate to the origin
Why: Can cause solver problems and wrong reaction forces.

### Why assign materials in motion analysis?
- [x] Mass and inertia affect forces and torques
- [ ] For colour
- [ ] They don't matter
- [ ] For rendering only
Why: Dynamics depends on mass.

### What are joint reaction forces used for?
- [x] Selecting bearings and pins, and as loads for FEA
- [ ] Rendering
- [ ] Naming parts
- [ ] Drawing borders
Why: They are the loads the joints carry.

### What is a dead point in a linkage?
- [x] A position where the linkage can't be driven further by the input
- [ ] A failed part
- [ ] The fastest point
- [ ] A missing mate
Why: Links align.

### What is the difference between basic motion and motion analysis?
- [x] Motion analysis uses accurate dynamics with friction, damping and full results
- [ ] Basic motion is more accurate
- [ ] They are the same
- [ ] Motion analysis has no physics
Why: Basic motion is approximate.

### Why compare peak and RMS torque when sizing a motor?
- [x] Peak must be within short-term limits; RMS decides heating
- [ ] Only peak matters
- [ ] Only average matters
- [ ] Torque doesn't matter
Why: Servo motor datasheets give both.

### What does a trace path show?
- [x] The path a chosen point follows during the motion
- [ ] Mate errors
- [ ] Rebuild time
- [ ] Stress
Why: e.g. a gripper tip.

### What is an animation study?
- [x] A presentation of movement between positions, without physics
- [ ] A dynamic analysis
- [ ] An FEA study
- [ ] A drawing
Why: Good for showing assembly sequences.

### What mates make a revolute joint?
- [x] Concentric plus a coincident face to stop sliding
- [ ] Parallel only
- [ ] Distance only
- [ ] None
Why: Allows rotation only.
