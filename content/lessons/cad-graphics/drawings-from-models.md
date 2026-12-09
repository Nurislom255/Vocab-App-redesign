---
title: Engineering drawings from models
word: drawing view
week: 10
topic: Engineering drawings from models
tier: full
minutes: 6
---
## Core idea

In 3D CAD you don't draw views line by line: the drawing **links** to the model. Choose a sheet and template, drop in **drawing views**, and the software projects them. Change the model and the drawing updates. Your job is to choose views, add the right dimensions and annotations, and check that the drawing communicates.

## Setting up

- **Sheet format/template**: size (A4–A0), border, title block, projection system (first or third angle), units and standard (ISO or ANSI).
- **Properties** (part number, material, designer, revision) fill the title block automatically from the model.

## Views

- **Standard 3 views** or **model view**: pick the front, the rest project from it.
- **Projected view**: from an existing view.
- **Section view**: draw a cutting line; hatching comes from the material.
- **Detail view**: circle a small area and show it enlarged (e.g. 2:1, 5:1).
- **Auxiliary view**: perpendicular to an inclined edge.
- **Broken view**: shortens long parts; dimensions still show true length.
- **Isometric view**: often shaded, for clarity.

The sheet scale is set once; detail views carry their own scale.

## Dimensions and annotations

- **Model items** import the dimensions used in sketches and features. They are **driving**: edit them on the drawing and the model changes. Clean up and rearrange them.
- **Reference dimensions** added on the drawing are **driven** (shown in brackets in some standards) and can't change the model.
- **Annotations**: centre marks, centre lines, hole callouts (from the Hole Wizard), notes, surface finish, weld symbols, datum and GD&T symbols.

## Assembly drawings and BOM

For an assembly: insert views, add a **bill of materials** table (filled from part properties), and **balloons** that link to BOM items automatically. Use an exploded view configuration for an exploded drawing.

## Export

Save as PDF for sharing and DXF/DWG for 2D manufacturing. The native drawing keeps its link to the model.

## Example

A bracket: template A3, ISO, first angle. Front, top and right views at 1:2; section A–A through the slot; detail B at 2:1 for a small groove; import model items, delete duplicates, add a hole callout `4× ⌀6.6 THRU`. Title block fills from properties: material 6061-T6, mass 0.21 kg.

## Recap

- Drawings link to the model and update with it.
- Templates set size, standard, projection and title block.
- Standard, projected, section, detail, auxiliary, broken views.
- Model dimensions drive; reference dimensions are driven; BOM and balloons link to properties.

## Check yourself

### What happens to the drawing when the model changes?
- [x] It updates automatically
- [ ] Nothing; it must be redrawn
- [ ] It is deleted
Why: Views are linked to the model.

### Which view shows a small feature enlarged?
- [ ] Broken view
- [x] Detail view
- [ ] Projected view
Why: It has its own scale.

## Final test

### A [[L]] mm feature is shown in a view at scale [[pick(j, "1:2", "1:5", "2:1", "5:1", "1:20", "1:10")]]. How long does it appear on paper?
Given: L = 10..200 step 10; j = 0..5; s = pick(j, 0.5, 0.2, 2, 5, 0.05, 0.1)
- [x] [[L*s]] mm
- [ ] [[round(L/s, 1)]] mm
- [ ] [[L]] mm
- [ ] [[L*s*2]] mm
Why: Paper length = $[[L]] \times [[s]] = [[L*s]]$ mm.

### A sheet at 1:[[k]] has a detail view at [[m]]:1. How many times larger than the main view is the detail?
Given: k = 1..5; m = 2..5
- [x] [[k*m]] times
- [ ] [[m]] times
- [ ] [[k + m]] times
- [ ] [[round(m/k, 2)]] times
Why: From 1/[[k]] to [[m]]: $[[m]] \times [[k]] = [[k*m]]$.

### A [[L]] mm shaft is shown in a broken view, with [[c]] mm removed. What length does the overall dimension show?
Given: L = 300..2000 step 100; c = 100..250 step 50
Require: c < L/2
- [x] [[L]] mm
- [ ] [[L - c]] mm
- [ ] [[c]] mm
- [ ] [[L + c]] mm
Why: Broken views shorten the picture, not the dimension.

### An assembly has [[n]] unique parts, one of them used [[q]] times. How many rows does the BOM have, and how many balloons are needed?
Given: n = 4..20; q = 2..12
- [x] [[n]] rows, [[n]] balloons
- [ ] [[n + q - 1]] rows, [[n + q - 1]] balloons
- [ ] [[n]] rows, [[n + q - 1]] balloons
- [ ] [[q]] rows, [[n]] balloons
Why: One row and one balloon per unique part; the quantity column says [[q]].

### Which view fits: [[pick(t, "a long thin shaft", "a small groove", "internal features of a housing", "a face sloping at 30°", "a quick 3D picture for the reader")]]?
Given: t = 0..4
- [x] [[pick(t, "Broken view", "Detail view", "Section view", "Auxiliary view", "Isometric view")]]
- [ ] [[pick(t, "Detail view", "Broken view", "Detail view", "Section view", "Section view")]]
- [ ] [[pick(t, "Auxiliary view", "Auxiliary view", "Broken view", "Broken view", "Auxiliary view")]]
Why: [[pick(t, "Shorten long parts", "Enlarge small features", "Show the inside", "True size of inclined faces", "Pictorial clarity")]].

### What sets the projection system and title block on a new drawing?
- [x] The sheet template
- [ ] The part material
- [ ] The view scale
- [ ] The BOM
Why: Choose ISO first angle or ANSI third angle there.

### What are model items?
- [x] Dimensions and annotations imported from the model's sketches and features
- [ ] Parts in the BOM
- [ ] Title block fields
- [ ] Hatching patterns
Why: They are driving dimensions.

### What is a reference dimension on a drawing?
- [x] A driven dimension that reports a size but cannot change the model
- [ ] A driving dimension
- [ ] A datum
- [ ] A tolerance
Why: Often shown in brackets.

### How does the title block get the part number and material?
- [x] From the model's custom properties
- [ ] You must type them on every sheet
- [ ] From the STL
- [ ] From the printer
Why: Properties flow from model to drawing.

### What do balloons link to?
- [x] Items in the bill of materials
- [ ] Section lines
- [ ] Detail views
- [ ] Notes
Why: They update if numbering changes.

### Where does section hatching come from?
- [x] The material assigned to the part
- [ ] Random choice
- [ ] The sheet size
- [ ] The projection system
Why: Different materials, different patterns.

### What is a projected view?
- [x] A view projected from an existing view in the standard direction
- [ ] A 3D render
- [ ] A detail view
- [ ] A view without hidden lines
Why: Orthographic projection is automatic.

### Why clean up imported model dimensions?
- [x] They may be duplicated or badly placed; drawings must be clear and not over-dimensioned
- [ ] They are always wrong
- [ ] They slow the computer
- [ ] Standards forbid them
Why: Each size once, in its clearest view.

### Which format is used to share a drawing for viewing?
- [x] PDF
- [ ] STL
- [ ] STEP
- [ ] 3MF
Why: Anyone can open it.

### What does a hole callout from the Hole Wizard show?
- [x] The hole's size, depth, count and type, such as 4× ⌀6.6 THRU
- [ ] Only its colour
- [ ] Only the position
- [ ] The tool path
Why: Data comes from the feature.
