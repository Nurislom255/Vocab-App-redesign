---
title: Atomic structure
word: electron configuration
week: 2
topic: Atomic structure
tier: full
minutes: 6
---
## Core idea

Every atom has a tiny, dense **nucleus** of protons and neutrons surrounded by electrons. The number of protons defines the element; the arrangement of electrons, its **electron configuration**, decides how it reacts.

## Subatomic particles

| Particle | Charge | Mass (u) | Where |
|---|---|---|---|
| proton | +1 | ≈ 1 | nucleus |
| neutron | 0 | ≈ 1 | nucleus |
| electron | −1 | ≈ 0.0005 | around the nucleus |

- **Atomic number** Z = protons. **Mass number** A = protons + neutrons. Neutrons = A − Z.
- **Isotopes**: same Z, different neutrons (¹²C and ¹⁴C).
- A neutral atom has as many electrons as protons; an **ion** has gained (negative) or lost (positive) electrons.
- **Average atomic mass** weights each isotope by its abundance.

## Quantum numbers

Electrons occupy **orbitals** described by:

- *n* (principal): shell 1, 2, 3, … higher n = farther, higher energy.
- *l* (angular): subshell shape: 0 = s, 1 = p, 2 = d, 3 = f; *l* runs from 0 to n − 1.
- *mₗ* (magnetic): orientation, from −l to +l, so s has 1 orbital, p 3, d 5, f 7.
- *mₛ* (spin): +½ or −½; each orbital holds at most **2** electrons (Pauli principle).

Capacities: s 2, p 6, d 10, f 14. Shell *n* holds $2n^2$ electrons.

## Filling order

