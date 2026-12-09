---
title: Statics review
word: free-body diagram
week: 1
topic: Statics review
tier: full
minutes: 7
---
## Core idea

Before anything moves, you must be able to find the forces on a body at rest. **Statics** rests on one idea: a body in **equilibrium** has zero net force and zero net moment. The tool for applying it is the **free-body diagram** (FBD): the body drawn alone with every force acting on it.

## Forces and moments

A force has magnitude, direction and a line of action. Resolve it into components: $F_x = F\cos\theta$, $F_y = F\sin\theta$.

A **moment** (torque) about a point O is force × perpendicular distance: $M_O = F d$ (counter-clockwise positive by convention). In 2D, $M_O = x F_y - y F_x$. A **couple** (two equal, opposite, parallel forces) produces a pure moment.

## Equilibrium

In 2D, three equations:
$$\sum F_x = 0, \qquad \sum F_y = 0, \qquad \sum M = 0$$
So a 2D problem can find at most **3 unknowns** per body; more than that and it is **statically indeterminate** (week 10).

## Supports and reactions

| Support | Reactions |
|---|---|
| Roller / smooth surface | 1 force, perpendicular to the surface |
| Pin (hinge) | 2 force components |
| Fixed (built-in) | 2 forces + 1 moment |
| Cable / rope | 1 tension, along the cable (pulling) |

## Drawing an FBD

1. Isolate the body; draw its outline.
2. Add known forces (weight at the centre of gravity, applied loads).
3. Replace each support or contact with its reactions.
4. Add dimensions and axes; then write the three equations. Take moments about a point where unknown forces act, so they drop out.

## Example (biomechanics)

Holding a 5 kg ball (49 N) in the hand, forearm horizontal. The biceps attaches 4 cm from the elbow; the ball is 35 cm away; the forearm weighs 15 N at 15 cm. Moments about the elbow: $F_b \times 0.04 = 49 \times 0.35 + 15 \times 0.15$, so $F_b = (17.15 + 2.25)/0.04 = 485$ N, about 10× the ball's weight. The joint reaction is 485 − 49 − 15 = 421 N downward on the forearm. Muscles work at a mechanical disadvantage, so joints carry large loads, which is why implants must be strong.

## Recap

- Equilibrium: ΣFx = 0, ΣFy = 0, ΣM = 0 (3 equations in 2D).
- Moment = force × perpendicular distance.
- Roller 1, pin 2, fixed 3 reactions.
- FBD first; take moments where unknowns act.

## Check yourself

### How many reactions does a fixed support provide in 2D?
- [ ] 1
- [ ] 2
- [x] 3
Why: Two forces and a moment.

### Why take moments about a point where an unknown force acts?
- [x] That force has zero moment there, so it drops out of the equation
- [ ] It makes the answer larger
- [ ] It is required by convention
Why: Fewer unknowns per equation.

## Final test

### A [[F]] N force acts at [[a]]° to the horizontal. What are its components?
Given: F = 50..500 step 50; a = one of 30, 45, 60
- [x] Fx = [[round(F*cos(a*pi/180), 1)]] N, Fy = [[round(F*sin(a*pi/180), 1)]] N
- [ ] Fx = [[round(F*sin(a*pi/180), 1)]] N, Fy = [[round(F*cos(a*pi/180), 1)]] N
- [ ] Fx = [[F]] N, Fy = [[F]] N
- [ ] Fx = [[round(F*a/90, 1)]] N, Fy = [[round(F*(90 - a)/90, 1)]] N
Why: $F\cos[[a]]°$ and $F\sin[[a]]°$.

### A simply supported beam of length [[L]] m carries [[P]] kN at [[a]] m from the left support. What are the reactions?
Given: L = 4..12; P = 5..50 step 5; a = 1..11
Require: a < L and 2*a != L
- [x] Left [[round(P*(L - a)/L, 2)]] kN, right [[round(P*a/L, 2)]] kN
- [ ] Left [[round(P*a/L, 2)]] kN, right [[round(P*(L - a)/L, 2)]] kN
- [ ] Left [[P]] kN, right [[P]] kN
Why: Moments about the left: $R_B = [[P]] \times [[a]]/[[L]]$; $R_A = [[P]] - R_B$.

