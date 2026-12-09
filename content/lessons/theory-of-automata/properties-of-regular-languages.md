---
title: Properties of regular languages
word: closure property
week: 5
topic: Closure under set operations and reversal, product constructions, decision problems, distinguishable states and DFA minimisation
tier: full
minutes: 6
---
## Core idea

Once we know some languages are regular, we can build more without designing new automata from scratch: regular languages are **closed** under many operations, meaning the result is always regular too. And any DFA can be shrunk to a unique **minimal DFA**, which is what lexer generators and hardware designers want: fewer states mean smaller tables and circuits.

## Closure properties

If $L_1$ and $L_2$ are regular, so are:

- $L_1 \cup L_2$, $L_1 L_2$ and $L_1^*$ (NFA constructions, week 3);
- the complement $\overline{L_1}$ (swap accept states in a DFA);
- $L_1 \cap L_2$ (product DFA, or De Morgan: $\overline{\overline{L_1} \cup \overline{L_2}}$);
- $L_1 \setminus L_2 = L_1 \cap \overline{L_2}$;
- the reverse $L_1^R$ (reverse every arrow, swap start and accept states, giving an NFA).

Closure is also a tool for proving languages **non-regular**: if $L \cap a^* b^*$ equals $\{a^n b^n\}$, which is not regular (week 6), then $L$ can't be regular either. But careful: a **subset** of a regular language need not be regular ($\{a^n b^n\} \subseteq a^* b^*$), nor need an infinite union of regular languages.

## Decision problems

For regular languages given as DFAs, these questions are all decidable by simple algorithms:

- **Membership:** run the DFA.
- **Emptiness:** is any accept state reachable from the start?
- **Equivalence:** is $(L_1 \setminus L_2) \cup (L_2 \setminus L_1)$ empty?

## Minimisation

Two states $p$ and $q$ are **distinguishable** if some string $w$ leads one to accept and the other to reject. Indistinguishable states can be merged. The **table-filling algorithm**:

1. Remove unreachable states.
2. Mark every pair (accepting, non-accepting): $\varepsilon$ distinguishes them.
3. Repeatedly mark $\{p, q\}$ if some symbol $a$ takes them to an already marked pair.
4. When nothing changes, unmarked pairs are equivalent; merge them.

With $n$ states, the table has $n(n-1)/2$ pairs. The result is the unique minimal DFA (up to renaming states), so two DFAs are equivalent exactly when their minimal forms match.

## Worked example

A 6-state DFA has one unreachable state. Of the remaining 5, two pairs turn out indistinguishable and merge, say $\{q_1, q_3\}$ and $\{q_2, q_4\}$. The minimal DFA has 3 states.

## Recap

- Closed under union, intersection, complement, difference, concatenation, star and reverse.
- Use closure to prove non-regularity; subsets and infinite unions are not safe.
- Membership, emptiness and equivalence are decidable.
- Minimise: drop unreachable states, mark distinguishable pairs, merge the rest.

## Check yourself

### If $L_1$ and $L_2$ are regular, is $L_1 \cap L_2$ regular?
- [x] Always
- [ ] Never
- [ ] Only if both are finite
Why: The product DFA recognises it.

### Is every subset of a regular language regular?
- [ ] Yes
- [x] No: $\{a^n b^n\}$ is a non-regular subset of $a^* b^*$
- [ ] Only finite ones
Why: Closure is about operations, not subsets.

### When are two DFA states distinguishable?
- [ ] When they have different names
- [x] When some string leads one to accept and the other to reject
- [ ] When they have different numbers of arrows
Why: Otherwise they behave identically and can merge.

## Final test

### Is the result always regular: [[pick(t, "the union of two regular languages", "the intersection of a regular language with {aⁿbⁿ : n ≥ 0}", "the complement of a regular language", "a subset of a regular language", "the reverse of a regular language", "the union of infinitely many regular languages")]]?
Given: t = 0..5; L = t % 2
- [x] [[pick(L, "Yes, always", "Not necessarily")]]
- [ ] [[pick(L, "Not necessarily", "Yes, always")]]
- [ ] Never
Why: [[pick(t, "Closure under union.", "E.g. intersecting a*b* with {aⁿbⁿ} gives {aⁿbⁿ} itself, which is not regular.", "Swap accept states.", "{aⁿbⁿ} is a subset of a*b*.", "Reverse every arrow to get an NFA.", "Every language is a union of single-string (regular) languages.")]]

### A DFA has [[n]] states, all reachable. How many pairs of states does the table-filling algorithm consider?
Given: n = 3..20
- [x] [[n*(n - 1)/2]]
- [ ] [[n*n]]
- [ ] [[n*(n - 1)]]
- [ ] [[2^n]]
Why: Unordered pairs of distinct states: $[[n]] \times [[n - 1]] / 2$.

