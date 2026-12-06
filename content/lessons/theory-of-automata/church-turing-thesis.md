---
title: The Church–Turing thesis
word: Church–Turing thesis
week: 12
topic: Equivalent models of computation, algorithms as Turing machines, encodings, the universal Turing machine, enumerators and dovetailing
tier: full
minutes: 6
---
## Core idea

In the 1930s several people tried to pin down what "algorithm" means: Church with the λ-calculus, Turing with his machines, Gödel and Kleene with recursive functions. Every one of these models turned out to compute **exactly the same** functions. The **Church–Turing thesis** states that this class captures our intuitive notion of an algorithm: anything computable by an effective procedure is computable by a Turing machine. It is a thesis, not a theorem, because "intuitive algorithm" isn't a formal object, but no counterexample has ever been found.

## Equivalent models

Each of these can simulate a TM and be simulated by one:

- multitape and nondeterministic TMs (week 11);
- a PDA with **two** stacks (one stack holds the tape left of the head, the other the rest);
- λ-calculus and recursive functions;
- any real programming language, given unbounded memory.

Weaker models: DFAs, PDAs with one stack, and **linear bounded automata** (TMs that can only use the input's cells).

## Encodings

Algorithms take objects such as graphs, grammars or machines as input, so we encode them as strings: $\langle G \rangle$ for a graph, $\langle M, w \rangle$ for a machine and its input. Any reasonable encoding works, since a TM can convert one to another. A TM's transition table, for example, can be written in binary, one transition after another.

## The universal Turing machine

A **universal TM** $U$ takes $\langle M, w \rangle$ and simulates $M$ on $w$: it keeps $M$'s tape and current state on its own tape and looks up each move in $M$'s encoded table. It accepts if $M$ accepts, rejects if $M$ rejects, and loops if $M$ loops. This is the idea of the **stored-program computer**: one fixed machine runs any program given as data. Each simulated step costs $U$ a bounded number of its own steps (depending on $M$'s encoding size).

## Enumerators

An **enumerator** is a TM with a printer that lists strings, possibly forever. A language is Turing-recognisable **iff** some enumerator lists exactly its strings. To build one from a recogniser $M$ without getting stuck on a string where $M$ loops, use **dovetailing**: in round $r$, run $M$ for $r$ steps on each of the first $r$ strings, printing any string accepted.

## Worked example

Strings over $\{0, 1\}$ in **shortlex** order (by length, then alphabetically): ε, 0, 1, 00, 01, 10, 11, 000, … The string `10` is 6th: 1 + 2 shorter strings, then 00 and 01 come first.

## Recap

- Church–Turing thesis: algorithm = Turing machine.
- Equivalent models: multitape, nondeterministic, 2-stack PDA, λ-calculus, programming languages.
- Objects are encoded as strings, $\langle M, w \rangle$.
- Universal TM = stored-program computer; enumerators and dovetailing.

## Check yourself

### What does the Church–Turing thesis say?
- [ ] TMs are faster than computers
- [x] Every effectively computable function is computable by a Turing machine
- [ ] Every language is decidable
Why: It defines "algorithm".

### Why is it called a thesis and not a theorem?
- [x] "Intuitive algorithm" is not a formal notion, so it can't be proved
- [ ] It has been disproved
- [ ] Nobody has tried
Why: It is supported by the equivalence of every proposed model.

### What does a universal TM do?
- [ ] Decides every language
- [x] Simulates any TM $M$ on input $w$, given $\langle M, w \rangle$
- [ ] Runs faster than other TMs
Why: Programs are data.

## Final test

### A universal TM uses about [[c]] of its own steps per simulated step. Machine $M$ halts on $w$ after [[s]] steps. About how many steps does $U$ take on $\langle M, w \rangle$?
Given: c = 10..200 step 10; s = 50..5000 step 50
- [x] [[c*s]]
- [ ] [[c + s]]
- [ ] [[s]]
- [ ] [[s*s]]
Why: [[s]] simulated steps × [[c]] steps each.

### Binary strings are listed in shortlex order: ε, 0, 1, 00, 01, 10, 11, 000, … At what position (ε is 1st) is the string `[[bs]]`?
Given: n = 2..5; v = 0..31; bs = "" + pick(n - 2, "", "", "", floor(v/16)%2) + pick(n - 2, "", "", floor(v/8)%2, floor(v/8)%2) + pick(n - 2, "", floor(v/4)%2, floor(v/4)%2, floor(v/4)%2) + floor(v/2)%2 + v%2
Require: v < 2^n
- [x] [[2^n + v]]
- [ ] [[2^n + v - 1]]
- [ ] [[v + 1]]
- [ ] [[2^(n + 1) + v]]
Why: There are $2^{[[n]]} - 1$ shorter strings, then `[[bs]]` is number [[v + 1]] among strings of length [[n]].

### Dovetailing runs a recogniser in rounds: in round $r$ it runs $r$ steps on each of the first $r$ strings. How many simulation steps have been run after [[R]] rounds?
Given: R = 2..15
- [x] [[R*(R + 1)*(2*R + 1)/6]]
- [ ] [[R*R]]
- [ ] [[R*(R + 1)/2]]
- [ ] [[R^3]]
Why: $\sum_{r=1}^{[[R]]} r \cdot r = 1^2 + 2^2 + \dots + [[R]]^2$.

### Is [[pick(t, "a PDA with two stacks", "a PDA with one stack", "the λ-calculus", "a DFA", "Python with unbounded memory", "a linear bounded automaton (TM restricted to its input cells)")]] as powerful as a Turing machine?
Given: t = 0..5; c = pick(t, 1, 0, 1, 0, 1, 0)
- [x] [[pick(c, "No, it is strictly weaker", "Yes")]]
- [ ] [[pick(c, "Yes", "No, it is strictly weaker")]]
- [ ] It is strictly more powerful
Why: [[pick(t, "The two stacks hold the tape on each side of the head.", "One stack gives only context-free languages.", "Church showed it equivalent to TMs.", "DFAs recognise only regular languages.", "It can simulate a TM and vice versa.", "Its memory is bounded by the input length; it can't decide everything a TM can.")]]

### A TM's transitions are encoded in binary. States need [[a]] bits, tape symbols [[b]] bit(s) and the direction 1 bit. Each transition records (state, symbol, new state, new symbol, direction). The machine has [[q]] non-halting states and [[g]] symbols, and every (state, symbol) pair has a transition. How many bits encode its table?
Given: a = 2..5; b = 1..3; q = 3..12; g = 2..6
- [x] [[q*g*(2*a + 2*b + 1)]]
- [ ] [[q*g*(a + b + 1)]]
- [ ] [[q*g*(2*a + 2*b)]]
- [ ] [[(q + g)*(2*a + 2*b + 1)]]
Why: Each of the $[[q]] \times [[g]]$ transitions takes $2 \times [[a]] + 2 \times [[b]] + 1 = [[2*a + 2*b + 1]]$ bits.

### What does $\langle M, w \rangle$ denote?
- [ ] The output of M
- [x] A string encoding the machine M together with its input w
- [ ] M's tape
- [ ] The language of M
Why: Machines become inputs to other machines.

### Why is the universal TM important for real computing?
- [ ] It's faster
- [x] It is the stored-program idea: one machine runs any program given as data
- [ ] It decides every problem
- [ ] It has no states
Why: Modern computers follow the same principle.

### When is a language Turing-recognisable in terms of enumerators?
- [x] When some enumerator prints exactly its strings
- [ ] When it is finite
- [ ] When an enumerator prints them in order
- [ ] Never
Why: Recognisers and enumerators are equivalent.

### Why is dovetailing needed when building an enumerator from a recogniser?
- [ ] To sort the output
- [x] The recogniser may loop on some string; interleaving prevents getting stuck there
- [ ] To save memory
- [ ] It isn't needed
Why: Every accepted string is eventually reached.

### Which models were shown equivalent to TMs in the 1930s?
- [ ] DFAs and PDAs
- [x] Church's λ-calculus and Gödel–Kleene recursive functions
- [ ] Neural networks
- [ ] Quantum computers
Why: Their agreement supports the thesis.

### Does the choice of reasonable encoding matter for computability?
- [ ] Yes, a lot
- [x] No: a TM can translate between reasonable encodings
- [ ] Only for graphs
- [ ] Only binary works
Why: (It can matter for exact running times, but not for decidability.)

### Can a quantum computer compute functions a TM can't?
- [ ] Yes, any function
- [x] No: quantum computers can be simulated by TMs; they may only be faster for some problems
- [ ] Only halting problems
- [ ] Only with infinite qubits
Why: Speed is a complexity question, not computability.

### How does a 2-stack PDA simulate a TM's tape?
- [ ] It can't
- [x] One stack holds the symbols left of the head, the other the head and everything to its right
- [ ] It uses only states
- [ ] It writes on the input
Why: Moving the head pops from one stack and pushes onto the other.

### What does a universal TM do if the simulated machine loops forever?
- [ ] Rejects
- [ ] Accepts
- [x] Loops forever too
- [ ] Reports an error
Why: It can't know in general that $M$ will never halt (week 13).

### What does "effectively computable" mean informally?
- [ ] Computable quickly
- [x] Computable by a finite, mechanical, step-by-step procedure
- [ ] Computable by a human with intuition
- [ ] Computable only on hardware
Why: The thesis says these are exactly the TM-computable functions.
