---
title: Threads and fasteners
word: thread
week: 12
topic: Threads and fasteners
tier: full
minutes: 6
---
## Core idea

Most machines are held together by **threads** (bolts, screws, studs) and other fasteners (keys, rivets, welds). Drawing every helical thread would be slow and pointless, so drawings use simple **conventions**, and the details are given by a short **designation**.

## Thread terms

- **Major diameter**: the largest diameter (the nominal size of a bolt).
- **Minor diameter**: the root diameter.
- **Pitch** (P): distance between neighbouring threads.
- **Lead**: how far the screw advances per turn; equals pitch for a single-start thread.

## Metric designation

`M10×1.5-6g`: metric, 10 mm major diameter, 1.5 mm pitch, tolerance class 6g. Coarse pitch is the default and is often omitted: `M10` means M10×1.5. A tapped hole's **tap drill** ≈ major diameter − pitch: M10 → ⌀8.5.

## Drawing conventions (ISO)

- **External thread** (bolt): major diameter as a thick line, minor diameter as a **thin** line; in the end view, a thin **three-quarter circle** for the minor diameter.
- **Internal thread** (tapped hole): minor diameter (the hole) thick, major diameter thin; in the end view, a thin three-quarter circle for the major diameter.
- The **thread length** ends with a thick line.
- In sections, hatching goes right to the thick lines (to the minor diameter in a hole).

## Fasteners

- **Bolt and nut**: passes through clearance holes and is tightened with a nut.
- **Screw**: threads into a tapped hole in one of the parts.
- **Stud**: threaded both ends, screwed into one part, nut on the other.
- **Washer** spreads the load; spring or lock washers resist loosening.
- **Keys** sit in keyways in a shaft and hub to transmit torque.
- **Rivets**: permanent joints in sheet (aircraft skins).
- **Welds** are shown by **weld symbols** on a reference line with an arrow: a triangle for a fillet weld, with its leg size.

## Example

A cover is held by 6 bolts `M8×25`. Each passes a ⌀9 clearance hole and screws into a tapped hole M8 in the casting (tap drill ⌀6.8). Drawing: thick major and thin minor lines, three-quarter circles in the end view, and a note `6× M8 - 6H`.

## Recap

- Major, minor diameter, pitch, lead.
- `M10×1.5`; coarse pitch default; tap drill ≈ D − P.
- External: thin minor line; internal: thin major line; thin ¾ circles.
- Bolts, screws, studs, washers, keys, rivets, weld symbols.

## Check yourself

### What does M12 mean?
- [x] A metric thread with a 12 mm major diameter (coarse pitch)
- [ ] A 12 mm long bolt
- [ ] 12 threads per mm
Why: M + major diameter.

### How is the minor diameter of an external thread drawn?
- [ ] Thick line
- [x] Thin line
- [ ] Dashed line
Why: Thick for the outside, thin for the roots.

## Final test

### What tap drill is used for M[[D]]×[[P]]?
Given: j = 0..5; D = pick(j, 4, 5, 6, 8, 10, 12); P = pick(j, 0.7, 0.8, 1, 1.25, 1.5, 1.75)
- [x] ⌀[[D - P]] mm
- [ ] ⌀[[D]] mm
- [ ] ⌀[[D + P]] mm
- [ ] ⌀[[D - 2*P]] mm
Why: Tap drill ≈ major − pitch = [[D]] − [[P]] = [[D - P]] mm.

### A single-start screw has pitch [[P]] mm. How far does it advance in [[n]] turns?
Given: P = one of 0.5, 1, 1.25, 1.5, 2; n = 2..20
- [x] [[P*n]] mm
- [ ] [[n]] mm
- [ ] [[P]] mm
- [ ] [[round(n/P, 2)]] mm
Why: Lead = pitch; $[[n]] \times [[P]] = [[P*n]]$ mm.

### A [[s]]-start thread has pitch [[P]] mm. What is its lead?
Given: s = 1..4; P = one of 1, 1.5, 2, 2.5, 3
- [x] [[s*P]] mm
- [ ] [[P]] mm
- [ ] [[round(P/s, 2)]] mm
- [ ] [[s + P]] mm
Why: Lead = starts × pitch = [[s*P]] mm.

### A threaded length of [[L]] mm has a pitch of [[P]] mm. How many full threads is that?
Given: P = one of 1, 1.25, 1.5, 2; k = 8..30; L = k*P
- [x] [[k]]
- [ ] [[L]]
- [ ] [[L*P]]
- [ ] [[k + 1]]
Why: $[[L]] / [[P]] = [[k]]$.

### Which fastener fits: [[pick(t, "joining two plates through clearance holes, with a nut", "screwing into a tapped hole in a casting", "threaded at both ends, one end in a casting, nut on the other", "a permanent joint in an aircraft skin", "transmitting torque between a shaft and a gear hub", "spreading the load under a nut")]]?
Given: t = 0..5
- [x] [[pick(t, "Bolt and nut", "Screw", "Stud", "Rivet", "Key", "Washer")]]
- [ ] [[pick(t, "Stud", "Bolt and nut", "Screw", "Key", "Rivet", "Key")]]
- [ ] [[pick(t, "Rivet", "Washer", "Washer", "Screw", "Washer", "Rivet")]]
Why: [[pick(t, "Bolts pass through and take a nut", "Screws go into tapped holes", "Studs are threaded both ends", "Rivets make permanent joints", "Keys sit in keyways", "Washers spread load")]].

### What is pitch?
- [x] The distance between neighbouring threads
- [ ] The major diameter
- [ ] The bolt length
- [ ] The thread angle
Why: Measured parallel to the axis.

### What is the major diameter of a bolt?
- [ ] The root diameter
- [x] The largest diameter, its nominal size
- [ ] The head width
- [ ] The pitch
Why: M10 has a 10 mm major diameter.

### How is a thread shown in its end view?
- [x] A thin three-quarter circle
- [ ] A full thick circle
- [ ] A spiral
- [ ] It isn't shown
Why: The broken circle marks a threaded feature.

### For an internal thread, which diameter is drawn as a thin line?
- [ ] The minor
- [x] The major
- [ ] Both
- [ ] Neither
Why: The hole (minor) is thick; the thread roots (major) are thin.

### What does `6g` in `M10×1.5-6g` give?
- [ ] The length
- [x] The tolerance class of the thread
- [ ] The number of bolts
- [ ] The material
Why: Lower case for external threads.

### What is a stud?
- [x] A rod threaded at both ends
- [ ] A bolt with a head
- [ ] A kind of rivet
- [ ] A washer
Why: One end goes into a tapped hole.

### What does a weld symbol's triangle mean?
- [x] A fillet weld
- [ ] A butt weld
- [ ] A rivet
- [ ] A thread
Why: The triangle looks like the weld's cross-section.

### Why are threads drawn by convention instead of true helices?
- [ ] True helices are wrong
- [x] It is quicker and clearer; the designation gives the details
- [ ] CAD can't draw helices
- [ ] Threads are always hidden
Why: The note carries the exact specification.

### Is coarse pitch written in a metric designation?
- [ ] Always
- [x] Usually omitted, since it is the default
- [ ] Never allowed
- [ ] Only for M3
Why: Fine pitches must be stated, e.g. M10×1.25.

### What does a lock washer do?
- [x] Helps stop a nut or screw loosening
- [ ] Seals against water
- [ ] Insulates electrically
- [ ] Locates a shaft
Why: Vibration can loosen threaded joints.
