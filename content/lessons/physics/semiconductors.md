---
title: Semiconductors and doping
word: semiconductor
week: 9
topic: Materials and semiconductor foundations
tier: full
minutes: 5
majors: cs
---
## Core idea

Metals conduct electricity easily; glass and plastic hardly at all. **Semiconductors** such as silicon sit in between, and, more importantly, their conductivity can be **controlled**: by adding tiny amounts of other atoms (**doping**), by light, by temperature, and by electric fields. Every transistor in a processor relies on this.

## Bands and the band gap

Electrons in a solid can only have energies in certain **bands**. In a semiconductor the filled **valence band** and the empty **conduction band** are separated by a **band gap** $E_g$; silicon's is 1.12 eV. To conduct, an electron needs at least $E_g$ to jump up. In a metal there is no gap; in an insulator the gap is large (several eV).

When an electron jumps to the conduction band it leaves behind a **hole**: a missing electron that acts like a positive charge and can also move. Pure (**intrinsic**) silicon at room temperature has only about $n_i = 10^{10}$ free electrons per cm³ (and as many holes), among $5 \times 10^{22}$ atoms per cm³. Heating it frees more carriers, so, unlike a metal, a semiconductor conducts **better** when hot.

Light can free carriers too, if each photon brings enough energy. A photon of wavelength $\lambda$ has energy $E = \dfrac{hc}{\lambda} \approx \dfrac{1240}{\lambda\ [\text{nm}]}$ eV. Silicon absorbs photons with $E > 1.12$ eV, which is how solar cells and camera sensors work.

## Doping

- **n-type**: add atoms with 5 outer electrons (phosphorus, arsenic). Each gives a spare electron: **donors**. Electrons are the **majority carriers**, holes the minority.
- **p-type**: add atoms with 3 outer electrons (boron, gallium). Each leaves a hole: **acceptors**. Holes are the majority carriers.

Even one dopant atom per million silicon atoms raises the carrier concentration enormously. In equilibrium the **mass-action law** holds:

$$n \cdot p = n_i^2$$

So with $N_D = 10^{16}$ donors per cm³, $n \approx 10^{16}$ and $p = 10^{20}/10^{16} = 10^4$ holes per cm³: adding electrons makes holes rarer.

## Conductivity

$$\sigma = q(n\mu_n + p\mu_p)$$

with $q = 1.6 \times 10^{-19}$ C and the **mobilities** $\mu$ saying how easily the carriers move (in silicon about $1350$ cm²/V·s for electrons, $480$ for holes). In doped material the majority carriers dominate. Resistivity is $\rho = 1/\sigma$.

## Worked example

n-type silicon with $N_D = 10^{16}$ cm⁻³: $\sigma \approx 1.6 \times 10^{-19} \cdot 10^{16} \cdot 1350 \approx 2.16$ S/cm, so $\rho \approx 0.46\ \Omega\cdot$cm. Intrinsic silicon is about a million times more resistive.

## Recap

- Band gap: silicon 1.12 eV; electrons and holes both carry current.
- n-type: donors (5 outer electrons), electrons majority. p-type: acceptors (3), holes majority.
- $np = n_i^2$, $n_i \approx 10^{10}$ cm⁻³ in silicon.
- $\sigma = q(n\mu_n + p\mu_p)$; photon energy $\approx 1240/\lambda$ eV.

## Check yourself

### What happens to a semiconductor's conductivity when it gets hotter?
- [x] It rises
- [ ] It falls
- [ ] It stays the same
Why: More electrons gain enough energy to cross the band gap.

### What is a hole?
- [ ] A defect in the crystal
- [x] A missing electron that acts like a moving positive charge
- [ ] A free proton
Why: Neighbouring electrons can move into it, so the hole moves.

### What is silicon's band gap?
- [ ] 0 eV
- [x] 1.12 eV
- [ ] 10 eV
Why: Small enough for doping and light to control conduction, big enough to switch it off.

## Final test

### Silicon ($n_i = 10^{10}$ cm⁻³) is doped with $10^{[[k]]}$ donors per cm³. How many holes per cm³ are there?
Given: k = 14..18
- [x] $10^{[[20 - k]]}$
- [ ] $10^{[[k]]}$
- [ ] $10^{10}$
- [ ] $10^{[[k - 20]]}$
Why: $n \approx 10^{[[k]]}$ and $np = n_i^2 = 10^{20}$, so $p = 10^{20}/10^{[[k]]} = 10^{[[20 - k]]}$.

### What is the energy of a photon of wavelength $[[L]]$ nm?
Given: L = one of 310, 400, 500, 620, 800
- [x] $[[round(1240/L, 2)]]$ eV
- [ ] $[[round(L/1240, 3)]]$ eV
- [ ] $[[round(124/L, 3)]]$ eV
- [ ] $[[round(2480/L, 2)]]$ eV
Why: $E \approx \dfrac{1240}{\lambda} = \dfrac{1240}{[[L]]} \approx [[round(1240/L, 2)]]$ eV.