### A forearm holds [[W]] N at [[d]] cm from the elbow; the biceps attaches [[b]] cm from the elbow. Ignoring the forearm's weight, what biceps force is needed?
Given: W = 20..100 step 10; d = 25..40 step 5; b = 3..6
- [x] [[round(W*d/b, 1)]] N
- [ ] [[round(W*b/d, 2)]] N
- [ ] [[W]] N
- [ ] [[round(W*(d - b)/b, 1)]] N
Why: $F \times [[b]] = [[W]] \times [[d]]$, so $F = [[round(W*d/b, 1)]]$ N.

### A [[L]] m cantilever (fixed at the wall) carries [[P]] kN at its free end. What are the wall reactions?
Given: L = 1..6; P = 2..20 step 2
- [x] [[P]] kN up and a [[P*L]] kN·m moment
- [ ] [[P]] kN up and no moment
- [ ] [[P/2]] kN up and a [[P*L/2]] kN·m moment
- [ ] [[P*L]] kN up and a [[P]] kN·m moment
Why: ΣFy: R = [[P]]; ΣM: $M = [[P]] \times [[L]] = [[P*L]]$ kN·m.

### A force F = ([[fx]], [[fy]]) N acts at point ([[x]], [[y]]) m. What is its moment about the origin?
Given: fx = -20..20 step 5; fy = -20..20 step 5; x = -4..4; y = -4..4
Require: x*fy - y*fx != 0
- [x] [[x*fy - y*fx]] N·m
- [ ] [[x*fx + y*fy]] N·m
- [ ] [[y*fx - x*fy]] N·m
- [ ] [[x*fy + y*fx]] N·m
Why: $M = xF_y - yF_x = [[x]] \times [[fy]] - [[y]] \times [[fx]] = [[x*fy - y*fx]]$ (counter-clockwise positive).

### What is a free-body diagram?
- [x] A sketch of a body isolated from its surroundings, showing all forces on it
- [ ] A drawing with no forces
- [ ] A motion diagram
- [ ] An assembly drawing
Why: The first step in every mechanics problem.

### What are the conditions for equilibrium in 2D?
- [x] ΣFx = 0, ΣFy = 0 and ΣM = 0
- [ ] ΣF = ma
- [ ] Only ΣF = 0
- [ ] Only ΣM = 0
Why: No net force and no net moment.

### How many reactions does a pin support provide?
- [ ] 1
- [x] 2
- [ ] 3
- [ ] 0
Why: Two force components, no moment.

### What does a roller support provide?
- [x] One force perpendicular to the surface
- [ ] Two forces
- [ ] A moment
- [ ] Nothing
Why: It can't resist sliding.

### What is a couple?
- [x] Two equal, opposite, parallel forces producing a pure moment
- [ ] Two forces in the same direction
- [ ] A support type
- [ ] A pair of beams
Why: Net force zero, moment nonzero.

### What does statically indeterminate mean?
- [x] There are more unknown reactions than equilibrium equations
- [ ] The body is moving
- [ ] There are no forces
- [ ] The body is weightless
Why: Needs deformation equations too.

### Why does the biceps force far exceed the weight held?
- [x] It attaches close to the elbow, so it has a small moment arm
- [ ] Muscles are weak
- [ ] Gravity is stronger on the hand
- [ ] The elbow is frictionless
Why: Mechanical disadvantage gives speed and range of motion.

### Which way does cable tension act?
- [x] Along the cable, pulling on the body
- [ ] Pushing on the body
- [ ] Perpendicular to the cable
- [ ] In any direction
Why: Cables can only pull.

### Where does weight act on an FBD?
- [x] At the centre of gravity
- [ ] At the supports
- [ ] At the top of the body
- [ ] Nowhere
Why: Gravity's resultant acts there.

### What is the moment of a force whose line of action passes through the point?
- [x] Zero
- [ ] Maximum
- [ ] Equal to the force
- [ ] Undefined
Why: Perpendicular distance is zero.
