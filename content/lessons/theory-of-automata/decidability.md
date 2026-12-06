---
title: Decidability and the halting problem
word: undecidable
week: 13
topic: Decidable problems about automata and grammars, countability, diagonalisation, the undecidability of A_TM and the halting problem, co-recognisability
tier: hard
minutes: 8
---
## Core idea

Can a program check whether any other program will crash, loop forever or meet its specification? Turing proved in 1936 that some such questions have **no algorithm at all**, however clever or fast the computer. This is not an engineering limit; it is a mathematical fact about computation, and it explains why compilers, antivirus scanners and static analysers must approximate.

## Decidable problems

For finite automata and grammars, many questions are **decidable** (some TM always halts with the right answer):

- $A_{DFA} = \{\langle B, w \rangle : \text{DFA } B \text{ accepts } w\}$: simulate $B$.
- $E_{DFA}$ (is $L(B)$ empty?): search for a reachable accept state.
- $EQ_{DFA}$: build the DFA for the symmetric difference and test it for emptiness.
- $A_{CFG}$: convert to CNF; any derivation of $w$ ($|w| = n \ge 1$) has exactly $2n - 1$ steps, so check them all (or run CYK).

## Countability: most languages are undecidable

TMs can be encoded as finite strings, so there are only **countably** many of them. But the set of all languages over $\Sigma$ is **uncountable** (Cantor's diagonal argument). So some languages have no TM at all: they aren't even recognisable.

## $A_{TM}$ is undecidable

$A_{TM} = \{\langle M, w \rangle : M \text{ accepts } w\}$ is recognisable (the universal TM) but not decidable. **Proof by diagonalisation:**

1. Suppose a decider $H$ for $A_{TM}$ exists.
2. Build $D$: on input $\langle M \rangle$, run $H$ on $\langle M, \langle M \rangle \rangle$ and do the **opposite**: accept if $H$ rejects, reject if $H$ accepts.
3. Run $D$ on $\langle D \rangle$: $D$ accepts $\langle D \rangle$ iff $D$ does not accept $\langle D \rangle$. Contradiction.

In a table with rows $M_1, M_2, \dots$ and columns $\langle M_1 \rangle, \langle M_2 \rangle, \dots$, $D$ differs from each $M_i$ on the diagonal entry $\langle M_i \rangle$, so $D$ can't be any row.

The **halting problem** $HALT_{TM}$ (does $M$ halt on $w$?) is undecidable too: a decider for it would let us decide $A_{TM}$ (run $M$ only if it halts).

## Co-recognisability

$L$ is **decidable iff both $L$ and $\overline{L}$ are recognisable**: run both recognisers in parallel; one must accept. Since $A_{TM}$ is recognisable but undecidable, $\overline{A_{TM}}$ is **not recognisable**.

## Worked example

Machines $M_1, M_2, M_3$ on their own encodings: accept, reject, accept. Then $D$ rejects $\langle M_1 \rangle$, accepts $\langle M_2 \rangle$ and rejects $\langle M_3 \rangle$, so it disagrees with every $M_i$.

## Recap

- $A_{DFA}$, $E_{DFA}$, $EQ_{DFA}$, $A_{CFG}$ are decidable.
- Countably many TMs, uncountably many languages.
- $A_{TM}$ and $HALT_{TM}$ are undecidable (diagonalisation); $A_{TM}$ is recognisable.
- Decidable ⇔ recognisable and co-recognisable; $\overline{A_{TM}}$ is not recognisable.

## Check yourself

### Is $A_{DFA}$ decidable?
- [x] Yes: simulate the DFA on $w$
- [ ] No
- [ ] Only for small DFAs
Why: DFAs always halt after $|w|$ steps.

### What does the machine $D$ do on input $\langle M \rangle$?
- [ ] Copies M
- [x] The opposite of what $M$ does on $\langle M \rangle$
- [ ] Accepts everything
Why: Feeding $D$ its own encoding gives a contradiction.

### Why must some languages be unrecognisable?
- [ ] Some strings are too long
- [x] There are countably many TMs but uncountably many languages
- [ ] TMs can't read some symbols
Why: There aren't enough machines to go round.

## Final test

### Is [[pick(t, "$A_{DFA}$ (does a DFA accept w?)", "$A_{TM}$ (does a TM accept w?)", "$E_{DFA}$ (is a DFA's language empty?)", "$HALT_{TM}$ (does a TM halt on w?)", "$A_{CFG}$ (does a CFG generate w?)", "$E_{TM}$ (is a TM's language empty?)")]] decidable?
Given: t = 0..5; c = pick(t, 1, 0, 1, 0, 1, 0)
- [x] [[pick(c, "No", "Yes")]]
- [ ] [[pick(c, "Yes", "No")]]
- [ ] Only for inputs shorter than the machine
Why: [[pick(t, "Simulate the DFA; it always halts.", "Proved by diagonalisation.", "Check whether an accept state is reachable.", "A halting decider would decide A_TM.", "Convert to CNF and check all derivations of length 2n − 1, or use CYK.", "It reduces from A_TM (week 14).")]]

### Machines $M_1, \dots, M_5$ run on their own encodings give: [[r1]], [[r2]], [[r3]], [[r4]], [[r5]]. What does the diagonal machine $D$ do on $\langle M_{[[k]]} \rangle$?
Given: x = 1..30; k = 1..5; b1 = floor(x/16)%2; b2 = floor(x/8)%2; b3 = floor(x/4)%2; b4 = floor(x/2)%2; b5 = x%2; r1 = pick(b1, "reject", "accept"); r2 = pick(b2, "reject", "accept"); r3 = pick(b3, "reject", "accept"); r4 = pick(b4, "reject", "accept"); r5 = pick(b5, "reject", "accept"); bk = pick(k - 1, b1, b2, b3, b4, b5)
- [x] [[pick(bk, "Accepts", "Rejects")]], the opposite of $M_{[[k]]}$
- [ ] [[pick(bk, "Rejects", "Accepts")]], the same as $M_{[[k]]}$
- [ ] Loops forever
Why: $M_{[[k]]}$ [[pick(bk, "rejects", "accepts")]] $\langle M_{[[k]]} \rangle$, and $D$ always does the opposite on the diagonal.

### How many different languages consist only of strings of length at most [[n]] over an alphabet of [[k]] symbol(s) (including ε)?
Given: k = 1..3; n = 1..4; m = (k^(n + 1) - 1)/max(k - 1, 1) + if(k == 1, n + 1 - (k^(n + 1) - 1), 0)
Require: m <= 20
- [x] [[2^m]]
- [ ] [[2^(m - 1)]]
- [ ] [[m]]
- [ ] [[2^m - 1]]
Why: There are [[m]] such strings, and each language is one of the $2^{[[m]]}$ subsets of them.

### To decide $EQ_{DFA}$ for DFAs with [[a]] and [[b]] states ([[f1]] and [[f2]] of them accepting), a product DFA for the symmetric difference is built. How many of its states are accepting?
Given: a = 3..7; b = 3..7; f1 = 1..6; f2 = 1..6
Require: f1 < a and f2 < b
- [x] [[f1*(b - f2) + (a - f1)*f2]]
- [ ] [[f1*f2]]
- [ ] [[a*b - f1*f2]]
- [ ] [[f1*(b - f2)]]
Why: Exactly one component accepts: $[[f1]] \times [[b - f2]] + [[a - f1]] \times [[f2]]$. The languages are equal iff none of these is reachable.

### The $A_{CFG}$ decider converts $G$ to CNF and then tries every derivation with the right number of steps. For $|w| = [[n]]$, how many steps does each candidate derivation have, and could the search loop forever?
Given: n = 1..40
- [x] [[2*n - 1]] steps; no, there are finitely many such derivations
- [ ] [[n]] steps; no, there are finitely many such derivations
- [ ] [[2*n - 1]] steps; yes, it may loop forever
- [ ] [[n*n]] steps; yes, it may loop forever
Why: In CNF every derivation of a length-[[n]] string has exactly $2 \times [[n]] - 1$ steps.

### What follows: [[pick(t, "L and its complement are both Turing-recognisable", "L is decidable", "L is recognisable but undecidable", "L is recognisable, and its complement is not recognisable")]]?
Given: t = 0..3
- [x] [[pick(t, "L is decidable", "Its complement is decidable too", "Its complement is not recognisable", "L is undecidable")]]
- [ ] [[pick(t, "L is undecidable", "Its complement may be unrecognisable", "Its complement is decidable", "L is decidable")]]
- [ ] [[pick(t, "Nothing can be concluded", "L is finite", "L is regular", "Its complement is decidable")]]
- [ ] [[pick(t, "L is regular", "L is undecidable", "L is finite", "L is regular")]]
Why: L is decidable iff both L and its complement are recognisable.

### Why is $A_{TM}$ recognisable?
- [ ] It isn't
- [x] The universal TM simulates $M$ on $w$ and accepts if $M$ accepts
- [ ] Every language is recognisable
- [ ] Because it is finite
Why: If $M$ loops, the simulator loops too; that's allowed for a recogniser.

### What is the halting problem?
- [ ] Deciding whether a TM has a halt state
- [x] Deciding, for any $M$ and $w$, whether $M$ halts on $w$
- [ ] Stopping a running program
- [ ] Deciding whether a DFA halts
Why: Turing proved no algorithm solves it.

### Is $\overline{A_{TM}}$ Turing-recognisable?
- [ ] Yes
- [x] No: otherwise $A_{TM}$ would be decidable
- [ ] Only for DFAs
- [ ] It is decidable
Why: Recognisable + co-recognisable ⇒ decidable.

### Why is the set of all Turing machines countable?
- [x] Each TM has a finite encoding, and finite strings can be listed in order
- [ ] There are finitely many TMs
- [ ] TMs have one tape
- [ ] It isn't countable
Why: List encodings in shortlex order.

### What does undecidability mean in practice for program analysis tools?
- [ ] They can't exist
- [x] They must approximate: sometimes give "don't know", false alarms or miss bugs
- [ ] They are always exact
- [ ] They must run forever
Why: No tool can decide every non-trivial behaviour of every program.

### How does a decider for $HALT_{TM}$ give a decider for $A_{TM}$?
- [ ] It can't
- [x] Check whether $M$ halts on $w$; if not, reject; if so, simulate it to the end and report its answer
- [ ] Run $M$ forever
- [ ] Ask $M$ directly
Why: So $HALT_{TM}$ must be undecidable too.

### Is $E_{DFA}$ decidable?
- [x] Yes: mark states reachable from the start; accept iff no accept state is marked
- [ ] No
- [ ] Only for complete DFAs
- [ ] Only with a PDA
Why: Graph reachability always terminates.

### What technique proves $A_{TM}$ undecidable?
- [ ] The pumping lemma
- [x] Diagonalisation
- [ ] Induction on string length
- [ ] CYK
Why: Like Cantor's proof that the reals are uncountable.
