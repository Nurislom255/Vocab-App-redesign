---
title: Facilities, supply chain and safety
word: supply chain
week: 14
topic: Facilities, supply chain and safety
tier: full
minutes: 7
---
## Core idea

A factory's results depend on where things are (**facility layout**), how much stock it holds (**inventory**), how goods flow from suppliers to customers (the **supply chain**), and whether people go home unharmed (**occupational safety**). Industrial engineers design all four, and do so ethically.

## Layout

- **Process layout**: similar machines grouped (all lathes together). Flexible, suits many different products, but parts travel far.
- **Product layout**: machines in the order of the steps (an assembly line). Efficient for high volume of one product.
- **Cellular layout**: small cells, each with the machines for one family of parts.
- **Fixed-position**: the product stays put (ships, aircraft).

A good layout cuts **flow distance**: sum of (trips × distance) between departments.

## Inventory basics

Inventory buffers against uncertainty but costs money to hold. Classic ideas:

- **Economic order quantity**: $EOQ = \sqrt{\dfrac{2DS}{H}}$, with D = yearly demand, S = cost per order, H = holding cost per unit per year.
- **Reorder point** = daily demand × lead time (days) + safety stock.
- **ABC analysis**: A items (few, high value) get tight control; C items (many, low value) light control.

## Supply chains

Suppliers → manufacturer → distributors → retailers → customers. Information on demand flows back. Small changes in customer demand can grow into big swings upstream, the **bullwhip effect**, when each stage over-orders. Sharing real demand data reduces it.

## Occupational safety

- The **hierarchy of controls**, most to least effective: eliminate the hazard, substitute, engineering controls (guards, ventilation), administrative controls (training, procedures), **PPE**.
- **Lockout/tagout**: isolate energy before maintenance.
- Incident rate = injuries × 200,000 / hours worked (per 100 full-time workers a year).

## Ethics

Engineers must put the safety, health and welfare of the public first, be honest about data, and consider workers, communities and the environment, not only cost.

## Example

Demand 12,000 units/year, order cost 50, holding cost 3 per unit-year: EOQ = √(2·12,000·50/3) = √400,000 ≈ 632 units per order.

## Recap

- Layouts: process, product, cellular, fixed-position; minimise flow distance.
- EOQ, reorder point, ABC analysis.
- Supply chains and the bullwhip effect.
- Hierarchy of controls; PPE is the last resort; ethics first.

## Check yourself

### Which layout suits high-volume production of one product?
- [ ] Process layout
- [x] Product layout
- [ ] Fixed-position layout
Why: Machines in step order give smooth flow.

### Which control is the least effective in the hierarchy?
- [ ] Engineering controls
- [ ] Elimination
- [x] PPE
Why: It relies on people wearing it correctly.

## Final test

### Demand is [[D]] units a year, order cost [[S]], holding cost [[H]] per unit-year. What is the EOQ?
Given: D = one of 1000, 2400, 5000, 12000; S = one of 25, 50, 100; H = one of 2, 3, 5
- [x] [[round(sqrt(2*D*S/H), 0)]]
- [ ] [[round(2*D*S/H, 0)]]
- [ ] [[round(sqrt(D*S/H), 0)]]
- [ ] [[round(sqrt(2*D*H/S), 0)]]
Why: $\sqrt{2 \times [[D]] \times [[S]] / [[H]]} \approx [[round(sqrt(2*D*S/H), 0)]]$.

### Daily demand is [[d]] units, lead time [[L]] days and safety stock [[s]]. What is the reorder point?
Given: d = 10..80; L = 2..10; s = 0..200 step 25
- [x] [[d*L + s]]
- [ ] [[d*L]]
- [ ] [[d + L + s]]
- [ ] [[(d + s)*L]]
Why: $[[d]] \times [[L]] + [[s]] = [[d*L + s]]$.

