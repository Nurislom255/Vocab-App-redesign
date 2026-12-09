---
title: Configurations and design tables
word: configuration
week: 9
topic: Configurations and design tables
tier: full
minutes: 7
---
## Core idea

Companies rarely sell one size. Bolts come in dozens of lengths, conveyors in several widths, brackets for different loads. Instead of a file per variant, **configurations** hold a whole **product family** in one model, and a **design table** (a spreadsheet) drives them. Change one row and a new variant exists.

## Configurations

A configuration is a named variant of a part or assembly. Each can have different:
- dimension values;
- suppressed or unsuppressed features (a version with or without a slot);
- materials, colours, custom properties (part number, description);
- in assemblies: different components, component configurations, or suppressed parts.

Use them for product sizes, simplified versions (week 8), manufacturing stages (as cast vs machined), and exploded or positional states.

## Design tables

An embedded **Excel** sheet with:
- **rows** = configurations (one per variant);
- **columns** = parameters: dimensions (`D1@Sketch1`), feature states (`$STATE@Fillet1` = S/U), properties (`$PRP@PartNo`), materials, colours.

Excel formulas can compute values: `=B2*2`, lookups from catalogue data, IF rules. Editing the table creates or updates configurations in bulk.

## Product families and naming

- Choose a clear **naming scheme**: e.g. BRK-040-02 = bracket, 40 mm, 2 holes.
- Number of possible variants = product of the option counts per parameter (3 widths × 4 lengths × 2 materials = 24). Not all combinations may be valid: filter with rules.
- Store a **part number** in each configuration so the BOM shows the correct variant.

## Configurators

Beyond design tables, **rule-based configurators** (e.g. DriveWorks, iLogic) take customer inputs through a form and generate models, drawings and quotes automatically: "engineer-to-order" at catalogue speed.

## Example

A shaft family: diameters 10, 12, 16, 20 and lengths 100, 150, 200 → 12 configurations in one design table. Length column = `=diameter*10` for one series, a keyway suppressed (`U`) for diameters below 12. The BOM picks up `$PRP@PartNo` like SHF-16-150.

## Recap

- Configurations: variants in one file (dimensions, suppression, properties, components).
- Design table: rows = variants, columns = parameters; Excel formulas.
- Variants = product of option counts; naming scheme; part numbers per configuration.
- Rule-based configurators for engineer-to-order.

## Check yourself

### In a design table, what does each row represent?
- [x] One configuration
- [ ] One feature
- [ ] One sketch
Why: Columns are the parameters.

### What can differ between configurations?
- [x] Dimensions, suppressed features, materials and properties
- [ ] Only the file name
- [ ] Nothing; they are identical
Why: Also components in assemblies.

## Final test

### A product has [[a]] widths, [[b]] lengths and [[c]] materials. How many possible configurations?
Given: a = 2..6; b = 2..6; c = 1..4
- [x] [[a*b*c]]
- [ ] [[a + b + c]]
- [ ] [[a*b*c - 1]]
Why: Multiply the options: [[a]] × [[b]] × [[c]].

### Of [[n]] combinations, [[p]] % are invalid (e.g. too long for a small width). How many valid configurations remain?
Given: n = one of 20, 40, 60, 80; p = one of 10, 20, 25
- [x] [[n - n*p/100]]
- [ ] [[n*p/100]]
- [ ] [[n]]
- [ ] [[n + n*p/100]]
Why: [[n]] − [[p]] % of [[n]].

### A design table cell is =B2*[[k]]. B2 = [[d]] mm. What value does the configuration get?
Given: k = 2..12; d = one of 6, 8, 10, 12, 16, 20
- [x] [[d*k]] mm
- [ ] [[d + k]] mm
- [ ] [[d]] mm
- [ ] [[round(d/k, 3)]] mm
Why: [[d]] × [[k]].

### A naming scheme is BRK-WWW-HH (width in mm, hole count, both zero-padded). Width = [[w]], holes = [[h]]. What is the part number?
Given: w = one of 40, 60, 80, 120, 160; h = 2..6
- [x] BRK-[[if(w < 100, "0", "")]][[w]]-0[[h]]
- [ ] BRK-0[[h]]-[[if(w < 100, "0", "")]][[w]]
- [ ] BRK-[[w]][[h]]
- [ ] BRK-[[if(w < 100, "0", "")]][[w]]-[[h]]0
Why: Width first, then holes, each padded.

### What is a configuration?
- [x] A named variant of a part or assembly stored in the same file
- [ ] A separate copy of the file
- [ ] A drawing view
- [ ] A material
Why: One file, many variants.

### What is a design table?
- [x] An embedded spreadsheet that drives configurations
- [ ] A bill of materials
- [ ] A drawing table
- [ ] A cut list
Why: Rows = configurations, columns = parameters.

### What does $STATE@Fillet1 = S mean in a design table?
- [x] Fillet1 is suppressed in that configuration
- [ ] Fillet1 is shown
- [ ] Fillet1 has size S
- [ ] Fillet1 is selected
Why: S = suppressed, U = unsuppressed.

### Why store a part number in each configuration?
- [x] So the BOM shows the right variant
- [ ] To make rebuild faster
- [ ] To change its material
- [ ] It isn't needed
Why: $PRP@PartNo.

### What is a rule-based configurator?
- [x] A system that generates models and drawings automatically from customer inputs and rules
- [ ] A design table with one row
- [ ] A rendering tool
- [ ] A type of mate
Why: For engineer-to-order products.

### What is a product family?
- [x] A set of similar products differing in size or options
- [ ] A group of assemblies from one supplier
- [ ] A drawing set
- [ ] A material group
Why: Ideal for configurations.

### Can assemblies have configurations?
- [x] Yes, with different components, component configurations or suppressed parts
- [ ] No, only parts
- [ ] Only drawings
- [ ] Only weldments
Why: e.g. a conveyor with or without guards.

### Why use Excel formulas in a design table?
- [x] To compute related values and apply rules automatically
- [ ] Excel can't be used
- [ ] To render
- [ ] To print the BOM
Why: e.g. =diameter*10.

### Why filter combinations with rules?
- [x] Some combinations are not valid or not manufacturable
- [ ] To add more
- [ ] For decoration
- [ ] Configurations require it
Why: e.g. too long for a small width.

### What is engineer-to-order?
- [x] Designing each order to the customer's specification
- [ ] Selling only stock items
- [ ] A drawing standard
- [ ] Making prototypes only
Why: Configurators speed it up.

### What is a benefit of configurations over separate files?
- [x] One model to maintain; a fix applies to all variants
- [ ] Bigger files are always better
- [ ] No rebuilding
- [ ] They can't be edited
Why: Less duplication.

### What does U mean in a $STATE column of a design table?
- [x] The feature is unsuppressed (active) in that configuration
- [ ] The feature is unknown
- [ ] The feature is updated
- [ ] The feature is underdefined
Why: S suppresses, U unsuppresses.
