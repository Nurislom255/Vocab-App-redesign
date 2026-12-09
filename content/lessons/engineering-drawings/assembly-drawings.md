---
title: Assembly and working drawings
word: bill of materials
week: 14
topic: Assembly and working drawings
tier: full
minutes: 6
---
## Core idea

A product is described by a **set** of drawings. **Detail drawings** define each part fully so it can be made. The **assembly drawing** shows how the parts fit together, and its **parts list** or **bill of materials** (BOM) says what and how many. Together they are the **working drawings**.

## Detail drawings

One part per sheet (or per area): all views, sections, dimensions, tolerances, surface finish, material, heat treatment, and a title block with its own drawing number. Standard parts (bolts, bearings) don't get detail drawings; they are bought by their designation.

## Assembly drawings

- Show the parts in their working positions, usually with a section to reveal the inside.
- Give only the dimensions needed to assemble or install: overall size, mounting holes, key fits.
- Each part has a **balloon**: a circle with its item number, joined by a leader to the part.
- Hidden lines are usually left out.

## The bill of materials

A table, usually above the title block, numbered from the bottom up:

| Item | Part number | Description | Material | Qty |
|---|---|---|---|---|
| 1 | VB-100 | Body | Cast iron | 1 |
| 2 | VB-101 | Cover | Cast iron | 1 |
| 3 | ISO 4017 M8×25 | Hex bolt | Steel 8.8 | 6 |

The BOM drives purchasing and production planning: multiply by the number of products to order.

## Exploded views

An **exploded view** pulls the parts apart along their assembly directions, usually in isometric, with thin lines showing how they go together. It is ideal for assembly instructions and manuals.

## Revisions

When a released drawing changes, its **revision** letter goes up (A, B, C…), the change is recorded in a revision table, and the old version is withdrawn, so everyone builds the same thing.

## Example

A small vice: body, movable jaw, screw, handle, two jaw plates, four screws. The assembly drawing in section shows the screw driving the jaw; balloons 1–6; the BOM lists four M5 screws as a bought standard part; each of the other five parts has its own detail drawing.

## Recap

- Detail drawings: one part, fully defined.
- Assembly drawings: parts in position, balloons, assembly dimensions.
- BOM: item, part number, description, material, quantity.
- Exploded views for instructions; revisions track changes.

## Check yourself

### What does a balloon on an assembly drawing show?
- [x] A part's item number, linked to the parts list
- [ ] A dimension
- [ ] A hidden edge
Why: It connects the picture to the BOM.

### Which parts usually have no detail drawing?
- [ ] Castings
- [x] Standard bought parts like bolts and bearings
- [ ] Machined shafts
Why: They are ordered by their designation.

## Final test

### A BOM lists [[q]] bolts per product. How many bolts are needed for [[n]] products?
Given: q = 2..12; n = 10..500 step 10
- [x] [[q*n]]
- [ ] [[q + n]]
- [ ] [[q]]
- [ ] [[n]]
Why: $[[q]] \times [[n]] = [[q*n]]$.

### A BOM has items with quantities [[a]], [[b]], [[c]] and [[d]]. How many parts make one assembly?
Given: a = 1..2; b = 1..4; c = 2..8; d = 1..12
- [x] [[a + b + c + d]]
- [ ] 4
- [ ] [[a*b*c*d]]
- [ ] [[max(a, b, c, d)]]
Why: Add the quantities: [[a + b + c + d]].

### A drawing is at revision [[pick(r, "A", "B", "C", "D", "E")]] and is changed once more. What is the new revision?
Given: r = 0..4
- [x] [[pick(r, "B", "C", "D", "E", "F")]]
- [ ] [[pick(r, "A", "B", "C", "D", "E")]]
- [ ] [[pick(r, "C", "D", "E", "F", "G")]]
Why: Each released change moves the letter on by one.

### An assembly has [[p]] different parts, of which [[s]] are standard bought parts. How many detail drawings are needed?
Given: p = 5..20; s = 1..4
- [x] [[p - s]]
- [ ] [[p]]
- [ ] [[s]]
- [ ] [[p + s]]
Why: Standard parts don't get detail drawings: [[p]] − [[s]] = [[p - s]].

### Which drawing would you use to [[pick(t, "machine the shaft", "check how the parts fit together", "order the bolts", "write assembly instructions for a customer", "find the material of the cover")]]?
Given: t = 0..4
- [x] [[pick(t, "The shaft's detail drawing", "The assembly drawing", "The bill of materials", "An exploded view", "The cover's detail drawing (or the BOM)")]]
- [ ] [[pick(t, "The assembly drawing", "The shaft's detail drawing", "An exploded view", "The bill of materials", "The exploded view")]]
- [ ] [[pick(t, "The exploded view", "The bill of materials", "The cover's detail drawing", "The shaft's detail drawing", "The assembly drawing's balloons")]]
Why: [[pick(t, "Detail drawings define each part", "Assemblies show fit and position", "The BOM lists what to buy", "Exploded views explain assembly", "The material is on the detail drawing and in the BOM")]].

### What is a detail drawing?
- [x] A drawing that fully defines one part for manufacture
- [ ] A drawing of the whole product
- [ ] A list of parts
- [ ] A sketch
Why: All views, dimensions, tolerances and material.

### What dimensions go on an assembly drawing?
- [ ] Every dimension of every part
- [x] Only those needed to assemble or install, like overall size and mounting holes
- [ ] None
- [ ] Only radii
Why: Part dimensions belong on detail drawings.

### How is the BOM usually numbered?
- [x] From the bottom up, above the title block
- [ ] From the top down, at the left
- [ ] Randomly
- [ ] By price
Why: New items can be added on top.

### What is an exploded view?
- [ ] A damaged part
- [x] A picture with the parts pulled apart along their assembly directions
- [ ] A section through an assembly
- [ ] A view from below
Why: It shows how parts go together.

### What are working drawings?
- [x] The full set of detail and assembly drawings needed to make a product
- [ ] Drawings still being drawn
- [ ] Sketches on the workshop wall
- [ ] Only the assembly drawing
Why: They define everything for production.

### Why record revisions?
- [ ] To make drawings longer
- [x] So everyone knows which version is current and what changed
- [ ] Because CAD requires letters
- [ ] To change the scale
Why: Building from an old drawing causes errors.

### What does the BOM drive?
- [x] Purchasing and production planning
- [ ] The projection system
- [ ] Hatching style
- [ ] Line types
Why: It lists everything to make or buy.

### Are hidden lines normally shown on assembly drawings?
- [ ] Yes
- [x] No, usually omitted
- [ ] Only for bolts
- [ ] Only in exploded views
Why: Sections show the inside more clearly.

### What does each BOM row contain?
- [x] Item number, part number, description, material and quantity
- [ ] Only the price
- [ ] Only the drawing scale
- [ ] The tolerances
Why: Enough to identify and obtain each part.

### Why is an assembly often drawn in section?
- [ ] To hide the parts
- [x] To show how internal parts fit together
- [ ] To show colours
- [ ] Sections are required on every drawing
Why: Many parts sit inside others.
