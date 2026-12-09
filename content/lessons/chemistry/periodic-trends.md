---
title: The periodic table and its trends
word: electronegativity
week: 3
topic: Periodic table
tier: full
minutes: 6
---
## Core idea

The periodic table arranges elements by atomic number so that elements with similar outer electrons fall in the same **group** (column). Moving across a **period** (row) or down a group changes properties in predictable ways: atomic radius, ionisation energy and **electronegativity**.

## Layout

- **Groups** 1–18: same number of valence electrons → similar chemistry. Group 1 alkali metals, 2 alkaline earth metals, 17 halogens, 18 noble gases.
- **Periods** 1–7: the number of the outer shell.
- **Blocks**: s (groups 1–2), p (13–18), d (transition metals), f (lanthanides, actinides).
- **Metals** on the left and centre, **non-metals** top right, **metalloids** (Si, Ge) along the staircase between.

For main-group elements, valence electrons = group number (groups 1–2) or group number − 10 (groups 13–18).

## The trends

The key idea is **effective nuclear charge**: across a period, protons increase but the inner shielding stays the same, so outer electrons are held more tightly. Down a group, new shells put electrons farther away.

| Property | Across a period → | Down a group ↓ |
|---|---|---|
| Atomic radius | decreases | increases |
| Ionisation energy | increases | decreases |
| Electronegativity | increases | decreases |
| Metallic character | decreases | increases |

- **Ionisation energy**: energy to remove the outermost electron from a gaseous atom.
- **Electronegativity**: how strongly an atom pulls shared bonding electrons (Pauling scale: F = 4.0 is highest).

Noble gases have very high ionisation energies; fluorine is the most electronegative element; caesium and francium are the most metallic.

## Ions and size

Cations are smaller than their atoms (an electron shell may be lost); anions are larger (more electron repulsion). Na⁺ is smaller than Na; Cl⁻ is larger than Cl.

## Example

Compare Na and Cl (both period 3). Cl has more protons pulling on the same shell, so it is smaller, harder to ionise, and much more electronegative (3.2 vs 0.9). The difference of 2.3 means they form an ionic compound, NaCl.

## Recap

- Groups share valence electrons; periods share the outer shell.
- Across: radius ↓, ionisation energy ↑, electronegativity ↑.
- Down: radius ↑, ionisation energy ↓, electronegativity ↓.
- Cations shrink, anions grow.

## Check yourself

### Which element is the most electronegative?
- [ ] Oxygen
- [x] Fluorine
- [ ] Caesium
Why: F tops the Pauling scale at 4.0.

### How does atomic radius change down a group?
- [x] It increases
- [ ] It decreases
- [ ] It stays the same
Why: Each period adds a shell.

## Final test

### How many valence electrons does a main-group element in group [[g]] have?
Given: j = 0..7; g = pick(j, 1, 2, 13, 14, 15, 16, 17, 18)
- [x] [[pick(j, 1, 2, 3, 4, 5, 6, 7, 8)]]
- [ ] [[g]]
- [ ] [[pick(j, 2, 1, 13, 14, 15, 16, 17, 18) + 10]]
Why: Groups 1–2: the group number; groups 13–18: group − 10 = [[pick(j, 1, 2, 3, 4, 5, 6, 7, 8)]].

### Which has the larger atomic radius: [[pick(t, "Na or Cl", "Li or Cs", "Mg or S", "F or I", "K or Br", "O or Se")]]?
Given: t = 0..5
- [x] [[pick(t, "Na", "Cs", "Mg", "I", "K", "Se")]]
- [ ] [[pick(t, "Cl", "Li", "S", "F", "Br", "O")]]
- [ ] They are the same size
Why: [[pick(t, "Radius falls across a period", "Radius grows down a group", "Radius falls across a period", "Radius grows down a group", "Radius falls across a period", "Radius grows down a group")]].

### Which has the higher first ionisation energy: [[pick(t, "Na or Ar", "K or Li", "Mg or Cl", "Cs or F", "Ca or Br", "Rb or Na")]]?
Given: t = 0..5
- [x] [[pick(t, "Ar", "Li", "Cl", "F", "Br", "Na")]]
- [ ] [[pick(t, "Na", "K", "Mg", "Cs", "Ca", "Rb")]]
- [ ] They are equal
Why: Ionisation energy rises across a period and falls down a group.

### Electronegativities are [[a]] and [[b]]. What is the difference, and is the bond mainly ionic or covalent (ionic if > 1.7)?
Given: a = one of 0.8, 0.9, 1, 1.3, 1.6, 2.1, 2.5; b = one of 2.2, 2.5, 3, 3.2, 3.4, 4
- [x] [[round(abs(b - a), 1)]], [[if(abs(b - a) > 1.7, "ionic", "covalent")]]
- [ ] [[round(abs(b - a), 1)]], [[if(abs(b - a) > 1.7, "covalent", "ionic")]]
- [ ] [[round(a + b, 1)]], [[if(a + b > 1.7, "ionic", "covalent")]]
Why: $|[[b]] - [[a]]| = [[round(abs(b - a), 1)]]$, which is [[if(abs(b - a) > 1.7, "above", "not above")]] 1.7.

### Which is larger: [[pick(t, "Na or Na⁺", "Cl or Cl⁻", "Mg or Mg²⁺", "O or O²⁻")]]?
Given: t = 0..3
- [x] [[pick(t, "Na", "Cl⁻", "Mg", "O²⁻")]]
- [ ] [[pick(t, "Na⁺", "Cl", "Mg²⁺", "O")]]
- [ ] They are the same size
Why: [[pick(t, "Cations are smaller than their atoms", "Anions are larger than their atoms", "Cations are smaller than their atoms", "Anions are larger than their atoms")]].

### What do elements in the same group share?
- [x] The same number of valence electrons
- [ ] The same mass
- [ ] The same number of shells
- [ ] The same state at room temperature
Why: So they react similarly.

### What is a period?
- [ ] A column
- [x] A row; its number gives the outer shell
- [ ] A block of metals
- [ ] A group of gases
Why: Period 3 elements fill shell 3.

### What is ionisation energy?
- [x] The energy needed to remove the outermost electron from a gaseous atom
- [ ] The energy released forming a bond
- [ ] The energy of a photon
- [ ] Heat of reaction
Why: It measures how tightly electrons are held.

### Why does atomic radius decrease across a period?
- [ ] Fewer protons
- [x] More protons pull the same shell closer (higher effective nuclear charge)
- [ ] More shells
- [ ] Electrons are removed
Why: Shielding stays about the same.

### Where are metals on the periodic table?
- [x] Left and centre
- [ ] Top right only
- [ ] Only in group 18
- [ ] Along the bottom only
Why: Non-metals are top right.

### What are group 17 elements called?
- [ ] Noble gases
- [ ] Alkali metals
- [x] Halogens
- [ ] Transition metals
Why: F, Cl, Br, I.

### Why are noble gases unreactive?
- [x] They have full outer shells
- [ ] They have no electrons
- [ ] They are metals
- [ ] They are too heavy
Why: Full shells are very stable.

### What is a metalloid?
- [ ] A very reactive metal
- [x] An element with properties between metals and non-metals, like silicon
- [ ] A noble gas
- [ ] An alloy
Why: They lie along the staircase line.

### How does metallic character change down a group?
- [x] It increases
- [ ] It decreases
- [ ] It stays the same
- [ ] It disappears
Why: Outer electrons are lost more easily.

### Which block contains the transition metals?
- [ ] s
- [ ] p
- [x] d
- [ ] f
Why: They fill d subshells.