Electrons fill lowest energy first (**aufbau**): 1s 2s 2p 3s 3p **4s 3d** 4p 5s 4d … Within a subshell, they spread out singly before pairing (**Hund's rule**).

- O (Z = 8): 1s² 2s² 2p⁴
- Na (11): 1s² 2s² 2p⁶ 3s¹ = [Ne] 3s¹
- Fe (26): [Ar] 4s² 3d⁶

The outermost (**valence**) electrons do the chemistry.

## Example

Calcium-40 has Z = 20: 20 protons, 40 − 20 = 20 neutrons, and as Ca²⁺ it has 18 electrons. Its configuration is [Ar] 4s²; losing the two 4s electrons gives the stable [Ar] arrangement.

## Recap

- Z = protons; A = protons + neutrons; isotopes differ in neutrons.
- Ions: lost electrons → +, gained → −.
- n, l, mₗ, mₛ; s 2, p 6, d 10, f 14; shell holds 2n².
- Aufbau order, Pauli, Hund; valence electrons react.

## Check yourself

### How many neutrons does ¹⁴C (Z = 6) have?
- [ ] 6
- [x] 8
- [ ] 14
Why: 14 − 6 = 8.

### How many electrons can one orbital hold?
- [ ] 1
- [x] 2
- [ ] 8
Why: Pauli: two, with opposite spins.

## Final test

### An atom has Z = [[z]] and A = [[a]]. How many neutrons?
Given: z = 6..50; n = 6..70; a = z + n
- [x] [[n]]
- [ ] [[z]]
- [ ] [[a]]
- [ ] [[a + z]]
Why: $A - Z = [[a]] - [[z]] = [[n]]$.

### An ion has [[p]] protons and a charge of [[q]]. How many electrons does it have?
Given: p = 8..40; j = 0..5; q = pick(j, "+1", "+2", "+3", "−1", "−2", "−3"); dq = pick(j, 1, 2, 3, -1, -2, -3)
- [x] [[p - dq]]
- [ ] [[p + dq]]
- [ ] [[p]]
- [ ] [[p - 2*dq]]
Why: Positive ions lost electrons, negative ions gained them: [[p]] − ([[dq]]) = [[p - dq]].

### How many electrons can shell n = [[n]] hold?
Given: n = 1..5
- [x] [[2*n^2]]
- [ ] [[n^2]]
- [ ] [[2*n + 1]]
Why: $2n^2 = 2 \times [[n]]^2 = [[2*n^2]]$.

### An element has two isotopes: mass [[m1]] ([[p]] %) and mass [[m2]] ([[100 - p]] %). What is its average atomic mass?
Given: m1 = 10..60; m2 = m1 + 2; p = 10..90 step 5
- [x] [[round((m1*p + m2*(100 - p))/100, 2)]]
- [ ] [[(m1 + m2)/2]]
- [ ] [[round((m1*(100 - p) + m2*p)/100, 2)]]
- [ ] [[m1 + m2]]
Why: $[[m1]] \times [[p/100]] + [[m2]] \times [[(100 - p)/100]] = [[round((m1*p + m2*(100 - p))/100, 2)]]$.

### What is the electron configuration of [[pick(t, "O (Z = 8)", "Na (Z = 11)", "Mg (Z = 12)", "Cl (Z = 17)", "K (Z = 19)", "N (Z = 7)")]]?
Given: t = 0..5
- [x] [[pick(t, "1s² 2s² 2p⁴", "[Ne] 3s¹", "[Ne] 3s²", "[Ne] 3s² 3p⁵", "[Ar] 4s¹", "1s² 2s² 2p³")]]
- [ ] [[pick(t, "1s² 2s² 2p⁶", "[Ne] 3s²", "[Ne] 3s¹", "[Ne] 3s² 3p⁶", "[Ar] 3d¹", "1s² 2s² 2p⁵")]]
- [ ] [[pick(t, "1s² 2p⁶", "[Ne] 3p¹", "[Ne] 3p²", "[Ne] 3s¹ 3p⁶", "[Ne] 4s¹", "1s² 2p⁵")]]
Why: Fill 1s, 2s, 2p, 3s, 3p, then 4s, in order.

### What defines which element an atom is?
- [x] Its number of protons
- [ ] Its number of neutrons
- [ ] Its mass
- [ ] Its number of electrons
Why: Z identifies the element.

### What are isotopes?
- [ ] Atoms with different numbers of protons
- [x] Atoms of the same element with different numbers of neutrons
- [ ] Charged atoms
- [ ] Molecules
Why: ¹²C and ¹⁴C are both carbon.

### What charge does an atom that loses two electrons have?
- [x] +2
- [ ] −2
- [ ] 0
- [ ] +1
Why: Fewer negative electrons than positive protons.

### What subshell does l = 1 describe?
- [ ] s
- [x] p
- [ ] d
- [ ] f
Why: 0 = s, 1 = p, 2 = d, 3 = f.

### How many electrons can a d subshell hold?
- [ ] 2
- [ ] 6
- [x] 10
- [ ] 14
Why: 5 orbitals × 2.

### What does Hund's rule say?
- [x] Electrons occupy orbitals of a subshell singly before pairing
- [ ] Each orbital holds two electrons
- [ ] Lowest energy fills first
- [ ] Neutrons equal protons
Why: Spreading out lowers repulsion.

### Which fills first: 4s or 3d?
- [x] 4s
- [ ] 3d
- [ ] Both together
- [ ] Neither
Why: 4s is slightly lower in energy when filling.

### What are valence electrons?
- [ ] Electrons in the nucleus
- [x] The outermost electrons, which take part in bonding
- [ ] Electrons in the 1s orbital
- [ ] Extra neutrons
Why: They decide chemical behaviour.

### Where is almost all of an atom's mass?
- [x] In the nucleus
- [ ] In the electrons
- [ ] Spread evenly
- [ ] In empty space
Why: Protons and neutrons are ~2000× heavier than electrons.

### What does the Pauli exclusion principle state?
- [x] No two electrons in an atom have the same four quantum numbers
- [ ] Electrons fill lowest energy first
- [ ] Atoms are neutral
- [ ] Shells hold 8 electrons
Why: Hence two per orbital, with opposite spins.