### DFA $A$ has [[m]] states, [[f1]] of them accepting; DFA $B$ has [[n]] states, [[f2]] accepting. In the product DFA for [[pick(t, "$L(A) \cap L(B)$", "$L(A) \setminus L(B)$", "$L(A) \cup L(B)$")]], how many states are accepting?
Given: t = 0..2; m = 3..8; n = 3..8; f1 = 1..7; f2 = 1..7
Require: f1 < m and f2 < n
- [x] [[pick(t, f1*f2, f1*(n - f2), f1*n + m*f2 - f1*f2)]]
- [ ] [[pick(t, f1 + f2, f1*f2, f1*n + m*f2)]]
- [ ] [[pick(t, m*n, f1 - f2, f1 + f2)]]
- [ ] [[pick(t, f1*n, (m - f1)*f2, m*n - f1*f2)]]
Why: [[pick(t, "Both components must accept: " + f1 + " × " + f2 + ".", "A accepts and B rejects: " + f1 + " × " + (n - f2) + ".", "Either accepts: all pairs minus those where both reject, " + (m*n) + " − " + ((m - f1)*(n - f2)) + ".")]]

### A DFA has [[n]] states; [[u]] of them are unreachable. The reachable states fall into [[g]] groups of mutually indistinguishable states. How many states does the minimal DFA have?
Given: n = 6..20; u = 1..4; g = 2..9
Require: g < n - u
- [x] [[g]]
- [ ] [[n - u]]
- [ ] [[n - g]]
- [ ] [[g + u]]
Why: Unreachable states are dropped, and each group of equivalent states becomes one state.

### What is the minimal DFA size for binary numbers (read most significant bit first) divisible by [[m]]?
Given: m = one of 3, 5, 7, 9, 11, 13
- [x] [[m]]
- [ ] [[m + 1]]
- [ ] [[2^m]]
- [ ] [[ceil(ln(m)/ln(2)) + 1]]
Why: For odd [[m]] all [[m]] remainders are pairwise distinguishable, so none merge.

### How can you decide whether a DFA's language is empty?
- [ ] Run it on every string
- [x] Check whether any accept state is reachable from the start state
- [ ] Count its states
- [ ] It is undecidable
Why: A graph search answers it.

### How do you decide whether two DFAs recognise the same language?
- [x] Check that the symmetric difference of their languages is empty, or compare their minimal DFAs
- [ ] Compare their numbers of states
- [ ] Run both on 100 random strings
- [ ] It can't be decided
Why: Minimal DFAs are unique up to renaming.

### Which pairs are marked first in table filling?
- [ ] Pairs of start states
- [x] Every pair of one accepting and one non-accepting state
- [ ] Pairs with the same transitions
- [ ] No pairs
Why: The empty string already distinguishes them.

### How is $L_1 \setminus L_2$ shown to be regular?
- [ ] It isn't always regular
- [x] $L_1 \setminus L_2 = L_1 \cap \overline{L_2}$, and both operations preserve regularity
- [ ] By the pumping lemma
- [ ] By counting states
Why: Combine complement and intersection.

### What does reversing every arrow of a DFA (and swapping start and accept states) produce?
- [ ] A DFA for the complement
- [x] An NFA for the reverse language
- [ ] The minimal DFA
- [ ] Nothing useful
Why: Several accept states become several possible starts, so it may be nondeterministic.

### Why remove unreachable states before minimising?
- [ ] They are accepting
- [x] They can never affect which strings are accepted, so they only waste space
- [ ] The algorithm crashes otherwise
- [ ] They are always equivalent to the start state
Why: No input ever reaches them.

### Is the minimal DFA for a regular language unique?
- [x] Yes, up to renaming the states
- [ ] No, there can be many different sizes
- [ ] Only for finite languages
- [ ] Only over $\{0, 1\}$
Why: This makes minimal DFAs a canonical form.

### How does closure help prove $L$ non-regular?
- [ ] It can't
- [x] If combining $L$ with regular languages gives a known non-regular language, $L$ can't be regular
- [ ] By counting states
- [ ] By running the DFA
Why: E.g. $L \cap a^* b^* = \{a^n b^n\}$.

### When is a pair $\{p, q\}$ marked in a later round?
- [ ] When $p$ and $q$ are both accepting
- [x] When some symbol takes them to a pair that is already marked
- [ ] When they have self-loops
- [ ] Never
Why: A distinguishing string for the targets extends to one for $p, q$.

### Why does minimisation matter in practice?
- [ ] It changes the language
- [x] Smaller DFAs mean smaller lexer tables and circuits, and equivalence can be checked by comparison
- [ ] It makes DFAs nondeterministic
- [ ] It is required by the definition
Why: Same language, fewer states.
