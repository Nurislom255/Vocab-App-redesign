---
title: Assemblies II
word: interference detection
week: 9
topic: Assemblies II
tier: full
minutes: 6
---
## Core idea

A correctly mated assembly can still be wrong: parts may overlap, gears may not mesh, a lid may hit a hinge halfway through its swing. Advanced mates model real mechanisms, **interference detection** finds overlaps, and **motion** checks show whether the product actually works before anything is made.

## Advanced and mechanical mates

- **Limit** mates: a distance or angle allowed to vary between a minimum and a maximum (a drawer that slides 0–300 mm, a lid that opens 0–110°).
- **Width**: centres a tab between two faces.
- **Path**: a point follows a curve.
- **Gear**: two parts rotate in a fixed ratio (teeth₁ : teeth₂).
- **Rack and pinion**: rotation ↔ translation; one turn moves the rack π × pitch diameter.
- **Screw**: rotation ↔ translation by the thread pitch.
- **Cam**: a follower stays tangent to a cam profile.
- **Hinge** / **slot**: shortcuts for common joints.

## Interference detection

Finds volumes where solid parts overlap, listing each pair and the overlap volume. Some overlaps are intended (a press fit, or threads modelled at nominal diameter) and can be ignored; the rest are design errors. **Clearance verification** checks that gaps are at least a minimum value. **Collision detection** during drag stops parts when they touch.

## Exploded views

An **exploded view** moves components apart along their assembly directions in steps, with explode lines showing how they go back together. It is stored in the assembly (as a configuration state) and used in drawings and assembly instructions. Animating it shows the build order.

## Motion

- **Animation**: moves parts with a motor or by keyframes; checks for collisions visually.
- **Basic motion**: adds gravity, springs and contact.
- **Motion analysis**: computes forces, velocities and accelerations (for sizing motors and springs).

## Example

A medication dispenser: a geared knob (20 teeth) drives a carousel (60 teeth), so one knob turn advances the carousel 120°. Interference detection reveals the carousel's 0.4 mm³ overlap with the housing rib; the rib is trimmed. A limit mate on the lid (0–100°) and collision detection show it clears the knob.

## Recap

- Limit mates for ranges; gear, rack-and-pinion, screw and cam mates for mechanisms.
- Interference detection finds overlaps; check which are intended.
- Exploded views show assembly order.
- Motion studies check collisions, forces and speeds.

## Check yourself

### What does a limit mate allow?
- [x] A distance or angle to vary between a minimum and a maximum
- [ ] No motion at all
- [ ] Unlimited motion
Why: Like a drawer with stops.

### Which interference might be intended?
- [ ] A bolt passing through a solid wall
- [x] A press fit between a pin and a hole
- [ ] Two housings overlapping
Why: Press fits overlap by design.

## Final test

### A gear mate: driver [[a]] teeth, driven [[b]] teeth. The driver turns [[r]] revolutions. How many does the driven gear turn?
Given: a = 10..40 step 2; b = 20..80 step 4; r = 1..10
- [x] [[round(r*a/b, 3)]]
- [ ] [[round(r*b/a, 3)]]
- [ ] [[r]]
- [ ] [[round(r*a*b/100, 3)]]
Why: $[[r]] \times [[a]]/[[b]] = [[round(r*a/b, 3)]]$ revolutions.

### A pinion of pitch diameter [[d]] mm turns [[n]] times on a rack. How far does the rack move?
Given: d = 10..60 step 5; n = 1..5
- [x] [[round(pi*d*n, 1)]] mm
- [ ] [[d*n]] mm
- [ ] [[round(pi*d*n/2, 1)]] mm
- [ ] [[round(2*pi*d*n, 1)]] mm
Why: $\pi \times [[d]] \times [[n]] \approx [[round(pi*d*n, 1)]]$ mm.

### A screw mate has a pitch of [[p]] mm. The screw turns [[t]] times. How far does the nut travel?
Given: p = one of 0.5, 1, 1.25, 1.5, 2, 4, 5; t = 2..40
- [x] [[p*t]] mm
- [ ] [[t]] mm
- [ ] [[round(t/p, 2)]] mm
- [ ] [[round(pi*p*t, 1)]] mm
Why: $[[p]] \times [[t]] = [[p*t]]$ mm.

### An assembly has [[n]] parts. Interference detection compares every pair. How many pairs is that?
Given: n = 3..40
- [x] [[n*(n - 1)/2]]
- [ ] [[n*n]]
- [ ] [[n]]
- [ ] [[n*(n - 1)]]
Why: $[[n]] \times [[n - 1]]/2 = [[n*(n - 1)/2]]$.

### A lid is limited to [[a]]°–[[b]]°. A motor turns it at [[w]]°/s. How long does it take to go from fully closed to fully open?
Given: a = 0..10 step 5; b = 60..150 step 10; w = 5..30 step 5
- [x] [[round((b - a)/w, 2)]] s
- [ ] [[round(b/w, 2)]] s
- [ ] [[round((b - a)*w, 1)]] s
- [ ] [[round(w/(b - a), 3)]] s
Why: $([[b]] - [[a]])/[[w]] = [[round((b - a)/w, 2)]]$ s.

### What does interference detection report?
- [x] Pairs of parts that overlap and the overlap volume
- [ ] Missing mates
- [ ] Rebuild errors
- [ ] Mass properties
Why: Overlaps can't exist in reality unless intended.

### Why might threaded fasteners show interference?
- [x] Threads are often modelled at nominal diameter, so bolt and tapped hole overlap
- [ ] Fasteners are always wrong
- [ ] They are too small
- [ ] Interference detection ignores them
Why: Treat these as intended.

### What is clearance verification?
- [x] Checking that gaps between parts are at least a minimum value
- [ ] Checking colours
- [ ] Removing all mates
- [ ] Measuring mass
Why: Parts touching is not enough; they need room.

### What does a cam mate do?
- [x] Keeps a follower tangent to a cam profile
- [ ] Locks two parts
- [ ] Rotates gears
- [ ] Explodes an assembly
Why: Simulates cam mechanisms.

### What is an exploded view used for?
- [x] Showing how parts go together in assembly instructions and drawings
- [ ] Simulating explosions
- [ ] Checking interference
- [ ] Measuring mass
Why: Parts are moved apart along assembly directions.

### What does collision detection do during drag?
- [x] Stops parts when they touch
- [ ] Deletes overlapping parts
- [ ] Changes materials
- [ ] Adds mates
Why: Find where a mechanism jams.

### What does motion analysis compute that animation doesn't?
- [x] Forces, velocities and accelerations
- [ ] Colours
- [ ] Drawings
- [ ] File sizes
Why: For sizing motors and springs.

### What does a gear mate fix?
- [x] The ratio of rotation between two parts
- [ ] The tooth shape
- [ ] The material
- [ ] The centre distance only
Why: It does not model contact.

### What does a width mate do?
- [x] Centres a part between two faces
- [ ] Sets a part's width
- [ ] Limits rotation
- [ ] Creates a pattern
Why: Good for tabs in slots.

### Why check motion before manufacture?
- [x] To find collisions and jams in software, where fixes are cheap
- [ ] It is required by the printer
- [ ] It sets the material
- [ ] It replaces all testing
Why: Prototype iterations cost time and money.