### Can a silicon solar cell (band gap 1.12 eV) absorb light of wavelength $[[L]]$ nm?
Given: L = one of 500, 800, 1000, 1300, 1550
- [x] [[if(1240/L > 1.12, "Yes", "No")]]: each photon has $[[round(1240/L, 2)]]$ eV, [[if(1240/L > 1.12, "more", "less")]] than the gap
- [ ] [[if(1240/L > 1.12, "No", "Yes")]]: each photon has $[[round(1240/L, 2)]]$ eV, [[if(1240/L > 1.12, "less", "more")]] than the gap
- [ ] Yes: silicon absorbs light of every wavelength
- [ ] No: silicon absorbs no light at all
Why: $E \approx 1240/[[L]] \approx [[round(1240/L, 2)]]$ eV. Only photons with more than 1.12 eV can lift an electron across the gap.

### n-type silicon has $10^{[[k]]}$ electrons per cm³ with mobility $[[mu]]$ cm²/V·s. What is its conductivity ($q = 1.6 \times 10^{-19}$ C, holes ignored)?
Given: k = 15..17; mu = one of 500, 1000, 1350
- [x] $[[round(1.6*mu*10^(k - 19), 4)]]$ S/cm
- [ ] $[[round(1/(1.6*mu*10^(k - 19)), 4)]]$ S/cm
- [ ] $[[round(mu*10^(k - 19), 4)]]$ S/cm
- [ ] $[[round(1.6*mu*10^(k - 18), 3)]]$ S/cm
Why: $\sigma = qn\mu_n = 1.6 \times 10^{-19} \times 10^{[[k]]} \times [[mu]] \approx [[round(1.6*mu*10^(k - 19), 4)]]$ S/cm. Its inverse would be the resistivity.

### Silicon is doped with [[pick(t, "phosphorus", "arsenic", "boron", "gallium")]]. What type is it, and what are the majority carriers?
Given: t = 0..3
- [x] [[pick(t, "n-type, electrons", "n-type, electrons", "p-type, holes", "p-type, holes")]]
- [ ] [[pick(t, "p-type, holes", "p-type, holes", "n-type, electrons", "n-type, electrons")]]
- [ ] n-type, holes
- [ ] p-type, electrons
Why: [[pick(t, "Phosphorus", "Arsenic", "Boron", "Gallium")]] has [[pick(t, 5, 5, 3, 3)]] outer electrons, so it is [[pick(t, "a donor: it gives spare electrons", "a donor: it gives spare electrons", "an acceptor: it leaves holes", "an acceptor: it leaves holes")]].

### Silicon has $5 \times 10^{22}$ atoms per cm³. With $10^{[[k]]}$ dopant atoms per cm³, about how many silicon atoms are there per dopant atom?
Given: k = 14..18
- [x] $5 \times 10^{[[22 - k]]}$
- [ ] $5 \times 10^{[[k - 22]]}$
- [ ] $2 \times 10^{[[22 - k]]}$
- [ ] $10^{[[k]]}$
Why: $\dfrac{5 \times 10^{22}}{10^{[[k]]}} = 5 \times 10^{[[22 - k]]}$: a tiny fraction of dopant changes the conductivity a lot.

### What is a band gap?
- [ ] The space between atoms
- [x] The energy range with no allowed electron states between the valence and conduction bands
- [ ] The gap between two wires
- [ ] The charge of a hole
Why: An electron must gain at least $E_g$ to become free to conduct.

### What makes an atom a donor in silicon?
- [x] It has 5 outer electrons, one more than silicon
- [ ] It has 3 outer electrons
- [ ] It is a metal
- [ ] It has no electrons
Why: The fifth electron isn't needed for bonding and is easily freed.

### What does the mass-action law $np = n_i^2$ mean?
- [ ] Doping adds both carriers equally
- [x] Raising one carrier's concentration lowers the other's
- [ ] There are always equal numbers of electrons and holes
- [ ] Conductivity is constant
Why: The product is fixed at a given temperature, so more electrons means fewer holes.

### What are the majority carriers in p-type silicon?
- [ ] Electrons
- [x] Holes
- [ ] Protons
- [ ] Ions
Why: Acceptors each leave a hole.

### How does an insulator differ from a semiconductor?
- [x] Its band gap is much larger
- [ ] It has no electrons
- [ ] Its band gap is zero
- [ ] It conducts better when cold
Why: With a gap of several eV, almost no electrons can cross at room temperature.

### What does carrier mobility describe?
- [ ] How many carriers there are
- [x] How easily carriers move through the material in an electric field
- [ ] The charge of a carrier
- [ ] The band gap
Why: Conductivity is $q(n\mu_n + p\mu_p)$: number of carriers times how easily they move.

### Why are silicon solar cells blind to long infrared wavelengths?
- [ ] Infrared light is too bright
- [x] Those photons have less energy than the band gap
- [ ] Silicon reflects all infrared
- [ ] Infrared isn't electromagnetic
Why: $E \approx 1240/\lambda$ eV falls below 1.12 eV beyond about 1100 nm.

### What does intrinsic silicon mean?
- [ ] Silicon with many donors
- [x] Pure, undoped silicon
- [ ] Silicon in a transistor
- [ ] Silicon at absolute zero
Why: Its carriers come only from electrons crossing the band gap, so $n = p = n_i$.