### There are [[n]] injuries in [[h]] hours worked. What is the incident rate per 200,000 hours?
Given: n = 1..12; h = one of 400000, 500000, 800000, 1000000
- [x] [[round(n*200000/h, 2)]]
- [ ] [[round(n*h/200000, 2)]]
- [ ] [[n]]
- [ ] [[round(n/h, 2)]]
Why: $[[n]] \times 200{,}000 / [[h]] \approx [[round(n*200000/h, 2)]]$.

### Flow: [[t1]] trips over [[d1]] m and [[t2]] trips over [[d2]] m per day. What is the total flow distance?
Given: t1 = 5..50; d1 = 10..80 step 5; t2 = 5..50; d2 = 10..80 step 5
- [x] [[t1*d1 + t2*d2]] m
- [ ] [[(t1 + t2)*(d1 + d2)]] m
- [ ] [[d1 + d2]] m
- [ ] [[t1*d2 + t2*d1]] m
Why: $[[t1]] \times [[d1]] + [[t2]] \times [[d2]] = [[t1*d1 + t2*d2]]$ m.

### Which level of the hierarchy of controls is [[pick(t, "a machine guard over moving blades", "replacing a toxic solvent with a water-based one", "training and a written procedure", "safety glasses", "removing a hazardous process entirely", "an extraction fan over a welding bench")]]?
Given: t = 0..5
- [x] [[pick(t, "Engineering control", "Substitution", "Administrative control", "PPE", "Elimination", "Engineering control")]]
- [ ] [[pick(t, "PPE", "Elimination", "PPE", "Administrative control", "Substitution", "Administrative control")]]
- [ ] [[pick(t, "Administrative control", "Engineering control", "Engineering control", "Engineering control", "PPE", "PPE")]]
Why: [[pick(t, "Guards isolate people from the hazard", "A safer material replaces the hazard", "Rules and training change how people work", "Protective equipment is worn by the person", "The hazard no longer exists", "Ventilation removes fumes at the source")]].

### What is a process layout?
- [x] Similar machines grouped together in departments
- [ ] Machines in the order of production steps
- [ ] The product stays in one place
- [ ] Small cells for part families
Why: Flexible, but parts travel further.

### What is the bullwhip effect?
- [ ] Machines breaking down
- [x] Small changes in customer demand growing into large swings upstream
- [ ] Fast delivery
- [ ] A safety hazard
Why: Each stage over-reacts when ordering.

### What does ABC analysis do?
- [x] Classifies items by value so the most important get the tightest control
- [ ] Sorts parts alphabetically
- [ ] Counts accidents
- [ ] Plans layouts
Why: A few A items carry most of the value.

### What is lockout/tagout?
- [ ] A way to lock the warehouse
- [x] Isolating and locking off energy before maintenance
- [ ] A type of inventory count
- [ ] A layout type
Why: It stops machines starting while someone works on them.

### Why hold inventory at all?
- [x] To buffer against uncertainty in demand and supply
- [ ] It is free
- [ ] Lean requires lots of stock
- [ ] To make the warehouse look full
Why: But holding it costs money, so keep it lean.

### What reduces the bullwhip effect?
- [ ] Ordering more at every stage
- [x] Sharing real customer demand data along the chain
- [ ] Longer lead times
- [ ] Hiding sales data
Why: Stages stop guessing and over-ordering.

### What is a fixed-position layout used for?
- [x] Very large products such as ships or aircraft
- [ ] Mass production of screws
- [ ] Office paperwork
- [ ] Small parts in cells
Why: Workers and tools come to the product.

### What must engineers put first, according to engineering codes of ethics?
- [ ] The company's profit
- [x] The safety, health and welfare of the public
- [ ] Their own career
- [ ] Speed of delivery
Why: Public safety comes first.

### What does a supply chain include?
- [x] Suppliers, manufacturers, distributors, retailers and customers
- [ ] Only the factory
- [ ] Only trucks
- [ ] Only the warehouse
Why: It is the whole path of goods and information.

### What does a higher holding cost H do to the EOQ?
- [ ] Increases it
- [x] Decreases it
- [ ] Has no effect
- [ ] Makes it zero
Why: H is in the denominator: storing is dearer, so order less each time.
